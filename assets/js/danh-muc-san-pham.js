// Danh mục, sản phẩm, khuyến mãi, giá bán, đánh giá, ảnh và thẻ sản phẩm.

/* ================= DANH MỤC & SẢN PHẨM ================= */
const Catalog = {
  categories: () => DB.all('categories').sort((a, b) => a.order - b.order),
  category: id => DB.find('categories', id),
  parents: () => Catalog.categories().filter(c => !c.parentId),
  children: parentId => Catalog.categories().filter(c => c.parentId === parentId),
  parentOf(catId) {
    const c = Catalog.category(catId);
    return c && c.parentId ? Catalog.category(c.parentId) : c;
  },
  // Danh sách id danh mục con thuộc 1 id (cha → các con; con → chính nó)
  expandCategory(id) {
    const kids = Catalog.children(id);
    return kids.length ? kids.map(k => k.id) : [id];
  },

  brands: () => DB.all('brands'),
  brand: id => DB.find('brands', id),

  products: (all = false) => DB.all('products').filter(p => all || p.status === 'active'),
  product: id => DB.find('products', id),

  // Bộ lọc khả dụng cho 1 danh mục (cha hoặc con)
  filtersFor(catId) {
    const parent = catId ? Catalog.parentOf(catId) : null;
    const keys = parent ? parent.filters.concat(window.COMMON_FILTERS) : ['origin', 'color'];
    return [...new Set(keys)];
  },

  // Tìm kiếm + lọc + sắp xếp
  query({ cat, brand, q, min, max, specs = {}, rating, sort, onSale, promo } = {}) {
    let list = Catalog.products();
    if (promo) { const pr = DB.find('promotions', promo); list = pr ? list.filter(p => Promo.covers(pr, p)) : []; }
    if (cat) { const ids = Catalog.expandCategory(cat); list = list.filter(p => ids.includes(p.categoryId)); }
    if (brand) { const b = [].concat(brand); list = list.filter(p => b.includes(p.brandId)); }
    if (q) {
      const words = Utils.normalize(q).split(/\s+/).filter(Boolean);
      list = list.filter(p => {
        const hay = Utils.normalize([p.name, p.sku, (Catalog.brand(p.brandId) || {}).name, (Catalog.category(p.categoryId) || {}).name, (Catalog.parentOf(p.categoryId) || {}).name].join(' '));
        return words.every(w => hay.includes(w));
      });
    }
    Object.entries(specs).forEach(([key, values]) => {
      if (!values || !values.length) return;
      list = list.filter(p => {
        const v = p.specs[key];
        return Array.isArray(v) ? v.some(x => values.includes(x)) : values.includes(v);
      });
    });
    const priced = list.map(p => ({ p, price: Pricing.get(p) }));
    let res = priced;
    if (min) res = res.filter(x => x.price.price >= min);
    if (max) res = res.filter(x => x.price.price <= max);
    if (onSale) res = res.filter(x => x.price.percent > 0);
    if (rating) res = res.filter(x => Reviews.stats(x.p.id).avg >= rating);
    const sorters = {
      newest: (a, b) => b.p.createdAt.localeCompare(a.p.createdAt),
      'price-asc': (a, b) => a.price.price - b.price.price,
      'price-desc': (a, b) => b.price.price - a.price.price,
      bestseller: (a, b) => b.p.sold - a.p.sold,
      discount: (a, b) => b.price.percent - a.price.percent,
      rating: (a, b) => Reviews.stats(b.p.id).avg - Reviews.stats(a.p.id).avg,
      name: (a, b) => a.p.name.localeCompare(b.p.name, 'vi')
    };
    if (sort && sorters[sort]) res.sort(sorters[sort]);
    return res.map(x => x.p);
  },

  // Gợi ý tìm kiếm nhanh cho ô search
  suggest(q, limit = 6) {
    if (!q || q.trim().length < 2) return [];
    return Catalog.query({ q, sort: 'bestseller' }).slice(0, limit);
  },

  isNew: p => (Date.now() - new Date(p.createdAt)) / 86400000 <= 30,

  url: p => `${ROOT}chi-tiet-san-pham.html?id=${p.id}`,
  catUrl: id => `${ROOT}san-pham.html?cat=${id}`
};

/* ================= KHUYẾN MÃI ================= */
const Promo = {
  STATUS_LABEL: { upcoming: 'Sắp diễn ra', running: 'Đang diễn ra', ended: 'Đã kết thúc', paused: 'Tạm dừng' },
  TYPE_LABEL: { flashsale: 'Flash sale', coupon: 'Mã giảm giá' },

  all: () => DB.all('promotions'),

  status(pr, now = Date.now()) {
    if (!pr.active) return 'paused';
    if (now < new Date(pr.start)) return 'upcoming';
    if (now > new Date(pr.end)) return 'ended';
    return 'running';
  },

  running(type) {
    return Promo.all().filter(p => (!type || p.type === type) && Promo.status(p) === 'running');
  },

  // Sản phẩm có thuộc chương trình không (dùng cho link 'Xem sản phẩm' của flash sale)
  covers(pr, p) {
    if (pr.type === 'flashsale') return pr.items.some(i => i.productId === p.id);
    return true;
  },

  flashItem(productId) {
    for (const fs of Promo.running('flashsale')) {
      const it = fs.items.find(i => i.productId === productId);
      if (it && it.sold < it.quota) return { promo: fs, item: it };
    }
    return null;
  },

  // Số suất flash sale khách thực sự còn mua được: không vượt tồn kho hiện tại
  // (kho có thể giảm sau khi tạo flash sale do khách mua giá thường).
  // total = đã bán + còn lại, dùng làm mẫu số cho thanh tiến độ.
  flashLeft(item) {
    const p = Catalog.product(item.productId);
    const left = Math.max(0, Math.min(item.quota - item.sold, p ? p.stock : 0));
    return { left, total: item.sold + left };
  },

  coupon(code) {
    return Promo.all().find(p => p.type === 'coupon' && p.code.toUpperCase() === String(code).trim().toUpperCase()) || null;
  }
};

/* ================= GIÁ BÁN ================= */
// Quy tắc: giá flash sale (nếu sản phẩm đang có flash sale và còn suất), nếu không thì giá khuyến mãi của sản phẩm, cuối cùng là giá gốc.
const Pricing = {
  // noFlash: bỏ qua flash sale (khi số lượng mua vượt số suất còn lại)
  get(p, { noFlash = false } = {}) {
    const original = p.price;
    let best = { price: p.salePrice || p.price, source: p.salePrice ? 'sale' : 'base', promo: null };
    const fs = noFlash ? null : Promo.flashItem(p.id);
    if (fs && fs.item.salePrice < best.price) {
      best = { price: fs.item.salePrice, source: 'flash', promo: fs.promo, flash: fs.item };
    }
    best.original = original;
    best.percent = original > best.price ? Math.round((original - best.price) / original * 100) : 0;
    return best;
  }
};

/* ================= ĐÁNH GIÁ ================= */
const Reviews = {
  _cache: null,
  stats(productId) {
    if (!Reviews._cache) {
      Reviews._cache = {};
      DB.all('reviews').filter(r => r.status === 'approved').forEach(r => {
        const s = Reviews._cache[r.productId] || (Reviews._cache[r.productId] = { sum: 0, count: 0, dist: [0, 0, 0, 0, 0] });
        s.sum += r.rating; s.count++; s.dist[r.rating - 1]++;
      });
    }
    const s = Reviews._cache[productId];
    return s ? { avg: Math.round(s.sum / s.count * 10) / 10, count: s.count, dist: s.dist } : { avg: 0, count: 0, dist: [0, 0, 0, 0, 0] };
  },
  invalidate() { Reviews._cache = null; },
  stars(avg, cls = '') {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += `<i class="bi ${avg >= i ? 'bi-star-fill' : avg >= i - 0.5 ? 'bi-star-half' : 'bi-star'}"></i>`;
    }
    return `<span class="stars ${cls}" aria-label="${avg} trên 5 sao">${html}</span>`;
  }
};

/* ================= ẢNH ================= */
// Ảnh là đường dẫn file trong thư mục assets/img/ (lưu trong dữ liệu). Sản phẩm chưa có ảnh → ảnh "Chưa có ảnh".
const Img = {
  NO_PHOTO: 'assets/img/chua-co-anh.svg',
  // Số ảnh của sản phẩm (ít nhất 1 vì luôn có ảnh thay thế)
  count: p => Math.max(1, (p.images || []).length),
  // Ảnh thứ i của sản phẩm; không có ảnh thứ i thì lấy ảnh đầu tiên
  product(p, i = 0) {
    const list = p.images || [];
    return Utils.src(list[i] || list[0] || Img.NO_PHOTO);
  },
  // Ảnh đại diện danh mục (Danh mục & thương hiệu → Danh mục → Sửa → Ảnh đại diện)
  category: id => Utils.src((Catalog.category(id) || {}).image) || null
};

/* ================= THẺ SẢN PHẨM ================= */
function productCard(p) {
  const pr = Pricing.get(p);
  const rv = Reviews.stats(p.id);
  const brand = Catalog.brand(p.brandId);
  const badges = [];
  if (pr.source === 'flash') badges.push('<span class="badge-tag tag-flash"><i class="bi bi-lightning-charge-fill"></i> Flash sale</span>');
  if (pr.percent > 0) badges.push(`<span class="badge-tag tag-sale">-${pr.percent}%</span>`);
  if (Catalog.isNew(p)) badges.push('<span class="badge-tag tag-new">Mới</span>');
  if (p.sold >= 200) badges.push('<span class="badge-tag tag-hot">Bán chạy</span>');
  const out = p.stock <= 0;
  const liked = typeof Wishlist !== 'undefined' && Wishlist.has(p.id);
  return `
  <article class="product-card${out ? ' is-out' : ''}" data-id="${p.id}">
    <a href="${Catalog.url(p)}" class="pc-media" aria-label="${Utils.escape(p.name)}">
      <img src="${Img.product(p)}" alt="${Utils.escape(p.name)}" loading="lazy" class="pc-img">
      ${Img.count(p) > 1 ? `<img src="${Img.product(p, 1)}" alt="" loading="lazy" class="pc-img pc-img-alt" aria-hidden="true">` : ''}
      <div class="pc-badges">${badges.join('')}</div>
      ${out ? '<span class="pc-out">Hết hàng</span>' : ''}
    </a>
    <div class="pc-actions">
      <button class="pc-btn js-wish${liked ? ' active' : ''}" data-id="${p.id}" title="Yêu thích" aria-label="Yêu thích"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i></button>    </div>
    <div class="pc-body">
      <div class="pc-brand">${brand ? Utils.escape(brand.name) : ''}</div>
      <h3 class="pc-name"><a href="${Catalog.url(p)}">${Utils.escape(p.name)}</a></h3>
      <div class="pc-rating">${rv.count ? `${Reviews.stars(rv.avg)} <span>(${rv.count})</span>` : '<span class="text-muted-2">Chưa có đánh giá</span>'}</div>
      <div class="pc-price">
        <span class="price-now">${Utils.formatPrice(pr.price)}</span>
        ${pr.percent > 0 ? `<span class="price-old">${Utils.formatPrice(pr.original)}</span>` : ''}
      </div>
      ${out
        ? `<a class="btn btn-outline-secondary btn-sm w-100 mt-2" href="${ROOT}lien-he.html?product=${p.id}"><i class="bi bi-telephone me-1"></i>Liên hệ</a>`
        : `<button class="btn btn-outline-dark btn-sm w-100 mt-2 js-add-cart" data-id="${p.id}"><i class="bi bi-bag-plus me-1"></i>Thêm vào giỏ</button>`}
    </div>
  </article>`;
}

/* ================= THẺ BÀI VIẾT ================= */
// Ảnh bìa: ảnh thật nếu có, nếu không lấy ảnh của sản phẩm liên quan (coverProduct) hoặc một sản phẩm bất kỳ
function postCover(post) {
  if (post.image) return Utils.src(post.image);
  const pool = Catalog.products();
  const p = (post.coverProduct && Catalog.product(post.coverProduct)) ||
    pool[[...post.id].reduce((s, c) => s + c.charCodeAt(0), 0) % pool.length];
  return Img.product(p, 1);
}

function postCard(post) {
  return `<div class="col-md-4"><article class="post-card">
    <a href="${ROOT}chi-tiet-tin-tuc.html?id=${post.id}" class="post-media"><img src="${postCover(post)}" alt="" loading="lazy"></a>
    <div class="post-meta">${Utils.escape(post.category)} · ${Utils.formatDate(post.createdAt)}</div>
    <h3 class="post-title"><a href="${ROOT}chi-tiet-tin-tuc.html?id=${post.id}">${Utils.escape(post.title)}</a></h3>
    <p class="post-excerpt">${Utils.escape(post.excerpt)}</p>
  </article></div>`;
}