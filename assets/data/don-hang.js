// Đơn hàng mẫu (phục vụ lịch sử đơn của khách và báo cáo doanh thu). Cần nạp sau san-pham.js & nguoi-dung.js.
(function () {
  const products = window.SEED_PRODUCTS;
  const users = window.SEED_USERS.filter(u => u.role === 'customer' && u.addresses.length);
  const byId = id => products.find(p => p.id === id);
  let seed = 4242;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pick = arr => arr[Math.floor(rnd() * arr.length)];

  const STAFF = [{ id: 'u-staff1', name: 'Nguyễn Thu Trang' }, { id: 'u-staff2', name: 'Lê Minh Đức' }];
  const FLOW = ['pending', 'confirmed', 'shipping', 'completed'];

  function make(n, user, items, daysAgo, status, extra = {}) {
    const created = new Date(Date.now() - daysAgo * 86400000 - Math.floor(rnd() * 36000000));
    const lines = items.map(([pid, qty]) => {
      const p = byId(pid);
      return { productId: pid, name: p.name, price: p.salePrice || p.price, originalPrice: p.price, qty,
        services: { engrave: null, giftWrap: false } };
    });
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const shippingFee = subtotal >= 500000 ? 0 : 30000;
    const serviceFee = 0;
    const couponDiscount = extra.couponDiscount || 0;
    const staff = pick(STAFF);
    const history = [{ status: 'pending', at: created.toISOString(), by: user.id, byName: user.name, note: 'Đặt hàng' }];
    const steps = status === 'cancelled' ? [] : FLOW.slice(1, FLOW.indexOf(status) + 1);
    let t = created.getTime();
    steps.forEach(s => {
      t += (6 + rnd() * 30) * 3600000;
      history.push({ status: s, at: new Date(Math.min(t, Date.now())).toISOString(), by: staff.id, byName: staff.name, note: '' });
    });
    if (status === 'cancelled') {
      history.push({ status: 'cancelled', at: new Date(t + 3600000).toISOString(), by: user.id, byName: user.name, note: 'Khách đổi ý' });
    }
    const addr = user.addresses[0];
    const payment = extra.payment || pick(['cod', 'cod', 'bank']);
    const d = created;
    const code = 'DH' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + String(n).padStart(3, '0');
    return {
      id: code, userId: user.id, items: lines,
      shipping: { name: addr.name, phone: addr.phone, province: addr.province, ward: addr.ward, street: addr.street },
      shippingMethod: 'standard', paymentMethod: payment,
      // COD: trả khi nhận hàng; chuyển khoản: đơn còn chờ xác nhận coi như chưa nhận tiền
      paymentStatus: status === 'cancelled' ? 'unpaid'
        : status === 'completed' || (payment === 'bank' && status !== 'pending') ? 'paid' : 'unpaid',
      subtotal, couponCode: extra.couponCode || null, couponDiscount, shippingFee, serviceFee,
      total: subtotal - couponDiscount + shippingFee + serviceFee,
      note: extra.note || '', status, history, createdAt: created.toISOString()
    };
  }

  const orders = [];
  const [an, binh, cuong] = users;
  // Đơn có chủ đích (khớp với đánh giá "đã mua" và minh họa trạng thái)
  orders.push(make(1, an, [['p001', 1], ['p088', 2]], 45, 'completed'));
  orders.push(make(2, an, [['p049', 1]], 50, 'completed', { couponCode: 'WELCOME50', couponDiscount: 50000 }));
  orders.push(make(3, an, [['p021', 1]], 2, 'shipping', { payment: 'bank' }));
  orders.push(make(4, an, [['p070', 2], ['p050', 1]], 0.2, 'pending', { note: 'Giao giờ hành chính' }));
  orders.push(make(5, binh, [['p010', 1], ['p026', 1]], 52, 'completed', { couponCode: 'DONGHO10', couponDiscount: 500000 }));
  orders.push(make(6, binh, [['p061', 1]], 28, 'completed'));
  orders.push(make(7, binh, [['p026', 1]], 1, 'confirmed'));
  orders.push(make(8, cuong, [['p003', 1], ['p066', 1]], 20, 'completed'));
  orders.push(make(9, cuong, [['p043', 1]], 31, 'completed'));
  orders.push(make(10, cuong, [['p027', 1]], 5, 'cancelled'));

  // Đơn ngẫu nhiên trải 6 tháng để có số liệu báo cáo
  const pool = products.filter(p => p.price < 30000000).map(p => p.id);
  for (let i = 11; i <= 60; i++) {
    const n = 1 + Math.floor(rnd() * 2);
    const items = Array.from({ length: n }, () => [pick(pool), 1 + Math.floor(rnd() * 2)]);
    const days = 3 + Math.floor(rnd() * 180);
    const r = rnd();
    const status = days > 7 ? (r < 0.88 ? 'completed' : 'cancelled') : pick(['pending', 'confirmed', 'shipping', 'completed']);
    orders.push(make(i, pick(users), items, days, status));
  }
  orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  window.SEED_ORDERS = orders;

  // Liên hệ do khách hàng đã đăng nhập gửi (userId).
  // reply = phản hồi của cửa hàng, khách xem tại Tài khoản → Liên hệ của tôi.
  const daysAgo = d => new Date(Date.now() - d * 86400000).toISOString();
  window.SEED_CONTACTS = [
    { id: 'lh1', userId: 'u-c3', name: 'Hoàng Gia Cường', email: 'cuong@gmail.com', phone: '0977111222', subject: 'Bảo hành / sửa chữa', productId: 'p021',
      message: 'Đồng hồ Citizen mua ở shop bị chạy chậm khoảng 1 phút mỗi ngày, tôi muốn mang đến bảo hành thì cần mang theo gì?', status: 'new', createdAt: daysAgo(1), reply: null },
    { id: 'lh2', userId: 'u-c2', name: 'Phạm Thị Bình', email: 'binh@gmail.com', phone: '0987654321', subject: 'Hợp tác / quà tặng doanh nghiệp', productId: null,
      message: 'Công ty mình cần đặt 50 đồng hồ treo tường in logo làm quà tri ân khách hàng, shop báo giá giúp mình.', status: 'done', createdAt: daysAgo(5),
      reply: { byName: 'Nguyễn Thu Trang', content: 'Dạ shop đã gửi báo giá chi tiết qua email binh@gmail.com. Đơn từ 50 chiếc được giảm 15% và miễn phí in logo ạ.', at: daysAgo(4) } },
    { id: 'lh3', userId: 'u-c1', name: 'Trần Văn An', email: 'an@gmail.com', phone: '0912345678', subject: 'Tư vấn sản phẩm', productId: 'p021',
      message: 'Mình muốn mua Citizen Eco-Drive tặng mẹ, cổ tay khoảng 14cm thì đeo có vừa không? Shop có cắt dây kim loại giúp không?', status: 'done', createdAt: daysAgo(6),
      reply: { byName: 'Nguyễn Thu Trang', content: 'Dạ mặt 30mm rất vừa cổ tay 14cm ạ. Shop cắt dây miễn phí trước khi giao, anh chỉ cần ghi số đo cổ tay vào phần ghi chú khi đặt hàng nhé.', at: daysAgo(5) } },
    { id: 'lh4', userId: 'u-c1', name: 'Trần Văn An', email: 'an@gmail.com', phone: '0912345678', subject: 'Đơn hàng & giao hàng', productId: null,
      message: 'Shop có giao hàng vào thứ Bảy, Chủ nhật không ạ?', status: 'processing', createdAt: daysAgo(0.2), reply: null }
  ];
})();
