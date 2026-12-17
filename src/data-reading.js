/* ================= CONTENT: READING, LISTENING, DICTATION, GRAMMAR REF ================= */
const READINGS = [
/* ---- A1 ---- */
{
  id:"r-a1-1", level:"A1", title:"My Morning", icon:"☀️", color:"#58cc02", minutes:3,
  intro:"Một ngày của Lan bắt đầu từ 6 giờ sáng.",
  paras:[
    "Hi! My name is Lan. I am a student. Every morning, I get up at six o'clock. I wash my face and brush my teeth. Then I have breakfast with my family. I usually eat bread and drink milk.",
    "At seven o'clock, I go to school by bike. My school is not far from my house. It takes about ten minutes. My first class starts at seven thirty. I like English class very much because my teacher is kind and funny.",
    "In the evening, I do my homework and read books. I go to bed at ten o'clock. I am always happy on school days."
  ],
  glossary:[
    {w:"get up", vi:"thức dậy"}, {w:"brush my teeth", vi:"đánh răng"}, {w:"usually", vi:"thường xuyên"},
    {w:"far from", vi:"xa cách"}, {w:"kind", vi:"tốt bụng"}, {w:"homework", vi:"bài tập về nhà"}
  ],
  questions:[
    {q:"What time does Lan get up?", opts:["At six o'clock","At seven o'clock","At ten o'clock","At seven thirty"], a:0, ex:"'I get up at six o'clock.'"},
    {q:"How does Lan go to school?", opts:["By bus","By bike","On foot","By car"], a:1, ex:"'I go to school by bike.'"},
    {q:"Why does Lan like English class?", opts:["It is easy","Her teacher is kind and funny","She has many friends","It is short"], a:1, ex:"'...because my teacher is kind and funny.'"},
    {q:"What does Lan do in the evening?", opts:["She plays football","She watches TV","She does homework and reads books","She goes shopping"], a:2, ex:"'In the evening, I do my homework and read books.'"}
  ],
  writingPrompt:"Write 3–5 sentences about YOUR morning. Use: get up, have breakfast, go to school/work."
},
/* ---- A2 ---- */
{
  id:"r-a2-1", level:"A2", title:"A Trip to Da Nang", icon:"🏖️", color:"#1cb0f6", minutes:4,
  intro:"Chuyến đi Đà Nẵng đáng nhớ của Minh.",
  paras:[
    "Last summer, Minh and his family travelled to Da Nang by train. The trip took about fourteen hours, but they were very excited. They stayed at a small hotel near My Khe Beach. The room was clean and the staff were friendly.",
    "On the first day, they went swimming in the sea and ate fresh seafood for dinner. The next day, they visited Ba Na Hills. The weather was cool and the views were amazing. Minh took many photos for his friends.",
    "On the last day, they bought some gifts for their family. Minh was a little sad to go home, but he hopes to visit Da Nang again next year."
  ],
  glossary:[
    {w:"travelled", vi:"đã đi (quá khứ của travel)"}, {w:"excited", vi:"hào hứng"}, {w:"staff", vi:"nhân viên"},
    {w:"fresh seafood", vi:"hải sản tươi"}, {w:"views", vi:"cảnh nhìn"}, {w:"gifts", vi:"quà tặng"}
  ],
  questions:[
    {q:"How did Minh's family travel to Da Nang?", opts:["By plane","By train","By bus","By car"], a:1, ex:"'...travelled to Da Nang by train.'"},
    {q:"Where did they stay?", opts:["In a big resort","At a friend's house","At a small hotel near My Khe Beach","In Ba Na Hills"], a:2, ex:"'They stayed at a small hotel near My Khe Beach.'"},
    {q:"What did they do on the first day?", opts:["Visited Ba Na Hills","Went swimming and ate seafood","Bought gifts","Took a train ride"], a:1, ex:"'...they went swimming in the sea and ate fresh seafood.'"},
    {q:"How did Minh feel about going home?", opts:["Angry","A little sad","Bored","Very afraid"], a:1, ex:"'Minh was a little sad to go home.'"}
  ],
  writingPrompt:"Write about your last trip (5 sentences, past simple). Where did you go? What did you do?"
},
/* ---- B1 ---- */
{
  id:"r-b1-1", level:"B1", title:"Working From Home", icon:"🏠", color:"#ff9600", minutes:5,
  intro:"Làm việc tại nhà: lợi ích và thách thức.",
  paras:[
    "In recent years, working from home has become more common than ever before. Many companies have discovered that employees can be just as productive at home as they are in the office. In fact, some studies suggest that people working remotely often save time, because they do not have to travel to work every day.",
    "However, remote work is not without its challenges. Some workers feel lonely because they do not see their colleagues face to face. Others find it difficult to separate their work life from their private life, and they end up working late into the night. Experts recommend creating a clear daily schedule and keeping a separate workspace at home.",
    "Despite these problems, most employees say they would like to keep working remotely at least part of the time. A balanced approach – a few days at home and a few days in the office – seems to be the best solution for many companies today."
  ],
  glossary:[
    {w:"recent years", vi:"những năm gần đây"}, {w:"productive", vi:"năng suất"}, {w:"remotely", vi:"từ xa (làm việc)"},
    {w:"challenges", vi:"thách thức"}, {w:"separate", vi:"tách biệt"}, {w:"balanced approach", vi:"cách tiếp cận cân bằng"}
  ],
  questions:[
    {q:"What is the main idea of the passage?", opts:["Everyone should stop working from home","Working from home has benefits and challenges","Offices are always more productive than homes","Remote work is impossible for most companies"], a:1, ex:"Bài viết nêu cả lợi ích lẫn thách thức của làm việc tại nhà."},
    {q:"Why do remote workers often save time?", opts:["They work fewer hours","They don't have to travel to work","They eat at home","They start late"], a:1, ex:"'...they do not have to travel to work every day.'"},
    {q:"What problem do some workers have at home?", opts:["They cannot separate work from private life","They lose their computers","They forget their colleagues' names","They sleep too much"], a:0, ex:"'...difficult to separate their work life from their private life.'"},
    {q:"What solution does the passage mention?", opts:["Working only at night","A clear schedule and a separate workspace","Never working from home","Working more hours"], a:1, ex:"'Experts recommend creating a clear daily schedule and keeping a separate workspace.'"},
    {q:"The word 'balanced' is closest in meaning to:", opts:["extreme","equal and fair on both sides","busy","difficult"], a:1, ex:"balanced = cân bằng."}
  ],
  writingPrompt:"Do you prefer working/studying from home or at the office/school? Write 5 sentences with 'However' and 'because'."
},
/* ---- B2 ---- */
{
  id:"r-b2-1", level:"B2", title:"The Future of Shopping", icon:"🛒", color:"#a568cc", minutes:6,
  intro:"Mua sắm trực tuyến đang thay đổi thế giới ra sao?",
  paras:[
    "A generation ago, shopping meant walking into a shop, talking to a shop assistant and paying in cash. Today, a growing number of consumers do most of their shopping on their phones, often without ever leaving their homes. Online shopping has not only changed our habits; it has also transformed the way companies design, advertise and deliver their products.",
    "The advantages are obvious. Customers can compare prices instantly, read reviews from thousands of other buyers and have goods delivered to their doors within days, sometimes even hours. For small businesses, meanwhile, an online store removes the cost of renting a commercial space, allowing them to reach customers far beyond their own cities.",
    "Nevertheless, critics argue that this convenience comes at a price. High streets in many towns have lost customers, and local shops have been forced to close. In addition, shoppers often buy more than they need, which contributes to waste and carbon emissions from delivery. Some experts believe the answer is 'hybrid shopping': using technology to support, rather than replace, the experience of visiting a real store."
  ],
  glossary:[
    {w:"consumers", vi:"người tiêu dùng"}, {w:"transformed", vi:"biến đổi"}, {w:"compare prices", vi:"so sánh giá"},
    {w:"comes at a price", vi:"phải trả giá (có mặt trái)"}, {w:"high streets", vi:"phố buôn bán chính"}, {w:"hybrid", vi:"kết hợp"}
  ],
  questions:[
    {q:"What is the main purpose of the passage?", opts:["To advertise an online store","To discuss the impact of online shopping","To explain how to pay in cash","To criticise technology in general"], a:1, ex:"Bài viết thảo luận tác động (lợi và hại) của mua sắm trực tuyến."},
    {q:"Which is mentioned as an advantage of online shopping?", opts:["Instant price comparison","Cheaper smartphones","Longer opening hours","Free travel"], a:0, ex:"'Customers can compare prices instantly.'"},
    {q:"The phrase 'comes at a price' means:", opts:["is very cheap","has a hidden cost or disadvantage","costs a fixed price","is a good bargain"], a:1, ex:"'comes at a price' = có cái giá phải trả / mặt trái."},
    {q:"Why have local shops been forced to close?", opts:["They sell too many goods","They lost customers to online stores","They do not use phones","They moved to other cities"], a:1, ex:"'High streets in many towns have lost customers, and local shops have been forced to close.'"},
    {q:"What does 'hybrid shopping' mean in the passage?", opts:["Shopping only at night","Using technology to support real stores","Buying only from small businesses","Shopping without paying"], a:1, ex:"'...using technology to support, rather than replace, the experience of visiting a real store.'"}
  ],
  writingPrompt:"Some people say online shopping will replace traditional shops. To what extent do you agree? Write your opinion with 2 reasons (B2 level)."
},
/* ---- C1 ---- */
{
  id:"r-c1-1", level:"C1", title:"The Paradox of Choice", icon:"🧠", color:"#ff4b4b", minutes:7,
  intro:"Vì sao càng nhiều lựa chọn đôi khi lại khiến ta kém hạnh phúc?",
  paras:[
    "Conventional wisdom holds that the more options we have, the better our decisions will be. Yet a substantial body of research suggests the opposite: beyond a certain point, an abundance of choice can paralyse rather than liberate us. The phenomenon, often called the paradox of choice, has been observed in contexts ranging from supermarket jam to pension plans.",
    "One explanation lies in the psychology of regret. When we select from a vast array of alternatives, we cannot help imagining the options we have rejected, and each imagined alternative becomes a yardstick against which we measure our decision. Consequently, even an objectively good choice may feel disappointing, because it inevitably falls short of the flawless option that exists only in our imagination.",
    "This is not to say that choice is undesirable; rather, it suggests that the way options are presented matters enormously. Retailers who curate their offerings, and policymakers who design sensible defaults, can significantly reduce what psychologists call decision fatigue. In an age of information overload, the counterintuitive lesson is clear: sometimes less is not merely more – it is saner."
  ],
  glossary:[
    {w:"conventional wisdom", vi:"quan niệm thông thường"}, {w:"substantial", vi:"đáng kể, lớn"}, {w:"paralyse", vi:"làm tê liệt"},
    {w:"yardstick", vi:"thước đo (để so sánh)"}, {w:"falls short of", vi:"không đạt tới"}, {w:"counterintuitive", vi:"ngược với trực giác"}
  ],
  questions:[
    {q:"What is the paradox of choice?", opts:["Having many options always leads to better decisions","Too many options can make decision-making harder","People prefer cheap products","Decisions are easier in supermarkets"], a:1, ex:"'...beyond a certain point, an abundance of choice can paralyse rather than liberate us.'"},
    {q:"According to the passage, why can a good choice still feel disappointing?", opts:["People compare it with imagined rejected options","Shops are too expensive","People never plan ahead","Information is always false"], a:0, ex:"'...each imagined alternative becomes a yardstick against which we measure our decision.'"},
    {q:"The word 'curate' in paragraph 3 is closest in meaning to:", opts:["carefully select and organise","advertise loudly","increase the price of","completely hide"], a:0, ex:"curate = chọn lọc và sắp xếp kỹ lưỡng."},
    {q:"What does the author suggest at the end of the passage?", opts:["More choices are always healthier","Limiting and presenting choices well can be wiser","Retailers should raise prices","Psychologists should stop researching"], a:1, ex:"'...sometimes less is not merely more – it is saner.'"},
    {q:"The tone of the passage can best be described as:", opts:["Hostile and angry","Informative and reflective","Humorous and informal","Uncertain and confused"], a:1, ex:"Giọng điệu cung cấp thông tin và suy ngẫm (học thuật)."}
  ],
  writingPrompt:"IELTS Task 2 style: 'Having more choices always makes our lives better.' To what extent do you agree or disagree? (Write a thesis + 2 topic sentences, C1 level.)"
},
/* ---- C2 ---- */
{
  id:"r-c2-1", level:"C2", title:"The Quiet Power of Rhetoric", icon:"🪶", color:"#7c3aed", minutes:8,
  intro:"Vì sao cùng một sự thật, có người nói ra thì thuyết phục, có người lại không?",
  paras:[
    "We like to believe that arguments succeed or fail on the strength of their logic alone. Yet anyone who has sat through a truly compelling speech knows that reason is rarely sufficient. Rhetoric – the art of arranging words so that they resonate – has been studied for over two thousand years, precisely because the difference between being right and being persuasive is not merely academic.",
    "Consider the three appeals identified by Aristotle: ethos, pathos and logos. Ethos draws on the speaker's credibility; it is the quiet authority that precedes every sentence. Pathos works through emotion, not by manipulating an audience, but by making abstract issues tangible – a single human story can illuminate statistics that a thousand charts have rendered invisible. Logos, the appeal of reason and evidence, is the anchor without which the other two drift into mere spectacle. Mastery, in other words, lies not in choosing one appeal but in orchestration.",
    "Rhetoric has an uncomfortable reputation, and with some justification: at its most cynical it is the craft of making the weaker case appear stronger. Nonetheless, the antidote to manipulation is not the abandonment of rhetoric but universal literacy in it. Citizens who can recognise a false dilemma, a loaded question or an appeal to fear are far harder to deceive. In this sense, studying rhetoric is not training in trickery; it is a form of self-defence.",
    "Inevitably, the digital age has amplified these dynamics. Algorithms reward the most emotionally contagious formulation of any idea, compressing nuanced positions until only the most provocative caricature survives. In such an environment, the ability to articulate a subtle thought with precision – and to recognise when that precision is deliberately withheld – becomes a form of power."
  ],
  glossary:[
    {w:"compelling", vi:"có sức thuyết phục mạnh mẽ"}, {w:"resonate", vi:"cộng hưởng, lay động"},
    {w:"credibility", vi:"uy tín, độ tin cậy"}, {w:"tangible", vi:"hữu hình, dễ cảm nhận"},
    {w:"orchestration", vi:"sự phối hợp nhịp nhàng"}, {w:"antidote", vi:"liều thuốc giải, biện pháp khắc phục"},
    {w:"false dilemma", vi:"ngụy biện lưỡng nan"}, {w:"caricature", vi:"hình ảnh biếm họa"}
  ],
  questions:[
    {q:"What is the author's main claim in the passage?", opts:["Logic alone is sufficient for a good argument","Persuasion depends on skilfully combining credibility, emotion and reason","Rhetoric is a dishonest craft that should be avoided","Digital media makes argument impossible"], a:1, ex:"'Mastery... lies not in choosing one appeal but in orchestration.'"},
    {q:"According to the passage, how does pathos work?", opts:["By exaggerating facts","By making abstract issues tangible through human stories","By citing statistics endlessly","By undermining the speaker's credibility"], a:1, ex:"'Pathos works through emotion... by making abstract issues tangible.'"},
    {q:"The author argues that citizens who understand rhetoric are:", opts:["More easily manipulated","Harder to deceive","Always suspicious of others","Unable to enjoy speeches"], a:1, ex:"'Citizens who can recognise a false dilemma... are far harder to deceive.'"},
    {q:"What problem does the passage identify with algorithms?", opts:["They slow down communication","They reward emotionally contagious formulations over nuance","They censor all political speech","They favour long academic articles"], a:1, ex:"'Algorithms reward the most emotionally contagious formulation of any idea.'"},
    {q:"The word 'antidote' in paragraph 3 is closest in meaning to:", opts:["a countermeasure or remedy","a poison","a speech","a legal document"], a:0, ex:"antidote = liều thuốc giải / biện pháp khắc phục."}
  ],
  writingPrompt:"C2 Writing Task: 'In the digital age, the ability to write clearly is more powerful than ever.' Discuss the extent to which you agree, using at least two advanced structures (e.g. having + V3, inversion with 'only')."
}];

/* ---------------- LISTENING (audio via speech synthesis) ---------------- */
const LISTENINGS = [
{
  id:"l-a1-1", level:"A1", title:"At the Coffee Shop", icon:"☕", color:"#ff9600", minutes:3,
  intro:"Nghe đoạn hội thoại gọi đồ uống tại quán cà phê.",
  segs:[
    {spk:"Staff", t:"Good morning! Welcome to Sunny Café. What can I get for you?"},
    {spk:"Anna", t:"Good morning. I would like a cup of coffee, please."},
    {spk:"Staff", t:"Sure. Small or large?"},
    {spk:"Anna", t:"Large, please. And one chocolate cake, too."},
    {spk:"Staff", t:"Okay. That is five dollars and fifty cents."},
    {spk:"Anna", t:"Here you are. Thank you!"}
  ],
  questions:[
    {q:"What does Anna order to drink?", opts:["Tea","Coffee","Milk","Juice"], a:1, ex:"'I would like a cup of coffee.'"},
    {q:"What size does she choose?", opts:["Small","Medium","Large","Extra large"], a:2, ex:"'Large, please.'"},
    {q:"How much is the order?", opts:["$5.15","$5.50","$15.50","$4.50"], a:1, ex:"'five dollars and fifty cents' = $5.50."},
    {q:"What else does Anna buy?", opts:["A sandwich","A chocolate cake","A bottle of water","A cookie"], a:1, ex:"'And one chocolate cake, too.'"}
  ],
  shadow:[ "Good morning. I would like a cup of coffee, please.", "Large, please. And one chocolate cake, too." ]
},
{
  id:"l-a2-1", level:"A2", title:"A Doctor's Appointment", icon:"🏥", color:"#00cd9c", minutes:4,
  intro:"Nghe bệnh nhân gọi điện đặt lịch khám.",
  segs:[
    {spk:"Receptionist", t:"Good afternoon, Green Care Clinic. How can I help you?"},
    {spk:"Patient", t:"Hello. I would like to make an appointment with Doctor Brown, please."},
    {spk:"Receptionist", t:"Of course. Doctor Brown is free on Tuesday morning at nine thirty, or Wednesday afternoon at two o'clock."},
    {spk:"Patient", t:"Tuesday morning works for me. I have a bad cough and a headache."},
    {spk:"Receptionist", t:"I see. Please come to the clinic fifteen minutes early and bring your insurance card."},
    {spk:"Patient", t:"Okay, thank you very much. See you on Tuesday."}
  ],
  questions:[
    {q:"Why is the patient calling?", opts:["To cancel an appointment","To make an appointment","To ask for medicine","To pay a bill"], a:1, ex:"'I would like to make an appointment with Doctor Brown.'"},
    {q:"When is the appointment?", opts:["Tuesday at 9:30 a.m.","Wednesday at 2 p.m.","Tuesday at 2 p.m.","Wednesday at 9:30 a.m."], a:0, ex:"'Tuesday morning at nine thirty'"},
    {q:"What are the patient's symptoms?", opts:["A fever and back pain","A bad cough and a headache","A stomachache","A toothache"], a:1, ex:"'I have a bad cough and a headache.'"},
    {q:"What should the patient bring?", opts:["Some cash","Insurance card","A friend","Medicine"], a:1, ex:"'...bring your insurance card.'"}
  ],
  shadow:[ "I would like to make an appointment with Doctor Brown, please.", "I have a bad cough and a headache." ]
},
{
  id:"l-b1-1", level:"B1", title:"The Job Interview", icon:"💼", color:"#1899d6", minutes:5,
  intro:"Nghe cuộc phỏng vấn xin việc tại một công ty công nghệ.",
  segs:[
    {spk:"Interviewer", t:"Good morning, Mai. Thank you for coming. Could you tell me a little about yourself?"},
    {spk:"Mai", t:"Good morning. I graduated from university two years ago. Since then, I have worked as a marketing assistant at a small company in Hanoi."},
    {spk:"Interviewer", t:"Why do you want to join our company?"},
    {spk:"Mai", t:"I have followed your company for a long time. I am really interested in how you use technology to reach customers, and I would like to develop my skills in a larger team."},
    {spk:"Interviewer", t:"Great. What would you say is your greatest strength?"},
    {spk:"Mai", t:"I think I learn quickly. When I started my last job, I had to learn three new tools in one month, and I managed to finish all my tasks on time."},
    {spk:"Interviewer", t:"That's impressive. Do you have any questions for us?"},
    {spk:"Mai", t:"Yes. Could you tell me more about the training programme for new employees?"}
  ],
  questions:[
    {q:"What is Mai's current job?", opts:["Marketing assistant","Software engineer","Teacher","Sales manager"], a:0, ex:"'...worked as a marketing assistant at a small company.'"},
    {q:"Why does Mai want to join the company?", opts:["The salary is higher","She is interested in how they use technology and wants to develop skills","She lives next to the office","Her friend works there"], a:1, ex:"'...I am really interested in how you use technology to reach customers...'"},
    {q:"What is Mai's greatest strength?", opts:["She is very experienced","She learns quickly","She speaks three languages","She works at night"], a:1, ex:"'I think I learn quickly.'"},
    {q:"What does Mai ask about at the end?", opts:["The salary","The holiday policy","The training programme for new employees","The working hours"], a:2, ex:"'...the training programme for new employees?'"}
  ],
  shadow:[ "I would like to develop my skills in a larger team.", "Could you tell me more about the training programme for new employees?" ]
},
{
  id:"l-b2-1", level:"B2", title:"Inside the Sharing Economy", icon:"🚲", color:"#a568cc", minutes:6,
  intro:"Nghe một đoạn tin ngắn về nền kinh tế chia sẻ.",
  segs:[
    {spk:"Reporter", t:"Welcome back to Business Daily. Today we're looking at the sharing economy – a model that has grown from a few websites into a global industry worth hundreds of billions of dollars."},
    {spk:"Reporter", t:"The idea is simple: instead of buying a car, you rent one by the hour; instead of staying in a hotel, you stay in someone's spare room. Platforms match people who own things with people who need them, and take a small percentage of each transaction."},
    {spk:"Reporter", t:"Supporters say the model makes better use of resources and gives ordinary people a chance to earn extra income. Critics, however, point to problems with regulation: many workers have no insurance, no sick pay and no job security."},
    {spk:"Reporter", t:"What nobody disputes is the scale of the change. A decade ago, few of us would have imagined ordering a stranger's car from our phones. Today, millions do it every day – and the debate about how to regulate it is only getting started."}
  ],
  questions:[
    {q:"How does the sharing economy work according to the report?", opts:["People buy products online","Platforms match owners with people who need things","Banks lend money to workers","Companies build more hotels"], a:1, ex:"'Platforms match people who own things with people who need them.'"},
    {q:"What do supporters say about the sharing economy?", opts:["It makes better use of resources and gives people extra income","It should be controlled by governments","It will replace all traditional business","It only benefits rich people"], a:0, ex:"'...makes better use of resources and gives ordinary people a chance to earn extra income.'"},
    {q:"What do critics point to?", opts:["High prices","Problems with regulation and workers' rights","Too many cars","Slow websites"], a:1, ex:"'...problems with regulation: many workers have no insurance...'"},
    {q:"The phrase 'nobody disputes' means:", opts:["Everybody agrees about","Nobody knows about","Some people forget","Nobody likes"], a:0, ex:"dispute = tranh cãi; nobody disputes = ai cũng đồng ý."}
  ],
  shadow:[ "Platforms match people who own things with people who need them.", "Supporters say the model makes better use of resources." ]
}];

/* ---------------- DICTATION ---------------- */
const DICTATIONS = [
  {id:"d1", level:"A1", icon:"⭐", t:"Good morning. My name is Lan and I am a student.", vi:"Chào buổi sáng. Tôi tên là Lan và tôi là sinh viên."},
  {id:"d2", level:"A1", icon:"⭐", t:"She usually drinks coffee and eats bread for breakfast.", vi:"Cô ấy thường uống cà phê và ăn bánh mì cho bữa sáng."},
  {id:"d3", level:"A2", icon:"⭐⭐", t:"We visited Ha Long Bay last summer and took many photos.", vi:"Chúng tôi đã thăm Vịnh Hạ Long mùa hè năm ngoái và chụp nhiều ảnh."},
  {id:"d4", level:"A2", icon:"⭐⭐", t:"Could you tell me how to get to the airport from here?", vi:"Bạn có thể chỉ cho tôi đường từ đây đến sân bay không?"},
  {id:"d5", level:"B1", icon:"⭐⭐⭐", t:"I have just finished the report and I would like to discuss it tomorrow.", vi:"Tôi vừa làm xong báo cáo và tôi muốn thảo luận nó vào ngày mai."},
  {id:"d6", level:"B1", icon:"⭐⭐⭐", t:"If we recycle more, we will reduce pollution in our city.", vi:"Nếu chúng ta tái chế nhiều hơn, chúng ta sẽ giảm ô nhiễm trong thành phố."},
  {id:"d7", level:"B2", icon:"⭐⭐⭐⭐", t:"Although online shopping is convenient, it has changed the way we use our free time.", vi:"Mặc dù mua sắm trực tuyến tiện lợi, nó đã thay đổi cách chúng ta sử dụng thời gian rảnh."},
  {id:"d8", level:"B2", icon:"⭐⭐⭐⭐", t:"The company announced that it would launch a new product this autumn.", vi:"Công ty thông báo rằng họ sẽ ra mắt một sản phẩm mới vào mùa thu này."},
  {id:"d9", level:"C1", icon:"⭐⭐⭐⭐⭐", t:"Never have I seen such a comprehensive report in my entire career.", vi:"Tôi chưa từng thấy một báo cáo toàn diện đến vậy trong toàn bộ sự nghiệp của mình."},
  {id:"d10", level:"C1", icon:"⭐⭐⭐⭐⭐", t:"The management decided to bite the bullet and invest in new technology.", vi:"Ban lãnh đạo quyết định cắn răng đầu tư vào công nghệ mới."}
];

/* ---------------- GRAMMAR REFERENCE ---------------- */
const GRAMMAR_REF = [
  {cat:"Thì (Tenses)", items:[
    {name:"Hiện tại đơn", use:"Thói quen, sự thật hiển nhiên", form:"S + V(s/es) / do-does", ex:"She drinks tea every morning. | The sun rises in the east.", level:"A1"},
    {name:"Hiện tại tiếp diễn", use:"Đang xảy ra lúc nói, kế hoạch gần", form:"S + am/is/are + V-ing", ex:"I am learning English right now. | We are meeting Tom tomorrow.", level:"A1"},
    {name:"Quá khứ đơn", use:"Hành động đã kết thúc trong quá khứ", form:"S + V2/-ed / did", ex:"We visited Ha Long Bay last summer.", level:"A2"},
    {name:"Quá khứ tiếp diễn", use:"Đang xảy ra tại một thời điểm trong quá khứ", form:"S + was/were + V-ing", ex:"I was cooking when she called.", level:"A2"},
    {name:"Hiện tại hoàn thành", use:"Trải nghiệm; kéo dài đến hiện tại; kết quả hiện tại", form:"S + have/has + V3", ex:"She has worked here for five years. | I have just sent the email.", level:"B1"},
    {name:"Quá khứ hoàn thành", use:"Xảy ra trước một hành động khác trong quá khứ", form:"S + had + V3", ex:"The train had left when we arrived.", level:"B1"},
    {name:"Tương lai đơn", use:"Quyết định nhất thời, dự đoán", form:"S + will + V", ex:"I will call you tonight.", level:"A2"},
    {name:"Tương lai gần (be going to)", use:"Kế hoạch đã định, dự đoán có bằng chứng", form:"S + am/is/are going to + V", ex:"We are going to launch the product in June.", level:"A2"}
  ]},
  {cat:"Động từ khuyết thiếu (Modals)", items:[
    {name:"can / could", use:"Khả năng, xin phép lịch sự", form:"can/could + V", ex:"Could you tell me the way to the station?", level:"A1"},
    {name:"should / ought to", use:"Lời khuyên", form:"should + V", ex:"You should rest for two days.", level:"A2"},
    {name:"must / have to", use:"Bắt buộc", form:"must + V / have to + V", ex:"You must take your medicine. | I have to finish the report today.", level:"A2"},
    {name:"might / may / must (suy đoán)", use:"Suy đoán mức độ chắc chắn", form:"might/must + V", ex:"She must be at home – the light is on.", level:"B1"}
  ]},
  {cat:"Câu điều kiện (Conditionals)", items:[
    {name:"Loại 0", use:"Sự thật hiển nhiên", form:"If + V(ht), S + V(ht)", ex:"If you heat ice, it melts.", level:"A2"},
    {name:"Loại 1", use:"Có thể xảy ra trong tương lai", form:"If + V(ht), S + will + V", ex:"If it rains, we will stay at home.", level:"B1"},
    {name:"Loại 2", use:"Không có thật ở hiện tại", form:"If + V(qkđ), S + would + V", ex:"If I were the manager, I would change the strategy.", level:"B2"},
    {name:"Loại 3", use:"Không có thật trong quá khứ (tiếc nuối)", form:"If + had + V3, S + would have + V3", ex:"If we had booked earlier, we would have got a discount.", level:"B2"}
  ]},
  {cat:"Câu bị động (Passive)", items:[
    {name:"Bị động các thì", use:"Nhấn mạnh hành động/hành động quan trọng hơn ai làm", form:"be + V3", ex:"The report was finished yesterday. | English is spoken all over the world.", level:"B1"},
    {name:"Bị động tường thuật", use:"Nghe nói, được cho là", form:"It is said that... / S + is said to + V", ex:"He is said to be a reliable source.", level:"B2"}
  ]},
  {cat:"Mệnh đề & câu phức", items:[
    {name:"Mệnh đề quan hệ", use:"Bổ nghĩa cho danh từ", form:"who/which/that/who(m)/whose", ex:"The woman who lives next door is a doctor.", level:"B1"},
    {name:"Câu gián tiếp", use:"Tường thuật lại lời nói", form:"Lùi thì + đổi đại từ/chỉ thời gian", ex:"She said she would send the report the next day.", level:"B2"},
    {name:"Đảo ngữ", use:"Nhấn mạnh, văn phong trang trọng", form:"Never/Not only/No sooner + trợ động từ + S ...", ex:"Never have I seen such a brilliant idea.", level:"C1"},
    {name:"Hedging (diễn đạt thận trọng)", use:"Văn học thuật, IELTS Writing", form:"It could be argued that... / This tends to suggest...", ex:"It could be argued that technology improves education.", level:"C1"}
  ]}
];
