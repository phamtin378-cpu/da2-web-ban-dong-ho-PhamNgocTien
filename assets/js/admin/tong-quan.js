// Tổng quan: việc cần xử lý (mọi nhân viên) + báo cáo doanh thu (chỉ admin).
// Không dùng thư viện biểu đồ: mọi số liệu được tính bằng JS (filter/reduce) rồi in ra thẻ và bảng HTML.
(function () {
  if (!Admin.init('dashboard', 'Tổng quan')) return;
  const root = $('#adminContent');
  const fp = Utils.formatPrice;
  const orders = DB.all('orders');
  const products = Catalog.products(true);
  const u = Admin.user();
  const LOW = 5;

  const pending = orders.filter(o => o.status === 'pending');
  const processing = orders.filter(o => ['confirmed', 'shipping'].includes(o.status));
  const lowStock = products.filter(p => p.status === 'active' && p.stock <= LOW).sort((a, b) => a.stock - b.stock);
  const rvPending = DB.all('reviews').filter(r => r.status === 'pending').length;
  const qaPending = DB.all('questions').filter(q => !q.answer).length;
  const ctNew = DB.all('contacts').filter(c => c.status === 'new').length;
  const unpaidBank = orders.filter(o => o.paymentMethod === 'bank' && o.paymentStatus === 'unpaid' && o.status !== 'cancelled').length;

  const tile = (icon, value, label, href, tone = '') =>
    `<div class="col-6 col-xl-3"><a href="${href}" class="kpi ${tone}"><i class="bi ${icon}"></i><div><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div></div></a></div>`;

  root.innerHTML = `
    <p class="text-muted mb-4">Xin chào <strong>${Utils.escape(u.name)}</strong>, hôm nay là ${new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}.</p>
    <h2 class="admin-h2">Việc cần xử lý</h2>
    <div class="row g-3 mb-4">
      ${tile('bi-hourglass-split', pending.length, 'Đơn chờ xác nhận', 'don-hang.html?status=pending', pending.length ? 'warn' : '')}
      ${tile('bi-truck', processing.length, 'Đơn đang xử lý / giao', 'don-hang.html?status=processing')}
      ${tile('bi-exclamation-triangle', lowStock.length, `Sản phẩm sắp hết (≤ ${LOW})`, 'san-pham.html?stock=low&status=active', lowStock.length ? 'danger' : '')}
      ${tile('bi-qr-code', unpaidBank, 'Đơn chuyển khoản chưa thanh toán', 'don-hang.html?pay=bank-unpaid')}
      ${tile('bi-star-half', rvPending, 'Đánh giá chờ duyệt', 'danh-gia.html', rvPending ? 'warn' : '')}
      ${tile('bi-question-circle', qaPending, 'Câu hỏi chờ trả lời', 'danh-gia.html#qa', qaPending ? 'warn' : '')}
      ${tile('bi-envelope', ctNew, 'Liên hệ mới', 'lien-he.html', ctNew ? 'warn' : '')}
      ${tile('bi-box-seam', products.filter(p => p.status === 'active').length, 'Sản phẩm đang bán', 'san-pham.html')}
    </div>
    <div id="reportArea"></div>
    <div class="row g-4">
      <div class="col-xl-7"><div class="panel">
        <div class="panel-head"><h2 class="admin-h2 mb-0">Đơn hàng mới nhất</h2><a href="don-hang.html" class="small">Xem tất cả</a></div>
        <div class="table-responsive"><table class="table admin-table align-middle mb-0">
          <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Tổng</th><th>Trạng thái</th></tr></thead>
          <tbody>${orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6).map(o => `
            <tr><td><a href="don-hang.html?id=${o.id}" class="fw-semibold">${o.id}</a><div class="small text-muted">${Utils.timeAgo(o.createdAt)}</div></td>
            <td>${Utils.escape(o.shipping.name)}</td><td>${fp(o.total)}</td><td>${Orders.badge(o.status)}</td></tr>`).join('')}</tbody>
        </table></div></div></div>
      <div class="col-xl-5"><div class="panel">
        <div class="panel-head"><h2 class="admin-h2 mb-0">Sắp hết hàng</h2><a href="san-pham.html?stock=low&status=active" class="small">Quản lý kho</a></div>
        ${lowStock.length ? `<ul class="list-unstyled mb-0">${lowStock.slice(0, 7).map(p => `
          <li class="d-flex align-items-center gap-3 py-2 border-bottom"><img src="${Img.product(p)}" alt="" width="40" height="40" class="rounded-2">
            <div class="flex-grow-1 min-w-0"><div class="small fw-medium text-truncate">${Utils.escape(p.name)}</div><div class="small text-muted">${p.sku}</div></div>
            <span class="badge ${p.stock === 0 ? 'text-bg-danger' : 'text-bg-warning'}">${p.stock === 0 ? 'Hết hàng' : 'Còn ' + p.stock}</span></li>`).join('')}</ul>`
          : '<div class="text-muted small">Tồn kho ổn định.</div>'}
      </div></div>
    </div>`;

  if (!Admin.can('report.view')) return;

  /* ================= Báo cáo kinh doanh (chỉ admin) ================= */
  const done = orders.filter(o => o.status === 'completed');   // doanh thu chỉ tính đơn đã hoàn thành
  const now = new Date();
  const monthKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const sumTotal = list => list.reduce((s, o) => s + o.total, 0);

  // 4 chỉ số chính
  const revThis = sumTotal(done.filter(o => monthKey(new Date(o.createdAt)) === monthKey(now)));
  const totalRev = sumTotal(done);
  const aov = done.length ? totalRev / done.length : 0;
  const cancelRate = orders.length ? Math.round(orders.filter(o => o.status === 'cancelled').length / orders.length * 100) : 0;

  // Doanh thu 7 ngày gần nhất (mới nhất ở trên)
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    const list = done.filter(o => new Date(o.createdAt).toDateString() === d.toDateString());
    days.push({ label: d.toLocaleDateString('vi-VN'), count: list.length, revenue: sumTotal(list) });
  }

  // Doanh thu 6 tháng gần nhất
  const months = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const list = done.filter(o => monthKey(new Date(o.createdAt)) === monthKey(d));
    months.push({ label: `Tháng ${d.getMonth() + 1}/${d.getFullYear()}`, count: list.length, revenue: sumTotal(list) });
  }

  // Số đơn theo từng trạng thái
  const statusRows = Object.keys(Orders.STATUS).map(k => ({ key: k, count: orders.filter(o => o.status === k).length }));

  // Top sản phẩm bán chạy: cộng dồn số lượng của từng sản phẩm trong các đơn hoàn thành
  const byProduct = {};
  done.forEach(o => o.items.forEach(it => {
    const bp = byProduct[it.productId] || (byProduct[it.productId] = { name: it.name, qty: 0, revenue: 0 });
    bp.qty += it.qty;
    bp.revenue += it.price * it.qty;
  }));
  const top = Object.entries(byProduct).sort((a, b) => b[1].qty - a[1].qty).slice(0, 5);

  const revRows = list => list.map(r =>
    `<tr><td>${r.label}</td><td class="text-end">${r.count}</td><td class="text-end fw-semibold">${fp(r.revenue)}</td></tr>`).join('');

  $('#reportArea').innerHTML = `
    <h2 class="admin-h2">Báo cáo kinh doanh <span class="badge text-bg-dark align-middle ms-1">Admin</span></h2>
    <div class="row g-3 mb-4">
      <div class="col-6 col-xl-3"><div class="kpi static"><i class="bi bi-cash-stack"></i><div><div class="kpi-value">${fp(revThis)}</div><div class="kpi-label">Doanh thu tháng này</div></div></div></div>
      <div class="col-6 col-xl-3"><div class="kpi static"><i class="bi bi-wallet2"></i><div><div class="kpi-value">${fp(totalRev)}</div><div class="kpi-label">Tổng doanh thu (đơn hoàn thành)</div></div></div></div>
      <div class="col-6 col-xl-3"><div class="kpi static"><i class="bi bi-basket"></i><div><div class="kpi-value">${fp(aov)}</div><div class="kpi-label">Giá trị đơn trung bình</div></div></div></div>
      <div class="col-6 col-xl-3"><div class="kpi static"><i class="bi bi-x-octagon"></i><div><div class="kpi-value">${cancelRate}%</div><div class="kpi-label">Tỷ lệ hủy đơn</div></div></div></div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-xl-7"><div class="panel">
        <div class="panel-head"><h3 class="admin-h3 mb-0">Thống kê doanh thu gần đây</h3>
          <div class="btn-group btn-group-sm" role="group" aria-label="Khoảng thời gian">
            <button class="btn btn-outline-dark active" data-range="day">7 ngày</button><button class="btn btn-outline-dark" data-range="month">6 tháng</button></div></div>
        <div class="table-responsive"><table class="table admin-table align-middle mb-0">
          <thead><tr><th>Thời gian</th><th class="text-end">Số đơn</th><th class="text-end">Doanh thu</th></tr></thead>
          <tbody id="revBody">${revRows(days)}</tbody>
        </table></div></div></div>
      <div class="col-xl-5"><div class="panel">
        <div class="panel-head"><h3 class="admin-h3 mb-0">Thống kê trạng thái đơn hàng</h3></div>
        <table class="table admin-table align-middle mb-0"><tbody>
          ${statusRows.map(r => `<tr><td>${Orders.badge(r.key)}</td><td class="text-end fw-semibold">${r.count} đơn</td></tr>`).join('')}
          <tr><td class="fw-semibold">Tổng cộng</td><td class="text-end fw-bold">${orders.length} đơn</td></tr>
        </tbody></table></div></div>
    </div>
    <div class="panel mb-4">
      <div class="panel-head"><h3 class="admin-h3 mb-0">Top sản phẩm bán chạy</h3></div>
      <div class="table-responsive"><table class="table admin-table align-middle mb-0">
        <thead><tr><th>#</th><th>Sản phẩm</th><th class="text-end">SL bán</th><th class="text-end">Doanh thu</th></tr></thead>
        <tbody>${top.map(([id, x], i) => `<tr><td>${i + 1}</td><td><a href="../chi-tiet-san-pham.html?id=${id}" target="_blank" rel="noopener">${Utils.escape(x.name)}</a></td>
          <td class="text-end">${x.qty}</td><td class="text-end fw-semibold">${fp(x.revenue)}</td></tr>`).join('') || '<tr><td colspan="4" class="text-muted">Chưa có dữ liệu.</td></tr>'}</tbody>
      </table></div></div>`;

  // Nút chuyển "7 ngày / 6 tháng": chỉ in lại phần thân bảng doanh thu
  $$('[data-range]').forEach(b => b.addEventListener('click', () => {
    $$('[data-range]').forEach(x => x.classList.toggle('active', x === b));
    $('#revBody').innerHTML = revRows(b.dataset.range === 'day' ? days : months);
  }));
})();
