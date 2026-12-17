/* ============================================================
   Rice Field Chess — Dữ liệu giáo trình
   Học liệu tham khảo phong cách: Lichess · Chess.com · LearningChess.net
   · Coddy Tech · Chesstempo · Chessable (nội dung tự biên soạn)
   ============================================================ */

/* ---------------- 8 cấp độ (thang Newbie → Hacker) ---------------- */
const CHESS_LEVELS = {
  newbie:  { name:'Newbie',    alias:'Mới chơi',        icon:'🌱', color:'#58cc02', elo:'0 – 400',     desc:'Bàn cờ, quân cờ, cách đi', goal:'Hiểu luật, đi đúng nước' },
  noob:    { name:'Noob',      alias:'Tập sự',          icon:'🐣', color:'#1cb0f6', elo:'400 – 700',   desc:'Luật đặc biệt, chiếu bí', goal:'Chơi trọn ván không phạm luật' },
  pro:     { name:'Pro',       alias:'Khá',             icon:'⚔️', color:'#ce82ff', elo:'700 – 1000',  desc:'Nguyên tắc khai cuộc, chiến thuật cơ bản', goal:'Không mắc lỗi sơ đẳng' },
  veteran: { name:'Veteran',   alias:'Senior / Oldbie', icon:'🛡️', color:'#ff9600', elo:'1000 – 1300', desc:'Cấu trúc tốt, mẫu chiếu bí', goal:'Thắng ván nhờ chiến thuật' },
  master:  { name:'Master',    alias:'GM / Expert',     icon:'👑', color:'#ff4b4b', elo:'1300 – 1600', desc:'Kế hoạch trung cuộc, tàn cuộc', goal:'Chuyển ưu thế thành thắng' },
  legend:  { name:'Legend',    alias:'Mythic / Immortal', icon:'🔥', color:'#00cd9c', elo:'1600 – 1900', desc:'Tấn công vua, hệ thống khai cuộc', goal:'Chơi có kế hoạch từ nước 1' },
  god:     { name:'God',       alias:'Godlike / Deity', icon:'🌟', color:'#7c3aed', elo:'1900 – 2200', desc:'Tính toán, phòng thủ, phản công', goal:'Tính sâu 3–5 nước, phòng thủ chắc' },
  hacker:  { name:'Hacker',    alias:'Cheater / Engine-level', icon:'💀', color:'#0f766e', elo:'2200+', desc:'Độ chính xác engine, khai thác vi mô', goal:'Đẳng cấp bậc thầy' }
};
const CHESS_LEVEL_ORDER = ['newbie','noob','pro','veteran','master','legend','god','hacker'];
const CHESS_GOALS = [
  { id:'fun',       ico:'🎲', t:'Chơi cho vui – biết luật vững',  d:'Đi quân đúng, hiểu chiếu bí, chơi cùng bạn bè' },
  { id:'beatfriends', ico:'🏅', t:'Thắng bạn bè',                  d:'Chiến thuật cơ bản, khai cuộc an toàn, không blunder' },
  { id:'club',      ico:'🏛️', t:'Vào câu lạc bộ / giải phong trào', d:'Kế hoạch trung cuộc, tàn cuộc, quản lý thời gian' },
  { id:'rating',    ico:'📈', t:'Tăng Elo trên Lichess/Chess.com', d:'Tính toán sâu, khai cuộc có hệ thống, tàn cuộc chuẩn' },
  { id:'mastery',   ico:'👑', t:'Làm chủ cờ vua (Master+)',        d:'Độ chính xác cao, hiểu thế trận, phòng thủ engine-level' }
];

/* ---------------- Thẻ khái niệm (concept cards) ---------------- */
const CHESS_CONCEPTS = [
  /* board / newbie */
  { tag:'board', lvl:'newbie', ico:'📐', t:'Bàn cờ 64 ô', body:'Bàn cờ có 8 cột (a–h) và 8 hàng (1–8) = 64 ô, xen kẽ sáng tối. Mỗi ô có tên riêng như <b>e4</b>, <b>g1</b>, <b>d8</b>: chữ = cột, số = hàng. Góc dưới-trái từ phía Trắng là a1, luôn là ô <b>tối</b> ("ô sáng ở bên phải").' },
  { tag:'board', lvl:'newbie', ico:'⚖️', t:'Giá trị quân', body:'Tốt = 1 · Mã = 3 · Tượng = 3 · Xe = 5 · Hậu = 9 · Vua = vô giá. Dùng con số này để biết nên đổi quân hay không: đổi Mã (3) lấy Xe (5) là lời +2.' },
  { tag:'board', lvl:'newbie', ico:'🎯', t:'Mục tiêu ván cờ', body:'Không phải ăn hết quân. Bạn thắng khi <b>chiếu bí</b> vua đối phương: vua đang bị chiếu và không có nước nào thoát. Mọi thứ khác chỉ là phương tiện.' },
  { tag:'pieces', lvl:'newbie', ico:'♟️', t:'Tốt – linh hồn bàn cờ', body:'Tốt đi thẳng 1 ô (lần đầu có thể 2 ô), ăn chéo 1 ô. Tốt không bao giờ đi lùi. Tốt yếu nhưng quyết định cấu trúc thế trận – đừng đẩy tốt trước mặt vua.' },
  { tag:'pieces', lvl:'newbie', ico:'♞', t:'Mã – quân nhảy', body:'Mã đi hình chữ L: 2 ô một hướng + 1 ô vuông góc. Mã là quân duy nhất <b>nhảy qua</b> quân khác. Mã mạnh nhất khi đứng ở trung tâm (kiểm soát 8 ô).' },
  { tag:'pieces', lvl:'newbie', ico:'♝', t:'Tượng – quân chéo', body:'Tượng đi chéo không giới hạn. Mỗi bên có 1 tượng ô sáng + 1 tượng ô tối; chúng không bao giờ gặp nhau. Cặp tượng (2 tượng) rất mạnh trong thế trận thoáng.' },
  { tag:'pieces', lvl:'newbie', ico:'♜', t:'Xe – quân mạnh', body:'Xe đi ngang/dọc không giới hạn. Xe thích <b>cột mở</b> và <b>hàng thứ 7</b>. Hai xe phối hợp chiếu bí rất dễ: đẩy vua lên hàng cuối bằng xe này, chiếu bí bằng xe kia.' },
  { tag:'pieces', lvl:'newbie', ico:'♛', t:'Hậu – quân mạnh nhất', body:'Hậu = Xe + Tượng. Đừng đưa hậu ra sớm: hậu sẽ bị quân nhỏ tấn công và bạn mất nhịp. Hậu mạnh khi bàn cờ đã thoáng và vua đối phương lộ liễu.' },
  /* rules / noob */
  { tag:'rules', lvl:'noob', ico:'👑', t:'Phong cấp', body:'Tốt đi tới hàng cuối (hàng 8 với Trắng) được <b>phong cấp</b> thành Hậu, Xe, Tượng hoặc Mã. Thường chọn Hậu; nhưng Mã phong cấp đôi khi tạo chiếu bí ngay (underpromotion).' },
  { tag:'rules', lvl:'noob', ico:'🏰', t:'Nhập thành', body:'Nhập thành = 1 nước đi của Vua và Xe: vua sang 2 ô, xe nhảy qua. Điều kiện: chưa di chuyển vua/xe đó, không có quân giữa, vua <b>không bị chiếu</b> và không đi qua/đi vào ô bị tấn công. Nhập thành giúp vua an toàn + kích hoạt xe.' },
  { tag:'rules', lvl:'noob', ico:'👻', t:'Bắt tốt qua đường', body:'Khi tốt đối phương vừa đi 2 ô và đứng cạnh tốt của bạn, bạn có thể ăn nó như thể nó chỉ đi 1 ô (chỉ trong đúng nước kế tiếp). Đây là nước đi ít người mới biết.' },
  { tag:'rules', lvl:'noob', ico:'⚡', t:'Chiếu – chiếu bí – hòa', body:'<b>Chiếu</b>: vua bị tấn công, phải xử lý ngay. <b>Chiếu bí</b>: không có nước nào thoát → bạn thắng. <b>Hết nước</b> (không bị chiếu mà không đi được) = hòa. Hòa còn có: lặp lại 3 lần, 50 nước không ăn quân/không đi tốt, không đủ quân chiếu bí.' },
  { tag:'mate', lvl:'noob', ico:'🪜', t:'Chiếu bí thang (2 xe)', body:'Hai xe phối hợp đẩy vua lên biên: Xe 1 chiếu, vua chạy lên 1 hàng, Xe 2 chiếu… Cứ thế tới hàng cuối là chiếu bí. Đây là kỹ thuật chiếu bí cơ bản nhất, học ngay khi mới chơi.' },
  { tag:'mate', lvl:'noob', ico:'💀', t:'Chiếu bí hàng cuối', body:'Vua bị nhốt sau 3 tốt chưa di chuyển = "lỗ hổng hàng cuối". Chỉ cần 1 Xe/Hậu vào hàng 8 là chiếu bí. Vì vậy hãy tạo "cửa thoát" (luft) bằng cách đẩy một tốt lên.' },
  /* opening / pro */
  { tag:'opening', lvl:'pro', ico:'🎯', t:'Nguyên tắc khai cuộc', body:'1) Chiếm trung tâm bằng tốt (e4/d4). 2) Phát triển Mã & Tượng hướng ra trung tâm. 3) Nhập thành sớm để vua an toàn. 4) Nối xe vào trận. 5) Không đi cùng một quân 2 lần, không đưa hậu ra sớm, không ăn tốt bẫy ở biên.' },
  { tag:'opening', lvl:'pro', ico:'🎼', t:'Khai cuộc phổ biến', body:'<b>1.e4</b> (vua tốt) mở đường cho Tượng f1 & Hậu → thế trận sôi động. <b>1.d4</b> (hậu tốt) chắc chắn, nhiều không gian. <b>1.Nf3</b> linh hoạt. Ba nước này chiếm >95% ván đấu của cao thủ.' },
  { tag:'tactics1', lvl:'pro', ico:'🍴', t:'Đòn đôi (Fork)', body:'Một quân tấn công 2 mục tiêu cùng lúc; đối phương chỉ cứu được 1. Mã là "vua đòn đôi" (nước đi hình chữ L rất khó thấy). Hậu, Xe, Tượng, Tốt cũng đòn đôi được. Trước khi đi, hãy hỏi: "nước này có tấn công 2 thứ gì?"' },
  { tag:'tactics1', lvl:'pro', ico:'📌', t:'Ghim (Pin)', body:'Quân bị ghim không thể (hoặc không nên) di chuyển vì phía sau là quân giá trị hơn/vua. <b>Ghim tuyệt đối</b>: sau lưng là Vua → đi là phạm luật. Muốn ghim: đặt Tượng/Xe/Hậu cùng hàng/dọc/chéo với 2 quân địch.' },
  { tag:'tactics1', lvl:'pro', ico:'🗡️', t:'Xiên (Skewer)', body:'Ngược với ghim: quân giá trị LỚN đứng trước, quân nhỏ đứng sau. Bạn tấn công quân lớn, nó buộc phải chạy, rồi bạn ăn quân phía sau. Vua bị xiên là tình huống phổ biến nhất.' },
  { tag:'tactics1', lvl:'pro', ico:'🎣', t:'Loại bỏ quân bảo vệ', body:'Trước khi tấn công một mục tiêu, hãy đếm quân bảo vệ nó. Nếu bạn ăn được (hoặc dụ được) quân bảo vệ, đòn tấn công sẽ thành công. Đây là bước 2 của mọi tổ hợp chiến thuật.' },
  /* pawns / veteran */
  { tag:'pawns', lvl:'veteran', ico:'🧱', t:'Cấu trúc tốt', body:'Tốt không đi lùi → mỗi nước đi tốt là vĩnh viễn. Tốt chồng (doubled) yếu, tốt cô lập (isolated) dễ bị ăn, tốt thông (passed) là "tội phạm" phải đẩy. Hãy nghĩ về cấu trúc tốt trước khi đổi quân.' },
  { tag:'pawns', lvl:'veteran', ico:'🕳️', t:'Ô yếu & ô tiền đồn', body:'Ô không còn tốt nào bảo vệ được = ô yếu. Đặt Mã vào ô yếu (tiền đồn) và nó sẽ mạnh như Xe. Ngược lại, đừng để đối phương có tiền đồn trong sân bạn.' },
  { tag:'pawns', lvl:'veteran', ico:'🪜', t:'Đòn bẩy tốt', body:'Đẩy tốt để mở cột/diagonal cho quân mình = đòn bẩy. Nhưng hãy chắc rằng cột mở đó có lợi cho bạn trước, đừng mở cửa cho đối phương.' },
  { tag:'matepatterns', lvl:'veteran', ico:'🏵️', t:'Mẫu chiếu bí kinh điển', body:'<b>Hàng cuối</b> (Xe/Hậu), <b>Smothered</b> (Mã chiếu, vua bị quân mình bọc kín), <b>Arabian</b> (Mã + Xe), <b>Anastasia</b> (Mã + Xe ở cột h), <b>Boden</b> (2 tượng chéo). Học 5 mẫu này = thấy chiếu bí trong 3 giây.' },
  { tag:'matepatterns', lvl:'veteran', ico:'💡', t:'Nước đi im lặng', body:'Nước đi không chiếu, không ăn quân nhưng tạo ra đe dọa chiếu bí không thể cản (zugzwang, quiet move). Đây là dấu hiệu của người chơi mạnh: không cần chiếu vẫn thắng.' },
  /* middlegame / master */
  { tag:'middlegame', lvl:'master', ico:'🗺️', t:'Lập kế hoạch', body:'Trung cuộc không có "nước tốt nhất" chung. Hãy hỏi: quân nào của tôi đang tệ nhất? Ô nào yếu nhất? Cột nào mở? Sau đó đặt mục tiêu 3–5 nước và thực hiện tuần tự.' },
  { tag:'middlegame', lvl:'master', ico:'⚖️', t:'Đổi quân đúng lúc', body:'Khi đang hơn quân → đổi quân (đơn giản hóa). Khi đang kém không gian → đổi quân để giải phóng. Khi tấn công → giữ quân tấn công, đổi quân phòng thủ của đối phương.' },
  { tag:'middlegame', lvl:'master', ico:'👑', t:'Tấn công vua', body:'Muốn tấn công vua cần 3 điều: (1) nhiều quân hơn ở khu vực đó, (2) vua địch thiếu quân bảo vệ, (3) mở được đường vào (đòn bẩy tốt). Thiếu 1 trong 3 → đừng tấn công, hãy cải thiện thế trận.' },
  { tag:'endgame', lvl:'master', ico:'♔', t:'Chiếu bí Vua+Hậu', body:'Kỹ thuật: dùng Hậu thu nhỏ "hộp" quanh vua địch (cách 1 ô, không chiếu liên tục), đưa Vua mình tới gần, rồi chiếu bí ở biên. Đừng bao giờ để hòa do hết nước (stalemate)!' },
  { tag:'endgame', lvl:'master', ico:'♖', t:'Chiếu bí Vua+Xe', body:'Vua bạn phải đi trước để đẩy vua địch về biên, Xe mới chiếu ở hàng/cột cuối. Nguyên tắc: Xe giữ khoảng cách 1 hàng so với vua địch, Vua bạn áp sát đối diện (opposition).' },
  { tag:'endgame', lvl:'master', ico:'⚔️', t:'Tốt thông & đối lập', body:'Tốt thông thắng nếu Vua bạn dẫn đường trước. <b>Đối lập</b> (opposition): hai vua đối diện cách 1 ô, ai đi trước thì kém — hãy học "nước tam giác" để giành quyền đi sau.' },
  /* attack / legend */
  { tag:'attack', lvl:'legend', ico:'🔥', t:'Hy sinh để mở vua', body:'Hy sinh Tượng ở h7/h6 (Greek gift), hy sinh Xe ở h-file, hy sinh Hậu để chiếu bí: tất cả đều là đầu tư vào sự an toàn của vua địch. Trước khi hy sinh, hãy đếm số quân tấn công (ít nhất 3) so với số quân phòng thủ.' },
  { tag:'attack', lvl:'legend', ico:'🌊', t:'Đòn bẩy h-pawn', body:'Khi vua địch nhập thành cánh vua, đẩy tốt h (h4-h5) để mở cột h là vũ khí số 1. Nếu vua địch nhập thành cánh hậu, đẩy tốt a/b tương tự.' },
  { tag:'opening2', lvl:'legend', ico:'📚', t:'Hệ thống khai cuộc', body:'Chọn 1 khai cuộc cho Trắng (vd Italian/1.e4 hoặc London/1.d4) + 2 phòng thủ cho Đen (vd Sicilian vs 1.e4, QGD vs 1.d4) và học sâu bằng Chessable-style repetition. Ít mà sâu > nhiều mà hời hợt.' },
  { tag:'opening2', lvl:'legend', ico:'🔁', t:'Học bằng lặp lại', body:'Não nhớ nước đi qua lặp lại ngắt quãng (spaced repetition). Học 5 nước hôm nay, 5 nước mai, ôn lại sau 3 ngày → sau 2 tuần bạn "thuộc" cả biến khai cuộc mà không cần cố.' },
  /* calculation / god */
  { tag:'calculation', lvl:'god', ico:'🧠', t:'Ứng viên nước đi', body:'Phương pháp Kotov: liệt kê 3–5 nước ứng viên (không nhiều hơn), rồi tính từng nước tới khi cạn ý tưởng. Luôn bắt đầu bằng nước mạnh nhất (chiếu, ăn quân, đe dọa). Không tính nước yếu.' },
  { tag:'calculation', lvl:'god', ico:'🌲', t:'Cây tính toán', body:'Đi sâu 3–5 nước với các nhánh quan trọng, không cần tính mọi nhánh. Dừng khi thế trận "ổn định" (không còn chiếu/ăn quân) rồi đánh giá. Sai lầm phổ biến: tính sâu mà bỏ sót nước đối phương ăn quân.' },
  { tag:'calculation', lvl:'god', ico:'🎯', t:'Nước đi cưỡng bức', body:'Chiếu, ăn quân, đe dọa = nước cưỡng bức, đối phương bị buộc phải trả lời. Trong tính toán, luôn ưu tiên các nhánh cưỡng bức vì chúng ta kiểm soát được diễn biến.' },
  { tag:'defense', lvl:'god', ico:'🛡️', t:'Phòng thủ chủ động', body:'Cách phòng thủ tốt nhất không phải là co cụm mà là phản công ở trung tâm hoặc tạo đe dọa ngược. Khi bị tấn công, hãy tìm nước trao đổi quân tấn công của đối phương.' },
  { tag:'defense', lvl:'god', ico:'🧯', t:'Chống blunder', body:'3 câu hỏi trước mỗi nước: (1) Nước này có để quân nào bị ăn không? (2) Đối phương vừa đi nước gì – nó đe dọa gì? (3) Có nước chiếu/đòn đôi nào tôi bỏ sót không? 90% blunder dưới 1800 Elo bị chặn bởi 3 câu này.' },
  /* engine / hacker */
  { tag:'engine', lvl:'hacker', ico:'🤖', t:'Học từ engine', body:'Sau mỗi ván, xem 2–3 nước sai lớn nhất và hiểu <i>vì sao</i> engine chọn nước khác. Đừng học thuộc nước engine – hãy học lý do (ý tưởng, cấu trúc, an toàn vua).' },
  { tag:'engine', lvl:'hacker', ico:'📊', t:'Độ chính xác', body:'Ở trình cao, ván đấu được quyết định bởi số nước sai (blunder/mistake). Mục tiêu: <5 blunder/100 nước. Cách tốt nhất: chơi chậm, kiểm tra an toàn quân trước mỗi nước.' },
  { tag:'mastery', lvl:'hacker', ico:'🎭', t:'Phong cách & tâm lý', body:'Chọn thế trận bạn hiểu sâu (tấn công, phòng thủ, tàn cuộc) và hướng ván đấu về đó. Ở trình cao, "ép đối thủ vào thế trận mình thích" quan trọng hơn "nước mạnh nhất".' },
  { tag:'mastery', lvl:'hacker', ico:'⏱️', t:'Quản lý thời gian', body:'Chia thời gian: khai cuộc 15%, trung cuộc 60%, tàn cuộc 25%. Khi gặp nước cưỡng bức, đi ngay (tiết kiệm); khi gặp ngã ba chiến lược, hãy dùng thời gian suy nghĩ.' }
];

/* ---------------- Ngân hàng trắc nghiệm ---------------- */
const CHESS_QUIZ = [
  /* board */
  { tag:'board', lvl:'newbie', q:'Bàn cờ vua có bao nhiêu ô?', opts:['36','49','64','81'], a:2, why:'8 cột × 8 hàng = 64 ô.' },
  { tag:'board', lvl:'newbie', q:'Ô góc dưới-trái (từ phía Trắng) tên là gì?', opts:['h1','a1','a8','h8'], a:1, why:'a1 là góc dưới-trái của Trắng và luôn là ô tối.' },
  { tag:'board', lvl:'newbie', q:'Quân nào có giá trị ~9 điểm?', opts:['Xe','Hậu','Mã','Tượng'], a:1, why:'Hậu ≈ 9 điểm, mạnh nhất bàn cờ.' },
  { tag:'board', lvl:'newbie', q:'Mã và Tượng mỗi quân trị giá bao nhiêu?', opts:['1','3','5','9'], a:1, why:'Mã ≈ 3, Tượng ≈ 3 (gọi chung "quân nhẹ").' },
  { tag:'board', lvl:'newbie', q:'Mỗi bên có bao nhiêu tốt lúc bắt đầu?', opts:['6','8','10','16'], a:1, why:'8 tốt, 2 mã, 2 tượng, 2 xe, 1 hậu, 1 vua = 16 quân.' },
  /* pieces */
  { tag:'pieces', lvl:'newbie', q:'Quân nào có thể nhảy qua quân khác?', opts:['Tượng','Xe','Mã','Hậu'], a:2, why:'Chỉ Mã nhảy qua quân – đây là lý do Mã mạnh trong thế trận chật.' },
  { tag:'pieces', lvl:'newbie', q:'Tốt ăn quân theo hướng nào?', opts:['Đi thẳng tới','Chéo 1 ô','Ngang','Lùi 1 ô'], a:1, why:'Tốt đi thẳng, ăn chéo 1 ô về phía trước.' },
  { tag:'pieces', lvl:'newbie', q:'Một Tượng chỉ đi được trên ô màu gì?', opts:['Cả hai màu','Chỉ ô sáng','Chỉ ô tối','Chỉ ô sáng nếu là tượng sáng'], a:3, why:'Mỗi tượng chỉ đi trên 1 màu ô suốt ván – vì vậy 2 tượng bổ sung cho nhau.' },
  { tag:'pieces', lvl:'newbie', q:'Xe mạnh nhất khi đứng ở đâu?', opts:['Góc bàn cờ','Cột mở / hàng 7','Sau tốt','Cạnh vua'], a:1, why:'Xe cần đường mở; cột mở và hàng thứ 7 là thiên đường của Xe.' },
  { tag:'pieces', lvl:'newbie', q:'Vì sao không nên đưa Hậu ra sớm?', opts:['Hậu yếu','Hậu bị quân nhỏ tấn công, mất nhịp','Hậu không đi được','Hậu bị ghim'], a:1, why:'Đối phương phát triển quân bằng cách tấn công Hậu của bạn → bạn mất nhịp.' },
  /* rules */
  { tag:'rules', lvl:'noob', q:'Tốt đi tới hàng cuối được phong cấp thành gì?', opts:['Chỉ Hậu','Hậu, Xe, Tượng hoặc Mã','Bất kỳ quân nào kể cả Vua','Không được phong cấp'], a:1, why:'Có thể chọn Hậu/Xe/Tượng/Mã – không bao giờ thành Vua.' },
  { tag:'rules', lvl:'noob', q:'Điều kiện nào KHÔNG cần để nhập thành?', opts:['Vua và Xe chưa di chuyển','Không có quân giữa Vua và Xe','Vua không bị chiếu','Phải có ít nhất 1 quân đã đổi'], a:3, why:'Nhập thành không phụ thuộc số quân đã đổi.' },
  { tag:'rules', lvl:'noob', q:'Bắt tốt qua đường (en passant) được thực hiện khi nào?', opts:['Bất cứ lúc nào','Chỉ ngay nước kế tiếp sau khi tốt địch đi 2 ô','Chỉ ở hàng 6','Chỉ với tốt cánh vua'], a:1, why:'Chỉ trong đúng 1 nước ngay sau khi đối phương đẩy tốt 2 ô đứng cạnh tốt bạn.' },
  { tag:'rules', lvl:'noob', q:'Hết nước (không bị chiếu mà không còn nước đi) nghĩa là gì?', opts:['Bạn thắng','Hòa','Bạn thua','Đi lại'], a:1, why:'Đó là stalemate – hòa, dù bạn đang hơn rất nhiều quân.' },
  { tag:'rules', lvl:'noob', q:'Ba lần lặp lại cùng một thế trận dẫn tới…', opts:['Trắng thắng','Hòa theo yêu cầu','Đen thắng','Chơi tiếp bình thường'], a:1, why:'Lặp lại 3 lần (cùng bên đi, cùng quyền nhập thành) → hòa nếu một bên yêu cầu.' },
  /* mate */
  { tag:'mate', lvl:'noob', q:'Chiếu bí là gì?', opts:['Vua bị tấn công','Vua bị tấn công và không nước nào thoát','Vua bị ăn','Hết quân'], a:1, why:'Vua không thể bị ăn – ván cờ kết thúc ở chiếu bí.' },
  { tag:'mate', lvl:'noob', q:'Cách chiếu bí bằng 2 Xe (thang)?', opts:['Chiếu liên tục cùng 1 xe','Đẩy vua lên biên bằng từng xe một','Hy sinh 1 xe','Dùng vua hỗ trợ'], a:1, why:'Xe này chiếu, vua chạy lên, Xe kia chiếu… tới biên là chiếu bí.' },
  { tag:'mate', lvl:'noob', q:'Để chống chiếu bí hàng cuối, nên làm gì?', opts:['Đẩy 1 tốt tạo "cửa thoát"','Đổi hết tốt','Đưa vua ra giữa','Đẩy hết tốt lên'], a:0, why:'Một nước như h3/h6 hoặc g3 tạo ô thoát cho vua (luft).' },
  { tag:'mate', lvl:'noob', q:'Vua + Mã + Tượng có chiếu bí được một mình Vua không?', opts:['Có','Không','Chỉ khi có tốt','Chỉ trong 10 nước'], a:0, why:'Được, nhưng khó (cần tới 33 nước) – trình thấp chưa cần học.' },
  { tag:'mate', lvl:'noob', q:'Vua + 2 Mã có chiếu bí được một mình Vua không?', opts:['Có','Không, chỉ có thể hòa','Có nếu đúng 50 nước','Có nếu vua địch ở góc'], a:1, why:'2 Mã không đủ lực chiếu bí cưỡng bức (trừ khi đối phương tự đi vào góc).' },
  /* opening */
  { tag:'opening', lvl:'pro', q:'Nước khai cuộc tốt nhất thường là?', opts:['1.a4','1.e4 hoặc 1.d4','1.h4','1.Nh3'], a:1, why:'e4/d4 chiếm trung tâm và mở đường cho quân.' },
  { tag:'opening', lvl:'pro', q:'Trong 10 nước đầu, điều gì quan trọng nhất?', opts:['Ăn nhiều tốt','Phát triển quân + nhập thành','Đưa hậu ra trước','Đẩy tốt biên'], a:1, why:'Phát triển nhanh, vua an toàn, kiểm soát trung tâm.' },
  { tag:'opening', lvl:'pro', q:'Vì sao không nên đi cùng một quân 2–3 lần trong khai cuộc?', opts:['Mất nhịp phát triển','Quân đó yếu đi','Bị ghim','Không sao cả'], a:0, why:'Mỗi nước nên đưa thêm 1 quân vào trận; đi lại = mất nhịp (tempo).' },
  { tag:'opening', lvl:'pro', q:'"Phát triển quân" nghĩa là gì?', opts:['Đẩy tốt lên','Đưa Mã/Tượng ra vị trí tích cực','Đổi quân','Nhập thành'], a:1, why:'Đưa quân nhẹ từ hàng cuối ra trung tâm/hoạt động.' },
  { tag:'opening', lvl:'pro', q:'Nên nhập thành khi nào?', opts:['Càng sớm càng tốt sau khi phát triển quân','Sau 20 nước','Không cần','Khi hết quân'], a:0, why:'Vua an toàn + nối xe vào trận là mục tiêu của khai cuộc.' },
  /* tactics1 */
  { tag:'tactics1', lvl:'pro', q:'Đòn đôi (fork) là gì?', opts:['Tấn công 2 mục tiêu cùng lúc','Hy sinh quân','Ghim quân','Đổi quân'], a:0, why:'Một nước đi tạo 2 mối đe dọa → đối phương chỉ cứu được 1.' },
  { tag:'tactics1', lvl:'pro', q:'Quân nào tạo đòn đôi hiệu quả nhất?', opts:['Tốt','Mã','Xe','Tượng'], a:1, why:'Mã có nước đi hình chữ L rất khó thấy, đòn đôi bằng Mã cực mạnh.' },
  { tag:'tactics1', lvl:'pro', q:'Ghim (pin) là gì?', opts:['Quân không dám đi vì sau lưng là quân giá trị hơn/vua','Tấn công từ 2 phía','Đổi quân ngang giá','Nhốt vua'], a:0, why:'Quân sau lưng càng giá trị, ghim càng chặt.' },
  { tag:'tactics1', lvl:'pro', q:'Xiên (skewer) khác ghim ở điểm nào?', opts:['Quân lớn ở trước, quân nhỏ ở sau','Quân nhỏ ở trước','Chỉ dùng Hậu','Không khác gì'], a:0, why:'Xiên: bạn tấn công quân lớn, nó chạy → ăn quân phía sau.' },
  { tag:'tactics1', lvl:'pro', q:'Trước khi tấn công một quân, bạn nên…', opts:['Đếm số quân tấn công vs phòng thủ','Đi ngay','Hy sinh hậu','Đẩy tốt'], a:0, why:'Đòn tấn công chỉ thành công khi số quân tấn công > số quân phòng thủ.' },
  /* pawns */
  { tag:'pawns', lvl:'veteran', q:'Tốt cô lập (isolated pawn) là gì?', opts:['Tốt không có tốt bạn ở cột bên cạnh','Tốt bị chồng','Tốt đã phong cấp','Tốt ở biên'], a:0, why:'Không được tốt bạn bảo vệ → dễ bị ăn, thường là điểm yếu.' },
  { tag:'pawns', lvl:'veteran', q:'Tốt thông (passed pawn) là gì?', opts:['Tốt không bị tốt địch chặn/ăn nữa','Tốt đã đi 2 ô','Tốt ở giữa bàn','Tốt chồng'], a:0, why:'Tốt thông là "tội phạm" – cần được đẩy lên phong cấp.' },
  { tag:'pawns', lvl:'veteran', q:'Ô tiền đồn (outpost) là ô mà…', opts:['Không tốt địch nào kiểm soát được và có tốt bạn bảo vệ','Gần vua địch','Ở biên','Có quân địch'], a:0, why:'Đặt Mã vào tiền đồn → Mã mạnh không kém Xe.' },
  { tag:'pawns', lvl:'veteran', q:'Vì sao mỗi nước đi tốt rất quan trọng?', opts:['Tốt không đi lùi → vĩnh viễn','Tốt yếu','Tốt có thể phong cấp','Không quan trọng'], a:0, why:'Cấu trúc tốt quyết định trung – tàn cuộc; sửa lại là không thể.' },
  { tag:'pawns', lvl:'veteran', q:'Tốt chồng (doubled pawns) thường…', opts:['Rất mạnh','Yếu, khó bảo vệ nhau','Bất khả chiến bại','Tự phong cấp'], a:1, why:'Hai tốt cùng cột không bảo vệ được nhau, dễ bị tấn công.' },
  /* matepatterns */
  { tag:'matepatterns', lvl:'veteran', q:'Mẫu "Smothered mate" là gì?', opts:['Mã chiếu bí khi vua địch bị quân mình bọc kín','Hai xe chiếu','Tượng chiếu bí','Hậu chiếu bí'], a:0, why:'Vua không còn ô trống vì quân mình → Mã chiếu bí.' },
  { tag:'matepatterns', lvl:'veteran', q:'Chiếu bí hàng cuối thường do quân nào thực hiện?', opts:['Tốt','Xe hoặc Hậu','Mã','Vua'], a:1, why:'Xe/Hậu tấn công dọc hàng 8 khi vua bị tốt của mình chặn.' },
  { tag:'matepatterns', lvl:'veteran', q:'Mẫu Arabian mate gồm quân nào?', opts:['Mã + Xe','2 Tượng','Hậu + Vua','Tốt + Mã'], a:0, why:'Mã bảo vệ Xe và bịt đường vua ở góc → chiếu bí.' },
  { tag:'matepatterns', lvl:'veteran', q:'Trước khi hy sinh quân để tấn công vua, cần gì?', opts:['Nhiều quân tấn công hơn quân phòng thủ','Hơn quân','Hết tốt','Nhập thành'], a:0, why:'Quy tắc 3:1 – cần ít nhất 3 quân tấn công cho vùng vua địch.' },
  /* middlegame */
  { tag:'middlegame', lvl:'master', q:'Khi đang hơn quân, chiến lược đúng là?', opts:['Đổi quân, đơn giản hóa','Tấn công liều','Hy sinh hậu','Đẩy hết tốt'], a:0, why:'Ít quân hơn → đối phương càng ít cơ hội phản công.' },
  { tag:'middlegame', lvl:'master', q:'Bạn nên đổi quân nào của đối phương khi tấn công?', opts:['Quân phòng thủ vua','Quân ở xa','Tốt biên','Vua'], a:0, why:'Loại quân phòng thủ → vua địch lộ ra.' },
  { tag:'middlegame', lvl:'master', q:'Quân tệ nhất của bạn nên được…', opts:['Cải thiện vị trí trước tiên','Đổi ngay','Bỏ mặc','Đưa về hàng cuối'], a:0, why:'Nguyên tắc "cải thiện quân tệ nhất" – hiệu quả hơn tìm nước hay.' },
  { tag:'middlegame', lvl:'master', q:'Khi nào nên mở cột cho Xe?', opts:['Khi bạn kiểm soát cột đó','Bất cứ lúc nào','Khi hết quân','Không bao giờ'], a:0, why:'Cột mở cho đối phương dùng thì có hại – phải chắc bạn hưởng lợi.' },
  { tag:'middlegame', lvl:'master', q:'"Cải thiện vị trí Vua" quan trọng khi nào?', opts:['Trong tàn cuộc','Khai cuộc','Khi bị chiếu','Không bao giờ'], a:0, why:'Tàn cuộc: Vua là quân tấn công mạnh, phải tiến ra trung tâm.' },
  /* endgame */
  { tag:'endgame', lvl:'master', q:'Chiếu bí Vua+Hậu cần tránh sai lầm nào?', opts:['Để hòa do hết nước (stalemate)','Đưa Hậu quá gần','Dùng Vua','Chiếu liên tục'], a:0, why:'Sai lầm phổ biến nhất: dồn vua vào góc rồi đi nước làm hết nước → hòa.' },
  { tag:'endgame', lvl:'master', q:'Vua+Xe thắng Vua trong bao nhiêu nước?', opts:['Không thắng được','Tối đa 50 nước (thực tế ~15)','3 nước','100 nước'], a:1, why:'Luôn thắng được, kỹ thuật đơn giản: Vua dẫn, Xe chiếu.' },
  { tag:'endgame', lvl:'master', q:'"Đối lập" (opposition) là gì?', opts:['Hai vua đối diện cách 1 ô, bên đi trước bất lợi','Hai quân đối diện','Đổi tốt','Nhập thành muộn'], a:0, why:'Ai phải đi trước sẽ lép thế → chiếm opposition để thắng tàn cuộc tốt.' },
  { tag:'endgame', lvl:'master', q:'Tốt thông ở hàng 7 mà Vua địch chặn trước mặt, bạn nên…', opts:['Dùng Vua hỗ trợ, đôi khi hy sinh để lấy quân khác','Đẩy tốt ngay','Bỏ tốt','Đổi tốt'], a:0, why:'Tốt hàng 7 cực mạnh nhưng cần Vua hỗ trợ hoặc hy sinh để phong cấp.' },
  { tag:'endgame', lvl:'master', q:'Trong tàn cuộc, Vua nên ở đâu?', opts:['Trung tâm','Góc','Sau tốt','Cạnh biên'], a:0, why:'Vua ở trung tâm kiểm soát nhiều ô và hỗ trợ tốt phong cấp.' },
  /* attack */
  { tag:'attack', lvl:'legend', q:'"Greek gift" sacrifice là gì?', opts:['Hy sinh Tượng ở h7','Hy sinh Xe','Hy sinh Hậu','Hy sinh tốt'], a:0, why:'Bxh7+ Kxh7, Ng5+ → tấn công vua mạnh mẽ khi vua địch nhập thành cánh vua.' },
  { tag:'attack', lvl:'legend', q:'Đòn bẩy h-pawn dùng để làm gì?', opts:['Mở cột h tấn công vua','Lấy trung tâm','Bảo vệ vua','Đổi tốt'], a:0, why:'Đẩy h4-h5 mở đường cho Xe/Hậu vào cột h.' },
  { tag:'attack', lvl:'legend', q:'Tấn công vua địch khi thiếu quân tấn công sẽ…', opts:['Thất bại và tạo điểm yếu','Luôn thắng','Không sao','Hòa ngay'], a:0, why:'Không đủ 3 quân → không thể phá thế phòng thủ, chỉ tự làm yếu.' },
  { tag:'opening2', lvl:'legend', q:'Học khai cuộc hiệu quả nhất bằng cách nào?', opts:['Ít biến nhưng lặp lại nhiều lần','Học 50 biến một lần','Không học','Đọc 1 lần'], a:0, why:'Spaced repetition + ít biến sâu > nhiều biến hời hợt.' },
  { tag:'opening2', lvl:'legend', q:'Phòng thủ Sicilian bắt đầu bằng?', opts:['1.e4 c5','1.e4 e5','1.d4 d5','1.e4 e6'], a:0, why:'1...c5 là Sicilian – khai cuộc phản công mạnh nhất của Đen.' },
  /* calculation */
  { tag:'calculation', lvl:'god', q:'Phương pháp Kotov: nên xét bao nhiêu ứng viên?', opts:['1','3–5','10–15','Tất cả'], a:1, why:'3–5 nước ứng viên, tính sâu từng nước, tránh lan man.' },
  { tag:'calculation', lvl:'god', q:'Khi tính toán, ưu tiên nhánh nào?', opts:['Nước cưỡng bức (chiếu, ăn quân, đe dọa)','Nước im lặng','Nước đẹp','Nước lạ'], a:0, why:'Nước cưỡng bức giới hạn lựa chọn của đối phương → dễ tính chính xác.' },
  { tag:'calculation', lvl:'god', q:'Lỗi tính toán phổ biến nhất là?', opts:['Bỏ sót nước ăn quân/chiếu của đối phương','Tính quá sâu','Không dùng hậu','Đổi quân'], a:0, why:'Luôn kiểm tra mọi nước chiếu, ăn quân, đe dọa của đối phương ở cuối biến.' },
  { tag:'defense', lvl:'god', q:'Phòng thủ tốt nhất khi bị tấn công là?', opts:['Phản công/đổi quân tấn công','Co về góc','Chạy vua','Hy sinh hậu'], a:0, why:'Giảm số quân tấn công → đòn tấn công tự tan.' },
  { tag:'defense', lvl:'god', q:'3 câu hỏi chống blunder gồm?', opts:['Quân nào bị ăn? Đối thủ đe dọa gì? Có chiếu/đòn đôi bỏ sót?','Nước nào đẹp?','Còn bao nhiêu thời gian?','Đổi gì?'], a:0, why:'Checklist 3 câu này ngăn 90% blunder.' },
  /* engine / mastery */
  { tag:'engine', lvl:'hacker', q:'Cách học tốt nhất từ engine là?', opts:['Hiểu lý do nước engine chọn','Học thuộc nước engine','Chép toàn bộ ván','Không xem'], a:0, why:'Hiểu ý tưởng mới dùng được trong ván thật.' },
  { tag:'engine', lvl:'hacker', q:'Ở trình cao, ván đấu được định đoạt bởi?', opts:['Số nước sai ít hơn','Số nước hay nhiều hơn','Số quân ăn được','Thời gian'], a:0, why:'Độ chính xác: giảm blunder quan trọng hơn tăng nước hay.' },
  { tag:'engine', lvl:'hacker', q:'Mục tiêu độ chính xác hợp lý là?', opts:['<5 blunder / 100 nước','<50 blunder','Không cần','0 blunder tuyệt đối ngay'], a:0, why:'Dưới 5 blunder/100 nước đã là trình rất cao.' },
  { tag:'mastery', lvl:'hacker', q:'Cách chọn phong cách chơi hiệu quả?', opts:['Hướng ván đấu vào thế trận mình hiểu sâu','Chơi mọi thứ','Bắt chước máy','Chỉ chơi tàn cuộc'], a:0, why:'Ép đối thủ vào "sân nhà" của bạn là kỹ năng của cao thủ.' },
  { tag:'mastery', lvl:'hacker', q:'Chia thời gian hợp lý trong ván 15 phút?', opts:['Khai cuộc 15% – trung cuộc 60% – tàn cuộc 25%','Chia đều','Dùng hết ở khai cuộc','Không cần'], a:0, why:'Trung cuộc là nơi quyết định; tàn cuộc cần thời gian chính xác.' }
];

/* ---------------- Vị trí luyện nước đi (move tasks) ---------------- */
/* kind: 'mate' (phải chiếu bí) | 'best' (nước hay nhất) | 'rule' (luật)      */
const CHESS_MOVES = [
  { tag:'board', lvl:'newbie', fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', prompt:"Đẩy tốt e lên 2 ô (nước khai cuộc phổ biến nhất)", accept:[['e2','e4']], why:"1.e4 chiếm trung tâm, mở đường cho Tượng f1 và Hậu d1.", hint:"Tốt đứng trước Vua trắng.", kind:'rule' },
  { tag:'pieces', lvl:'newbie', fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', prompt:"Phát triển Mã cánh vua ra trung tâm", accept:[['g1','f3']], why:"Nf3 phát triển quân, kiểm soát e5/d4 và chuẩn bị nhập thành.", hint:"Mã g1 đi hình chữ L: 2 lên, 1 ngang → f3.", kind:'rule' },
  { tag:'pieces', lvl:'newbie', fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', prompt:"(Đen) Đáp lại 1.e4 bằng 1...e5", accept:[['e7','e5']], why:"1...e5 đối đầu trung tâm và mở đường cho Tượng f8.", hint:"Tốt trước mặt Vua đen.", kind:'rule' },
  { tag:'pieces', lvl:'newbie', fen:'7k/8/8/8/8/8/8/1N2K2N w - - 0 1', prompt:"Đi Mã b1 tới ô mà nó kiểm soát nhiều ô trung tâm nhất", accept:[['b1','c3']], why:"Nc3 kiểm soát d5/e4/a4/b5... Mã ở trung tâm mạnh gấp đôi Mã ở góc.", hint:"Mã b1 → c3.", kind:'rule' },
  { tag:'rules', lvl:'noob', fen:'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', prompt:"Nhập thành cánh vua (O-O)", accept:[['e1','g1']], why:"Vua sang g1, Xe h1 sang f1: vua an toàn, Xe vào trận.", hint:"Kéo Vua sang phải 2 ô về phía Xe h1.", kind:'rule' },
  { tag:'rules', lvl:'noob', fen:'8/P6k/8/8/8/8/8/K7 w - - 0 1', prompt:"Phong cấp tốt a7 thành Hậu", accept:[['a7','a8','q']], why:"Tốt tới hàng cuối được phong cấp; Hậu là lựa chọn mạnh nhất.", hint:"Đẩy tốt lên a8 rồi chọn Hậu.", kind:'rule' },
  { tag:'rules', lvl:'noob', fen:'4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2', prompt:"Bắt tốt đen vừa đi 2 ô bằng en passant", accept:[['e5','d6']], why:"Tốt đen vừa đi d7-d5 đứng cạnh tốt e5 → Trắng được ăn qua đường ở d6.", hint:"Tốt e5 ăn chéo xuống d6.", kind:'rule' },
  { tag:'mate', lvl:'noob', fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', prompt:"Chiếu bí trong 1 nước", accept:[['a1','a8']], why:"Ra8# – vua đen bị 3 tốt của mình nhốt ở hàng 8 (chiếu bí hàng cuối).", hint:"Đưa Xe lên hàng 8.", kind:'mate' },
  { tag:'mate', lvl:'noob', fen:'r1b2knr/pppp1ppp/8/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQ - 0 1', prompt:"Chiếu bí trong 1 nước (bẫy khai cuộc kinh điển)", accept:[['h5','f7']], why:"Qxf7# – Hậu ăn f7, được Tượng c4 bảo vệ, vua đen không còn ô thoát.", hint:"Hậu h5 đang nhìn thẳng vào f7.", kind:'mate' },
  { tag:'mate', lvl:'noob', fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', prompt:"Chiếu bí trong 1 nước (Smothered mate)", accept:[['g5','f7']], why:"Nf7# – vua h8 bị Xe g8 và tốt g7,h7 bọc kín nên Mã chiếu bí.", hint:"Đưa Mã tới f7.", kind:'mate' },
  { tag:'mate', lvl:'noob', fen:'7k/8/6K1/8/8/8/8/R7 w - - 0 1', prompt:"Chiếu bí trong 1 nước", accept:[['a1','a8']], why:"Ra8# – Vua trắng g6 đã khóa g7/h7.", hint:"Xe lên a8.", kind:'mate' },
  { tag:'matepatterns', lvl:'veteran', fen:'6k1/5ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1', prompt:"Chiếu bí trong 1 nước", accept:[['b1','b8']], why:"Rb8# – cùng mẫu chiếu bí hàng cuối.", hint:"Hàng 8 trống.", kind:'mate' },
  { tag:'matepatterns', lvl:'veteran', fen:'6k1/5ppp/8/8/8/2N5/5PPP/4R1K1 w - - 0 1', prompt:"Chiếu bí trong 1 nước", accept:[['e1','e8']], why:"Re8# – Xe xâm nhập hàng 8 khi vua địch bị tốt mình chặn.", hint:"Xe e1 → e8.", kind:'mate' },
  { tag:'matepatterns', lvl:'veteran', fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', prompt:"Chiếu bí trong 1 nước", accept:[['g1','g7']], why:"Qg7# – Hậu sát vua và được Vua f6 bảo vệ.", hint:"Hậu lên g7.", kind:'mate' },
  { tag:'tactics1', lvl:'pro', fen:'2r1k3/8/8/1N2P3/8/8/8/4K3 w - - 0 1', prompt:"Tìm nước đòn đôi thắng Xe", accept:[['b5','d6']], why:"Nd6+ vừa chiếu Vua e8 vừa tấn công Xe c8; tốt e5 bảo vệ Mã nên Vua không ăn được.", hint:"Mã tới d6 – chiếu và tấn công cùng lúc.", kind:'best' },
  { tag:'tactics1', lvl:'pro', fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', prompt:"Ăn quân treo (không được bảo vệ)", accept:[['d1','d5']], why:"Rxd5 – Hậu đen không có quân bảo vệ, ăn miễn phí.", hint:"Xe d1 cùng cột với Hậu d5.", kind:'best' },
  { tag:'tactics1', lvl:'pro', fen:'4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', prompt:"Trừng phạt quân treo của đối phương", accept:[['e1','e8']], why:"Rxe8+ – Xe đen không được bảo vệ, Trắng thắng Xe (và đây là chiếu bí!).", hint:"Cột e.", kind:'best' },
  { tag:'opening', lvl:'pro', fen:'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2', prompt:"Chơi 2.c4 – Gambit Hậu", accept:[['c2','c4']], why:"2.c4 thách thức tốt d5, giành trung tâm; nếu 2...dxc4 thì Trắng lấy lại dễ dàng.", hint:"Tốt cạnh tốt d4.", kind:'rule' },
  { tag:'opening', lvl:'pro', fen:'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5', prompt:"Xây trung tâm bằng 4.d4", accept:[['d2','d4']], why:"Với tốt c3 bảo vệ, 4.d4 tạo trung tâm mạnh và mở đường cho Tượng c1.", hint:"Đẩy tốt d lên 2 ô.", kind:'rule' },
  { tag:'opening2', lvl:'legend', fen:'rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4', prompt:"(Trắng) Chiếm trung tâm bằng 4.e4", accept:[['e2','e4']], why:"Trong King’s Indian, Trắng chiếm trung tâm bằng e4 rồi mở rộng cánh hậu.", hint:"Tốt e.", kind:'rule' },
  { tag:'opening2', lvl:'legend', fen:'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3', prompt:"(Trắng) Đổi tốt hoặc đẩy e5 – chọn 4.e5 (tấn công không gian)", accept:[['e4','e5']], why:"4.e5 giành không gian, đẩy Mã f6 ra khỏi vị trí tốt.", hint:"Tốt e lên e5.", kind:'rule' },
  { tag:'opening', lvl:'pro', fen:'rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3', prompt:"(Đen) Đổi tốt ở trung tâm: 3...cxd4", accept:[['c5','d4']], why:"...cxd4 mở cột c và tạo thế trận bất đối xứng – đặc trưng Sicilian.", hint:"Tốt c5 ăn tốt d4.", kind:'rule' },
  { tag:'pawns', lvl:'veteran', fen:'3k4/8/8/3KP3/8/8/8/8 w - - 0 1', prompt:"Đẩy tốt thông lên (Vua đã hỗ trợ)", accept:[['e5','e6']], why:"Tốt thông có Vua hỗ trợ phải tiến lên – mỗi nước tiến là một bước tới phong cấp.", hint:"Tốt e5 → e6.", kind:'rule' },
  { tag:'pawns', lvl:'veteran', fen:'8/8/8/4P3/3K4/8/8/7k w - - 0 1', prompt:"Đưa Vua tới hỗ trợ tốt thông (không đẩy tốt vội)", accept:[['d4','d5'],['d4','c5'],['d4','e4'],['d4','c4'],['d4','c3'],['d4','e3']], why:"Vua phải dẫn đường cho tốt; đẩy tốt khi Vua chưa theo kịp dễ bị chặn và hòa.", hint:"Tiến Vua lên phía trước tốt.", kind:'best' }
];

/* ---------------- Puzzle chiến thuật (Chesstempo-style) ---------------- */
/* line: danh sách uci, bạn đi các nước ở vị trí chẵn (0,2,4...), đối thủ đi nước lẻ */
const CHESS_PUZZLES = [
  { id:'p-m1', name:"Chiếu bí hàng cuối", motif:'mate', rating:600, lvl:'noob',
    fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', line:['a1a8'], why:"Ra8# – chiếu bí hàng cuối kinh điển." },
  { id:'p-m2', name:"Bẫy học trò", motif:'mate', rating:700, lvl:'noob',
    fen:'r1b2knr/pppp1ppp/8/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQ - 0 1', line:['h5f7'], why:"Qxf7# – Hậu được Tượng c4 bảo vệ." },
  { id:'p-m3', name:"Smothered mate", motif:'mate', rating:800, lvl:'noob',
    fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', line:['g5f7'], why:"Nf7# – vua bị quân mình bọc kín." },
  { id:'p-m4', name:"Xe + Vua phối hợp", motif:'mate', rating:750, lvl:'noob',
    fen:'7k/8/6K1/8/8/8/8/R7 w - - 0 1', line:['a1a8'], why:"Ra8# – Vua trắng kiểm soát g7/h7." },
  { id:'p-m5', name:"Hàng cuối (biến thể)", motif:'mate', rating:800, lvl:'pro',
    fen:'6k1/5ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1', line:['b1b8'], why:"Rb8# – cùng mẫu, khác quân." },
  { id:'p-m6', name:"Xe xâm nhập hàng 8", motif:'mate', rating:900, lvl:'pro',
    fen:'6k1/5ppp/8/8/8/2N5/5PPP/4R1K1 w - - 0 1', line:['e1e8'], why:"Re8# – Xe vào hàng 8 khi vua bị tốt mình chặn." },
  { id:'p-m7', name:"Hậu + Vua dồn biên", motif:'mate', rating:850, lvl:'pro',
    fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', line:['g1g7'], why:"Qg7# – Hậu sát vua, được Vua f6 bảo vệ." },
  { id:'p-m9', name:"Hai Xe: đòn kết liễu", motif:'mate', rating:1050, lvl:'veteran',
    fen:'7k/8/8/8/8/8/6RK/6R1 w - - 0 1', line:['g2g3','h8h7','g3h3'], why:"Rg3 Kh7 Rh3# – Xe cắt hàng rồi chiếu cột." },
  { id:'p-m10', name:"Vua dẫn đường (K+Q)", motif:'mate', rating:1100, lvl:'veteran',
    fen:'k7/8/2K5/8/8/8/8/7Q w - - 0 1', line:['c6c7','a8a7','h1b7'], why:"Kc7+ Ka7 Qb7# – kỹ thuật Vua+Hậu chuẩn mực." },
  { id:'p-f1', name:"Đòn đôi Mã thắng Xe", motif:'fork', rating:950, lvl:'pro',
    fen:'2r1k3/8/8/1N2P3/8/8/8/4K3 w - - 0 1', line:['b5d6','e8d8','d6c8'], why:"Nd6+ đòn đôi Vua e8 + Xe c8; tốt e5 bảo vệ Mã → thắng Xe." },
  { id:'p-t1', name:"Quân treo: ăn Hậu", motif:'tactic', rating:700, lvl:'noob',
    fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', line:['d1d5'], why:"Rxd5 – Hậu đen không được bảo vệ." },
  { id:'p-t2', name:"Quân treo: Xe ăn Hậu", motif:'tactic', rating:750, lvl:'pro',
    fen:'4k3/8/8/8/8/8/3q4/3R2K1 w - - 0 1', line:['d1d2'], why:"Rxd2 – luôn đếm quân bảo vệ trước khi ăn." },
  { id:'p-t3', name:"Xe treo ở cột e", motif:'tactic', rating:700, lvl:'pro',
    fen:'4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', line:['e1e8'], why:"Rxe8+ – Xe đen không được bảo vệ." },
  { id:'p-m11', name:"Đòn đôi Hậu (Q+K)", motif:'fork', rating:1150, lvl:'veteran',
    fen:'6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1', line:['d1d8'], why:"Qd8+ chiếu bí hàng cuối – đôi khi chỉ 1 nước là xong." }
];

/* ---------------- Khai cuộc (Chessable-style) ---------------- */
const CHESS_OPENINGS = [
  { id:'italian', side:'w', name:'Italian Game', vi:'Khai cuộc Ý', icon:'🇮🇹', lvl:'pro', color:'#1cb0f6',
    idea:'Phát triển nhanh, nhắm vào điểm yếu f7, dễ chơi cho người mới.',
    moves:'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1',
    notes:['1.e4 e5 – chiếm trung tâm','2.Nf3 Nc6 – phát triển + tấn công e5','3.Bc4 Bc5 – Tượng nhắm f7','4.c3 – chuẩn bị d4, xây trung tâm','5.d3 Nf6 6.O-O – vua an toàn'] },
  { id:'london', side:'w', name:'London System', vi:'Hệ thống London', icon:'🌉', lvl:'pro', color:'#ce82ff',
    idea:'Không cần học nhiều biến, chắc chắn, dễ tái sử dụng mọi ván.',
    moves:'d2d4 d7d5 g1f3 g8f6 c1f4 c7c5 e2e3 b8c6 c2c3 e7e6',
    notes:['1.d4 d5 – hậu tốt','2.Nf3 Nf6','3.Bf4 – Tượng ra ngoài trước khi đóng e3','4.e3 c5 5.c3 – kim tự tháp tốt vững chắc'] },
  { id:'qg', side:'w', name:"Queen's Gambit", vi:'Gambit Hậu', icon:'👑', lvl:'veteran', color:'#ff9600',
    idea:'Hy sinh tốt c4 để chiếm trung tâm; nền tảng của cờ vua cổ điển.',
    moves:'d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8',
    notes:['1.d4 d5 2.c4 – Gambit Hậu','2...e6 – QGD (phòng thủ chắc)','3.Nc3 Nf6 4.Bg5 – ghim Mã','5.e3 O-O – vua an toàn'] },
  { id:'sicilian', side:'b', name:'Sicilian Defence', vi:'Phòng thủ Sicilian', icon:'🌋', lvl:'veteran', color:'#ff4b4b',
    idea:'Đen phản công ngay từ nước 1, tạo thế trận bất đối xứng đầy cơ hội.',
    moves:'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6',
    notes:['1...c5 – Sicilian, chống 1.e4','2.Nf3 d6 3.d4 cxd4 4.Nxd4 – biến mở','4...Nf6 5.Nc3 a6 – Najdorf, khai cuộc mạnh nhất của Đen'] },
  { id:'kid', side:'b', name:"King's Indian", vi:'Phòng thủ Ấn Độ Vua', icon:'🏰', lvl:'legend', color:'#00cd9c',
    idea:'Nhường trung tâm, rồi tấn công mạnh ở cánh vua bằng e5/f5.',
    moves:'d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8',
    notes:['1...Nf6 2.c4 g6 3.Nc3 Bg7 – hệ thống Ấn Độ','4.e4 d6 5.Nf3 O-O – Đen nhập thành, chuẩn bị e5'] },
  { id:'caro', side:'b', name:'Caro-Kann', vi:'Phòng thủ Caro-Kann', icon:'🛡️', lvl:'pro', color:'#58cc02',
    idea:'Cấu trúc tốt vững chắc, ít rủi ro – "phòng thủ của người kỹ tính".',
    moves:'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6',
    notes:['1...c6 – chuẩn bị d5','2.d4 d5 – đối đầu trung tâm','3.Nc3 dxe4 4.Nxe4 Bf5 – Tượng ra ngoài trước khi đóng tốt'] }
];

/* ---------------- Tàn cuộc (drills) ---------------- */
const CHESS_ENDGAMES = [
  { id:'e-kq', name:"Vua + Hậu vs Vua", icon:'👑', lvl:'master', rating:800,
    fen:'8/8/8/4k3/8/8/8/1Q2K3 w - - 0 1', side:'w', goal:"Chiếu bí Vua đen", engine:2,
    how:"Thu nhỏ \"hộp\" bằng Hậu (giữ khoảng cách 1 ô, tránh chiếu liên tục), đưa Vua tới gần rồi chiếu bí ở biên. Tuyệt đối tránh hết nước (stalemate)." },
  { id:'e-kr', name:"Vua + Xe vs Vua", icon:'♖', lvl:'master', rating:900,
    fen:'8/8/8/4k3/8/8/8/R3K3 w - - 0 1', side:'w', goal:"Chiếu bí Vua đen", engine:2,
    how:"Xe cắt hàng/cột để thu nhỏ không gian, Vua bạn áp sát đối diện vua địch (opposition), rồi Xe chiếu ở hàng cuối." },
  { id:'e-kp', name:"Vua + Tốt vs Vua", icon:'♙', lvl:'master', rating:700,
    fen:'8/8/8/3k4/8/8/3P4/3K4 w - - 0 1', side:'w', goal:"Đưa tốt phong cấp", engine:2,
    how:"Vua đi trước dẫn đường, giành opposition; chỉ đẩy tốt khi Vua đã kiểm soát ô phía trước." },
  { id:'e-opp', name:"Đối lập (opposition)", icon:'⚔️', lvl:'veteran', rating:650,
    fen:'8/8/8/4k3/8/4K3/4P3/8 w - - 0 1', side:'w', goal:"Thắng bằng kỹ thuật đối lập", engine:2,
    how:"Hai vua đối diện cách 1 ô: bên đi trước yếu thế. Hãy giành quyền \"đi sau\" bằng nước chờ, rồi tiến Vua." },
  { id:'e-mate2', name:"Chiếu bí 2 nước", icon:'🎯', lvl:'veteran', rating:1000,
    fen:'6k1/8/8/8/8/8/1R6/KR6 w - - 0 1', side:'w', goal:"Chiếu bí trong 2 nước", engine:2,
    how:"Hai Xe phối hợp: một Xe cắt hàng (chiếu), vua chạy lên, Xe còn lại chiếu bí ở biên." },
  { id:'e-lucena', name:"Tốt hàng 7 + Xe (Lucena)", icon:'🏗️', lvl:'legend', rating:1200,
    fen:'8/8/8/8/8/1k6/1P6/1K1R4 w - - 0 1', side:'w', goal:"Đưa tốt phong cấp", engine:2,
    how:"Kỹ thuật Lucena: Xe che Vua khỏi các nước chiếu, Vua tiến lên đỡ tốt phong cấp." }
];

/* ---------------- Ván cờ mẫu có bình luận (guess-the-move) ---------------- */
const CHESS_GAMES = [
  { id:'opera', name:"Ván Opera – Morphy 1858", icon:'🎭', lvl:'pro', color:'#1cb0f6', rating:800,
    players:"Morphy vs Công tước Brunswick & Bá tước Isouard",
    moves:'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8',
    notes:{ 8:"Bỏ Mã (5.dxe5) để mở đường – ưu tiên phát triển và tấn công.",22:"Nhập thành dài: đưa Xe vào cột d.",24:"Rxd7! hy sinh Xe để phá hàng phòng thủ.",28:"Bxd7+ – loại quân bảo vệ cuối cùng của vua.",30:"Qb8+! Nxb8 – hy sinh Hậu kinh điển.",32:"Rd8# – chiếu bí hoàn hảo." } },
  { id:'immortal', name:"Ván Bất tử – Anderssen 1851", icon:'🔥', lvl:'legend', color:'#ff4b4b', rating:1100,
    players:"Adolf Anderssen vs Lionel Kieseritzky",
    moves:'e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 b7b5 c4b5 g8f6 g1f3 h4h6 d2d3 f6h5 f3h4 h6g5 h4f5 c7c6 g2g4 h5f6 h1g1 c6b5 h2h4 g5g6 h4h5 g6g5 d1f3 f6g8 c1f4 g5f6 b1c3 f8c5 c3d5 f6b2 f4d6 c5g1 e4e5 b2a1 f1e2 b8a6 f5g7 e8d8 f3f6 g8f6 d6e7',
    notes:{ 2:"Gambit Nhà vua – hy sinh tốt để tấn công nhanh.",6:"Vua phải bước ra: khai cuộc lãng mạn thế kỷ 19.",16:"Nf5 – Mã nhảy vào trung tâm, đe dọa chiếu bí.",46:"Cả hai bên hy sinh quân liên tục – ván cờ đẹp nhất lịch sử.",48:"Be7# – chiếu bí bằng 3 quân nhẹ còn lại." } },
  { id:'reti', name:"Réti – Tartakower 1910", icon:'⚡', lvl:'veteran', color:'#ff9600', rating:900,
    players:"Richard Réti vs Savielly Tartakower",
    moves:'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 g8f6 d1d3 e7e5 d4e5 d8a5 c1d2 a5e5 e1c1 f6e4 d3d8 e8d8 d2g5 d8c7 g5d8',
    notes:{ 8:"Qd3! – nước đi kỳ lạ nhưng có lý do chiến thuật.",16:"Nhập thành dài – cái bẫy đã sập.",18:"Qd8+!! Kxd8 20.Bg5+ Kc7 21.Bd8# – chiếu bí hoàn hảo." } }
];

/* ---------------- Thuật ngữ ---------------- */
const CHESS_GLOSSARY = [
  { t:'Blunder', vi:'Sai lầm nghiêm trọng (mất quân/thua thế)' },
  { t:'Tempo', vi:'Nhịp – một nước đi có giá trị phát triển' },
  { t:'Zugzwang', vi:'Rơi vào thế buộc phải đi nhưng mọi nước đều có hại' },
  { t:'Fork', vi:'Đòn đôi (tấn công 2 mục tiêu)' },
  { t:'Pin', vi:'Ghim' },
  { t:'Skewer', vi:'Xiên' },
  { t:'Discovered attack', vi:'Đòn mở (quân phía trước mở đường cho quân phía sau)' },
  { t:'Double check', vi:'Chiếu đôi' },
  { t:'Gambit', vi:'Hy sinh quân/tốt để giành thế trận' },
  { t:'Sacrifice', vi:'Hy sinh quân' },
  { t:'Outpost', vi:'Ô tiền đồn' },
  { t:'Passed pawn', vi:'Tốt thông' },
  { t:'Isolated pawn', vi:'Tốt cô lập' },
  { t:'Doubled pawns', vi:'Tốt chồng' },
  { t:'Backward pawn', vi:'Tốt thụt lùi' },
  { t:'Open file', vi:'Cột mở (không còn tốt)' },
  { t:'Half-open file', vi:'Cột nửa mở' },
  { t:'Opposition', vi:'Đối lập (hai vua đối diện cách 1 ô)' },
  { t:'Stalemate', vi:'Hết nước – hòa' },
  { t:'Checkmate', vi:'Chiếu bí' },
  { t:'Castling', vi:'Nhập thành' },
  { t:'En passant', vi:'Bắt tốt qua đường' },
  { t:'Promotion', vi:'Phong cấp' },
  { t:'Underpromotion', vi:'Phong cấp quân nhỏ (Xe/Tượng/Mã)' },
  { t:'Fianchetto', vi:'Phát triển Tượng ra cánh (b2/g2)' },
  { t:'Luft', vi:'"Cửa thoát" cho vua (một nước tốt)' },
  { t:'Greek gift', vi:'Hy sinh Tượng ở h7' },
  { t:'Prophylaxis', vi:'Nước phòng ngừa trước ý đồ đối phương' },
  { t:'Initiative', vi:'Thế chủ động' },
  { t:'Space advantage', vi:'Ưu thế không gian' },
  { t:'Material', vi:'Tổng giá trị quân' },
  { t:'Elo', vi:'Hệ số trình độ (Lichess/Chess.com dùng Glicko-2)' },
  { t:'Accuracy', vi:'Độ chính xác của các nước đi' },
  { t:'Puzzle rush', vi:'Chế độ giải puzzle liên tục tính giờ' },
  { t:'Chessable-style repetition', vi:'Học biến khai cuộc bằng lặp lại ngắt quãng' },
  { t:'Woodpecker method', vi:'Phương pháp gõ mổ: giải lại cùng bộ puzzle nhiều vòng' }
];

/* ---------------- 16 Unit lộ trình ---------------- */
const CHESS_UNITS = [
  { id:'c1', level:'newbie', title:'Bàn cờ & quân cờ', icon:'♟️', color:'#58cc02', tag:'board', desc:'64 ô, tên ô, giá trị quân' },
  { id:'c2', level:'newbie', title:'Cách đi từng quân', icon:'♞', color:'#7ac70c', tag:'pieces', desc:'Tốt, Mã, Tượng, Xe, Hậu, Vua' },
  { id:'c3', level:'noob', title:'Luật đặc biệt', icon:'🏰', color:'#1cb0f6', tag:'rules', desc:'Nhập thành, phong cấp, en passant' },
  { id:'c4', level:'noob', title:'Chiếu & chiếu bí', icon:'💀', color:'#1899d6', tag:'mate', desc:'Chiếu, chiếu bí, hòa' },
  { id:'c5', level:'pro', title:'Nguyên tắc khai cuộc', icon:'🎯', color:'#ce82ff', tag:'opening', desc:'Trung tâm, phát triển, nhập thành' },
  { id:'c6', level:'pro', title:'Chiến thuật cơ bản', icon:'🍴', color:'#a568cc', tag:'tactics1', desc:'Đòn đôi, ghim, xiên' },
  { id:'c7', level:'veteran', title:'Cấu trúc tốt', icon:'🧱', color:'#ff9600', tag:'pawns', desc:'Tốt thông, cô lập, tiền đồn' },
  { id:'c8', level:'veteran', title:'Mẫu chiếu bí kinh điển', icon:'🏵️', color:'#e08600', tag:'matepatterns', desc:'Hàng cuối, Smothered, Arabian…' },
  { id:'c9', level:'master', title:'Kế hoạch trung cuộc', icon:'🗺️', color:'#ff4b4b', tag:'middlegame', desc:'Đổi quân, tấn công vua, cột mở' },
  { id:'c10', level:'master', title:'Tàn cuộc cơ bản', icon:'♔', color:'#e03c3c', tag:'endgame', desc:'Vua+Hậu, Vua+Xe, tốt thông' },
  { id:'c11', level:'legend', title:'Tấn công vua & hy sinh', icon:'🔥', color:'#00cd9c', tag:'attack', desc:'Greek gift, đòn bẩy h-pawn' },
  { id:'c12', level:'legend', title:'Hệ thống khai cuộc', icon:'📚', color:'#00a87d', tag:'opening2', desc:'Chọn 1 Trắng + 2 Đen, học sâu' },
  { id:'c13', level:'god', title:'Tính toán & ứng viên', icon:'🧠', color:'#7c3aed', tag:'calculation', desc:'Kotov, cây tính toán, nước cưỡng bức' },
  { id:'c14', level:'god', title:'Phòng thủ & phản công', icon:'🛡️', color:'#6d28d9', tag:'defense', desc:'Chống blunder, phản công trung tâm' },
  { id:'c15', level:'hacker', title:'Kỹ thuật engine-level', icon:'🤖', color:'#0f766e', tag:'engine', desc:'Độ chính xác, học từ engine' },
  { id:'c16', level:'hacker', title:'Phong cách & tâm lý', icon:'🎭', color:'#115e59', tag:'mastery', desc:'Chọn thế trận, quản lý thời gian' }
];

/* ---------------- Bài kiểm tra xếp lớp cờ vua ---------------- */
/* type: 'quiz' | 'move' | 'mate' */
const CHESS_PLACEMENT = [
  { type:'quiz', q:'Bàn cờ vua có bao nhiêu ô?', opts:['36','64','81','100'], a:1 },
  { type:'quiz', q:'Quân nào nhảy qua được quân khác?', opts:['Tượng','Xe','Mã','Hậu'], a:2 },
  { type:'quiz', q:'Nhập thành di chuyển những quân nào?', opts:['Vua + Hậu','Vua + Xe','Xe + Tượng','Vua + Mã'], a:1 },
  { type:'quiz', q:'Hết nước (không bị chiếu mà không đi được) là…', opts:['Thua','Hòa','Thắng','Đi lại'], a:1 },
  { type:'quiz', q:'1.e4 e5 2.Nf3 Nc6 – nước thứ 3 hay nhất cho Trắng?', opts:['Bc4 (Italian)','Qh5 (đưa hậu sớm)','h4','Ke2'], a:0 },
  { type:'quiz', q:'Nước đi nào KHÔNG nên làm trong khai cuộc?', opts:['Phát triển Mã','Đưa Hậu ra sớm','Nhập thành','Chiếm trung tâm'], a:1 },
  { type:'quiz', q:'Tốt thông (passed pawn) là tốt…', opts:['Đã phong cấp','Không bị tốt địch chặn/ăn','Ở biên','Bị chồng'], a:1 },
  { type:'quiz', q:'"Đối lập" trong tàn cuộc nghĩa là gì?', opts:['Hai vua đối diện cách 1 ô','Hai xe đối diện','Đổi tốt','Hai hậu'], a:0 },
  { type:'quiz', q:'Kỹ thuật Lucena dùng cho tàn cuộc nào?', opts:['Vua+Hậu','Tốt hàng 7 + Xe','2 Mã','Vua+Tượng'], a:1 },
  { type:'quiz', q:'"Ứng viên nước đi" (Kotov) nên có bao nhiêu nước?', opts:['1','3–5','8–10','Tất cả'], a:1 },
  { type:'move', fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', prompt:'Chiếu bí trong 1 nước', accept:[['a1','a8']], why:'Ra8# – chiếu bí hàng cuối.' },
  { type:'move', fen:'2r1k3/8/8/1N2P3/8/8/8/4K3 w - - 0 1', prompt:'Tìm đòn đôi thắng Xe', accept:[['b5','d6']], why:'Nd6+ đòn đôi Vua + Xe.' }
];
