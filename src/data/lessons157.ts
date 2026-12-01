export type LessonGrade = 1 | 2 | 3 | 4 | 5;
export type LessonCategory = 'luyen-chu' | 'ngu-phap' | 'tap-chep';

export interface WritingLesson {
  id: string;
  grade: LessonGrade;
  category: LessonCategory;
  title: string;
  subtitle?: string;
  defaultLetterHeight: 1 | 2;
  defaultGrid: 'oly-4' | 'oly-5';
  defaultMode: 'cau-tu' | 'tho' | 'doan-van';
  lines: string[];
}

export const LESSON_CATEGORY_LABELS: Record<LessonCategory, string> = {
  'luyen-chu': 'Luyện chữ',
  'ngu-phap': 'Ngữ pháp – chính tả',
  'tap-chep': 'Tập chép',
};

export const LESSONS_157: WritingLesson[] = [
  /* =========================================================
     TIẾNG VIỆT LỚP 1 — 33 BÀI (11 Luyện chữ + 9 Ngữ pháp + 13 Tập chép)
  ========================================================= */
  // Luyện chữ (11)
  {
    id: 'l1-lc-01', grade: 1, category: 'luyen-chu', title: 'Chữ a, ă, â',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['a a a a a', 'ă ă ă ă ă', 'â â â â â', 'cá, bà, ăn, cân', 'Bà ăn na.'],
  },
  {
    id: 'l1-lc-02', grade: 1, category: 'luyen-chu', title: 'Chữ b, c, d, đ',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['b b b b b', 'c c c c c', 'd d d d d', 'đ đ đ đ đ', 'ba, cá, da, đá', 'Bé đi đá bóng.'],
  },
  {
    id: 'l1-lc-03', grade: 1, category: 'luyen-chu', title: 'Chữ e, ê, g, h',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['e e e e e', 'ê ê ê ê ê', 'g g g g g', 'h h h h h', 'bé, bế, gà, hoa', 'Bé vẽ hoa hồng.'],
  },
  {
    id: 'l1-lc-04', grade: 1, category: 'luyen-chu', title: 'Chữ i, k, l, m',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['i i i i i', 'k k k k k', 'l l l l l', 'm m m m m', 'bi, kẻ, lá, mẹ', 'Mẹ mua kẹo cho bé.'],
  },
  {
    id: 'l1-lc-05', grade: 1, category: 'luyen-chu', title: 'Chữ n, o, ô, ơ',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['n n n n n', 'o o o o o', 'ô ô ô ô ô', 'ơ ơ ơ ơ ơ', 'na, cò, cô, mơ', 'Cô giáo khen bé.'],
  },
  {
    id: 'l1-lc-06', grade: 1, category: 'luyen-chu', title: 'Chữ p, q, r, s',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['p p p p p', 'q q q q q', 'r r r r r', 's s s s s', 'phố, quà, rổ, sẻ', 'Chú sẻ đậu cành tre.'],
  },
  {
    id: 'l1-lc-07', grade: 1, category: 'luyen-chu', title: 'Chữ t, u, ư, v',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['t t t t t', 'u u u u u', 'ư ư ư ư ư', 'v v v v v', 'tủ, nụ, thư, vở', 'Bé giữ gìn vở sạch.'],
  },
  {
    id: 'l1-lc-08', grade: 1, category: 'luyen-chu', title: 'Chữ x, y',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['x x x x x', 'y y y y y', 'xe, xô, y tá, yêu', 'Bé rất yêu bố mẹ.'],
  },
  {
    id: 'l1-lc-09', grade: 1, category: 'luyen-chu', title: 'Chữ ghép',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['ch, gh, gi, kh', 'ng, ngh, nh, ph', 'qu, th, tr', 'nhà, ghế, phở, tre', 'Nhà bé có ghế gỗ.'],
  },
  {
    id: 'l1-lc-10', grade: 1, category: 'luyen-chu', title: 'Vần an, at, ăn, ăt',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['an an an an', 'at at at at', 'ăn ăn ăn ăn', 'ăt ăt ăt ăt', 'bàn, hát, khăn, mặt', 'Bé hát rất hay.'],
  },
  {
    id: 'l1-lc-11', grade: 1, category: 'luyen-chu', title: 'Vần ong, ông, ung, ưng',
    defaultLetterHeight: 2, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['ong ong ong', 'ông ông ông', 'ung ung ung', 'ưng ưng ưng', 'con ong, bông hoa, khung ảnh, quả trứng'],
  },

  // Ngữ pháp – chính tả Lớp 1 (9)
  {
    id: 'l1-np-01', grade: 1, category: 'ngu-phap', title: 'Bài 1: Bảng chữ cái',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['a ă â b c d đ e ê', 'g h i k l m n o ô ơ', 'p q r s t u ư v x y', 'Em thuộc bảng chữ cái tiếng Việt.'],
  },
  {
    id: 'l1-np-02', grade: 1, category: 'ngu-phap', title: 'Bài 2: Dấu thanh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Thanh ngang, huyền, sắc, hỏi, ngã, nặng.', 'ba, bà, bá, bả, bã, bạ', 'ma, mà, má, mả, mã, mạ', 'Bé đặt đúng dấu thanh trên chữ.'],
  },
  {
    id: 'l1-np-03', grade: 1, category: 'ngu-phap', title: 'Bài 3: Viết c hay k',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['k đứng trước e, ê, i.', 'cá, cổ, cọ, cơm', 'kẻ, kể, kì, kiến', 'Bé kẻ vở bằng thước kẻ.'],
  },
  {
    id: 'l1-np-04', grade: 1, category: 'ngu-phap', title: 'Bài 4: Viết g hay gh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['gh đứng trước e, ê, i.', 'gà, gỗ, gạo, gối', 'ghẹ, ghế, ghi chép', 'Bố kê chiếc ghế gỗ.'],
  },
  {
    id: 'l1-np-05', grade: 1, category: 'ngu-phap', title: 'Bài 5: Viết ng hay ngh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['ngh đứng trước e, ê, i.', 'ngà, ngô, ngủ, ngựa', 'nghe, nghệ, nghĩ ngợi', 'Bé lắng nghe cô giảng bài.'],
  },
  {
    id: 'l1-np-06', grade: 1, category: 'ngu-phap', title: 'Bài 6: Viết hoa',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Viết hoa chữ cái đầu câu và tên riêng.', 'Bé Lan đi học.', 'Bạn Nam chơi đá cầu.', 'Em yêu đất nước Việt Nam.'],
  },
  {
    id: 'l1-np-07', grade: 1, category: 'ngu-phap', title: 'Bài 7: Chữ ghép',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['ch, gh, gi, kh, ng, ngh, nh, ph, qu, th, tr', 'chim sẻ, giỏ hoa, khế ngọt', 'nhà trường, phố cổ, quả na', 'Chú chim hót trên cành tre.'],
  },
  {
    id: 'l1-np-08', grade: 1, category: 'ngu-phap', title: 'Bài 8: Vần',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['an, ăn, ân, on, ôn, ơn', 'anh, ach, inh, ich', 'oa, oe, uê, uy', 'bàn tay, cái khăn, con thuyền', 'con ong, cây thông, quả trứng'],
  },
  {
    id: 'l1-np-09', grade: 1, category: 'ngu-phap', title: 'Bài 9: Dấu chấm, dấu chấm hỏi',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cuối câu kể đặt dấu chấm.', 'Cuối câu hỏi đặt dấu chấm hỏi.', 'Hôm nay trời nắng đẹp.', 'Bạn đã làm bài tập chưa?'],
  },

  // Tập chép Lớp 1 (13)
  {
    id: 'l1-tc-01', grade: 1, category: 'tap-chep', title: 'Công cha như núi Thái Sơn',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Công cha như núi Thái Sơn', 'Nghĩa mẹ như nước trong nguồn chảy ra', 'Một lòng thờ mẹ kính cha', 'Cho tròn chữ hiếu mới là đạo con.'],
  },
  {
    id: 'l1-tc-02', grade: 1, category: 'tap-chep', title: 'Bầu ơi thương lấy bí cùng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Bầu ơi thương lấy bí cùng', 'Tuy rằng khác giống nhưng chung một giàn.', 'Nhiễu điều phủ lấy giá gương', 'Người trong một nước phải thương nhau cùng.'],
  },
  {
    id: 'l1-tc-03', grade: 1, category: 'tap-chep', title: 'Tục ngữ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Có công mài sắt, có ngày nên kim.', 'Học thầy không tày học bạn.', 'Uống nước nhớ nguồn.', 'Ăn quả nhớ kẻ trồng cây.'],
  },
  {
    id: 'l1-tc-04', grade: 1, category: 'tap-chep', title: 'Bé đến trường',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sáng sớm bé dậy thật nhanh.', 'Bé đánh răng, rửa mặt sạch sẽ.', 'Bé khoác cặp sách đến trường.', 'Gặp cô giáo, bé khoanh tay lễ phép chào.'],
  },
  {
    id: 'l1-tc-05', grade: 1, category: 'tap-chep', title: 'Chú mèo nhà bé',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Nhà bé nuôi một chú mèo mướp.', 'Bộ lông chú mềm mượt như nhung.', 'Đôi mắt chú tròn xoe và sáng long lanh.', 'Chú rất chăm chỉ bắt chuột.'],
  },
  {
    id: 'l1-tc-06', grade: 1, category: 'tap-chep', title: 'Ơn thầy',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Muốn sang thì bắc cầu kiều', 'Muốn con hay chữ thì yêu lấy thầy.', 'Cơm cha, áo mẹ, chữ thầy', 'Gắng công mà học có ngày thành danh.'],
  },
  {
    id: 'l1-tc-07', grade: 1, category: 'tap-chep', title: 'Con mèo mà trèo cây cau',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Con mèo mà trèo cây cau', 'Hỏi thăm chú chuột đi đâu vắng nhà.', 'Chú chuột đi chợ đường xa', 'Mua mắm mua muối giỗ cha chú mèo.'],
  },
  {
    id: 'l1-tc-08', grade: 1, category: 'tap-chep', title: 'Tục ngữ về lời ăn tiếng nói',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Lời nói chẳng mất tiền mua', 'Lựa lời mà nói cho vừa lòng nhau.', 'Chim khôn kêu tiếng rảnh rang', 'Người khôn nói tiếng dịu dàng dễ nghe.'],
  },
  {
    id: 'l1-tc-09', grade: 1, category: 'tap-chep', title: 'Bé tưới cây',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chiều mát, bé ra vườn tưới cây.', 'Bé tưới cho khóm hoa hồng trước sân.', 'Những giọt nước long lanh trên lá xanh.', 'Cây cối tươi tốt hẳn lên.'],
  },
  {
    id: 'l1-tc-10', grade: 1, category: 'tap-chep', title: 'Nhà bà',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cuối tuần, bé theo mẹ về thăm bà.', 'Nhà bà có khu vườn rộng nhiều cây ăn quả.', 'Bà hái na, hái ổi cho bé ăn.', 'Bé rất vui mỗi khi được về thăm bà.'],
  },
  {
    id: 'l1-tc-11', grade: 1, category: 'tap-chep', title: 'Chú gà con',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đàn gà con lông vàng óng mượt.', 'Chúng lon ton chạy theo gà mẹ.', 'Gà con kêu chiếp chiếp khắp sân.', 'Bé rắc thóc cho đàn gà ăn.'],
  },
  {
    id: 'l1-tc-12', grade: 1, category: 'tap-chep', title: 'Mùa hè',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mùa hè đến, nắng vàng rực rỡ.', 'Hoa phượng nở đỏ rực cả sân trường.', 'Tiếng ve kêu râm ran trên vòm lá.', 'Các bạn nhỏ háo hức đón kỳ nghỉ hè.'],
  },
  {
    id: 'l1-tc-13', grade: 1, category: 'tap-chep', title: 'Bạn của bé',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Minh là bạn thân cùng bàn với bé.', 'Bạn rất chăm học và hay giúp đỡ mọi người.', 'Giờ ra chơi, chúng em cùng nhau đọc truyện.', 'Tình bạn của chúng em thật đáng quý.'],
  },

  /* =========================================================
     TIẾNG VIỆT LỚP 2 — 34 BÀI (8 Luyện chữ + 13 Ngữ pháp + 13 Tập chép)
  ========================================================= */
  // Luyện chữ (8)
  {
    id: 'l2-lc-01', grade: 2, category: 'luyen-chu', title: 'Chữ hoa A, Ă, Â, B',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['A A A A A', 'Ă Ă Ă Ă Ă', 'Â Â Â Â Â', 'B B B B B', 'Anh em thuận hòa.', 'Bầu trời trong xanh.'],
  },
  {
    id: 'l2-lc-02', grade: 2, category: 'luyen-chu', title: 'Chữ hoa C, D, Đ, E',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['C C C C C', 'D D D D D', 'Đ Đ Đ Đ Đ', 'E E E E E', 'Cây xanh tỏa bóng mát.', 'Em chăm chỉ học bài.'],
  },
  {
    id: 'l2-lc-03', grade: 2, category: 'luyen-chu', title: 'Chữ hoa Ê, G, H, I',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['Ê Ê Ê Ê Ê', 'G G G G G', 'H H H H H', 'I I I I I', 'Gió thu thổi nhẹ nhàng.', 'Hoa sen thơm ngát.'],
  },
  {
    id: 'l2-lc-04', grade: 2, category: 'luyen-chu', title: 'Chữ hoa K, L, M, N',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['K K K K K', 'L L L L L', 'M M M M M', 'N N N N N', 'Kính thầy yêu bạn.', 'Nét chữ nết người.'],
  },
  {
    id: 'l2-lc-05', grade: 2, category: 'luyen-chu', title: 'Chữ hoa O, Ô, Ơ, P',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['O O O O O', 'Ô Ô Ô Ô Ô', 'Ơ Ơ Ơ Ơ Ơ', 'P P P P P', 'Ong chăm chỉ kiếm mật.', 'Phố cổ lung linh đèn.'],
  },
  {
    id: 'l2-lc-06', grade: 2, category: 'luyen-chu', title: 'Chữ hoa Q, R, S, T',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['Q Q Q Q Q', 'R R R R R', 'S S S S S', 'T T T T T', 'Quê hương tươi đẹp.', 'Sông nước mênh mông.'],
  },
  {
    id: 'l2-lc-07', grade: 2, category: 'luyen-chu', title: 'Chữ hoa U, Ư, V, X',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['U U U U U', 'Ư Ư Ư Ư Ư', 'V V V V V', 'X X X X X', 'Uống nước nhớ nguồn.', 'Việt Nam tươi đẹp.'],
  },
  {
    id: 'l2-lc-08', grade: 2, category: 'luyen-chu', title: 'Chữ hoa Y',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['Y Y Y Y Y', 'Yêu Tổ quốc, yêu đồng bào.', 'Yên bình làng quê Việt Nam.'],
  },

  // Ngữ pháp – chính tả Lớp 2 (13)
  {
    id: 'l2-np-01', grade: 2, category: 'ngu-phap', title: 'Bài 1: Từ chỉ sự vật',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Từ chỉ người: bố, mẹ, cô giáo, học sinh.', 'Từ chỉ đồ vật: bàn, ghế, sách, bút chì.', 'Từ chỉ con vật: mèo, chó, gà trống, chim sẻ.', 'Từ chỉ cây cối: cây bàng, hoa phượng, lúa.'],
  },
  {
    id: 'l2-np-02', grade: 2, category: 'ngu-phap', title: 'Bài 2: Từ chỉ hoạt động',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['đọc sách, viết bài, vẽ tranh, ca hát', 'chạy, nhảy, đá bóng, bơi lội', 'quét nhà, tưới cây, nấu cơm', 'Em chăm chỉ học bài mỗi tối.'],
  },
  {
    id: 'l2-np-03', grade: 2, category: 'ngu-phap', title: 'Bài 3: Từ chỉ đặc điểm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['cao, thấp, dài, ngắn, tròn, vuông', 'xanh biếc, đỏ thắm, vàng rực, trắng tinh', 'ngoan ngoãn, chăm chỉ, hiền lành', 'Bông hoa hồng đỏ thắm và thơm ngát.'],
  },
  {
    id: 'l2-np-04', grade: 2, category: 'ngu-phap', title: 'Bài 4: Câu giới thiệu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Em là học sinh lớp Hai.', 'Cô Mai là giáo viên chủ nhiệm của em.', 'Hà Nội là thủ đô của nước Việt Nam.', 'Cây bàng là người bạn thân của sân trường.'],
  },
  {
    id: 'l2-np-05', grade: 2, category: 'ngu-phap', title: 'Bài 5: Câu nêu hoạt động',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mẹ đang nấu bữa tối trong bếp.', 'Đàn chim hót líu lo trên cành cây.', 'Các bạn học sinh đang tập thể dục.', 'Em giúp bà nhặt rau và quét sân.'],
  },
  {
    id: 'l2-np-06', grade: 2, category: 'ngu-phap', title: 'Bài 6: Câu nêu đặc điểm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Bầu trời mùa thu trong xanh và cao vợi.', 'Chú mèo mướp có bộ lông mềm mượt.', 'Đôi bàn tay của mẹ thật ấm áp.', 'Chiếc cặp sách mới rất gọn gàng.'],
  },
  {
    id: 'l2-np-07', grade: 2, category: 'ngu-phap', title: 'Bài 7: Dấu chấm, dấu chấm hỏi, dấu chấm than',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Buổi sáng, mặt trời mọc ở đằng đông.', 'Cậu có thích đọc truyện cổ tích không?', 'Ôi, bông hoa hướng dương đẹp quá!', 'Các em hãy giữ gìn vệ sinh lớp học nhé!'],
  },
  {
    id: 'l2-np-08', grade: 2, category: 'ngu-phap', title: 'Bài 8: Dấu phẩy',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Trong cặp sách có sách, vở, bút và thước.', 'Mùa xuân, hoa đào, hoa mai đua nhau nở.', 'Trên sân trường, các bạn nhảy dây, đá cầu.', 'Em yêu ông bà, bố mẹ và thầy cô.'],
  },
  {
    id: 'l2-np-09', grade: 2, category: 'ngu-phap', title: 'Bài 9: Bảng chữ cái và tên chữ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['a, ă, â, b, c, d, đ, e, ê, g, h, i', 'k, l, m, n, o, ô, ơ, p, q, r, s, t', 'u, ư, v, x, y', 'Sắp xếp tên học sinh theo thứ tự chữ cái.'],
  },
  {
    id: 'l2-np-10', grade: 2, category: 'ngu-phap', title: 'Bài 10: Viết hoa tên riêng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Nguyễn Minh Anh, Trần Gia Bảo, Lê Thu Hà', 'Hà Nội, Đà Nẵng, Huế, Cần Thơ', 'Sông Hồng, núi Ba Vì, vịnh Hạ Long', 'Viết hoa chữ cái đầu mỗi tiếng tạo nên tên riêng.'],
  },
  {
    id: 'l2-np-11', grade: 2, category: 'ngu-phap', title: 'Bài 11: Chính tả: s hay x, ch hay tr',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['sao sáng, dòng sông, mùa xuân, xe đạp', 'chim sẻ, chăm chỉ, mặt trời, tre xanh', 'Sáng sớm, sương long lanh trên lá xanh.', 'Trăng tròn sáng vằng vặc trên bầu trời.'],
  },
  {
    id: 'l2-np-12', grade: 2, category: 'ngu-phap', title: 'Bài 12: Chính tả: ai hay ay, iu hay ưu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['hoa mai, bàn tay, máy bay, cái tai', 'dịu dàng, quả lựu, chú cừu, líu lo', 'Bé rửa tay sạch sẽ trước khi ăn cơm.', 'Cây lựu sau vườn sai trĩu quả.'],
  },
  {
    id: 'l2-np-13', grade: 2, category: 'ngu-phap', title: 'Bài 13: Từ ngữ chỉ tình cảm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['yêu thương, kính trọng, biết ơn, quý mến', 'gắn bó, thân thiết, quan tâm, chia sẻ', 'Em luôn kính trọng và biết ơn thầy cô.', 'Cả gia đình em sống rất hòa thuận, yêu thương nhau.'],
  },

  // Tập chép Lớp 2 (13)
  {
    id: 'l2-tc-01', grade: 2, category: 'tap-chep', title: 'Trâu ơi',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Trâu ơi ta bảo trâu này', 'Trâu ra ngoài ruộng trâu cày với ta.', 'Cấy cày vốn nghiệp nông gia', 'Ta đây trâu đấy ai mà quản công.'],
  },
  {
    id: 'l2-tc-02', grade: 2, category: 'tap-chep', title: 'Anh em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Anh em như thể tay chân', 'Rách lành đùm bọc, dở hay đỡ đần.', 'Khôn ngoan đối đáp người ngoài', 'Gà cùng một mẹ chớ hoài đá nhau.'],
  },
  {
    id: 'l2-tc-03', grade: 2, category: 'tap-chep', title: 'Gia đình em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Gia đình em gồm có bốn người: bố, mẹ, chị và em.', 'Bố em là kỹ sư, mẹ em là giáo viên.', 'Mỗi buổi tối, cả nhà quây quần bên mâm cơm ấm cúng.', 'Em rất yêu quý và tự hào về gia đình mình.'],
  },
  {
    id: 'l2-tc-04', grade: 2, category: 'tap-chep', title: 'Chiếc bút chì của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đầu năm học, mẹ mua cho em một chiếc bút chì mới.', 'Thân bút màu vàng tươi, có cục tẩy hồng xinh xắn.', 'Nhờ chiếc bút chì, em vẽ được nhiều bức tranh đẹp.', 'Em luôn giữ gìn bút cẩn thận trong hộp.'],
  },
  {
    id: 'l2-tc-05', grade: 2, category: 'tap-chep', title: 'Chú chó Mực',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Nhà em nuôi một chú chó lông đen tuyền tên là Mực.', 'Mực rất thông minh và trung thành.', 'Mỗi khi em đi học về, Mực chạy ra vẫy đuôi mừng rối rít.', 'Cả nhà em ai cũng quý chú chó Mực.'],
  },
  {
    id: 'l2-tc-06', grade: 2, category: 'tap-chep', title: 'Rủ nhau',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Rủ nhau xem cảnh Kiếm Hồ', 'Xem cầu Thê Húc, xem chùa Ngọc Sơn.', 'Đài Nghiên, Tháp Bút chưa mòn', 'Hỏi ai gây dựng nên non nước này?'],
  },
  {
    id: 'l2-tc-07', grade: 2, category: 'tap-chep', title: 'Cày đồng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cày đồng đang buổi ban trưa', 'Mồ hôi thánh thót như mưa ruộng cày.', 'Ai ơi bưng bát cơm đầy', 'Dẻo thơm một hạt, đắng cay muôn phần.'],
  },
  {
    id: 'l2-tc-08', grade: 2, category: 'tap-chep', title: 'Tục ngữ về thời tiết',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đêm tháng năm chưa nằm đã sáng', 'Ngày tháng mười chưa cười đã tối.', 'Mau sao thì nắng, vắng sao thì mưa.', 'Chuồn chuồn bay thấp thì mưa, bay cao thì nắng.'],
  },
  {
    id: 'l2-tc-09', grade: 2, category: 'tap-chep', title: 'Ông em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ông nội em năm nay đã ngoài bảy mươi tuổi.', 'Mái tóc ông bạc trắng như mây.', 'Sáng nào ông cũng dậy sớm tập thể dục và chăm sóc vườn cây.', 'Ông thường kể cho em nghe nhiều câu chuyện hay.'],
  },
  {
    id: 'l2-tc-10', grade: 2, category: 'tap-chep', title: 'Con gà trống',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chú gà trống nhà em có bộ lông sặc sỡ.', 'Chiếc mào đỏ rực như một bông hoa mào gà.', 'Sáng sớm, chú cất tiếng gáy vang gọi mọi người thức dậy.', 'Chú gà trống như chiếc đồng hồ báo thức của cả nhà.'],
  },
  {
    id: 'l2-tc-11', grade: 2, category: 'tap-chep', title: 'Cây bàng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Giữa sân trường có một cây bàng cổ thụ.', 'Mùa hè, tán lá bàng xòe rộng như chiếc ô xanh khổng lồ.', 'Dưới gốc bàng, chúng em thường ngồi đọc sách và trò chuyện.', 'Cây bàng gắn bó với biết bao kỷ niệm tuổi thơ.'],
  },
  {
    id: 'l2-tc-12', grade: 2, category: 'tap-chep', title: 'Ngày đầu đi học',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sáng mùa thu trong xanh, mẹ dắt tay em đến trường.', 'Sân trường rộn rã tiếng cười nói và rực rỡ cờ hoa.', 'Cô giáo mỉm cười hiền hậu đón chúng em vào lớp.', 'Em nhớ mãi niềm vui của ngày đầu tiên đi học.'],
  },
  {
    id: 'l2-tc-13', grade: 2, category: 'tap-chep', title: 'Chiếc cặp của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chiếc cặp sách của em có màu xanh dương rất đẹp.', 'Cặp có hai ngăn lớn để đựng sách vở và hộp bút.', 'Quai đeo êm ái giúp em mang đi học thật nhẹ nhàng.', 'Em luôn sắp xếp sách vở gọn gàng mỗi tối.'],
  },

  /* =========================================================
     TIẾNG VIỆT LỚP 3 — 33 BÀI (9 Luyện chữ + 11 Ngữ pháp + 13 Tập chép)
  ========================================================= */
  // Luyện chữ (9)
  {
    id: 'l3-lc-01', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa A, Ă, Â',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['A Ă Â A Ă Â', 'An Giang, Âu Lạc', 'Anh em thuận hòa là nhà có phúc.'],
  },
  {
    id: 'l3-lc-02', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa B, C',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['B C B C B C', 'Bắc Ninh, Cần Thơ', 'Biển bạc rừng vàng quê hương ta.'],
  },
  {
    id: 'l3-lc-03', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa Đ, D',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['Đ D Đ D Đ D', 'Đà Nẵng, Đồng Tháp', 'Đi một ngày đàng, học một sàng khôn.'],
  },
  {
    id: 'l3-lc-04', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa G, H',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['G H G H G H', 'Gia Lai, Hà Nội', 'Gần mực thì đen, gần đèn thì rạng.'],
  },
  {
    id: 'l3-lc-05', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa K, L',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['K L K L K L', 'Kiên Giang, Lạng Sơn', 'Kiến tha lâu cũng đầy tổ.'],
  },
  {
    id: 'l3-lc-06', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa M, N',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['M N M N M N', 'Mỹ Tho, Nam Định', 'Một cây làm chẳng nên non.'],
  },
  {
    id: 'l3-lc-07', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa Q, R',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['Q R Q R Q R', 'Quảng Ninh, Rạch Giá', 'Quê hương là chùm khế ngọt.'],
  },
  {
    id: 'l3-lc-08', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa S, T',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['S T S T S T', 'Sơn La, Thái Bình', 'Sông sâu tĩnh lặng, lúa chín cúi đầu.'],
  },
  {
    id: 'l3-lc-09', grade: 3, category: 'luyen-chu', title: 'Ôn chữ hoa V, X, Y',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'cau-tu',
    lines: ['V X Y V X Y', 'Vĩnh Long, Yên Bái', 'Việt Nam đất nước anh hùng.'],
  },

  // Ngữ pháp – chính tả Lớp 3 (11)
  {
    id: 'l3-np-01', grade: 3, category: 'ngu-phap', title: 'Bài 1: Từ có nghĩa giống nhau',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['chăm chỉ - siêng năng - cần cù', 'xinh đẹp - tươi đẹp - mĩ lệ', 'dũng cảm - can đảm - gan dạ', 'Quê hương em ngày càng tươi đẹp.'],
  },
  {
    id: 'l3-np-02', grade: 3, category: 'ngu-phap', title: 'Bài 2: Từ có nghĩa trái ngược',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['cao - thấp, dài - ngắn, lớn - bé', 'chăm chỉ - lười biếng, sáng - tối', 'Thất bại là mẹ thành công.', 'Lá lành đùm lá rách.'],
  },
  {
    id: 'l3-np-03', grade: 3, category: 'ngu-phap', title: 'Bài 3: So sánh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mặt trăng tròn như chiếc đĩa bạc.', 'Dòng sông uốn lượn như dải lụa mềm.', 'Tiếng suối trong như tiếng hát xa.', 'Trẻ em như búp trên cành.'],
  },
  {
    id: 'l3-np-04', grade: 3, category: 'ngu-phap', title: 'Bài 4: Câu kể, câu hỏi, câu cảm, câu khiến',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mùa xuân mang theo ngàn hoa nở rộ.', 'Chiều nay cậu có đi đá bóng không?', 'Chao ôi, bầu trời hôm nay trong xanh quá!', 'Các em hãy giữ trật tự trong lớp học nhé!'],
  },
  {
    id: 'l3-np-05', grade: 3, category: 'ngu-phap', title: 'Bài 5: Dấu hai chấm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cô giáo dặn: "Các em nhớ ôn bài kỹ nhé!"', 'Vườn nhà bà có nhiều loài hoa: hồng, cúc, lan, huệ.', 'Bác Hồ dạy: Học tập tốt, lao động tốt.'],
  },
  {
    id: 'l3-np-06', grade: 3, category: 'ngu-phap', title: 'Bài 6: Dấu ngoặc kép',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mẹ bảo em: "Con hãy cố gắng học chăm nhé!"', 'Chúng em rất thích đọc truyện "Dế Mèn phiêu lưu ký".', 'Bác Hồ nói: "Non sông Việt Nam có trở nên tươi đẹp hay không..."'],
  },
  {
    id: 'l3-np-07', grade: 3, category: 'ngu-phap', title: 'Bài 7: Ôn tập: từ chỉ sự vật, hoạt động, đặc điểm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sự vật: ngôi trường, quyển sách, dòng sông.', 'Hoạt động: giảng bài, học tập, trồng cây.', 'Đặc điểm: rực rỡ, dịu dàng, thông minh.', 'Ngôi trường khang trang rộn rã tiếng cười.'],
  },
  {
    id: 'l3-np-08', grade: 3, category: 'ngu-phap', title: 'Bài 8: Dấu chấm than',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ôi, cánh đồng lúa chín vàng đẹp làm sao!', 'Hãy cùng nhau bảo vệ môi trường xanh sạch đẹp!', 'Tuyệt vời quá, lớp mình đã đạt giải Nhất!'],
  },
  {
    id: 'l3-np-09', grade: 3, category: 'ngu-phap', title: 'Bài 9: Dấu gạch ngang',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['- Cháu chào ông ạ!', '- Ông chào cháu, cháu đi học về rồi đấy à?', 'Các mùa trong năm: - Mùa xuân - Mùa hạ - Mùa thu - Mùa đông.'],
  },
  {
    id: 'l3-np-10', grade: 3, category: 'ngu-phap', title: 'Bài 10: Dấu phẩy',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Buổi sáng, sương sớm còn đọng trên lá cỏ.', 'Nhờ chăm chỉ luyện tập, chữ viết của em ngày càng đẹp.', 'Trên cành cao, chim họa mi, chim sơn ca đua nhau hót.'],
  },
  {
    id: 'l3-np-11', grade: 3, category: 'ngu-phap', title: 'Bài 11: Từ ngữ chỉ âm thanh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['róc rách, rì rào, líu lo, tí tách', 'râm ran, vi vu, vang vọng, giòn giã', 'Suối chảy róc rách qua khe đá.', 'Tiếng trống trường vang lên giòn giã.'],
  },

  // Tập chép Lớp 3 (13)
  {
    id: 'l3-tc-01', grade: 3, category: 'tap-chep', title: 'Cảnh khuya',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tiếng suối trong như tiếng hát xa,', 'Trăng lồng cổ thụ bóng lồng hoa.', 'Cảnh khuya như vẽ người chưa ngủ,', 'Chưa ngủ vì lo nỗi nước nhà.'],
  },
  {
    id: 'l3-tc-02', grade: 3, category: 'tap-chep', title: 'Con cò',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Con cò bay lả bay la', 'Bay từ cửa phủ bay ra cánh đồng.', 'Tình tính tang, tang tính tình', 'Ơi bạn rằng, ơi bạn ơi!'],
  },
  {
    id: 'l3-tc-03', grade: 3, category: 'tap-chep', title: 'Ngôi trường của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ngôi trường của em nằm giữa khu dân cư yên tĩnh.', 'Sân trường rộng rãi, rợp bóng phượng vĩ và bằng lăng.', 'Các phòng học đều thoáng mát, sáng sủa và sạch đẹp.', 'Mỗi ngày đến trường với em là một ngày thật vui.'],
  },
  {
    id: 'l3-tc-04', grade: 3, category: 'tap-chep', title: 'Bác hàng xóm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Bác Hùng hàng xóm nhà em là người rất tốt bụng.', 'Bác luôn sẵn lòng giúp đỡ mọi người trong khu phố.', 'Mỗi khi vườn nhà bác có quả chín, bác lại mang biếu cả nhà em.', 'Tình làng nghĩa xóm thật ấm áp biết bao.'],
  },
  {
    id: 'l3-tc-05', grade: 3, category: 'tap-chep', title: 'Buổi sáng ở quê',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Buổi sáng ở quê thật trong lành và yên bình.', 'Tiếng gà gáy vang lên đánh thức cả xóm nhỏ.', 'Ánh nắng ban mai dịu nhẹ trải khắp cánh đồng lúa xanh.', 'Mọi người bắt đầu một ngày lao động hăng say.'],
  },
  {
    id: 'l3-tc-06', grade: 3, category: 'tap-chep', title: 'Bao giờ cho đến tháng Mười',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Bao giờ cho đến tháng Mười', 'Thổi nồi cơm mới mà cười với nhau.', 'Lúa vàng trĩu hạt đầy đồng', 'Bõ công chăm bón sớm hôm nhọc nhằn.'],
  },
  {
    id: 'l3-tc-07', grade: 3, category: 'tap-chep', title: 'Đường vô xứ Nghệ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đường vô xứ Nghệ quanh quanh', 'Non xanh nước biếc như tranh họa đồ.', 'Ai vô xứ Nghệ thì vô', 'Quê hương chan chứa bao lời yêu thương.'],
  },
  {
    id: 'l3-tc-08', grade: 3, category: 'tap-chep', title: 'Tục ngữ về học tập',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Học ăn, học nói, học gói, học mở.', 'Đi một ngày đàng, học một sàng khôn.', 'Không thầy đố mày làm nên.', 'Học đi đôi với hành.'],
  },
  {
    id: 'l3-tc-09', grade: 3, category: 'tap-chep', title: 'Đêm trung thu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đêm rằm tháng Tám, trăng tròn và sáng vằng vặc.', 'Trẻ em cầm đèn ông sao rước đèn khắp ngõ xóm.', 'Tiếng trống múa lân rộn rã hòa cùng tiếng cười vui.', 'Cả nhà cùng phá cỗ trông trăng thật đầm ấm.'],
  },
  {
    id: 'l3-tc-10', grade: 3, category: 'tap-chep', title: 'Chú bé chăn trâu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chiều về, gió đồng thổi mát rượi.', 'Chú bé ngồi trên lưng trâu thổi sáo vi vu.', 'Đàn trâu thong thả gặm cỏ ven triền đê.', 'Khung cảnh làng quê hiện lên thật thanh bình.'],
  },
  {
    id: 'l3-tc-11', grade: 3, category: 'tap-chep', title: 'Mẹ em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mẹ là người luôn yêu thương và chăm sóc em từng ngày.', 'Bàn tay mẹ dịu dàng dạy em viết những nét chữ đầu tiên.', 'Dù bận rộn công việc, mẹ vẫn dành thời gian trò chuyện cùng em.', 'Em hứa sẽ chăm ngoan học giỏi để mẹ luôn vui lòng.'],
  },
  {
    id: 'l3-tc-12', grade: 3, category: 'tap-chep', title: 'Con đường đến trường',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Con đường từ nhà em đến trường rợp bóng cây xanh.', 'Hai bên đường, những khóm hoa mười giờ nở rực rỡ.', 'Sáng nào chúng em cũng ríu rít đi học cùng nhau.', 'Con đường quen thuộc lưu giữ bao kỷ niệm đẹp.'],
  },
  {
    id: 'l3-tc-13', grade: 3, category: 'tap-chep', title: 'Ngày Tết',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mùa xuân về, hoa đào miền Bắc, hoa mai miền Nam nở rộ.', 'Cả nhà em cùng nhau gói bánh chưng và dọn dẹp nhà cửa.', 'Sáng mồng Một, em mặc áo mới đi chúc Tết ông bà.', 'Ngày Tết thật vui và tràn ngập yêu thương.'],
  },

  /* =========================================================
     TIẾNG VIỆT LỚP 4 — 29 BÀI (14 Ngữ pháp + 15 Tập chép)
  ========================================================= */
  // Ngữ pháp – chính tả Lớp 4 (14)
  {
    id: 'l4-np-01', grade: 4, category: 'ngu-phap', title: 'Bài 1: Danh từ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Danh từ là từ chỉ sự vật: người, vật, hiện tượng, khái niệm.', 'thầy giáo, quyển vở, cơn mưa, niềm vui', 'Mùa thu mang đến hương cốm mới thơm lừng.'],
  },
  {
    id: 'l4-np-02', grade: 4, category: 'ngu-phap', title: 'Bài 2: Danh từ chung, danh từ riêng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Danh từ chung: dòng sông, ngọn núi, thành phố.', 'Danh từ riêng: sông Cửu Long, núi Phan-xi-păng, Đà Lạt.', 'Danh từ riêng luôn phải viết hoa.'],
  },
  {
    id: 'l4-np-03', grade: 4, category: 'ngu-phap', title: 'Bài 3: Động từ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Động từ chỉ hoạt động, trạng thái của sự vật.', 'học tập, lao động, bay lượn, suy nghĩ, yêu thương', 'Bác nông dân đang gặt lúa trên cánh đồng vàng.'],
  },
  {
    id: 'l4-np-04', grade: 4, category: 'ngu-phap', title: 'Bài 4: Tính từ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tính từ miêu tả đặc điểm, tính chất của sự vật.', 'xanh ngắt, dịu êm, chăm chỉ, kiên trì, rực rỡ', 'Những tia nắng ban mai ấm áp và dịu dàng.'],
  },
  {
    id: 'l4-np-05', grade: 4, category: 'ngu-phap', title: 'Bài 5: Chủ ngữ và vị ngữ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Câu có hai thành phần chính là chủ ngữ và vị ngữ.', 'Đàn chim én / chao liệng trên bầu trời mùa xuân.', 'Những bông hoa sen / tỏa hương thơm ngát khắp đầm.'],
  },
  {
    id: 'l4-np-06', grade: 4, category: 'ngu-phap', title: 'Bài 6: Trạng ngữ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Trạng ngữ bổ sung thông tin về thời gian, nơi chốn, nguyên nhân.', 'Mùa xuân đến, cây cối đâm chồi nảy lộc.', 'Trên cánh đồng, đàn cò trắng sải cánh bay lượn.'],
  },
  {
    id: 'l4-np-07', grade: 4, category: 'ngu-phap', title: 'Bài 7: Nhân hóa',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ông mặt trời thức dậy tỏa nắng ấm xuống trần gian.', 'Chị gió nhẹ nhàng ru hàng tre ngủ.', 'Những giọt sương mai tinh nghịch đùa vui trên lá.'],
  },
  {
    id: 'l4-np-08', grade: 4, category: 'ngu-phap', title: 'Bài 8: Dấu gạch ngang',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Dấu gạch ngang đánh dấu lời nói trực tiếp, phần chú thích hoặc liệt kê.', 'Hà Nội - thủ đô ngàn năm văn hiến - rất giàu truyền thống.', '- Cháu chúc bà luôn mạnh khỏe ạ!'],
  },
  {
    id: 'l4-np-09', grade: 4, category: 'ngu-phap', title: 'Bài 9: Câu và thành phần chính của câu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mỗi câu diễn đạt một ý trọn vẹn và có đủ chủ ngữ, vị ngữ.', 'Tiếng trống trường / báo hiệu giờ vào lớp.', 'Cả lớp em / hăng hái tham gia trồng cây xanh.'],
  },
  {
    id: 'l4-np-10', grade: 4, category: 'ngu-phap', title: 'Bài 10: Trạng ngữ chỉ mục đích, phương tiện',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Để chữ viết ngày càng đẹp, em chăm chỉ luyện tập mỗi ngày.', 'Bằng đôi bàn tay khéo léo, nghệ nhân tạo nên những chiếc bình gốm tinh xảo.'],
  },
  {
    id: 'l4-np-11', grade: 4, category: 'ngu-phap', title: 'Bài 11: Dấu ngoặc đơn',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Dấu ngoặc đơn dùng để đánh dấu phần chú thích.', 'Vịnh Hạ Long (Quảng Ninh) là di sản thiên nhiên thế giới.', 'Truyện Dế Mèn phiêu lưu ký (Tô Hoài) rất hấp dẫn.'],
  },
  {
    id: 'l4-np-12', grade: 4, category: 'ngu-phap', title: 'Bài 12: Viết hoa tên cơ quan, tổ chức',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Trường Tiểu học Chu Văn An', 'Đội Thiếu niên Tiền phong Hồ Chí Minh', 'Bộ Giáo dục và Đào tạo'],
  },
  {
    id: 'l4-np-13', grade: 4, category: 'ngu-phap', title: 'Bài 13: Tên người, tên địa lí nước ngoài',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Lép Tôn-xtôi, Ê-đi-xơn, An-đéc-xen', 'Pa-ri, Luân Đôn, Tô-ky-ô, Hi-ma-lay-a', 'Viết hoa chữ cái đầu mỗi bộ phận và dùng gạch nối giữa các tiếng.'],
  },
  {
    id: 'l4-np-14', grade: 4, category: 'ngu-phap', title: 'Bài 14: Biện pháp so sánh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Công cha như núi ngất trời,', 'Nghĩa mẹ như nước ở ngoài Biển Đông.', 'Cánh diều no gió như vầng trăng khuyết trôi giữa trời xanh.'],
  },

  // Tập chép Lớp 4 (15)
  {
    id: 'l4-tc-01', grade: 4, category: 'tap-chep', title: 'Hạt gạo',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Hạt gạo làng ta', 'Có vị phù sa của sông Kinh Thầy', 'Có hương sen thơm trong hồ nước đầy', 'Có lời mẹ hát ngọt bùi đắng cay.'],
  },
  {
    id: 'l4-tc-02', grade: 4, category: 'tap-chep', title: 'Học hành',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ngọc không mài không thành đồ quý,', 'Người không học không biết lẽ phải.', 'Chăm chỉ rèn luyện từ tuổi nhỏ', 'Mai sau góp sức xây dựng quê hương.'],
  },
  {
    id: 'l4-tc-03', grade: 4, category: 'tap-chep', title: 'Cây phượng sân trường',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sân trường em có hàng phượng vĩ lâu năm.', 'Tháng Năm về, từng chùm hoa phượng nở đỏ rực cả góc trời.', 'Dưới tán phượng, chúng em lưu lại bao kỷ niệm hồn nhiên.', 'Hoa phượng chính là loài hoa của tuổi học trò.'],
  },
  {
    id: 'l4-tc-04', grade: 4, category: 'tap-chep', title: 'Chiếc cặp sách',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chiếc cặp sách là người bạn đồng hành thân thiết của em.', 'Mỗi sáng, chiếc cặp cùng em tung tăng đến lớp.', 'Bên trong cặp luôn gọn gàng những quyển vở sạch chữ đẹp.', 'Em rất nâng niu và giữ gìn người bạn nhỏ này.'],
  },
  {
    id: 'l4-tc-05', grade: 4, category: 'tap-chep', title: 'Con mèo tam thể',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chú mèo tam thể nhà em có ba màu lông trắng, vàng và đen.', 'Ban ngày, chú thích cuộn tròn sưởi nắng ngoài hiên.', 'Khi đêm xuống, đôi mắt chú sáng rực canh giữ từng góc nhà.', 'Chú mèo vừa đáng yêu vừa rất có ích.'],
  },
  {
    id: 'l4-tc-06', grade: 4, category: 'tap-chep', title: 'Quê hương',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Quê hương là chùm khế ngọt', 'Cho con trèo hái mỗi ngày.', 'Quê hương là đường đi học', 'Con về rợp bướm vàng bay.'],
  },
  {
    id: 'l4-tc-07', grade: 4, category: 'tap-chep', title: 'Nhiễu điều phủ lấy giá gương',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Nhiễu điều phủ lấy giá gương', 'Người trong một nước phải thương nhau cùng.', 'Một con ngựa đau cả tàu bỏ cỏ.', 'Đoàn kết là sức mạnh của dân tộc Việt Nam.'],
  },
  {
    id: 'l4-tc-08', grade: 4, category: 'tap-chep', title: 'Cây bàng mùa đông',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mùa đông đến, những chiếc lá bàng chuyển sang màu đỏ thẫm.', 'Từng cơn gió lạnh thổi qua làm lá rơi lả tả khắp sân.', 'Cây bàng trơ trụi cành khẳng khiu nhưng vẫn âm thầm ủ mầm nhựa sống.', 'Chờ xuân sang, những búp non xanh biếc lại bừng nở.'],
  },
  {
    id: 'l4-tc-09', grade: 4, category: 'tap-chep', title: 'Chú gà trống',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Chú gà trống oai vệ bước đi giữa sân gạch.', 'Bộ lông cổ óng ánh sắc vàng cam dưới ánh nắng sớm.', 'Tiếng gáy vang dội của chú báo hiệu một ngày mới bắt đầu.', 'Ai cũng khen chú gà trống vừa đẹp vừa chăm chỉ.'],
  },
  {
    id: 'l4-tc-10', grade: 4, category: 'tap-chep', title: 'Chiếc đồng hồ báo thức',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Trên bàn học của em có một chiếc đồng hồ báo thức nhỏ xinh.', 'Kim giờ, kim phút, kim giây miệt mài chạy đều đặn suốt ngày đêm.', 'Đúng sáu giờ sáng, tiếng chuông reo vang gọi em thức dậy.', 'Nhờ có đồng hồ, em luôn đi học đúng giờ.'],
  },
  {
    id: 'l4-tc-11', grade: 4, category: 'tap-chep', title: 'Cô giáo của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cô giáo em có giọng nói trầm ấm và ánh mắt dịu hiền.', 'Cô kiên nhẫn hướng dẫn chúng em từng bài toán, từng nét chữ.', 'Mỗi lời động viên của cô tiếp thêm cho em sự tự tin.', 'Em luôn ghi nhớ công ơn dạy dỗ của cô.'],
  },
  {
    id: 'l4-tc-12', grade: 4, category: 'tap-chep', title: 'Giờ ra chơi',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tiếng trống báo giờ ra chơi vang lên giòn giã.', 'Sân trường bỗng chốc trở nên sôi động và náo nhiệt.', 'Nhóm bạn nữ chơi nhảy dây, nhóm bạn nam đá cầu thật vui.', 'Giờ ra chơi giúp chúng em thêm sảng khoái trước tiết học mới.'],
  },
  {
    id: 'l4-tc-13', grade: 4, category: 'tap-chep', title: 'Vườn rau của bà',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sau nhà bà có một khu vườn rau xanh mướt.', 'Những luống cải, luống mồng tơi được bà chăm sóc thẳng tắp.', 'Sáng sớm, sương đọng long lanh trên từng kẽ lá.', 'Nhờ vườn rau của bà, bữa cơm gia đình luôn tươi ngon.'],
  },
  {
    id: 'l4-tc-14', grade: 4, category: 'tap-chep', title: 'Bức thư gửi bạn',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Hà Nội, ngày 15 tháng 10 năm 2026', 'Lan thân mến! Dạo này cậu học tập thế nào rồi?', 'Lớp tớ vừa phát động phong trào giữ vở sạch, viết chữ đẹp.', 'Chúc cậu luôn mạnh khỏe và học giỏi nhé!'],
  },
  {
    id: 'l4-tc-15', grade: 4, category: 'tap-chep', title: 'Ước mơ của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Từ nhỏ, em đã ước mơ lớn lên trở thành một cô giáo.', 'Em muốn mang con chữ và tri thức đến với các em nhỏ vùng cao.', 'Để thực hiện ước mơ ấy, em luôn chăm chỉ học tập mỗi ngày.', 'Ước mơ đẹp giúp em có thêm động lực cố gắng.'],
  },

  /* =========================================================
     TIẾNG VIỆT LỚP 5 — 28 BÀI (13 Ngữ pháp + 15 Tập chép)
  ========================================================= */
  // Ngữ pháp – chính tả Lớp 5 (13)
  {
    id: 'l5-np-01', grade: 5, category: 'ngu-phap', title: 'Bài 1: Từ đồng nghĩa',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Từ đồng nghĩa là những từ có nghĩa giống nhau hoặc gần giống nhau.', 'non sông - giang sơn - đất nước - Tổ quốc', 'bao la - mênh mông - bát ngát - thênh thang'],
  },
  {
    id: 'l5-np-02', grade: 5, category: 'ngu-phap', title: 'Bài 2: Từ đa nghĩa',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Từ đa nghĩa gồm một nghĩa gốc và một hay nhiều nghĩa chuyển.', 'mắt người (nghĩa gốc) - mắt na, mắt lưới (nghĩa chuyển)', 'chân bàn, chân núi, mũi thuyền, cổ chai'],
  },
  {
    id: 'l5-np-03', grade: 5, category: 'ngu-phap', title: 'Bài 3: Đại từ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đại từ dùng để xưng hô hoặc thay thế cho danh từ, động từ, tính từ.', 'tôi, chúng tôi, bạn, họ, ấy, thế, vậy', 'Lan rất chăm học, bạn ấy luôn đạt điểm cao.'],
  },
  {
    id: 'l5-np-04', grade: 5, category: 'ngu-phap', title: 'Bài 4: Kết từ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Kết từ nối các từ ngữ hoặc các câu nhằm thể hiện mối quan hệ.', 'và, với, hay, hoặc, nhưng, mà, vì, nên, nếu, thì', 'Vì trời mưa to nên đường phố trở nên mát mẻ hơn.'],
  },
  {
    id: 'l5-np-05', grade: 5, category: 'ngu-phap', title: 'Bài 5: Câu ghép',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Câu ghép do nhiều vế câu ghép lại, mỗi vế có đủ chủ ngữ và vị ngữ.', 'Mặt trời lên, sương mù tan dần trên đỉnh núi.', 'Gió thổi mạnh và những tán cây nghiêng ngả.'],
  },
  {
    id: 'l5-np-06', grade: 5, category: 'ngu-phap', title: 'Bài 6: Liên kết câu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Các câu trong đoạn văn liên kết bằng cách lặp từ, thay thế từ hoặc dùng từ nối.', 'Dòng sông quê em hiền hòa uốn lượn. Nó đã gắn bó với tuổi thơ em.'],
  },
  {
    id: 'l5-np-07', grade: 5, category: 'ngu-phap', title: 'Bài 7: Điệp từ, điệp ngữ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín.', 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.'],
  },
  {
    id: 'l5-np-08', grade: 5, category: 'ngu-phap', title: 'Bài 8: Từ trái nghĩa',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Đoàn kết thì sống, chia rẽ thì chết.', 'Áo rách khéo vá hơn lành vụng may.', 'Chết vinh còn hơn sống nhục.'],
  },
  {
    id: 'l5-np-09', grade: 5, category: 'ngu-phap', title: 'Bài 9: Câu đơn và câu ghép',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Câu đơn: Em rất yêu quý ngôi trường tiểu học của mình.', 'Câu ghép: Trống trường vừa điểm, các bạn học sinh nhanh chóng vào lớp.'],
  },
  {
    id: 'l5-np-10', grade: 5, category: 'ngu-phap', title: 'Bài 10: Nối các vế câu ghép',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tuy nhà xa trường nhưng bạn Nam không bao giờ đi học muộn.', 'Không những học giỏi mà bạn Hoa còn hát rất hay.'],
  },
  {
    id: 'l5-np-11', grade: 5, category: 'ngu-phap', title: 'Bài 11: Dấu gạch ngang (ôn tập)',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sông Hồng - con sông nặng phù sa - bồi đắp cho đồng bằng Bắc Bộ.', 'Chuyến tàu Hà Nội - Thành phố Hồ Chí Minh khởi hành lúc sáu giờ.'],
  },
  {
    id: 'l5-np-12', grade: 5, category: 'ngu-phap', title: 'Bài 12: Viết hoa tên cơ quan, tổ chức, danh hiệu',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Hội Liên hiệp Phụ nữ Việt Nam', 'Nhà giáo Nhân dân, Nghệ sĩ Ưu tú', 'Anh hùng Lực lượng vũ trang nhân dân'],
  },
  {
    id: 'l5-np-13', grade: 5, category: 'ngu-phap', title: 'Bài 13: Biện pháp nhân hóa, so sánh (ôn tập)',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Rừng đước dựng lên cao ngất như hai dãy trường thành vô tận.', 'Hàng dừa nghiêng mình soi bóng xuống dòng kênh xanh biếc.'],
  },

  // Tập chép Lớp 5 (15)
  {
    id: 'l5-tc-01', grade: 5, category: 'tap-chep', title: 'Thư gửi các học sinh',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Non sông Việt Nam có trở nên tươi đẹp hay không,', 'dân tộc Việt Nam có bước tới đài vinh quang để sánh vai', 'với các cường quốc năm châu được hay không,', 'chính là nhờ một phần lớn ở công học tập của các em.'],
  },
  {
    id: 'l5-tc-02', grade: 5, category: 'tap-chep', title: 'Tháp Mười đẹp nhất bông sen',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tháp Mười đẹp nhất bông sen', 'Việt Nam đẹp nhất có tên Bác Hồ.', 'Trong đầm gì đẹp bằng sen', 'Lá xanh bông trắng lại chen nhị vàng.'],
  },
  {
    id: 'l5-tc-03', grade: 5, category: 'tap-chep', title: 'Cánh đồng lúa quê em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Cánh đồng lúa quê em trải rộng mênh mông tới tận chân trời.', 'Mùa gặt đến, sóng lúa vàng óng dập dờn theo làn gió nhẹ.', 'Hương lúa chín thơm nồng nàn lan tỏa khắp làng quê.', 'Niềm vui được mùa hiện rõ trên gương mặt các bác nông dân.'],
  },
  {
    id: 'l5-tc-04', grade: 5, category: 'tap-chep', title: 'Mẹ của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Dáng mẹ tảo tần sớm hôm vì tương lai của các con.', 'Ánh mắt mẹ luôn chứa đựng sự bao dung và yêu thương vô bờ.', 'Mỗi thành công nhỏ của em đều có bóng dáng sự hy sinh của mẹ.', 'Em nguyện luôn ngoan ngoãn, học giỏi để đền đáp công ơn mẹ.'],
  },
  {
    id: 'l5-tc-05', grade: 5, category: 'tap-chep', title: 'Cơn mưa mùa hạ',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mây đen kéo đến ùn ùn báo hiệu cơn mưa rào mùa hạ.', 'Những hạt mưa rơi lộp độp rồi ào ào gội rửa bụi bặm phố phường.', 'Sau cơn mưa, bầu trời quang đãng, cây cối xanh tươi mơn mởn.', 'Không khí trở nên dịu mát và trong lành biết bao.'],
  },
  {
    id: 'l5-tc-06', grade: 5, category: 'tap-chep', title: 'Thương người như thể thương thân',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Thương người như thể thương thân', 'Lá lành đùm lá rách, chia sẻ lúc khó khăn.', 'Một miếng khi đói bằng một gói khi no.', 'Lòng nhân ái làm nên vẻ đẹp cao quý của con người Việt Nam.'],
  },
  {
    id: 'l5-tc-07', grade: 5, category: 'tap-chep', title: 'Tình làng nghĩa xóm',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Bán anh em xa, mua láng giềng gần.', 'Ở quê em, bà con lối xóm luôn gắn bó, tắt lửa tối đèn có nhau.', 'Mỗi dịp lễ Tết, mọi người lại sang chúc tụng và hỏi thăm sức khỏe.', 'Tình làng nghĩa xóm bền chặt khiến cuộc sống thêm ấm áp.'],
  },
  {
    id: 'l5-tc-08', grade: 5, category: 'tap-chep', title: 'Dòng sông quê em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Dòng sông quê em hiền hòa uốn quanh những bãi bồi xanh mướt.', 'Buổi chiều, mặt sông lấp lánh ánh hoàng hôn đỏ rực.', 'Những con thuyền nhỏ nhẹ nhàng lướt sóng trở về bến.', 'Dòng sông là nguồn sữa ngọt bồi đắp cho cả vùng quê.'],
  },
  {
    id: 'l5-tc-09', grade: 5, category: 'tap-chep', title: 'Ông nội của em',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Ông nội em từng là người lính đi qua những năm tháng gian khổ.', 'Dù tuổi đã cao, ông vẫn giữ tác phong nhanh nhẹn và sống rất mẫu mực.', 'Ông dạy em biết yêu lao động, sống trung thực và nhân hậu.', 'Ông luôn là tấm gương sáng để cả gia đình noi theo.'],
  },
  {
    id: 'l5-tc-10', grade: 5, category: 'tap-chep', title: 'Buổi chiều trên cánh đồng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Hoàng hôn buông xuống, ánh nắng nhuộm vàng cả cánh đồng rộng lớn.', 'Đàn cò trắng thong thả bay về phía rặng tre cuối làng.', 'Gió chiều thổi nhẹ mang theo hương thơm dịu của lúa non.', 'Khung cảnh thiên nhiên yên ả khiến lòng người thật thanh thản.'],
  },
  {
    id: 'l5-tc-11', grade: 5, category: 'tap-chep', title: 'Ngày khai trường',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Tháng Chín về, tiếng trống khai trường ngân vang rộn rã.', 'Sân trường ngập tràn sắc cờ hoa và những tà áo trắng tinh khôi.', 'Thầy cô và học sinh cùng bước vào năm học mới đầy hứa hẹn.', 'Em tự nhủ sẽ nỗ lực hết mình trong năm cuối cấp tiểu học.'],
  },
  {
    id: 'l5-tc-12', grade: 5, category: 'tap-chep', title: 'Chú bộ đội biên phòng',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Nơi biên cương xa xôi, các chú bộ đội ngày đêm chắc tay súng.', 'Bất kể nắng mưa gió rét, các chú vẫn kiên cường giữ vững chủ quyền Tổ quốc.', 'Các chú còn giúp bà con bản làng làm nương và dạy chữ cho trẻ nhỏ.', 'Chúng em vô cùng biết ơn và yêu quý các chú bộ đội.'],
  },
  {
    id: 'l5-tc-13', grade: 5, category: 'tap-chep', title: 'Mùa xuân về',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Mùa xuân mang theo làn mưa bụi dịu nhẹ và hơi ấm đất trời.', 'Cây cối bừng tỉnh sau giấc ngủ đông, đâm chồi nảy lộc xanh tươi.', 'Đàn chim én chao liệng báo hiệu một năm mới bình an, hạnh phúc.', 'Ai ai cũng rạng rỡ đón chào mùa xuân tươi đẹp.'],
  },
  {
    id: 'l5-tc-14', grade: 5, category: 'tap-chep', title: 'Bảo vệ môi trường',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Môi trường xanh, sạch, đẹp mang lại cuộc sống khỏe mạnh cho mọi người.', 'Chúng em cùng nhau trồng cây xanh, bỏ rác đúng nơi quy định.', 'Tiết kiệm điện, nước và hạn chế rác thải nhựa là việc làm thiết thực.', 'Mỗi hành động nhỏ hôm nay góp phần gìn giữ Trái Đất mai sau.'],
  },
  {
    id: 'l5-tc-15', grade: 5, category: 'tap-chep', title: 'Cuốn sách em yêu thích',
    defaultLetterHeight: 1, defaultGrid: 'oly-4', defaultMode: 'tho',
    lines: ['Sách là kho tàng tri thức vô giá của nhân loại.', 'Cuốn sách em yêu thích nhất là "Dế Mèn phiêu lưu ký" của nhà văn Tô Hoài.', 'Qua từng trang sách, em học được lòng dũng cảm và tình bạn chân thành.', 'Đọc sách mỗi ngày giúp tâm hồn em thêm phong phú.'],
  },
];
