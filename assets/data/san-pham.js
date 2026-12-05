// Dữ liệu sản phẩm mẫu: 27 sản phẩm, mỗi sản phẩm có ảnh thật trong assets/img/san-pham/<mã>.jpg.
// Mã sản phẩm không liên tục (p001, p003, …) vì một số mẫu đã bị xóa khỏi danh sách.
(function () {
  // Ngày tạo tính lùi từ hôm nay để sản phẩm mới luôn có nhãn "Mới"
  const ngayTruoc = n => new Date(Date.now() - n * 86400000).toISOString();
  const anh = id => ['assets/img/san-pham/' + id + '.jpg'];

  // Mô tả chung theo danh mục cha
  const MO_TA = {
    'deo-tay': 'Thiết kế tinh tế, hoàn thiện chắc chắn và bộ máy vận hành chính xác. Phù hợp đeo hằng ngày, đi làm lẫn dự tiệc. Sản phẩm chính hãng, đầy đủ hộp, sổ bảo hành và thẻ của hãng.',
    'thong-minh': 'Theo dõi sức khỏe, luyện tập và nhận thông báo ngay trên cổ tay. Kết nối nhanh với điện thoại, pin bền, thiết kế gọn nhẹ đeo cả ngày lẫn khi ngủ.',
    'treo-tuong': 'Điểm nhấn trang trí cho không gian sống. Mặt số dễ đọc, bộ máy Nhật Bản vận hành ổn định, lắp đặt đơn giản với móc treo đi kèm.',
    'de-ban': 'Nhỏ gọn, tiện dụng cho bàn làm việc, đầu giường hoặc kệ trang trí. Chất liệu bền đẹp, hoàn thiện tỉ mỉ, thích hợp làm quà tặng.',
    'dong-ho-cay': 'Đồng hồ cây cao cấp với tủ gỗ tự nhiên chạm tinh xảo, bộ máy cơ châu Âu và chuông điểm giờ vang trầm. Miễn phí lắp đặt và cân chỉnh tại nhà trong nội thành.',
    'bo-tui': 'Phong cách quả quýt cổ điển, kèm dây xích. Món quà ý nghĩa cho người sưu tầm và yêu nét hoài cổ.',
    'phu-kien': 'Phụ kiện chính hãng, tương thích nhiều mẫu đồng hồ. Đổi trả trong 7 ngày nếu không vừa.'
  };

  window.SEED_PRODUCTS = [
    {
      id: 'p001', sku: 'TH1001', name: 'Casio MTP-1374L-1AVDF',
      categoryId: 'deo-tay-nam', brandId: 'casio',
      price: 1850000, salePrice: 1665000, stock: 20, sold: 312, warranty: 60,
      specs: { gender: 'Nam', movement: 'Quartz', strap: 'Da', glass: 'Mineral', size: '43.5 mm', water: '5 ATM', origin: 'Nhật Bản', color: 'Đen', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p001'), status: 'active', createdAt: ngayTruoc(190)
    },
    {
      id: 'p003', sku: 'TH1003', name: 'Casio G-Shock GA-2100-1A1DR',
      categoryId: 'deo-tay-nam', brandId: 'casio',
      price: 3815000, salePrice: 3434000, stock: 41, sold: 405, warranty: 60,
      specs: { gender: 'Nam', movement: 'Quartz', strap: 'Nhựa / cao su', glass: 'Mineral', size: '45.4 mm', water: '20 ATM', origin: 'Nhật Bản', color: 'Đen', shape: 'Bát giác' },
      description: MO_TA['deo-tay'], images: anh('p003'), status: 'active', createdAt: ngayTruoc(81)
    },
    {
      id: 'p010', sku: 'TH1010', name: 'Orient Bambino RA-AC0M03B10B',
      categoryId: 'deo-tay-nam', brandId: 'orient',
      price: 5620000, salePrice: 4990000, stock: 19, sold: 275, warranty: 60,
      specs: { gender: 'Nam', movement: 'Automatic', strap: 'Da', glass: 'Mineral', size: '40.5 mm', water: '3 ATM', origin: 'Nhật Bản', color: 'Đen', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p010'), status: 'active', createdAt: ngayTruoc(67)
    },
    {
      id: 'p015', sku: 'TH1015', name: 'Longines HydroConquest L3.781.4.56.6',
      categoryId: 'deo-tay-nam', brandId: 'longines',
      price: 46800000, salePrice: null, stock: 3, sold: 22, warranty: 60,
      specs: { gender: 'Nam', movement: 'Automatic', strap: 'Thép không gỉ', glass: 'Sapphire', size: '41 mm', water: '30 ATM', origin: 'Thụy Sĩ', color: 'Xanh dương', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p015'), status: 'active', createdAt: ngayTruoc(5)
    },
    {
      id: 'p021', sku: 'TH1021', name: 'Citizen Eco-Drive EM0790-55N',
      categoryId: 'deo-tay-nu', brandId: 'citizen',
      price: 8900000, salePrice: null, stock: 25, sold: 34, warranty: 60,
      specs: { gender: 'Nữ', movement: 'Eco-Drive', strap: 'Thép không gỉ', glass: 'Sapphire', size: '30.5 mm', water: '5 ATM', origin: 'Nhật Bản', color: 'Xanh navy', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p021'), status: 'active', createdAt: ngayTruoc(3)
    },
    {
      id: 'p026', sku: 'TH1026', name: 'Daniel Wellington Petite Melrose 32mm',
      categoryId: 'deo-tay-nu', brandId: 'dw',
      price: 4190000, salePrice: 3350000, stock: 33, sold: 330, warranty: 60,
      specs: { gender: 'Nữ', movement: 'Quartz', strap: 'Thép lưới', glass: 'Mineral', size: '32 mm', water: '3 ATM', origin: 'Thụy Điển', color: 'Vàng hồng', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p026'), status: 'active', createdAt: ngayTruoc(29)
    },
    {
      id: 'p027', sku: 'TH1027', name: 'Daniel Wellington Classic Sheffield 28mm',
      categoryId: 'deo-tay-nu', brandId: 'dw',
      price: 3690000, salePrice: null, stock: 27, sold: 59, warranty: 60,
      specs: { gender: 'Nữ', movement: 'Quartz', strap: 'Da', glass: 'Mineral', size: '28 mm', water: '3 ATM', origin: 'Thụy Điển', color: 'Trắng', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p027'), status: 'active', createdAt: ngayTruoc(2)
    },
    {
      id: 'p035', sku: 'TH1035', name: 'TIMEHOUSE Kids Dino',
      categoryId: 'deo-tay-tre-em', brandId: 'timehouse',
      price: 390000, salePrice: null, stock: 40, sold: 185, warranty: 60,
      specs: { gender: 'Trẻ em', movement: 'Quartz', strap: 'Silicone', glass: 'Nhựa', size: '32 mm', water: '3 ATM', origin: 'Việt Nam', color: 'Xanh lá', shape: 'Tròn' },
      description: MO_TA['deo-tay'], images: anh('p035'), status: 'active', createdAt: ngayTruoc(6)
    },
    {
      id: 'p043', sku: 'TH1043', name: 'Xiaomi Smart Band 9',
      categoryId: 'vong-suc-khoe', brandId: 'xiaomi',
      price: 990000, salePrice: 850000, stock: 26, sold: 520, warranty: 12,
      specs: { os: 'iOS & Android', screen: '1.62 inch AMOLED', battery: '21 ngày', features: ['Đo nhịp tim', 'SpO2', 'Thông báo'], strap: 'Silicone', origin: 'Trung Quốc', color: 'Đen', shape: 'Chữ nhật' },
      description: MO_TA['thong-minh'], images: anh('p043'), status: 'active', createdAt: ngayTruoc(86)
    },
    {
      id: 'p044', sku: 'TH1044', name: 'Samsung Galaxy Fit3',
      categoryId: 'vong-suc-khoe', brandId: 'samsung',
      price: 1290000, salePrice: null, stock: 16, sold: 192, warranty: 12,
      specs: { os: 'Android', screen: '1.6 inch AMOLED', battery: '13 ngày', features: ['Đo nhịp tim', 'SpO2', 'Thông báo'], strap: 'Silicone', origin: 'Hàn Quốc', color: 'Xám', shape: 'Chữ nhật' },
      description: MO_TA['thong-minh'], images: anh('p044'), status: 'active', createdAt: ngayTruoc(1)
    },
    {
      id: 'p046', sku: 'TH1046', name: 'Đồng hồ treo tường La Mã viền đồng',
      categoryId: 'treo-tuong-co-dien', brandId: 'vinh-hung',
      price: 980000, salePrice: 790000, stock: 34, sold: 288, warranty: 24,
      specs: { size: '40 cm', frame: 'Kim loại', movement: 'Kim giật', power: 'Pin AA', style: 'Cổ điển', room: ['Phòng khách'], origin: 'Việt Nam', color: 'Vàng đồng', shape: 'Tròn' },
      description: MO_TA['treo-tuong'], images: anh('p046'), status: 'active', createdAt: ngayTruoc(179)
    },
    {
      id: 'p047', sku: 'TH1047', name: 'Howard Miller Gallery Dalton 625-279',
      categoryId: 'treo-tuong-co-dien', brandId: 'howard-miller',
      price: 6500000, salePrice: null, stock: 30, sold: 259, warranty: 24,
      specs: { size: '62 cm', frame: 'Kim loại', movement: 'Kim trôi', power: 'Pin AA', style: 'Cổ điển', room: ['Phòng khách'], origin: 'Mỹ', color: 'Đen', shape: 'Tròn' },
      description: MO_TA['treo-tuong'], images: anh('p047'), status: 'active', createdAt: ngayTruoc(234)
    },
    {
      id: 'p049', sku: 'TH1049', name: 'Karlsson Numbers Cutout',
      categoryId: 'treo-tuong-hien-dai', brandId: 'karlsson',
      price: 1690000, salePrice: null, stock: 39, sold: 135, warranty: 24,
      specs: { size: '40 cm', frame: 'Nhựa', movement: 'Kim trôi', power: 'Pin AA', style: 'Bắc Âu', room: ['Phòng khách', 'Phòng ngủ'], origin: 'Hà Lan', color: 'Trắng', shape: 'Tròn' },
      description: MO_TA['treo-tuong'], images: anh('p049'), status: 'active', createdAt: ngayTruoc(4)
    },
    {
      id: 'p050', sku: 'TH1050', name: 'TIMEHOUSE Minimal Line 30cm',
      categoryId: 'treo-tuong-hien-dai', brandId: 'timehouse',
      price: 450000, salePrice: null, stock: 20, sold: 410, warranty: 24,
      specs: { size: '30 cm', frame: 'Nhựa', movement: 'Kim trôi', power: 'Pin AA', style: 'Tối giản', room: ['Phòng ngủ', 'Văn phòng'], origin: 'Việt Nam', color: 'Trắng', shape: 'Tròn' },
      description: MO_TA['treo-tuong'], images: anh('p050'), status: 'active', createdAt: ngayTruoc(151)
    },
    {
      id: 'p052', sku: 'TH1052', name: 'Đồng hồ gỗ sồi khắc laser',
      categoryId: 'treo-tuong-go', brandId: 'timehouse',
      price: 690000, salePrice: 590000, stock: 25, sold: 196, warranty: 24,
      specs: { size: '30 cm', frame: 'Gỗ', movement: 'Kim trôi', power: 'Pin AA', style: 'Á Đông', room: ['Phòng khách', 'Phòng ngủ'], origin: 'Việt Nam', color: 'Gỗ tự nhiên', shape: 'Tròn' },
      description: MO_TA['treo-tuong'], images: anh('p052'), status: 'active', createdAt: ngayTruoc(3)
    },
    {
      id: 'p061', sku: 'TH1061', name: 'Rhythm quả lắc Melody CMJ502',
      categoryId: 'treo-tuong-qua-lac', brandId: 'rhythm',
      price: 8900000, salePrice: 7990000, stock: 11, sold: 235, warranty: 24,
      specs: { size: '72 cm', frame: 'Gỗ', movement: 'Quả lắc', power: 'Pin AA', style: 'Cổ điển', room: ['Phòng khách'], origin: 'Nhật Bản', color: 'Nâu', shape: 'Chữ nhật' },
      description: MO_TA['treo-tuong'], images: anh('p061'), status: 'active', createdAt: ngayTruoc(245)
    },
    {
      id: 'p066', sku: 'TH1066', name: 'Seiko báo thức QHE137W',
      categoryId: 'bao-thuc', brandId: 'seiko',
      price: 650000, salePrice: null, stock: 25, sold: 230, warranty: 12,
      specs: { size: '12 cm', material: 'Nhựa', functions: ['Báo thức', 'Đèn nền', 'Snooze'], power: 'Pin AA', origin: 'Nhật Bản', color: 'Trắng', shape: 'Tròn' },
      description: MO_TA['de-ban'], images: anh('p066'), status: 'active', createdAt: ngayTruoc(6)
    },
    {
      id: 'p068', sku: 'TH1068', name: 'Karlsson báo thức Retro Bell',
      categoryId: 'bao-thuc', brandId: 'karlsson',
      price: 720000, salePrice: null, stock: 37, sold: 61, warranty: 12,
      specs: { size: '11 cm', material: 'Kim loại', functions: ['Báo thức', 'Kim trôi'], power: 'Pin AA', origin: 'Hà Lan', color: 'Xanh lá', shape: 'Tròn' },
      description: MO_TA['de-ban'], images: anh('p068'), status: 'active', createdAt: ngayTruoc(2)
    },
    {
      id: 'p070', sku: 'TH1070', name: 'Xiaomi Mijia đồng hồ nhiệt ẩm',
      categoryId: 'dien-tu-led', brandId: 'xiaomi',
      price: 590000, salePrice: 490000, stock: 27, sold: 350, warranty: 12,
      specs: { size: '10 x 10 cm', material: 'Nhựa', functions: ['Nhiệt độ', 'Độ ẩm', 'Lịch', 'Đèn LED'], power: 'Pin AAA', origin: 'Trung Quốc', color: 'Trắng', shape: 'Vuông' },
      description: MO_TA['de-ban'], images: anh('p070'), status: 'active', createdAt: ngayTruoc(230)
    },
    {
      id: 'p071', sku: 'TH1071', name: 'Đồng hồ LED gỗ tráng gương',
      categoryId: 'dien-tu-led', brandId: 'timehouse',
      price: 450000, salePrice: null, stock: 23, sold: 260, warranty: 12,
      specs: { size: '15 x 7 cm', material: 'Gỗ', functions: ['Báo thức', 'Nhiệt độ', 'Đèn LED', 'Cảm biến âm thanh'], power: 'Cắm điện USB', origin: 'Việt Nam', color: 'Gỗ tự nhiên', shape: 'Chữ nhật' },
      description: MO_TA['de-ban'], images: anh('p071'), status: 'active', createdAt: ngayTruoc(197)
    },
    {
      id: 'p074', sku: 'TH1074', name: 'Đồng hồ cát 30 phút khung gỗ',
      categoryId: 'dong-ho-cat', brandId: 'timehouse',
      price: 350000, salePrice: 290000, stock: 18, sold: 256, warranty: 12,
      specs: { size: '18 cm', material: 'Gỗ, thủy tinh', functions: ['Đếm giờ 30 phút'], power: 'Không cần điện', origin: 'Việt Nam', color: 'Gỗ tự nhiên', shape: 'Khác' },
      description: MO_TA['de-ban'], images: anh('p074'), status: 'active', createdAt: ngayTruoc(138)
    },
    {
      id: 'p075', sku: 'TH1075', name: 'Đồng hồ cây Hermle Shrewsbury 01150',
      categoryId: 'cay-go', brandId: 'hermle',
      price: 125000000, salePrice: null, stock: 1, sold: 3, warranty: 60,
      specs: { height: '198 cm', wood: 'Gỗ óc chó', movement: 'Cơ lên dây', chime: 'Westminster', origin: 'Đức', color: 'Nâu', shape: 'Chữ nhật' },
      description: MO_TA['dong-ho-cay'], images: anh('p075'), status: 'active', createdAt: ngayTruoc(156)
    },
    {
      id: 'p076', sku: 'TH1076', name: 'Đồng hồ cây Howard Miller 611-019',
      categoryId: 'cay-co', brandId: 'howard-miller',
      price: 89000000, salePrice: 79900000, stock: 2, sold: 5, warranty: 60,
      specs: { height: '205 cm', wood: 'Gỗ anh đào', movement: 'Cơ lên dây', chime: 'Westminster, Whittington, St. Michael', origin: 'Mỹ', color: 'Nâu', shape: 'Chữ nhật' },
      description: MO_TA['dong-ho-cay'], images: anh('p076'), status: 'active', createdAt: ngayTruoc(123)
    },
    {
      id: 'p077', sku: 'TH1077', name: 'Đồng hồ cây Rhythm CRJ609',
      categoryId: 'cay-go', brandId: 'rhythm',
      price: 32500000, salePrice: null, stock: 3, sold: 11, warranty: 60,
      specs: { height: '185 cm', wood: 'Gỗ sồi', movement: 'Điện tử (pin)', chime: 'Westminster, Big Ben', origin: 'Nhật Bản', color: 'Gỗ tự nhiên', shape: 'Chữ nhật' },
      description: MO_TA['dong-ho-cay'], images: anh('p077'), status: 'active', createdAt: ngayTruoc(144)
    },
    {
      id: 'p078', sku: 'TH1078', name: 'Đồng hồ cây gỗ gụ chạm khắc',
      categoryId: 'cay-co', brandId: 'vinh-hung',
      price: 45000000, salePrice: null, stock: 2, sold: 6, warranty: 60,
      specs: { height: '210 cm', wood: 'Gỗ gụ', movement: 'Cơ lên dây', chime: 'Westminster', origin: 'Việt Nam', color: 'Nâu', shape: 'Chữ nhật' },
      description: MO_TA['dong-ho-cay'], images: anh('p078'), status: 'active', createdAt: ngayTruoc(257)
    },
    {
      id: 'p081', sku: 'TH1081', name: 'Đồng hồ bỏ túi khắc rồng',
      categoryId: 'bo-tui-quartz', brandId: 'timehouse',
      price: 790000, salePrice: null, stock: 3, sold: 171, warranty: 24,
      specs: { movement: 'Quartz', material: 'Hợp kim', size: '47 mm', origin: 'Việt Nam', color: 'Bạc', shape: 'Tròn' },
      description: MO_TA['bo-tui'], images: anh('p081'), status: 'active', createdAt: ngayTruoc(163)
    },
    {
      id: 'p088', sku: 'TH1088', name: 'Pin đồng hồ Renata 371 (SR920SW)',
      categoryId: 'pin', brandId: 'timehouse',
      price: 60000, salePrice: null, stock: 200, sold: 640, warranty: 6,
      specs: { type: 'Pin', material: 'Bạc oxit', size: 'SR920SW', origin: 'Thụy Sĩ', color: 'Bạc', shape: 'Tròn' },
      description: MO_TA['phu-kien'], images: anh('p088'), status: 'active', createdAt: ngayTruoc(137)
    }
  ];
})();
