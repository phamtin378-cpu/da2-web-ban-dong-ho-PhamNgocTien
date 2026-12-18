// Đánh giá & hỏi đáp mẫu
(function () {
  const ago = d => new Date(Date.now() - d * 86400000).toISOString();
  const NAMES = {
    'u-c1': 'Trần Văn An', 'u-c2': 'Phạm Thị Bình', 'u-c3': 'Hoàng Gia Cường'
  };
  const STAFF_REPLY = (content, d) => ({ by: 'u-staff1', byName: 'TIMEHOUSE', content, at: ago(d) });

  // Chỉ khách đã nhận hàng (có đơn Hoàn thành chứa sản phẩm) mới được đánh giá,
  // nên mọi đánh giá mẫu đều của khách có thật (u-c1..u-c3) về sản phẩm họ đã mua trong don-hang.js.
  // [productId, userId, sao, tiêu đề, nội dung, tags, số ngày trước, trạng thái, phản hồi, lượt hữu ích]
  const rows = [
    ['p001', 'u-c1', 5, 'Đẹp, lịch lãm', 'Đồng hồ đeo lên tay rất sang, dây da mềm, mặt kính trong. Giao hàng nhanh trong 1 ngày.', ['Đúng mô tả', 'Giao nhanh'], 40, 'approved', STAFF_REPLY('Cảm ơn anh An đã tin tưởng TIMEHOUSE ạ!', 39), 12],
    ['p001', 'u-c3', 4, 'Ổn trong tầm giá', 'Máy chạy chuẩn, chỉ có dây da hơi cứng mấy ngày đầu.', ['Chạy chuẩn giờ'], 25, 'approved', null, 5],
    ['p003', 'u-c2', 5, 'G-Shock quốc dân', 'Mỏng nhẹ, đeo cả ngày không mỏi, chống nước tốt đi bơi thoải mái.', ['Đúng mô tả', 'Chạy chuẩn giờ'], 60, 'approved', null, 20],
    ['p003', 'u-c3', 4, 'Hàng chuẩn', 'Check mã trên web Casio đúng hàng chính hãng. Trừ 1 sao vì hộp hơi móp.', ['Chính hãng'], 18, 'approved', STAFF_REPLY('Shop xin lỗi anh về hộp sản phẩm, lần sau shop sẽ đóng gói kỹ hơn ạ.', 17), 4],
    ['p010', 'u-c2', 5, 'Bambino quá đẹp', 'Mặt kính cong cổ điển, đeo đi làm hay đi tiệc đều hợp.', ['Đúng mô tả', 'Đóng gói đẹp'], 50, 'approved', null, 15],
    ['p010', 'u-c1', 5, 'Ưng ý', 'Nhân viên tư vấn nhiệt tình, cắt dây vừa tay luôn.', ['Giao nhanh'], 7, 'approved', null, 2],
    ['p026', 'u-c2', 4, 'Xinh', 'Dây lưới dễ chỉnh, màu vàng hồng hơi nhạt hơn ảnh một chút.', [], 22, 'approved', null, 3],
    ['p026', 'u-c3', 5, 'Quà sinh nhật', 'Gói quà đẹp, có thiệp viết tay. Bạn gái rất thích.', ['Đóng gói đẹp'], 9, 'approved', null, 1],
    ['p043', 'u-c3', 5, 'Rẻ mà nhiều tính năng', 'Pin 2 tuần, đo nhịp tim ổn. Mua flash sale giá quá hời.', ['Giao nhanh'], 5, 'approved', null, 10],
    ['p043', 'u-c2', 4, 'Tốt', 'Dây hơi bám bụi, còn lại ok.', [], 3, 'approved', null, 0],
    ['p050', 'u-c2', 5, 'Tối giản, im lặng', 'Treo phòng ngủ không nghe tiếng tích tắc, giá rẻ.', ['Giao nhanh'], 16, 'approved', null, 5],
    ['p050', 'u-c3', 4, 'Ổn', 'Nhựa hơi mỏng nhưng giá này thì chấp nhận được.', [], 11, 'approved', null, 1],
    ['p052', 'u-c3', 5, 'Gỗ thơm, khắc đẹp', 'Đường khắc laser sắc nét, mùi gỗ dễ chịu.', ['Đúng mô tả'], 19, 'approved', null, 2],
    ['p061', 'u-c2', 5, 'Chuông nhạc hay', 'Mỗi giờ phát nhạc rất êm, quả lắc chạy đều.', ['Đúng mô tả'], 38, 'approved', null, 4],
    ['p066', 'u-c3', 4, 'Báo thức to vừa', 'Đèn nền hơi yếu nhưng đủ dùng.', [], 8, 'approved', null, 0],
    ['p070', 'u-c1', 5, 'Tiện', 'Xem nhiệt độ độ ẩm trong phòng, pin dùng rất lâu.', ['Giao nhanh'], 12, 'approved', null, 2],
    ['p071', 'u-c1', 4, 'Đẹp', 'Đèn LED sáng, có cảm biến vỗ tay khá vui.', [], 6, 'approved', null, 1],
    ['p047', 'u-c1', 5, 'Sang trọng', 'Khung gỗ hoàn thiện kỹ, treo phòng khách rất nổi bật. Nhân viên tư vấn rất nhiệt tình.', ['Đúng mô tả', 'Đóng gói đẹp'], 30, 'approved', STAFF_REPLY('Cảm ơn anh đã lựa chọn TIMEHOUSE cho không gian của mình!', 29), 11],
    // Đánh giá chờ duyệt / bị ẩn để minh họa quy trình
    ['p027', 'u-c2', 5, 'Rất đẹp', 'Mình mới nhận hàng, đeo thử rất vừa tay.', [], 1, 'pending', null, 0],
    ['p044', 'u-c1', 1, 'Spam', 'Vào link xxx để mua rẻ hơn!!!', [], 2, 'hidden', null, 0]
  ];

  window.SEED_REVIEWS = rows.map((r, i) => ({
    id: 'rv' + (i + 1),
    productId: r[0], userId: r[1], userName: NAMES[r[1]],
    rating: r[2], title: r[3], content: r[4], tags: r[5],
    verified: true, createdAt: ago(r[6]), updatedAt: ago(r[6]),
    status: r[7], reply: r[8],
    helpful: Array.from({ length: r[9] }, (_, k) => 'seed-' + k),
    // Bài spam cuối danh sách: bị 3 khách khác báo cáo
    reports: i === rows.length - 1 ? ['u-c2', 'u-c3', 'u-c4'] : []
  }));

  window.SEED_QUESTIONS = [
    { id: 'q1', productId: 'p026', userId: 'u-c1', userName: NAMES['u-c1'], content: 'Mình mua tặng bạn gái, cổ tay 15cm đeo bản 32mm có to quá không ạ?',
      createdAt: ago(25), answer: { byName: 'TIMEHOUSE', content: 'Dạ bản 32mm khá gọn, tay 15cm đeo vừa đẹp ạ.', at: ago(24) } },
    { id: 'q2', productId: 'p050', userId: 'u-c3', userName: NAMES['u-c3'], content: 'Đồng hồ dùng pin gì, bao lâu phải thay?',
      createdAt: ago(9), answer: { byName: 'TIMEHOUSE', content: 'Dạ dùng 1 pin AA, thời gian sử dụng khoảng 12–18 tháng ạ.', at: ago(9) } },
    { id: 'q3', productId: 'p076', userId: 'u-c2', userName: NAMES['u-c2'], content: 'Shop có giao hàng tới Hải Phòng không?',
      createdAt: ago(30), answer: { byName: 'TIMEHOUSE', content: 'Dạ có, shop giao hàng toàn quốc, thời gian giao tiêu chuẩn 3–5 ngày làm việc ạ.', at: ago(29) } },
    { id: 'q4', productId: 'p044', userId: 'u-c3', userName: NAMES['u-c3'], content: 'Có dùng được với iPhone không shop?',
      createdAt: ago(6), answer: { byName: 'TIMEHOUSE', content: 'Dạ Galaxy Fit3 chỉ hỗ trợ điện thoại Android ạ.', at: ago(6) } },
    { id: 'q5', productId: 'p050', userId: 'u-c1', userName: NAMES['u-c1'], content: 'Có bản màu đen không shop?',
      createdAt: ago(2), answer: null }
  ];
})();
