/* ================= CONTENT: STORIES & SPEAK ROOM ================= */
const STORIES = [
{
  id:"s1", level:"A1", title:"The Lost Cat", icon:"🐈", color:"#58cc02", minutes:4,
  desc:"Một chú mèo đi lạc và cậu bé tốt bụng.",
  lines:[
    {t:"One morning, Ben sees a small black cat in his garden.", vi:"Một buổi sáng, Ben nhìn thấy một con mèo đen nhỏ trong vườn nhà mình."},
    {t:"The cat is wet and cold. It looks very sad.", vi:"Con mèo ướt và lạnh. Nó trông rất buồn."},
    {t:"'Poor cat! Where is your home?' Ben says.", vi:"'Tội nghiệp mèo con! Nhà bạn ở đâu?' Ben nói."},
    {t:"He gives the cat some milk and a warm box to sleep in.", vi:"Cậu cho mèo một ít sữa và một cái hộp ấm để ngủ."},
    {t:"The next day, Ben makes a poster: 'Lost cat. Is it yours?'", vi:"Hôm sau, Ben làm một tấm áp phích: 'Mèo lạc. Có phải của bạn không?'"},
    {t:"He puts the poster on the trees near his house.", vi:"Cậu dán áp phích lên những cái cây gần nhà."},
    {t:"In the afternoon, an old woman calls him. 'My cat, Lucky, is lost!'", vi:"Buổi chiều, một bà cụ gọi cho cậu. 'Con mèo may mắn của tôi bị lạc!'"},
    {t:"She comes to Ben's house and smiles. 'That is Lucky!'", vi:"Bà đến nhà Ben và mỉm cười. 'Đúng là Lucky rồi!'"},
    {t:"Ben is happy. The cat has a home, and he has a new friend.", vi:"Ben rất vui. Con mèo đã có nhà, còn cậu có thêm một người bạn mới."}
  ],
  questions:[
    {q:"Where does Ben see the cat?", opts:["In his garden","At school","In the park","At the shop"], a:0, ex:"'in his garden'"},
    {q:"How does the cat feel?", opts:["Happy and warm","Wet, cold and sad","Hungry and angry","Fast and strong"], a:1, ex:"'The cat is wet and cold. It looks very sad.'"},
    {q:"Who is the owner of the cat?", opts:["Ben's teacher","An old woman","Ben's sister","A young boy"], a:1, ex:"'an old woman calls him'"}
  ]
},
{
  id:"s2", level:"A2", title:"The Birthday Surprise", icon:"🎂", color:"#1cb0f6", minutes:5,
  desc:"Một bữa tiệc sinh nhật bất ngờ dành cho Hoa.",
  lines:[
    {t:"Hoa thought everyone had forgotten her birthday.", vi:"Hoa tưởng mọi người đã quên sinh nhật cô ấy."},
    {t:"Her friends were quiet all day, and nobody said 'Happy birthday'.", vi:"Bạn bè im lặng cả ngày, và không ai nói 'Chúc mừng sinh nhật'."},
    {t:"She was a little sad, but she didn't say anything.", vi:"Cô hơi buồn, nhưng không nói gì."},
    {t:"After school, her best friend Mai asked: 'Can you come to my house? I need help with homework.'", vi:"Sau giờ học, bạn thân Mai hỏi: 'Bạn đến nhà tớ được không? Tớ cần giúp làm bài tập.'"},
    {t:"When Hoa opened the door, all her friends jumped out and shouted 'Surprise!'", vi:"Khi Hoa mở cửa, tất cả bạn bè nhảy ra và hét 'Bất ngờ chưa!'"},
    {t:"There was a big chocolate cake with candles, balloons, and music.", vi:"Có một chiếc bánh sô-cô-la lớn với nến, bóng bay và âm nhạc."},
    {t:"Hoa couldn't believe her eyes. 'You remembered!' she said happily.", vi:"Hoa không thể tin vào mắt mình. 'Các bạn vẫn nhớ!' cô nói trong niềm vui."},
    {t:"They ate cake, played games and took funny photos together.", vi:"Họ ăn bánh, chơi trò chơi và chụp ảnh vui nhộn cùng nhau."},
    {t:"It was the best birthday of her life.", vi:"Đó là sinh nhật tuyệt vời nhất trong cuộc đời cô ấy."}
  ],
  questions:[
    {q:"Why was Hoa sad during the day?", opts:["She lost her phone","She thought her friends forgot her birthday","She had a test","It was raining"], a:1, ex:"'Hoa thought everyone had forgotten her birthday.'"},
    {q:"What did Mai ask Hoa to do?", opts:["Come to her house to help with homework","Go shopping","Call the teacher","Clean the classroom"], a:0, ex:"'Can you come to my house? I need help with homework.'"},
    {q:"What happened when Hoa opened the door?", opts:["The room was empty","Her friends shouted 'Surprise!'","It started raining","Somebody called her"], a:1, ex:"'...all her friends jumped out and shouted Surprise!'"}
  ]
},
{
  id:"s3", level:"B1", title:"A Message in a Bottle", icon:"🍾", color:"#ff9600", minutes:6,
  desc:"Lá thư trong chai trôi dạt vào bờ biển Việt Nam.",
  lines:[
    {t:"Last month, a fisherman found a glass bottle on a beach in Quang Nam.", vi:"Tháng trước, một ngư dân tìm thấy một cái chai thủy tinh trên bờ biển ở Quảng Nam."},
    {t:"Inside the bottle, there was a letter written in English.", vi:"Bên trong chai có một lá thư viết bằng tiếng Anh."},
    {t:"The letter said: 'My name is Emma. I am nine years old and I live in Australia.'", vi:"Lá thư viết: 'Tôi tên là Emma. Tôi chín tuổi và sống ở Úc.'"},
    {t:"'I put this letter in the sea on my birthday. Please write to me!'", vi:"'Tôi thả lá thư này xuống biển vào ngày sinh nhật. Hãy viết thư cho tôi nhé!'"},
    {t:"The fisherman's daughter, Linh, decided to write back in English.", vi:"Con gái của ngư dân, Linh, quyết định viết thư trả lời bằng tiếng Anh."},
    {t:"She wrote about her town, her school and her favourite food.", vi:"Cô viết về thị trấn, trường học và món ăn yêu thích của mình."},
    {t:"Six weeks later, an envelope arrived from Australia. Emma had written back!", vi:"Sáu tuần sau, một phong thư đến từ Úc. Emma đã viết thư hồi âm!"},
    {t:"Since then, the two girls have exchanged letters every month.", vi:"Từ đó đến nay, hai cô gái trao đổi thư từ mỗi tháng."},
    {t:"'Writing letters is slow,' Linh says, 'but it is much more exciting than a text message.'", vi:"'Viết thư thì chậm,' Linh nói, 'nhưng thú vị hơn tin nhắn nhiều.'"}
  ],
  questions:[
    {q:"Where did the fisherman find the bottle?", opts:["In a river in Australia","On a beach in Quang Nam","In a lake","In a market"], a:1, ex:"'...on a beach in Quang Nam.'"},
    {q:"Who wrote the letter in the bottle?", opts:["A nine-year-old girl from Australia","A teacher from England","Linh's friend","The fisherman"], a:0, ex:"'My name is Emma. I am nine years old and I live in Australia.'"},
    {q:"What did Linh decide to do?", opts:["Throw the bottle back","Write back in English","Call Emma on the phone","Visit Australia"], a:1, ex:"'...decided to write back in English.'"},
    {q:"How do the girls keep in touch now?", opts:["They exchange letters every month","They meet every week","They send text messages","They talk on video calls"], a:0, ex:"'...the two girls have exchanged letters every month.'"}
  ]
},
{
  id:"s4", level:"B2", title:"The Startup Pitch", icon:"🚀", color:"#a568cc", minutes:7,
  desc:"Một buổi thuyết trình gọi vốn đầy căng thẳng.",
  lines:[
    {t:"The room was silent as Linh stood up to present her idea to a panel of investors.", vi:"Căn phòng im lặng khi Linh đứng lên trình bày ý tưởng của mình trước hội đồng nhà đầu tư."},
    {t:"She took a deep breath and began: 'Every year, millions of students waste hours searching for learning materials.'", vi:"Cô hít một hơi thật sâu và bắt đầu: 'Mỗi năm, hàng triệu học sinh lãng phí hàng giờ để tìm kiếm tài liệu học tập.'"},
    {t:"'Our app solves this problem by collecting the best free resources in one place.'", vi:"'Ứng dụng của chúng tôi giải quyết vấn đề này bằng cách tập hợp những nguồn tài nguyên miễn phí tốt nhất ở một nơi.'"},
    {t:"One investor interrupted her: 'What makes you different from your competitors?'", vi:"Một nhà đầu tư ngắt lời cô: 'Điều gì khiến các bạn khác biệt so với đối thủ cạnh tranh?'"},
    {t:"Linh paused. She had prepared for this question, but her heart was beating fast.", vi:"Linh dừng lại. Cô đã chuẩn bị cho câu hỏi này, nhưng tim cô đập rất nhanh."},
    {t:"'Unlike other platforms, we work directly with teachers,' she replied confidently. 'That is why our content is more reliable and up to date.'", vi:"'Khác với các nền tảng khác, chúng tôi làm việc trực tiếp với giáo viên,' cô trả lời một cách tự tin. 'Đó là lý do nội dung của chúng tôi đáng tin cậy hơn và luôn cập nhật.'"},
    {t:"The room nodded. By the end of the presentation, two investors had asked for a follow-up meeting.", vi:"Căn phòng gật gù. Kết thúc buổi thuyết trình, hai nhà đầu tư đã xin một buổi gặp tiếp theo."},
    {t:"Walking out of the building, Linh smiled. She had not only defended her idea; she had proved something to herself.", vi:"Bước ra khỏi tòa nhà, Linh mỉm cười. Cô không chỉ bảo vệ được ý tưởng của mình; cô còn chứng minh được điều gì đó với chính bản thân."}
  ],
  questions:[
    {q:"What problem does Linh's app solve?", opts:["Students waste time searching for learning materials","Teachers don't have jobs","Investors have too much money","Schools are too expensive"], a:0, ex:"'...millions of students waste hours searching for learning materials.'"},
    {q:"What makes her app different from competitors?", opts:["It is completely free","It works directly with teachers","It is only in Vietnamese","It has famous investors"], a:1, ex:"'Unlike other platforms, we work directly with teachers.'"},
    {q:"How did Linh answer the investor's question?", opts:["Nervously","Confidently","Angrily","She refused to answer"], a:1, ex:"'she replied confidently'"},
    {q:"What was the result of the presentation?", opts:["Nobody was interested","Two investors asked for a follow-up meeting","She raised one million dollars on the spot","The investors left early"], a:1, ex:"'...two investors had asked for a follow-up meeting.'"}
  ]
},
{
  id:"s5", level:"C2", title:"The Translator's Dilemma", icon:"📜", color:"#7c3aed", minutes:8,
  desc:"Một dịch giả đứng trước lựa chọn không thể vẹn toàn giữa trung thành và hay.",
  lines:[
    {t:"For months, Clara had been wrestling with a single sentence in the final chapter of the novel.", vi:"Suốt nhiều tháng, Clara đã vật lộn với một câu duy nhất trong chương cuối của cuốn tiểu thuyết."},
    {t:"The original was elegantly ambiguous: depending on where the reader paused, the ending became either an act of forgiveness or an act of farewell.", vi:"Nguyên tác mơ hồ một cách tinh tế: tùy chỗ người đọc ngừng lại, cái kết trở thành hoặc một hành động tha thứ, hoặc một lời từ biệt."},
    {t:"Its author had famously insisted, in interviews and in marginalia, that meaning should never be explained, only evoked.", vi:"Tác giả nổi tiếng khăng khăng, trong các cuộc phỏng vấn lẫn bên lề bản thảo, rằng ý nghĩa không bao giờ nên được giải thích, chỉ nên được khơi gợi."},
    {t:"Clara produced four drafts. The first was scrupulously faithful and read like a railway timetable.", vi:"Clara viết bốn bản nháp. Bản đầu tiên trung thành một cách nghiêm ngặt và đọc lên như thể lịch tàu hỏa."},
    {t:"The second was eloquent – reviewers would have adored it – but it chose a side, and in choosing had betrayed the author's doubleness.", vi:"Bản thứ hai hùng hồn – các nhà phê bình hẳn sẽ mê mẩn – nhưng nó chọn một phía, và bằng việc chọn phía, nó đã phản bội sự nước đôi của tác giả."},
    {t:"The third draft hid the ambiguity so subtly that even her editor, a meticulous reader, missed it entirely.", vi:"Bản thứ ba giấu sự mơ hồ tinh vi đến mức ngay cả biên tập viên của cô, một người đọc tỉ mỉ, cũng bỏ lỡ hoàn toàn."},
    {t:"It was the fourth that finally satisfied her: a single comma, moved four words to the left, let the sentence breathe in both directions at once.", vi:"Chính bản thứ tư mới làm cô hài lòng: một dấu phẩy duy nhất, dời sang trái bốn từ, để câu văn hít thở được cả hai hướng cùng một lúc."},
    {t:"Critics would later call the translation 'unprecedented in its fidelity', though few suspected that its most profound decision was invisible.", vi:"Các nhà phê bình sau này gọi bản dịch là 'trung thành chưa từng có tiền lệ', dù ít ai ngờ rằng quyết định sâu sắc nhất của nó lại vô hình."},
    {t:"Clara herself never explained it. Some truths, she had learned, survive only when they remain unspoken.", vi:"Bản thân Clara không bao giờ giải thích điều đó. Có những sự thật, cô đã học được, chỉ sống sót khi chúng còn chưa được nói ra."}
  ],
  questions:[
    {q:"Why was the original sentence difficult to translate?", opts:["It was written in an unusual dialect","Its ambiguity made it mean forgiveness or farewell depending on how it was read","It contained several grammatical errors","The author refused to allow a translation"], a:1, ex:"'...depending on where the reader paused, the ending became either an act of forgiveness or an act of farewell.'"},
    {q:"What happened to the second draft?", opts:["It was too literal and boring","It was eloquent but chose one interpretation","It was lost before publication","It was praised by the author"], a:1, ex:"'The second was eloquent... but it chose a side...'"},
    {q:"What was Clara's final solution?", opts:["She added a footnote explaining the ambiguity","She moved a single comma to let the sentence work both ways","She rewrote the whole chapter","She asked the author for advice"], a:1, ex:"'...a single comma, moved four words to the left, let the sentence breathe in both directions at once.'"},
    {q:"The phrase 'in its fidelity' refers to:", opts:["The translation's faithfulness to the original","The critics' loyalty to the publisher","The author's honesty in interviews","The editor's meticulous reading"], a:0, ex:"fidelity = sự trung thành (với nguyên tác)."}
  ]
}];

/* ---------------- SPEAK ROOM SCENARIOS ---------------- */
const SPEAK_SCENARIOS = [
{
  id:"sp1", level:"A1", title:"Tự giới thiệu bản thân", icon:"🙋", color:"#58cc02",
  desc:"Giới thiệu tên, tuổi, quê quán, sở thích.",
  opener:{t:"Hi there! Nice to meet you. What's your name?", vi:"Xin chào! Rất vui được gặp bạn. Bạn tên là gì?"},
  turns:[
    {q:["Where do you live?","What city do you live in?"], a:"I live in Ho Chi Minh City.", vi:"Tôi sống ở Thành phố Hồ Chí Minh."},
    {q:["How old are you?","tell me your age"], a:"I am twenty two years old.", vi:"Tôi 22 tuổi."},
    {q:["What do you do?","Do you work or study?"], a:"I am a student. I study English every day.", vi:"Tôi là sinh viên. Tôi học tiếng Anh mỗi ngày."},
    {q:["What do you like doing in your free time?","your hobbies"], a:"In my free time, I like listening to music and playing football.", vi:"Lúc rảnh tôi thích nghe nhạc và chơi bóng đá."},
    {q:["Why are you learning English?"], a:"I am learning English because I want a better job and I love travelling.", vi:"Tôi học tiếng Anh vì tôi muốn có công việc tốt hơn và tôi thích du lịch."}
  ],
  closer:{t:"That's great! It was really nice talking to you. Goodbye!", vi:"Tuyệt lắm! Rất vui được nói chuyện với bạn. Tạm biệt!"}
},
{
  id:"sp2", level:"A2", title:"Gọi món tại nhà hàng", icon:"🍽️", color:"#1cb0f6",
  desc:"Đặt bàn, gọi món, hỏi về món ăn, thanh toán.",
  opener:{t:"Good evening! Welcome to Golden Lotus Restaurant. A table for one?", vi:"Chào buổi tối! Chào mừng đến nhà hàng Golden Lotus. Bạn đi một mình phải không?"},
  turns:[
    {q:["How many people?","table for"], a:"A table for two, please. Near the window if possible.", vi:"Cho tôi một bàn hai người. Gần cửa sổ nếu được."},
    {q:["Would you like to see the menu?","Can I get you something to drink?"], a:"Yes, please. Can I have the menu? And I would like some iced tea.", vi:"Vâng, vui lòng cho tôi thực đơn. Và tôi muốn một ít trà đá."},
    {q:["Are you ready to order?","What would you like to eat?"], a:"Yes. I would like the beef noodles and a green salad, please.", vi:"Vâng. Tôi muốn mì bò và một phần salad rau xanh."},
    {q:["Is everything okay with your food?","How is your meal?"], a:"Yes, it's delicious, thank you. Could we have the bill, please?", vi:"Vâng, ngon lắm, cảm ơn. Cho chúng tôi thanh toán nhé?"},
    {q:["How would you like to pay?","cash or card"], a:"By card, please. Here you are.", vi:"Trả bằng thẻ ạ. Của bạn đây."}
  ],
  closer:{t:"Thank you! Here is your receipt. Have a lovely evening!", vi:"Cảm ơn! Đây là hóa đơn của bạn. Chúc buổi tối vui vẻ!"}
},
{
  id:"sp3", level:"B1", title:"Phỏng vấn xin việc", icon:"💼", color:"#ff9600",
  desc:"Trả lời các câu hỏi phỏng vấn phổ biến bằng tiếng Anh.",
  opener:{t:"Good morning, thank you for coming in today. Please, have a seat. Could you tell me a little about yourself?", vi:"Chào buổi sáng, cảm ơn bạn đã đến. Mời ngồi. Bạn có thể giới thiệu đôi nét về bản thân không?"},
  turns:[
    {q:["tell me about yourself","introduce yourself"], a:"I have been working in marketing for three years, and I am very interested in digital communication.", vi:"Tôi đã làm marketing được ba năm, và tôi rất quan tâm đến truyền thông số."},
    {q:["What are your strengths?","greatest strength"], a:"I learn quickly and I work well in a team. I always pay attention to details.", vi:"Tôi học nhanh và làm việc nhóm tốt. Tôi luôn chú ý đến chi tiết."},
    {q:["What is your weakness?","weaknesses"], a:"Sometimes I focus too much on details, but I am learning to manage my time better.", vi:"Đôi khi tôi quá tập trung vào chi tiết, nhưng tôi đang học cách quản lý thời gian tốt hơn."},
    {q:["Why do you want to work here?","Why this company?"], a:"I admire your products and I want to develop my skills in a professional environment.", vi:"Tôi ngưỡng mộ sản phẩm của công ty và tôi muốn phát triển kỹ năng trong môi trường chuyên nghiệp."},
    {q:["Where do you see yourself in five years?","future plans"], a:"In five years, I would like to become a team leader and manage my own projects.", vi:"Trong năm năm tới, tôi muốn trở thành trưởng nhóm và quản lý dự án của riêng mình."}
  ],
  closer:{t:"Thank you for your time. We will contact you about the next steps. Have a nice day!", vi:"Cảm ơn bạn đã dành thời gian. Chúng tôi sẽ liên hệ về các bước tiếp theo. Chúc một ngày tốt lành!"}
},
{
  id:"sp4", level:"B2", title:"Đàm phán với đối tác", icon:"🤝", color:"#a568cc",
  desc:"Thương lượng giá, thời hạn và điều khoản hợp đồng.",
  opener:{t:"Thanks for joining the call. We'd like to discuss the terms of the new contract. As you know, we are asking for a 10% reduction in unit price.", vi:"Cảm ơn đã tham gia cuộc gọi. Chúng tôi muốn thảo luận điều khoản hợp đồng mới. Như bạn biết, chúng tôi đề nghị giảm 10% đơn giá."},
  turns:[
    {q:["What do you think about","10%","reduction","price"], a:"I understand your position, but a ten percent reduction is difficult for us because our costs have increased.", vi:"Tôi hiểu quan điểm của bạn, nhưng giảm mười phần trăm là khó với chúng tôi vì chi phí đã tăng."},
    {q:["So what can you offer?","Any alternative","propose"], a:"If you increase the order quantity, we could offer a five percent discount.", vi:"Nếu bạn tăng số lượng đặt hàng, chúng tôi có thể giảm giá năm phần trăm."},
    {q:["What about delivery?","Can you deliver"], a:"We can deliver within three weeks, and we will include free shipping for orders over ten thousand dollars.", vi:"Chúng tôi có thể giao trong ba tuần, và miễn phí vận chuyển cho đơn hàng trên mười nghìn đô la."},
    {q:["payment terms","How about payment"], a:"We would like payment within thirty days of delivery.", vi:"Chúng tôi muốn thanh toán trong vòng ba mươi ngày sau khi giao hàng."},
    {q:["Do we have a deal?","Can we agree","final"], a:"Yes, I think we have a deal. I will send you the revised contract today.", vi:"Vâng, tôi nghĩ chúng ta đã thống nhất. Tôi sẽ gửi bạn hợp đồng chỉnh sửa hôm nay."}
  ],
  closer:{t:"Excellent. It was a pleasure negotiating with you. We look forward to a long partnership.", vi:"Tuyệt vời. Rất vui được đàm phán với bạn. Chúng tôi mong chờ một sự hợp tác lâu dài."}
}];

/* Mẫu câu giao tiếp thường dùng (phrasebook) */
const PHRASES = [
  {cat:"Chào hỏi & xã giao", icon:"👋", items:[
    {en:"How's it going?", vi:"Dạo này thế nào?"},
    {en:"Long time no see!", vi:"Lâu rồi không gặp!"},
    {en:"What have you been up to?", vi:"Dạo này bạn đang làm gì?"},
    {en:"I'm doing well, thanks. And you?", vi:"Tôi khỏe, cảm ơn. Còn bạn?"},
    {en:"Catch you later!", vi:"Hẹn gặp lại sau nhé!"},
    {en:"Take care!", vi:"Bảo trọng nhé!"}
  ]},
  {cat:"Nhờ vả & Lịch sự", icon:"🙏", items:[
    {en:"Could you do me a favour?", vi:"Bạn có thể giúp tôi một việc được không?"},
    {en:"Would you mind opening the window?", vi:"Bạn có phiền mở giúp cửa sổ không?"},
    {en:"I was wondering if you could help me.", vi:"Tôi không biết bạn có thể giúp tôi không."},
    {en:"No problem at all.", vi:"Không có gì đâu."},
    {en:"I really appreciate it.", vi:"Tôi rất cảm kích điều đó."},
    {en:"Excuse me, could you say that again?", vi:"Xin lỗi, bạn có thể nói lại được không?"}
  ]},
  {cat:"Đưa ý kiến & Bàn luận", icon:"💬", items:[
    {en:"In my opinion, ...", vi:"Theo ý kiến của tôi, ..."},
    {en:"I see your point, but ...", vi:"Tôi hiểu ý bạn, nhưng ..."},
    {en:"That's a good point.", vi:"Ý hay đấy."},
    {en:"I couldn't agree more.", vi:"Tôi hoàn toàn đồng ý."},
    {en:"It depends on the situation.", vi:"Còn tùy vào tình huống."},
    {en:"Let me think about it.", vi:"Để tôi suy nghĩ đã."}
  ]},
  {cat:"Công sở & Họp", icon:"💼", items:[
    {en:"Let's get started, shall we?", vi:"Chúng ta bắt đầu nhé?"},
    {en:"I'd like to add something here.", vi:"Tôi muốn bổ sung một điều ở đây."},
    {en:"Could you elaborate on that?", vi:"Bạn có thể nói rõ hơn về điều đó không?"},
    {en:"Let's touch base next week.", vi:"Tuần sau chúng ta trao đổi nhanh nhé."},
    {en:"To sum up, ...", vi:"Tóm lại, ..."},
    {en:"I'll get back to you by Friday.", vi:"Tôi sẽ phản hồi bạn trước thứ Sáu."}
  ]},
  {cat:"Du lịch & Chỉ đường", icon:"🧭", items:[
    {en:"How do I get to the train station?", vi:"Tôi đến ga tàu bằng cách nào?"},
    {en:"Is it within walking distance?", vi:"Nó có đi bộ tới được không?"},
    {en:"Go straight ahead and turn left.", vi:"Đi thẳng rồi rẽ trái."},
    {en:"I'd like to book a room for two nights.", vi:"Tôi muốn đặt phòng hai đêm."},
    {en:"Is breakfast included?", vi:"Có bao gồm bữa sáng không?"},
    {en:"Could you take a photo of us, please?", vi:"Bạn chụp giúp chúng tôi một tấm ảnh nhé?"}
  ]},
  {cat:"Cảm xúc & Phản hồi", icon:"😊", items:[
    {en:"That sounds great!", vi:"Nghe tuyệt đấy!"},
    {en:"I'm really sorry to hear that.", vi:"Tôi rất tiếc khi nghe điều đó."},
    {en:"Never mind, it's not a big deal.", vi:"Không sao, chuyện nhỏ mà."},
    {en:"I'm so proud of you!", vi:"Tôi rất tự hào về bạn!"},
    {en:"Good luck! You can do it!", vi:"Chúc may mắn! Bạn làm được mà!"},
    {en:"What a pity!", vi:"Thật đáng tiếc!"}
  ]}
];
