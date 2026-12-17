/* ================= CONTENT: VOCABULARY & GRAMMAR =================
   Units follow CEFR: A1 -> A2 -> B1 -> B2 -> C1
   word: {w, ipa, vi, en(example), g(grammar note optional)}
   grammar quiz q: {t,q,opts,a,ex}
=================================================================== */
const VOCAB_UNITS = [
/* ---------------- A1 ---------------- */
{
  id:"a1-u1", level:"A1", title:"Chào hỏi & Giới thiệu", icon:"👋", color:"#58cc02",
  desc:"Greetings, numbers, personal information",
  words:[
    {w:"hello", ipa:"/həˈləʊ/", vi:"xin chào", en:"Hello! My name is Lan."},
    {w:"name", ipa:"/neɪm/", vi:"tên", en:"Her name is Maria."},
    {w:"friend", ipa:"/frend/", vi:"bạn bè", en:"Tom is my best friend."},
    {w:"good", ipa:"/ɡʊd/", vi:"tốt, giỏi", en:"She is a good teacher."},
    {w:"morning", ipa:"/ˈmɔːnɪŋ/", vi:"buổi sáng", en:"Good morning! How are you?"},
    {w:"country", ipa:"/ˈkʌntri/", vi:"đất nước", en:"Vietnam is a beautiful country."},
    {w:"student", ipa:"/ˈstjuːdnt/", vi:"học sinh, sinh viên", en:"I am a student at this school."},
    {w:"teacher", ipa:"/ˈtiːtʃə/", vi:"giáo viên", en:"The teacher speaks English slowly."},
    {w:"nice", ipa:"/naɪs/", vi:"tốt, dễ chịu", en:"Nice to meet you!"},
    {w:"year", ipa:"/jɪə/", vi:"năm; tuổi", en:"I am twenty years old this year."}
  ],
  grammar:{
    title:"Đại từ nhân xưng & động từ to be",
    points:[
      {h:"I am / You are / He is", p:["Dùng am với I, are với you/we/they, is với he/she/it.","Trong văn nói, ta thường viết tắt: I'm, you're, he's, she's, it's, we're, they're."], ex:[{t:"I am a student. → I'm a student.", k:"good"},{t:"He are my friend.", k:"bad"},{t:"He is my friend.", k:"good"}]},
      {h:"Câu hỏi với to be", p:["Đảo động từ to be lên trước chủ ngữ để tạo câu hỏi.","Are you a teacher? – Yes, I am. / No, I'm not."], ex:[{t:"Is she from Vietnam?", k:"good"},{t:"What is your name?", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"___ you a student?", opts:["Am","Is","Are","Be"], a:2, ex:"Với 'you' ta dùng 'Are'."},
      {t:"mcq", q:"She ___ my best friend.", opts:["am","is","are","be"], a:1, ex:"She đi với 'is'."},
      {t:"fill", q:"I ___ Lan. (be)", a:"am", alt:["'m"], ex:"I am = I'm."},
      {t:"wordbank", q:"Dịch sang tiếng Anh: 'Anh ấy là một giáo viên.'", a:"He is a teacher", extra:["are","am"], ex:"He is a teacher."},
      {t:"mcq", q:"'Nice to meet you!' – Đáp lại thế nào?", opts:["Nice to meet you, too!","I am fine.","Good morning!","Yes, please."], a:0, ex:"Câu đáp tự nhiên nhất là 'Nice to meet you, too!'"},
      {t:"fill", q:"Good ___, teacher! (buổi sáng)", a:"morning", ex:"Good morning!"},
      {t:"wordbank", q:"Dịch: 'Tên của tôi là Nam.'", a:"My name is Nam", extra:["are","your"], ex:"My name is Nam."},
      {t:"speak", say:"Hello! My name is Lan. Nice to meet you.", vi:"Xin chào! Tôi tên là Lan. Rất vui được gặp bạn.", a:"Hello! My name is Lan. Nice to meet you."}
    ]
  }
},
{
  id:"a1-u2", level:"A1", title:"Gia đình & Con người", icon:"👨‍👩‍👧", color:"#1cb0f6",
  desc:"Family members, describing people",
  words:[
    {w:"family", ipa:"/ˈfæməli/", vi:"gia đình", en:"I love my family very much."},
    {w:"mother", ipa:"/ˈmʌðə/", vi:"mẹ", en:"My mother cooks dinner every evening."},
    {w:"father", ipa:"/ˈfɑːðə/", vi:"bố", en:"My father works in a bank."},
    {w:"sister", ipa:"/ˈsɪstə/", vi:"chị, em gái", en:"My sister is ten years old."},
    {w:"brother", ipa:"/ˈbrʌðə/", vi:"anh, em trai", en:"Her brother plays football well."},
    {w:"old", ipa:"/əʊld/", vi:"già, cũ; ...tuổi", en:"How old are you? – I am twenty."},
    {w:"young", ipa:"/jʌŋ/", vi:"trẻ", en:"The young man is very tall."},
    {w:"tall", ipa:"/tɔːl/", vi:"cao", en:"My father is tall and strong."},
    {w:"kind", ipa:"/kaɪnd/", vi:"tốt bụng", en:"My grandmother is very kind."},
    {w:"happy", ipa:"/ˈhæpi/", vi:"vui vẻ, hạnh phúc", en:"We are happy together."}
  ],
  grammar:{
    title:"Danh từ số ít / số nhiều & this – that",
    points:[
      {h:"Thêm -s để thành số nhiều", p:["Đa số danh từ thêm -s: book → books.","Danh từ tận cùng -s, -sh, -ch, -x thêm -es: box → boxes.","Một số bất quy tắc: man → men, woman → women, child → children."], ex:[{t:"two brothers", k:"good"},{t:"three childs", k:"bad"},{t:"three children", k:"good"}]},
      {h:"This / That – These / Those", p:["This (gần, ít), these (gần, nhiều). That (xa, ít), those (xa, nhiều)."], ex:[{t:"This is my sister.", k:"good"},{t:"Those are my parents over there.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"These ___ my parents.", opts:["is","are","am","be"], a:1, ex:"'These' là số nhiều → dùng 'are'."},
      {t:"mcq", q:"I have two ___.", opts:["sister","sisters","sisteres","sister's"], a:1, ex:"Số nhiều của sister là sisters."},
      {t:"fill", q:"How ___ is your brother? – He is 12.", a:"old", ex:"Hỏi tuổi: How old..."},
      {t:"match", q:"Nối từ với nghĩa:", pairs:[["mother","mẹ"],["father","bố"],["brother","anh/em trai"],["young","trẻ"]]},
      {t:"wordbank", q:"Dịch: 'Gia đình tôi rất hạnh phúc.'", a:"My family is very happy", extra:["are","a"], ex:"My family is very happy."},
      {t:"mcq", q:"___ is my father. (ở gần)", opts:["This","These","Those","They"], a:0, ex:"Một người ở gần dùng 'This'."},
      {t:"fill", q:"My grandmother is very ___. (tốt bụng)", a:"kind", ex:"kind = tốt bụng"},
      {t:"wordbank", q:"Dịch: 'Chị gái tôi cao.'", a:"My sister is tall", extra:["are","short"], ex:"My sister is tall."}
    ]
  }
},
{
  id:"a1-u3", level:"A1", title:"Đồ ăn & Thói quen hằng ngày", icon:"🍜", color:"#ff9600",
  desc:"Food, daily routine, present simple",
  words:[
    {w:"eat", ipa:"/iːt/", vi:"ăn", en:"We eat breakfast at seven o'clock."},
    {w:"drink", ipa:"/drɪŋk/", vi:"uống", en:"She drinks coffee in the morning."},
    {w:"cook", ipa:"/kʊk/", vi:"nấu ăn", en:"My mother can cook very well."},
    {w:"breakfast", ipa:"/ˈbrekfəst/", vi:"bữa sáng", en:"I have breakfast with my family."},
    {w:"rice", ipa:"/raɪs/", vi:"cơm, gạo", en:"We eat rice every day."},
    {w:"water", ipa:"/ˈwɔːtə/", vi:"nước", en:"Please drink more water."},
    {w:"work", ipa:"/wɜːk/", vi:"làm việc", en:"I work from Monday to Friday."},
    {w:"sleep", ipa:"/sliːp/", vi:"ngủ", en:"Children sleep nine hours a night."},
    {w:"early", ipa:"/ˈɜːli/", vi:"sớm", en:"I get up early every morning."},
    {w:"usually", ipa:"/ˈjuːʒuəli/", vi:"thường xuyên", en:"She usually walks to work."}
  ],
  grammar:{
    title:"Thì hiện tại đơn & trạng từ tần suất",
    points:[
      {h:"Cấu trúc", p:["Khẳng định: S + V(s/es). Với he/she/it, thêm -s hoặc -es.","Phủ định: S + don't / doesn't + V.","Nghi vấn: Do / Does + S + V?"], ex:[{t:"She usually drinks tea.", k:"good"},{t:"He don't like coffee.", k:"bad"},{t:"He doesn't like coffee.", k:"good"}]},
      {h:"Trạng từ tần suất", p:["always (luôn luôn) – usually (thường) – often (hay) – sometimes (thỉnh thoảng) – never (không bao giờ).","Đứng TRƯỚC động từ thường, SAU động từ to be."], ex:[{t:"I always get up early.", k:"good"},{t:"She is never late.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"He ___ breakfast at 7 a.m.", opts:["have","has","having","haves"], a:1, ex:"He → has."},
      {t:"mcq", q:"___ she like coffee?", opts:["Do","Does","Is","Are"], a:1, ex:"She là ngôi thứ 3 số ít → Does."},
      {t:"fill", q:"I ___ get up at six. (always – luôn luôn)", a:"always", ex:"always đứng trước động từ thường."},
      {t:"mcq", q:"Chọn câu ĐÚNG:", opts:["She don't like tea.","She doesn't likes tea.","She doesn't like tea.","She not like tea."], a:2, ex:"doesn't + động từ nguyên thể."},
      {t:"wordbank", q:"Dịch: 'Tôi thường uống nước buổi sáng.'", a:"I usually drink water in the morning", extra:["eats","drinks"], ex:"I usually drink water in the morning."},
      {t:"wordbank", q:"Dịch: 'Mẹ tôi nấu cơm mỗi ngày.'", a:"My mother cooks rice every day", extra:["cook","eat"], ex:"My mother cooks rice every day."},
      {t:"fill", q:"Children ___ nine hours a night. (sleep)", a:"sleep", ex:"Children là số nhiều → sleep."},
      {t:"speak", say:"I usually get up early and eat breakfast with my family.", vi:"Tôi thường dậy sớm và ăn sáng cùng gia đình.", a:"I usually get up early and eat breakfast with my family."}
    ]
  }
},
{
  id:"a1-u4", level:"A1", title:"Màu sắc, Động vật & Miêu tả", icon:"🐱", color:"#ce82ff",
  desc:"Colors, animals, adjectives, there is/are",
  words:[
    {w:"red", ipa:"/red/", vi:"đỏ", en:"I have a red car."},
    {w:"blue", ipa:"/bluː/", vi:"xanh dương", en:"The sky is blue today."},
    {w:"cat", ipa:"/kæt/", vi:"con mèo", en:"The cat is sleeping on the sofa."},
    {w:"dog", ipa:"/dɒɡ/", vi:"con chó", en:"My dog can run very fast."},
    {w:"bird", ipa:"/bɜːd/", vi:"con chim", en:"A bird is singing in the tree."},
    {w:"fish", ipa:"/fɪʃ/", vi:"con cá", en:"There are many fish in the river."},
    {w:"big", ipa:"/bɪɡ/", vi:"to, lớn", en:"They live in a big house."},
    {w:"small", ipa:"/smɔːl/", vi:"nhỏ", en:"This shirt is too small for me."},
    {w:"beautiful", ipa:"/ˈbjuːtɪfl/", vi:"đẹp", en:"The garden is beautiful in spring."},
    {w:"fast", ipa:"/fɑːst/", vi:"nhanh", en:"He is a fast runner."}
  ],
  grammar:{
    title:"There is / There are & tính từ",
    points:[
      {h:"There is / There are", p:["There is + danh từ số ít: There is a cat in the room.","There are + danh từ số nhiều: There are two dogs.","Phủ định: There isn't / There aren't. Nghi vấn: Is there...? / Are there...?"], ex:[{t:"There is a big tree near my house.", k:"good"},{t:"There are many birds in the garden.", k:"good"}]},
      {h:"Tính từ miêu tả", p:["Tính từ đứng TRƯỚC danh từ hoặc SAU to be: a small cat = the cat is small.","Tính từ không đổi số nhiều: two small cats (không có 'smalls')."], ex:[{t:"two beautiful gardens", k:"good"},{t:"two beautifuls gardens", k:"bad"}]}
    ],
    quiz:[
      {t:"mcq", q:"___ a cat under the table.", opts:["There are","There is","There have","Have"], a:1, ex:"Một con mèo → There is."},
      {t:"mcq", q:"There ___ many fish in the river.", opts:["is","are","has","am"], a:1, ex:"fish số nhiều → are."},
      {t:"fill", q:"The sky is ___ today. (xanh dương)", a:"blue", ex:"blue = xanh dương"},
      {t:"match", q:"Nối từ với nghĩa:", pairs:[["dog","con chó"],["bird","con chim"],["big","to, lớn"],["fast","nhanh"]]},
      {t:"mcq", q:"Chọn câu ĐÚNG:", opts:["two smalls cats","two small cats","two cats smalls","small two cats"], a:1, ex:"Tính từ không thêm -s."},
      {t:"wordbank", q:"Dịch: 'Có một con mèo trong phòng.'", a:"There is a cat in the room", extra:["are","dog"], ex:"There is a cat in the room."},
      {t:"fill", q:"This shirt is too ___ for me. (nhỏ)", a:"small", ex:"small = nhỏ"},
      {t:"wordbank", q:"Dịch: 'Khu vườn rất đẹp.'", a:"The garden is very beautiful", extra:["are","fast"], ex:"The garden is very beautiful."}
    ]
  }
},
/* ---------------- A2 ---------------- */
{
  id:"a2-u1", level:"A2", title:"Du lịch & Phương hướng", icon:"✈️", color:"#1cb0f6",
  desc:"Travel, directions, past simple",
  words:[
    {w:"travel", ipa:"/ˈtrævl/", vi:"du lịch, đi lại", en:"I love to travel to new places."},
    {w:"ticket", ipa:"/ˈtɪkɪt/", vi:"vé", en:"I bought a train ticket to Hue."},
    {w:"hotel", ipa:"/həʊˈtel/", vi:"khách sạn", en:"We stayed at a nice hotel near the beach."},
    {w:"airport", ipa:"/ˈeəpɔːt/", vi:"sân bay", en:"The airport is thirty minutes from here."},
    {w:"left", ipa:"/left/", vi:"bên trái; đã rời đi", en:"Turn left at the bank."},
    {w:"right", ipa:"/raɪt/", vi:"bên phải; đúng", en:"The museum is on the right."},
    {w:"map", ipa:"/mæp/", vi:"bản đồ", en:"Can you show me on the map?"},
    {w:"visit", ipa:"/ˈvɪzɪt/", vi:"thăm, ghé thăm", en:"We visited Ha Long Bay last summer."},
    {w:"arrive", ipa:"/əˈraɪv/", vi:"đến nơi", en:"The train arrives at nine o'clock."},
    {w:"book", ipa:"/bʊk/", vi:"đặt (vé, phòng); cuốn sách", en:"I want to book a room for two nights."}
  ],
  grammar:{
    title:"Thì quá khứ đơn",
    points:[
      {h:"Cách dùng", p:["Diễn tả hành động đã kết thúc trong quá khứ, có thời gian xác định: yesterday, last week, two days ago, in 2020.","Động từ có quy tắc: thêm -ed (visit → visited, arrive → arrived)."], ex:[{t:"We visited Ha Long Bay last summer.", k:"good"},{t:"I buyed a ticket yesterday.", k:"bad"},{t:"I bought a ticket yesterday.", k:"good"}]},
      {h:"Phủ định & Nghi vấn", p:["Phủ định: S + didn't + V. Nghi vấn: Did + S + V?","Khi đã có did/didn't, động từ chính trở về nguyên mẫu."], ex:[{t:"Did you go to Da Nang?", k:"good"},{t:"Did you went to Da Nang?", k:"bad"}]}
    ],
    quiz:[
      {t:"mcq", q:"We ___ Ha Long Bay last summer.", opts:["visit","visited","visiting","visits"], a:1, ex:"Có 'last summer' → quá khứ đơn."},
      {t:"mcq", q:"___ you go to the beach yesterday?", opts:["Do","Did","Was","Are"], a:1, ex:"Câu hỏi quá khứ: Did + S + V?"},
      {t:"fill", q:"I ___ a train ticket to Hue two days ago. (buy → quá khứ)", a:"bought", ex:"buy → bought (bất quy tắc)."},
      {t:"mcq", q:"Chọn câu ĐÚNG:", opts:["I didn't went there.","I didn't go there.","I not went there.","I don't went there."], a:1, ex:"didn't + động từ nguyên thể."},
      {t:"wordbank", q:"Dịch: 'Khách sạn ở bên phải.'", a:"The hotel is on the right", extra:["left","at"], ex:"The hotel is on the right."},
      {t:"wordbank", q:"Dịch: 'Tôi muốn đặt một phòng cho hai đêm.'", a:"I want to book a room for two nights", extra:["ticket","fly"], ex:"I want to book a room for two nights."},
      {t:"fill", q:"The hotel is not ___ from the beach – just a short walk. (xa)", a:"far", ex:"far from = xa cách."}, 
      {t:"speak", say:"Excuse me, could you tell me how to get to the museum?", vi:"Xin lỗi, bạn có thể chỉ cho tôi đường đến bảo tàng không?", a:"Excuse me, could you tell me how to get to the museum?"}
    ]
  }
},
{
  id:"a2-u2", level:"A2", title:"Mua sắm & Quần áo", icon:"🛍️", color:"#ff86d0",
  desc:"Shopping, clothes, comparatives",
  words:[
    {w:"buy", ipa:"/baɪ/", vi:"mua", en:"I want to buy a new jacket."},
    {w:"price", ipa:"/praɪs/", vi:"giá", en:"The price is too high for me."},
    {w:"cheap", ipa:"/tʃiːp/", vi:"rẻ", en:"This shirt is cheap but nice."},
    {w:"expensive", ipa:"/ɪkˈspensɪv/", vi:"đắt", en:"That phone is very expensive."},
    {w:"size", ipa:"/saɪz/", vi:"kích cỡ", en:"Do you have this in a bigger size?"},
    {w:"wear", ipa:"/weə/", vi:"mặc, đội, đeo", en:"She likes to wear blue dresses."},
    {w:"shoes", ipa:"/ʃuːz/", vi:"giày", en:"These shoes are too tight for me."},
    {w:"discount", ipa:"/ˈdɪskaʊnt/", vi:"giảm giá", en:"There is a ten percent discount today."},
    {w:"pay", ipa:"/peɪ/", vi:"trả tiền", en:"Can I pay by credit card?"},
    {w:"receipt", ipa:"/rɪˈsiːt/", vi:"hóa đơn, biên nhận", en:"Please keep the receipt for returns."}
  ],
  grammar:{
    title:"So sánh hơn & so sánh nhất",
    points:[
      {h:"So sánh hơn", p:["Tính từ ngắn: thêm -er (+ than): cheaper, bigger.","Tính từ dài: more + tính từ: more expensive.","Bất quy tắc: good → better, bad → worse, far → farther/further."], ex:[{t:"This shirt is cheaper than that one.", k:"good"},{t:"This phone is more expensive than mine.", k:"good"}]},
      {h:"So sánh nhất", p:["Ngắn: the + -est: the cheapest, the biggest.","Dài: the most + tính từ: the most expensive.","Bất quy tắc: the best, the worst."], ex:[{t:"It is the most expensive shop in town.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"This shirt is ___ than that one.", opts:["cheap","cheaper","cheapest","more cheap"], a:1, ex:"So sánh hơn với tính từ ngắn: cheaper than."},
      {t:"mcq", q:"That is ___ phone in the shop.", opts:["more expensive","the most expensive","expensive than","expensiver"], a:1, ex:"So sánh nhất với tính từ dài: the most expensive."},
      {t:"fill", q:"good → ___ (so sánh hơn)", a:"better", ex:"good → better."},
      {t:"mcq", q:"Do you have this in a ___ size?", opts:["big","bigger","biggest","more big"], a:1, ex:"So sánh hơn: a bigger size."},
      {t:"wordbank", q:"Dịch: 'Tôi muốn mua một chiếc áo khoác mới.'", a:"I want to buy a new jacket", extra:["pay","price"], ex:"I want to buy a new jacket."},
      {t:"wordbank", q:"Dịch: 'Tôi có thể trả bằng thẻ tín dụng không?'", a:"Can I pay by credit card", extra:["with","receipt"], ex:"Can I pay by credit card?"},
      {t:"fill", q:"Please keep the ___. (hóa đơn)", a:"receipt", ex:"receipt = hóa đơn."},
      {t:"speak", say:"Excuse me, how much is this jacket? Do you have it in a bigger size?", vi:"Xin lỗi, chiếc áo khoác này giá bao nhiêu? Có cỡ lớn hơn không?", a:"Excuse me, how much is this jacket? Do you have it in a bigger size?"}
    ]
  }
},
{
  id:"a2-u3", level:"A2", title:"Sức khỏe & Cơ thể", icon:"🩺", color:"#00cd9c",
  desc:"Health, body, should/must, making appointments",
  words:[
    {w:"headache", ipa:"/ˈhedeɪk/", vi:"đau đầu", en:"I have a headache after work."},
    {w:"fever", ipa:"/ˈfiːvə/", vi:"sốt", en:"The child has a high fever."},
    {w:"medicine", ipa:"/ˈmedsn/", vi:"thuốc", en:"Take this medicine three times a day."},
    {w:"doctor", ipa:"/ˈdɒktə/", vi:"bác sĩ", en:"You should see a doctor soon."},
    {w:"healthy", ipa:"/ˈhelθi/", vi:"khỏe mạnh, lành mạnh", en:"Eating vegetables keeps you healthy."},
    {w:"exercise", ipa:"/ˈeksəsaɪz/", vi:"tập thể dục", en:"I exercise three times a week."},
    {w:"sleepy", ipa:"/ˈsliːpi/", vi:"buồn ngủ", en:"I feel sleepy after lunch."},
    {w:"pain", ipa:"/peɪn/", vi:"cơn đau", en:"She feels pain in her back."},
    {w:"rest", ipa:"/rest/", vi:"nghỉ ngơi", en:"You should rest for two days."},
    {w:"appointment", ipa:"/əˈpɔɪntmənt/", vi:"cuộc hẹn", en:"I have an appointment with the dentist at three."}
  ],
  grammar:{
    title:"Should / Must & câu đề nghị lịch sự",
    points:[
      {h:"should (nên) – must (phải)", p:["should + V: lời khuyên. You should rest.","must + V: bắt buộc mạnh. You must take your medicine.","mustn't = không được phép; don't have to = không cần thiết."], ex:[{t:"You should drink more water.", k:"good"},{t:"You must to see a doctor.", k:"bad"},{t:"You must see a doctor.", k:"good"}]},
      {h:"Hỏi lịch sự", p:["Could I ...? / Can I ...? / May I ...? để xin phép hoặc đề nghị.","I'd like to ... để nói điều mình muốn một cách lịch sự."], ex:[{t:"Could I make an appointment for Monday?", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"You ___ rest for two days.", opts:["should","should to","are should","must to"], a:0, ex:"should + V nguyên mẫu."},
      {t:"mcq", q:"I have a ___. I need some medicine.", opts:["headache","healthy","exercise","rest"], a:0, ex:"headache = đau đầu."},
      {t:"fill", q:"Eating vegetables keeps you ___. (khỏe mạnh)", a:"healthy", ex:"healthy = khỏe mạnh."},
      {t:"mcq", q:"Chọn câu ĐÚNG:", opts:["You must to take medicine.","You must taking medicine.","You must take medicine.","You musts take medicine."], a:2, ex:"must + V nguyên mẫu, không có 'to'."},
      {t:"wordbank", q:"Dịch: 'Tôi muốn đặt lịch hẹn với bác sĩ.'", a:"I would like to make an appointment with the doctor", extra:["must","fever"], ex:"I would like to make an appointment with the doctor."},
      {t:"wordbank", q:"Dịch: 'Đứa trẻ bị sốt cao.'", a:"The child has a high fever", extra:["have","pain"], ex:"The child has a high fever."},
      {t:"fill", q:"I ___ sleepy after lunch. (cảm thấy)", a:"feel", ex:"feel sleepy = cảm thấy buồn ngủ."},
      {t:"speak", say:"I have a headache and a fever. I would like to make an appointment with the doctor.", vi:"Tôi bị đau đầu và sốt. Tôi muốn đặt lịch hẹn với bác sĩ.", a:"I have a headache and a fever. I would like to make an appointment with the doctor."}
    ]
  }
},
/* ---------------- B1 ---------------- */
{
  id:"b1-u1", level:"B1", title:"Công sở & Công việc", icon:"💼", color:"#1899d6",
  desc:"Office life, meetings, present perfect",
  words:[
    {w:"meeting", ipa:"/ˈmiːtɪŋ/", vi:"cuộc họp", en:"The meeting starts at ten o'clock."},
    {w:"deadline", ipa:"/ˈdedlaɪn/", vi:"hạn chót", en:"We must finish the report before the deadline."},
    {w:"colleague", ipa:"/ˈkɒliːɡ/", vi:"đồng nghiệp", en:"My colleague helped me with the project."},
    {w:"schedule", ipa:"/ˈʃedjuːl/", vi:"lịch trình", en:"Let me check my schedule for tomorrow."},
    {w:"task", ipa:"/tɑːsk/", vi:"nhiệm vụ", en:"This task takes about two hours."},
    {w:"report", ipa:"/rɪˈpɔːt/", vi:"báo cáo", en:"She has finished the monthly report."},
    {w:"promote", ipa:"/prəˈməʊt/", vi:"thăng chức, quảng bá", en:"He was promoted to team leader last year."},
    {w:"salary", ipa:"/ˈsæləri/", vi:"tiền lương", en:"The company offers a good salary."},
    {w:"resign", ipa:"/rɪˈzaɪn/", vi:"từ chức", en:"She decided to resign from her job."},
    {w:"interview", ipa:"/ˈɪntəvjuː/", vi:"phỏng vấn", en:"I have a job interview on Friday."}
  ],
  grammar:{
    title:"Hiện tại hoàn thành (Present Perfect)",
    points:[
      {h:"Cấu trúc & cách dùng", p:["have/has + V3 (quá khứ phân từ).","Diễn tả trải nghiệm: I have visited Japan twice.","Hành động bắt đầu trong quá khứ kéo dài đến hiện tại: She has worked here for five years.","Kết quả hiện tại: I have finished the report (vừa xong, còn ảnh hưởng bây giờ)."], ex:[{t:"I have finished the report.", k:"good"},{t:"I have finished the report yesterday.", k:"bad"},{t:"I finished the report yesterday.", k:"good"}]},
      {h:"for / since / just / already / yet", p:["for + khoảng thời gian (for two hours); since + mốc thời gian (since 2020).","just = vừa mới; already = đã rồi (câu khẳng định); yet = chưa (cuối câu phủ định/nghi vấn)."], ex:[{t:"I have just sent the email.", k:"good"},{t:"Have you finished the report yet?", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"She ___ here for five years.", opts:["works","has worked","worked","is working"], a:1, ex:"for five years → hiện tại hoàn thành."},
      {t:"mcq", q:"I have ___ sent the email. (vừa mới)", opts:["yet","already","just","since"], a:2, ex:"just = vừa mới."},
      {t:"fill", q:"He has worked at this company ___ 2020.", a:"since", ex:"since + mốc thời gian."},
      {t:"mcq", q:"Chọn câu ĐÚNG:", opts:["I have seen him yesterday.","I saw him yesterday.","I have saw him.","I seen him yesterday."], a:1, ex:"'yesterday' là thời gian xác định trong quá khứ → quá khứ đơn."},
      {t:"wordbank", q:"Dịch: 'Tôi đã làm việc ở đây được ba năm.'", a:"I have worked here for three years", extra:["since","work"], ex:"I have worked here for three years."},
      {t:"wordbank", q:"Dịch: 'Cô ấy được thăng chức năm ngoái.'", a:"She was promoted last year", extra:["has","promote"], ex:"She was promoted last year."},
      {t:"fill", q:"We must finish the report before the ___. (hạn chót)", a:"deadline", ex:"deadline = hạn chót."},
      {t:"speak", say:"I have just finished the report and I would like to discuss it in the meeting tomorrow.", vi:"Tôi vừa làm xong báo cáo và tôi muốn thảo luận nó trong cuộc họp ngày mai.", a:"I have just finished the report and I would like to discuss it in the meeting tomorrow."}
    ]
  }
},
{
  id:"b1-u2", level:"B1", title:"Công nghệ & Đời sống số", icon:"💻", color:"#a568cc",
  desc:"Technology, internet, comparatives & modals of deduction",
  words:[
    {w:"device", ipa:"/dɪˈvaɪs/", vi:"thiết bị", en:"This device can connect to the internet."},
    {w:"download", ipa:"/ˌdaʊnˈləʊd/", vi:"tải xuống", en:"You can download the app for free."},
    {w:"password", ipa:"/ˈpɑːswɜːd/", vi:"mật khẩu", en:"Never share your password with anyone."},
    {w:"update", ipa:"/ˌʌpˈdeɪt/", vi:"cập nhật", en:"Please update the software to the latest version."},
    {w:"online", ipa:"/ˌɒnˈlaɪn/", vi:"trực tuyến", en:"More people are working online these days."},
    {w:"software", ipa:"/ˈsɒftweə/", vi:"phần mềm", en:"The new software makes our work faster."},
    {w:"screen", ipa:"/skriːn/", vi:"màn hình", en:"Looking at a screen all day hurts your eyes."},
    {w:"privacy", ipa:"/ˈprɪvəsi/", vi:"quyền riêng tư", en:"Online privacy is a serious concern."},
    {w:"backup", ipa:"/ˈbækʌp/", vi:"bản sao lưu", en:"Always make a backup of important files."},
    {w:"charge", ipa:"/tʃɑːdʒ/", vi:"sạc (pin); tính phí", en:"I need to charge my phone before we leave."}
  ],
  grammar:{
    title:"Suy đoán: must / might / can't & câu bị động",
    points:[
      {h:"Động từ khuyết thiếu suy đoán", p:["must be: chắc chắn (gần như 100%).","might / may be: có thể (50%).","can't be: không thể nào."], ex:[{t:"The light is on, so she must be at home.", k:"good"},{t:"That can't be true!", k:"good"}]},
      {h:"Câu bị động (Passive voice)", p:["be + V3. Dùng khi nhấn mạnh hành động/hành động đó quan trọng hơn ai làm.","The app was downloaded a million times."], ex:[{t:"The software is updated every month.", k:"good"},{t:"The email was sent yesterday.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"The light is on. She ___ be at home.", opts:["can't","must","might not","shouldn't"], a:1, ex:"Suy đoán chắc chắn → must be."},
      {t:"mcq", q:"The report ___ by the team yesterday.", opts:["finish","finished","was finished","is finish"], a:2, ex:"Bị động quá khứ: was + V3."},
      {t:"fill", q:"Never share your ___ with anyone. (mật khẩu)", a:"password", ex:"password = mật khẩu."},
      {t:"mcq", q:"He is not answering the phone. He ___ be busy.", opts:["mustn't","can't","might","was"], a:2, ex:"might = có thể (khả năng ~50%)."},
      {t:"wordbank", q:"Dịch: 'Bạn có thể tải ứng dụng miễn phí.'", a:"You can download the app for free", extra:["must","upload"], ex:"You can download the app for free."},
      {t:"wordbank", q:"Dịch: 'Hãy luôn sao lưu những tập tin quan trọng.'", a:"Always make a backup of important files", extra:["download","screen"], ex:"Always make a backup of important files."},
      {t:"fill", q:"I need to ___ my phone before we leave. (sạc pin)", a:"charge", ex:"charge = sạc."},
      {t:"speak", say:"You should update the software and make a backup of your important files.", vi:"Bạn nên cập nhật phần mềm và sao lưu những tập tin quan trọng.", a:"You should update the software and make a backup of your important files."}
    ]
  }
},
{
  id:"b1-u3", level:"B1", title:"Môi trường & Xã hội", icon:"🌏", color:"#58cc02",
  desc:"Environment, society, relative clauses, conditionals",
  words:[
    {w:"pollution", ipa:"/pəˈluːʃn/", vi:"sự ô nhiễm", en:"Air pollution is a serious problem in big cities."},
    {w:"recycle", ipa:"/ˌriːˈsaɪkl/", vi:"tái chế", en:"We should recycle paper, plastic and glass."},
    {w:"climate", ipa:"/ˈklaɪmət/", vi:"khí hậu", en:"Climate change affects every country."},
    {w:"energy", ipa:"/ˈenədʒi/", vi:"năng lượng", en:"Solar energy is clean and renewable."},
    {w:"waste", ipa:"/weɪst/", vi:"lãng phí; rác thải", en:"Don't waste water when you brush your teeth."},
    {w:"protect", ipa:"/prəˈtekt/", vi:"bảo vệ", en:"We must protect the environment for future generations."},
    {w:"forest", ipa:"/ˈfɒrɪst/", vi:"rừng", en:"The forest is home to many wild animals."},
    {w:"reduce", ipa:"/rɪˈdjuːs/", vi:"giảm thiểu", en:"Factories should reduce their carbon emissions."},
    {w:"community", ipa:"/kəˈmjuːnəti/", vi:"cộng đồng", en:"The whole community joined the clean-up day."},
    {w:"awareness", ipa:"/əˈweənəs/", vi:"nhận thức", en:"We need to raise awareness about plastic waste."}
  ],
  grammar:{
    title:"Câu điều kiện loại 1 & mệnh đề quan hệ",
    points:[
      {h:"Điều kiện loại 1 (có thật ở hiện tại/tương lai)", p:["If + S + V(hiện tại đơn), S + will + V.","Ví dụ: If we recycle more, we will reduce pollution."], ex:[{t:"If it rains, we will stay at home.", k:"good"},{t:"If it will rain, we stay at home.", k:"bad"}]},
      {h:"Mệnh đề quan hệ (who, which, that)", p:["who: cho người; which: cho vật; that: thay được cả hai.","The forest which is near my town is protected."], ex:[{t:"People who recycle help the planet.", k:"good"},{t:"The energy which comes from the sun is clean.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"If we recycle more, we ___ less pollution.", opts:["have","will have","had","would have"], a:1, ex:"Điều kiện loại 1: will + V ở mệnh đề chính."},
      {t:"mcq", q:"The woman ___ lives next door is a doctor.", opts:["which","who","whose","what"], a:1, ex:"Thay cho người làm chủ ngữ → who."},
      {t:"fill", q:"We should ___ paper, plastic and glass. (tái chế)", a:"recycle", ex:"recycle = tái chế."},
      {t:"mcq", q:"Solar ___ is clean and renewable.", opts:["pollution","energy","waste","forest"], a:1, ex:"Solar energy = năng lượng mặt trời."},
      {t:"wordbank", q:"Dịch: 'Chúng ta phải bảo vệ môi trường.'", a:"We must protect the environment", extra:["waste","pollute"], ex:"We must protect the environment."},
      {t:"wordbank", q:"Dịch: 'Nếu bạn lãng phí nước, bạn sẽ phải trả nhiều tiền hơn.'", a:"If you waste water you will pay more", extra:["wasted","will waste"], ex:"If you waste water, you will pay more."},
      {t:"fill", q:"We need to raise ___ about plastic waste. (nhận thức)", a:"awareness", ex:"raise awareness = nâng cao nhận thức."},
      {t:"speak", say:"If we reduce plastic waste, we will protect the environment for future generations.", vi:"Nếu chúng ta giảm rác thải nhựa, chúng ta sẽ bảo vệ môi trường cho các thế hệ tương lai.", a:"If we reduce plastic waste, we will protect the environment for future generations."}
    ]
  }
},
/* ---------------- B2 ---------------- */
{
  id:"b2-u1", level:"B2", title:"Kinh doanh & Đàm phán", icon:"🤝", color:"#a568cc",
  desc:"Business, negotiation, conditionals type 2 & reported speech",
  words:[
    {w:"negotiate", ipa:"/nɪˈɡəʊʃieɪt/", vi:"đàm phán", en:"We need to negotiate the price with the supplier."},
    {w:"profit", ipa:"/ˈprɒfɪt/", vi:"lợi nhuận", en:"The company made a large profit last quarter."},
    {w:"investment", ipa:"/ɪnˈvestmənt/", vi:"sự đầu tư", en:"This investment will bring long-term benefits."},
    {w:"strategy", ipa:"/ˈstrætədʒi/", vi:"chiến lược", en:"Our strategy focuses on customer satisfaction."},
    {w:"competitor", ipa:"/kəmˈpetɪtə/", vi:"đối thủ cạnh tranh", en:"Our main competitor launched a new product."},
    {w:"agreement", ipa:"/əˈɡriːmənt/", vi:"thỏa thuận", en:"Both sides finally reached an agreement."},
    {w:"revenue", ipa:"/ˈrevənjuː/", vi:"doanh thu", en:"Revenue increased by fifteen percent this year."},
    {w:"launch", ipa:"/lɔːntʃ/", vi:"ra mắt (sản phẩm)", en:"They plan to launch the product in June."},
    {w:"customer", ipa:"/ˈkʌstəmə/", vi:"khách hàng", en:"We always listen to our customers' feedback."},
    {w:"brand", ipa:"/brænd/", vi:"thương hiệu", en:"Building a strong brand takes time and trust."}
  ],
  grammar:{
    title:"Điều kiện loại 2 & câu gián tiếp",
    points:[
      {h:"Điều kiện loại 2 (không có thật ở hiện tại)", p:["If + S + V(quá khứ đơn), S + would + V.","If I were the manager, I would change the strategy.","Lưu ý: với 'be', dùng 'were' cho mọi ngôi trong văn trang trọng."], ex:[{t:"If we had more time, we would negotiate a better deal.", k:"good"},{t:"If we would have more time, we negotiated.", k:"bad"}]},
      {h:"Câu gián tiếp (Reported speech)", p:["Lùi thì: hiện tại đơn → quá khứ đơn; will → would; can → could.","He said (that) he would send the report the next day."], ex:[{t:"She said she had finished the deal.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"If I ___ the manager, I would change the strategy.", opts:["am","was being","were","would be"], a:2, ex:"Điều kiện loại 2 với 'be': dùng were."},
      {t:"mcq", q:"Our main ___ launched a new product.", opts:["competitor","customer","profit","brand"], a:0, ex:"competitor = đối thủ cạnh tranh."},
      {t:"fill", q:"Revenue ___ by fifteen percent this year. (tăng)", a:"increased", ex:"increase = tăng."},
      {t:"mcq", q:"They plan to ___ the product in June.", opts:["reach","launch","negotiate","invest"], a:1, ex:"launch a product = ra mắt sản phẩm."},
      {t:"wordbank", q:"Dịch: 'Cả hai bên cuối cùng đã đạt được thỏa thuận.'", a:"Both sides finally reached an agreement", extra:["negotiate","brand"], ex:"Both sides finally reached an agreement."},
      {t:"wordbank", q:"Dịch: 'Nếu chúng tôi có thêm thời gian, chúng tôi sẽ đàm phán một thỏa thuận tốt hơn.'", a:"If we had more time we would negotiate a better deal", extra:["will","negotiated"], ex:"If we had more time, we would negotiate a better deal."},
      {t:"fill", q:"Building a strong ___ takes time and trust. (thương hiệu)", a:"brand", ex:"brand = thương hiệu."},
      {t:"speak", say:"If we reduced the price by five percent, I believe we could reach an agreement today.", vi:"Nếu chúng ta giảm giá năm phần trăm, tôi tin rằng chúng ta có thể đạt được thỏa thuận hôm nay.", a:"If we reduced the price by five percent, I believe we could reach an agreement today."}
    ]
  }
},
{
  id:"b2-u2", level:"B2", title:"Truyền thông & Quan điểm", icon:"📰", color:"#ff9600",
  desc:"Media, expressing opinions, linking words, passive reporting",
  words:[
    {w:"headline", ipa:"/ˈhedlaɪn/", vi:"tiêu đề (báo)", en:"The headline caught my attention immediately."},
    {w:"source", ipa:"/sɔːs/", vi:"nguồn tin, nguồn", en:"Always check the source of the information."},
    {w:"reliable", ipa:"/rɪˈlaɪəbl/", vi:"đáng tin cậy", en:"We need reliable sources for the report."},
    {w:"influence", ipa:"/ˈɪnfluəns/", vi:"ảnh hưởng", en:"Social media has a strong influence on young people."},
    {w:"persuade", ipa:"/pəˈsweɪd/", vi:"thuyết phục", en:"The article tries to persuade readers to change their minds."},
    {w:"bias", ipa:"/ˈbaɪəs/", vi:"sự thiên vị", en:"A good journalist avoids bias in reporting."},
    {w:"audience", ipa:"/ˈɔːdiəns/", vi:"khán giả, độc giả", en:"The show attracts a large audience every night."},
    {w:"advertise", ipa:"/ˈædvətaɪz/", vi:"quảng cáo", en:"Companies advertise their products on TV and online."},
    {w:"evidence", ipa:"/ˈevɪdəns/", vi:"bằng chứng", en:"There is clear evidence that the plan works."},
    {w:"claim", ipa:"/kleɪm/", vi:"tuyên bố, khẳng định", en:"The company claims its product is the best on the market."}
  ],
  grammar:{
    title:"Từ nối & câu bị động với động từ tường thuật",
    points:[
      {h:"Từ nối thể hiện quan điểm", p:["However (tuy nhiên) – Although (mặc dù) + mệnh đề.","Therefore (do đó) – Moreover (hơn nữa) – On the other hand (mặt khác).","Despite / In spite of + N/V-ing."], ex:[{t:"Although the article is short, it is very persuasive.", k:"good"},{t:"Despite the bad weather, the event took place.", k:"good"}]},
      {h:"Bị động tường thuật", p:["It is said that ... / S + is believed to + V.","It is reported that the company will launch a new product."], ex:[{t:"He is said to be a reliable source.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"___ the article is short, it is very persuasive.", opts:["However","Although","Despite","Therefore"], a:1, ex:"Although + mệnh đề (S + V)."},
      {t:"mcq", q:"The article tries to ___ readers to change their minds.", opts:["persuade","advertise","claim","reduce"], a:0, ex:"persuade someone to do something = thuyết phục."},
      {t:"fill", q:"Always check the ___ of the information. (nguồn)", a:"source", ex:"source = nguồn."},
      {t:"mcq", q:"It ___ that the company will launch a new product.", opts:["is reported","reports","reporting","has report"], a:0, ex:"Bị động tường thuật: It is reported that..."},
      {t:"wordbank", q:"Dịch: 'Mạng xã hội có ảnh hưởng mạnh đến giới trẻ.'", a:"Social media has a strong influence on young people", extra:["affect","bias"], ex:"Social media has a strong influence on young people."},
      {t:"wordbank", q:"Dịch: 'Anh ấy được cho là một nguồn tin đáng tin cậy.'", a:"He is said to be a reliable source", extra:["claim","persuade"], ex:"He is said to be a reliable source."},
      {t:"fill", q:"A good journalist avoids ___ in reporting. (sự thiên vị)", a:"bias", ex:"bias = thiên vị."},
      {t:"speak", say:"Although social media has a strong influence on young people, we should always check the source of the information.", vi:"Mặc dù mạng xã hội có ảnh hưởng mạnh đến giới trẻ, chúng ta nên luôn kiểm tra nguồn thông tin.", a:"Although social media has a strong influence on young people, we should always check the source of the information."}
    ]
  }
},
/* ---------------- C1 ---------------- */
{
  id:"c1-u1", level:"C1", title:"Thành ngữ & Giao tiếp nâng cao", icon:"🎭", color:"#ff4b4b",
  desc:"Idioms, collocations, nuance",
  words:[
    {w:"break the ice", ipa:"", vi:"phá vỡ sự ngại ngùng (khi mới gặp)", en:"He told a funny story to break the ice at the meeting."},
    {w:"a piece of cake", ipa:"", vi:"việc dễ như ăn kẹo", en:"The exam was a piece of cake – I finished in twenty minutes."},
    {w:"hit the nail on the head", ipa:"", vi:"nói trúng vấn đề", en:"You hit the nail on the head with that analysis."},
    {w:"on the same page", ipa:"", vi:"cùng chung quan điểm, hiểu nhau", en:"Let's make sure we are all on the same page before the launch."},
    {w:"touch base", ipa:"", vi:"liên lạc nhanh để cập nhật tình hình", en:"I'll touch base with you next week about the project."},
    {w:"in the long run", ipa:"", vi:"về lâu dài", en:"Investing in education pays off in the long run."},
    {w:"get the hang of", ipa:"", vi:"bắt nhịp được, quen với việc gì", en:"It takes a few days to get the hang of the new software."},
    {w:"bite the bullet", ipa:"", vi:"cắn răng chịu đựng, làm việc khó", en:"We had to bite the bullet and cut costs."},
    {w:"the bottom line", ipa:"", vi:"điều mấu chốt; lợi nhuận ròng", en:"The bottom line is that we need more customers."},
    {w:"call it a day", ipa:"", vi:"kết thúc công việc trong ngày", en:"It's already late – let's call it a day."}
  ],
  grammar:{
    title:"Đảo ngữ & cấu trúc nhấn mạnh",
    points:[
      {h:"Đảo ngữ (Inversion)", p:["Với trạng từ phủ định đầu câu: Never have I seen such a thing. / Not only did he arrive late, but he also forgot the file.","Với 'No sooner ... than' / 'Hardly ... when': No sooner had we started than it began to rain."], ex:[{t:"Never have I seen such a brilliant idea.", k:"good"},{t:"Never I have seen such a brilliant idea.", k:"bad"}]},
      {h:"Cấu trúc nhấn mạnh", p:["It is/was ... that ...: It was John who broke the news.","The reason why ... is that ...: The reason why I called is that I need your advice."], ex:[{t:"It was her dedication that impressed the manager.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"Never ___ such a brilliant idea.", opts:["I have seen","have I seen","I saw","did I saw"], a:1, ex:"Đảo ngữ sau trạng từ phủ định: Never have I seen..."},
      {t:"mcq", q:"The exam was a ___ – I finished in twenty minutes.", opts:["piece of cake","big deal","bottom line","nail on the head"], a:0, ex:"a piece of cake = dễ như ăn kẹo."},
      {t:"fill", q:"Let's make sure we are all on the same ___ before the launch. (trang)", a:"page", ex:"on the same page = cùng quan điểm."},
      {t:"mcq", q:"Not only ___ late, but he also forgot the file.", opts:["he arrived","did he arrive","he did arrive","arrived he"], a:1, ex:"Đảo ngữ: Not only did he arrive..."},
      {t:"wordbank", q:"Dịch: 'Đầu tư vào giáo dục sẽ có lợi về lâu dài.'", a:"Investing in education pays off in the long run", extra:["short","bite"], ex:"Investing in education pays off in the long run."},
      {t:"wordbank", q:"Dịch: 'Điều mấu chốt là chúng ta cần thêm khách hàng.'", a:"The bottom line is that we need more customers", extra:["claim","audience"], ex:"The bottom line is that we need more customers."},
      {t:"fill", q:"It's already late – let's call it a ___. (ngày)", a:"day", ex:"call it a day = kết thúc công việc."},
      {t:"speak", say:"Never have I seen such a dedicated team. The bottom line is that we are all on the same page.", vi:"Tôi chưa từng thấy một đội ngũ tận tâm đến vậy. Điều mấu chốt là tất cả chúng ta đều cùng chung quan điểm.", a:"Never have I seen such a dedicated team. The bottom line is that we are all on the same page."}
    ]
  }
},
{
  id:"c1-u2", level:"C1", title:"Học thuật & Diễn đạt tinh tế", icon:"🎓", color:"#1899d6",
  desc:"Academic vocabulary, hedging, advanced connectors",
  words:[
    {w:"substantial", ipa:"/səbˈstænʃl/", vi:"đáng kể, lớn lao", en:"The study shows a substantial improvement in results."},
    {w:"hypothesis", ipa:"/haɪˈpɒθəsɪs/", vi:"giả thuyết", en:"The experiment was designed to test the hypothesis."},
    {w:"analyze", ipa:"/ˈænəlaɪz/", vi:"phân tích", en:"Researchers analyze the data before drawing conclusions."},
    {w:"significant", ipa:"/sɪɡˈnɪfɪkənt/", vi:"có ý nghĩa, đáng kể", en:"There is a significant difference between the two groups."},
    {w:"perspective", ipa:"/pəˈspektɪv/", vi:"góc nhìn, quan điểm", en:"The book offers a fresh perspective on modern history."},
    {w:"approach", ipa:"/əˈprəʊtʃ/", vi:"cách tiếp cận", en:"We need a different approach to solve this problem."},
    {w:"context", ipa:"/ˈkɒntekst/", vi:"bối cảnh", en:"The meaning of a word depends on its context."},
    {w:"consequence", ipa:"/ˈkɒnsɪkwəns/", vi:"hậu quả, hệ quả", en:"Every decision has consequences, both good and bad."},
    {w:"comprehensive", ipa:"/ˌkɒmprɪˈhensɪv/", vi:"toàn diện", en:"The report provides a comprehensive overview of the market."},
    {w:"tend to", ipa:"", vi:"có xu hướng", en:"People tend to overestimate their abilities at the beginning."}
  ],
  grammar:{
    title:"Diễn đạt thận trọng (Hedging) & mệnh đề danh từ",
    points:[
      {h:"Hedging – nói mềm hơn, học thuật hơn", p:["It could be argued that ... / It seems that ... / This tends to suggest that ...","Dùng trong IELTS Writing để thể hiện sự thận trọng, tránh tuyệt đối hóa."], ex:[{t:"It could be argued that technology improves education.", k:"good"},{t:"Technology always improves everything.", k:"bad"}]},
      {h:"Mệnh đề danh từ (Noun clauses)", p:["What matters most is ... / That he passed surprised everyone.","Dùng 'the fact that' sau giới từ: due to the fact that..."], ex:[{t:"What matters most is the quality, not the quantity.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"The study shows a ___ improvement in results.", opts:["substantial","substantially","substance","substantiate"], a:0, ex:"Cần tính từ trước danh từ 'improvement'."},
      {t:"mcq", q:"Chọn cách diễn đạt học thuật nhất:", opts:["Technology always improves everything.","It could be argued that technology improves education.","Technology is 100% good for education.","Everyone knows technology helps."], a:1, ex:"Hedging: It could be argued that..."},
      {t:"fill", q:"___ matters most is the quality, not the quantity.", a:"What", ex:"Mệnh đề danh từ: What matters most is..."},
      {t:"mcq", q:"People ___ overestimate their abilities.", opts:["tend to","trend to","tend for","tending to"], a:0, ex:"tend to + V = có xu hướng."},
      {t:"wordbank", q:"Dịch: 'Báo cáo cung cấp một cái nhìn toàn diện về thị trường.'", a:"The report provides a comprehensive overview of the market", extra:["comprehend","significant"], ex:"The report provides a comprehensive overview of the market."},
      {t:"wordbank", q:"Dịch: 'Mọi quyết định đều có hệ quả.'", a:"Every decision has consequences", extra:["approach","context"], ex:"Every decision has consequences."},
      {t:"fill", q:"The meaning of a word depends on its ___. (bối cảnh)", a:"context", ex:"in context = trong bối cảnh."},
      {t:"speak", say:"It could be argued that a comprehensive approach to education leads to substantial improvements in the long run.", vi:"Có thể lập luận rằng một cách tiếp cận toàn diện đối với giáo dục sẽ dẫn đến những cải thiện đáng kể về lâu dài.", a:"It could be argued that a comprehensive approach to education leads to substantial improvements in the long run."}
    ]
  }
},
/* ---------------- C2 ---------------- */
{
  id:"c2-u1", level:"C2", title:"Diễn ngôn & Tu từ học", icon:"🖋️", color:"#7c3aed",
  desc:"Rhetoric, discourse markers, irony & nuance at mastery level",
  words:[
    {w:"ubiquitous", ipa:"/juːˈbɪkwɪtəs/", vi:"có mặt ở khắp nơi", en:"Smartphones have become ubiquitous in modern life."},
    {w:"unprecedented", ipa:"/ʌnˈpresɪdentɪd/", vi:"chưa từng có tiền lệ", en:"The pandemic caused unprecedented disruption to global trade."},
    {w:"meticulous", ipa:"/məˈtɪkjələs/", vi:"tỉ mỉ, kỹ lưỡng đến từng chi tiết", en:"She kept meticulous records of every transaction."},
    {w:"pragmatic", ipa:"/præɡˈmætɪk/", vi:"thực tế, thực dụng", en:"We need a pragmatic solution rather than a perfect one."},
    {w:"ambiguous", ipa:"/æmˈbɪɡjuəs/", vi:"mơ hồ, nước đôi", en:"The contract is deliberately ambiguous on this point."},
    {w:"articulate", ipa:"/ɑːˈtɪkjuleɪt/", vi:"diễn đạt rõ ràng, mạch lạc", en:"He articulated his concerns with remarkable clarity."},
    {w:"paradox", ipa:"/ˈpærədɒks/", vi:"nghịch lý", en:"It is a paradox that the richest countries often report the loneliest citizens."},
    {w:"resilience", ipa:"/rɪˈzɪliəns/", vi:"khả năng phục hồi, sức bền", en:"The community showed extraordinary resilience after the flood."},
    {w:"sceptical", ipa:"/ˈskeptɪkl/", vi:"hoài nghi", en:"Economists remain sceptical about the forecast."},
    {w:"inevitable", ipa:"/ɪnˈevɪtəbl/", vi:"không thể tránh khỏi", en:"Some degree of conflict is inevitable in any large team."}
  ],
  grammar:{
    title:"Cấu trúc nâng cao: đảo ngữ kép, câu chẻ & nhấn mạnh",
    points:[
      {h:"Đảo ngữ với trạng từ phủ định & 'only'", p:["Only when + mệnh đề, trợ động từ + S + V: Only when we lose something do we realise its value.","Not until ... did ...: Not until the report was published did the public learn the truth.","Under no circumstances + trợ động từ + S ...: Under no circumstances should you share this password."], ex:[{t:"Only after years of practice did she master the accent.", k:"good"},{t:"Only after years of practice she mastered the accent.", k:"bad"}]},
      {h:"Câu chẻ (Cleft sentences) & 'the more... the more'", p:["It was not until 2010 that the policy took effect.","What I find most striking is the inconsistency of the data.","The more you practise, the more fluent you become.","No sooner had we sat down than the phone rang."], ex:[{t:"It was her calm reaction that impressed everyone.", k:"good"},{t:"The more you read, the sharper your writing gets.", k:"good"}]}
    ],
    quiz:[
      {t:"mcq", q:"Only after years of practice ___ master the accent.", opts:["she did","did she","she","was she"], a:1, ex:"Đảo ngữ sau 'Only after...': did she master."},
      {t:"mcq", q:"The more you practise, ___ you become.", opts:["the fluent","the more fluent","more fluent","most fluent"], a:1, ex:"Cấu trúc 'the more..., the more...'."},
      {t:"fill", q:"No sooner had we sat down ___ the phone rang.", a:"than", ex:"No sooner ... than ..."},
      {t:"mcq", q:"The contract is deliberately ___ on this point.", opts:["ubiquitous","ambiguous","meticulous","pragmatic"], a:1, ex:"ambiguous = mơ hồ, nước đôi."},
      {t:"wordbank", q:"Dịch: 'Mọi quyết định đều có hệ quả.' → Nâng cao: 'Every decision is bound to have consequences.' Hãy dịch: 'Mọi quyết định ắt sẽ có hệ quả.'", a:"Every decision is bound to have consequences", extra:["bound","must"], ex:"be bound to + V = chắc chắn sẽ."},
      {t:"wordbank", q:"Dịch: 'Chính sự bình tĩnh của cô ấy đã gây ấn tượng với tất cả mọi người.'", a:"It was her calm reaction that impressed everyone", extra:["which","what"], ex:"Câu chẻ: It was ... that ..."},
      {t:"fill", q:"Under no ___ should you share this password. (hoàn cảnh)", a:"circumstances", ex:"Under no circumstances = dù trong bất kỳ hoàn cảnh nào."},
      {t:"speak", say:"Only when we lose something do we realise its true value, and the more we reflect the clearer this becomes.", vi:"Chỉ khi mất đi điều gì đó ta mới nhận ra giá trị thật của nó, và càng suy ngẫm ta càng thấy rõ điều ấy.", a:"Only when we lose something do we realise its true value, and the more we reflect the clearer this becomes."}
    ]
  }
},
{
  id:"c2-u2", level:"C2", title:"Biểu đạt bậc thầy & Văn học", icon:"🏛️", color:"#0f766e",
  desc:"Mastery-level expression, literary analysis, covert prestige of style",
  words:[
    {w:"poignant", ipa:"/ˈpɔɪnjənt/", vi:"thấm thía, gợi buồn da diết", en:"The final scene of the film is deeply poignant."},
    {w:"eloquent", ipa:"/ˈeləkwənt/", vi:"hùng hồn, có sức thuyết phục", en:"She gave an eloquent defence of the proposal."},
    {w:"nuance", ipa:"/ˈnjuːɑːns/", vi:"sắc thái tinh tế", en:"The translation loses much of the nuance of the original."},
    {w:"epitome", ipa:"/ɪˈpɪtəmi/", vi:"hiện thân, hình mẫu tiêu biểu", en:"He is the epitome of quiet professionalism."},
    {w:"juxtapose", ipa:"/ˌdʒʌkstəˈpəʊz/", vi:"đặt cạnh nhau để so sánh", en:"The exhibition juxtaposes ancient artefacts with digital art."},
    {w:"compelling", ipa:"/kəmˈpelɪŋ/", vi:"hấp dẫn, buộc phải chú ý", en:"The author makes a compelling case for reform."},
    {w:"subtle", ipa:"/ˈsʌtl/", vi:"tinh tế, khó nhận ra", en:"There is a subtle difference between the two meanings."},
    {w:"profound", ipa:"/prəˈfaʊnd/", vi:"sâu sắc", en:"The novel had a profound influence on a generation of readers."},
    {w:"evoke", ipa:"/ɪˈvəʊk/", vi:"gợi lên, khơi gợi", en:"The scent of rain evokes memories of my childhood."},
    {w:"notorious", ipa:"/nəʊˈtɔːriəs/", vi:"khét tiếng (theo nghĩa xấu)", en:"The street is notorious for its traffic jams at rush hour."}
  ],
  grammar:{
    title:"Mệnh đề phân từ, danh động từ & diễn đạt văn viết",
    points:[
      {h:"Mệnh đề phân từ (Participle clauses) – rút gọn câu", p:["Having finished the draft, she sent it to the editor. (= Sau khi viết xong bản nháp...)","Exhausted by the journey, they collapsed into bed.","Realising her mistake, she apologised at once."], ex:[{t:"Having read the review, I decided to buy the book.", k:"good"},{t:"Having read the review, the book was bought by me.", k:"bad"}]},
      {h:"Diễn đạt văn viết trang trọng", p:["Nominalisation: The rapid expansion of the city has raised concerns. (thay vì 'The city expanded rapidly and people are concerned')","So sánh ẩn dụ: The policy was a double-edged sword.","Dùng 'whereby / albeit / notwithstanding': a scheme whereby students earn credits; albeit reluctantly; notwithstanding the criticism."], ex:[{t:"Notwithstanding the criticism, the project went ahead.", k:"good"},{t:"Albeit the criticism, the project went ahead.", k:"bad"}]}
    ],
    quiz:[
      {t:"mcq", q:"___ the draft, she sent it to the editor.", opts:["Having finished","Finished","Being finish","To finish"], a:0, ex:"Having + V3 = sau khi đã làm xong."},
      {t:"mcq", q:"There is a ___ difference between the two meanings.", opts:["subtle","subtly","subtlety","subtler than"], a:0, ex:"subtle = tinh tế, khó nhận ra."},
      {t:"fill", q:"The rapid ___ of the city has raised concerns. (mở rộng – danh từ hoá)", a:"expansion", ex:"Nominalisation: expand → expansion."},
      {t:"mcq", q:"___ the criticism, the project went ahead.", opts:["Notwithstanding","Albeit","Whereas","Despite of"], a:0, ex:"Notwithstanding + N = mặc dù."},
      {t:"wordbank", q:"Dịch: 'Bản dịch làm mất đi nhiều sắc thái của nguyên tác.'", a:"The translation loses much of the nuance of the original", extra:["eloquent","subtle"], ex:"nuance = sắc thái tinh tế."},
      {t:"wordbank", q:"Dịch: 'Cuốn tiểu thuyết có ảnh hưởng sâu sắc đến một thế hệ độc giả.'", a:"The novel had a profound influence on a generation of readers", extra:["evoke","poignant"], ex:"profound influence = ảnh hưởng sâu sắc."},
      {t:"fill", q:"The scent of rain ___ memories of my childhood. (gợi lên – thì hiện tại)", a:"evokes", ex:"evoke memories = gợi ký ức."},
      {t:"speak", say:"Having read the review, I was struck by the subtle nuance and the profound influence of the novel on a whole generation.", vi:"Đọc xong bài phê bình, tôi bị ấn tượng bởi sắc thái tinh tế và ảnh hưởng sâu sắc của cuốn tiểu thuyết đối với cả một thế hệ.", a:"Having read the review, I was struck by the subtle nuance and the profound influence of the novel on a whole generation."}
    ]
  }
}
];


/* Map level -> CEFR info */
const LEVELS = {
  A1:{name:"A1 – Mới bắt đầu", vi:"Lấy lại gốc: chào hỏi, giới thiệu, câu đơn giản", icon:"🌱", color:"#58cc02", ielts:"2.0 – 3.0", toeic:"0 – 250"},
  A2:{name:"A2 – Sơ cấp", vi:"Giao tiếp hằng ngày cơ bản: du lịch, mua sắm, sức khỏe", icon:"🌿", color:"#1cb0f6", ielts:"3.0 – 4.0", toeic:"250 – 450"},
  B1:{name:"B1 – Trung cấp", vi:"Giao tiếp công việc, ý kiến đơn giản, học thuật nhập môn", icon:"🌳", color:"#ff9600", ielts:"4.5 – 5.5", toeic:"450 – 700"},
  B2:{name:"B2 – Trung cao cấp", vi:"Tự tin làm việc, thuyết trình, viết luận, đàm phán", icon:"🌲", color:"#ce82ff", ielts:"5.5 – 6.5", toeic:"700 – 850"},
  C1:{name:"C1 – Cao cấp", vi:"Thành ngữ, học thuật, diễn đạt tinh tế như người bản xứ", icon:"🏔️", color:"#ff4b4b", ielts:"7.0 – 8.0", toeic:"850 – 990"},
  C2:{name:"C2 – Thành thạo (Mastery)", vi:"Diễn đạt bậc thầy như người có học vấn bản xứ: tu từ, văn học, sắc thái tinh tế", icon:"👑", color:"#7c3aed", ielts:"8.0 – 9.0", toeic:"990"}
};
const LEVEL_ORDER = ["A1","A2","B1","B2","C1","C2"];
