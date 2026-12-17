/* ================= CONTENT: TOEIC & IELTS MOCK TESTS + WRITING LIBRARY ================= */
const TESTS = [
{
  id:"toeic-1", exam:"TOEIC", title:"TOEIC Mini Test 1", icon:"🎯", color:"#1cb0f6", minutes:12,
  desc:"Listening + Reading cơ bản, ước lượng điểm TOEIC.",
  sections:[
    /* --- listening: question-response style --- */
    {kind:"audio-mcq", title:"Part 1: Nghe & chọn câu trả lời phù hợp", audio:"Where is the meeting room?", q:"Chọn phản hồi đúng nhất:", opts:["It's on the second floor.","At three o'clock.","Yes, I met him.","She is a manager."], a:0, ex:"Câu hỏi về địa điểm → trả lời địa điểm."},
    {kind:"audio-mcq", title:"", audio:"When does the train leave?", q:"Chọn phản hồi đúng nhất:", opts:["From platform two.","In fifteen minutes.","It was expensive.","No, thanks."], a:1, ex:"Câu hỏi When → trả lời thời gian."},
    {kind:"audio-mcq", title:"", audio:"Could you send me the report by Friday?", q:"Chọn phản hồi đúng nhất:", opts:["Sure, I'll send it this afternoon.","No, I didn't report it.","It's a nice Friday.","I'm from the sales team."], a:0, ex:"Lời nhờ vả → đồng ý và hứa làm."},
    {kind:"audio-mcq", title:"", audio:"Who is in charge of the new project?", q:"Chọn phản hồi đúng nhất:", opts:["At the office.","Ms. Kim is leading it.","Next Monday.","About two hours."], a:1, ex:"Câu hỏi Who → trả lời người."},
    {kind:"audio-mcq", title:"", audio:"Would you like to join us for lunch?", q:"Chọn phản hồi đúng nhất:", opts:["I'd love to, thank you.","It's on the table.","Yes, I joined the club.","She likes sandwiches."], a:0, ex:"Lời mời → nhận lời lịch sự."},
    /* --- reading: sentence completion --- */
    {kind:"mcq", title:"Part 2: Hoàn thành câu", q:"The meeting has been postponed ___ the manager's illness.", opts:["because","because of","although","so"], a:1, ex:"because of + danh từ."},
    {kind:"mcq", title:"", q:"Please ___ the documents before leaving the office.", opts:["sign","signature","signing","signed"], a:0, ex:"Sau 'please' là động từ nguyên mẫu."},
    {kind:"mcq", title:"", q:"All employees are required ___ their ID cards at the entrance.", opts:["showing","to show","show","showed"], a:1, ex:"be required to + V."},
    {kind:"mcq", title:"", q:"Sales increased ___ ten percent compared with last year.", opts:["in","on","by","at"], a:2, ex:"increase by + %."},
    {kind:"mcq", title:"", q:"The new software is ___ than the old version.", opts:["easy","easier","easily","most easy"], a:1, ex:"So sánh hơn: easier than."},
    /* --- reading comprehension --- */
    {kind:"passage", title:"Part 3: Đọc hiểu", front:true,
     paras:[
       "NOTICE TO ALL STAFF",
       "The annual company health check will take place from Monday, June 3rd to Friday, June 7th. All employees must register at the front desk by May 28th and choose a time slot. The check takes about thirty minutes and includes blood tests and a vision test. Please do not eat or drink anything except water for eight hours before your appointment. If you cannot attend your chosen time, please inform Ms. Chen in the HR office at least one day in advance."
     ],
     questions:[
       {q:"What is the notice about?", opts:["A new company policy","An annual health check","A training course","Office renovation"], a:1, ex:"'The annual company health check will take place...'"},
       {q:"By when must employees register?", opts:["June 3rd","June 7th","May 28th","May 31st"], a:2, ex:"'...must register at the front desk by May 28th.'"},
       {q:"What must employees do before the appointment?", opts:["Drink a lot of water","Not eat or drink for eight hours","Bring their own lunch","Wear a uniform"], a:1, ex:"'...do not eat or drink anything except water for eight hours before your appointment.'"}
     ]}
  ]
},
{
  id:"toeic-2", exam:"TOEIC", title:"TOEIC Mini Test 2", icon:"📘", color:"#1899d6", minutes:14,
  desc:"Công sở, email, từ vựng thương mại – trình độ cao hơn.",
  sections:[
    {kind:"audio-mcq", title:"Part 1: Nghe & chọn câu trả lời", audio:"How long have you worked at this company?", q:"Chọn phản hồi đúng nhất:", opts:["For about three years.","Yes, it's a long company.","At the head office.","Last Tuesday."], a:0, ex:"How long → for + khoảng thời gian."},
    {kind:"audio-mcq", title:"", audio:"Has the shipment arrived yet?", q:"Chọn phản hồi đúng nhất:", opts:["No, it's still on the way.","Yes, I've been to the ship.","At the warehouse.","Ten boxes, please."], a:0, ex:"Câu hỏi Yes/No về tình trạng giao hàng."},
    {kind:"audio-mcq", title:"", audio:"Why don't we move the presentation to Thursday?", q:"Chọn phản hồi đúng nhất:", opts:["That sounds like a good idea.","Because it was long.","In the conference room.","He presented well."], a:0, ex:"Câu đề nghị → đồng ý."},
    {kind:"audio-mcq", title:"", audio:"Do you have any experience with data analysis?", q:"Chọn phản hồi đúng nhất:", opts:["Yes, I worked with analytics tools for two years.","No, I don't have any data.","It's a beautiful analysis.","Yes, I'm analyzing right now."], a:0, ex:"Câu hỏi kinh nghiệm → trả lời kinh nghiệm."},
    {kind:"audio-mcq", title:"", audio:"Who should I contact about the invoice?", q:"Chọn phản hồi đúng nhất:", opts:["Please contact the accounting department.","Yes, you should.","It arrived yesterday.","About ten percent."], a:0, ex:"Who → trả lời người/bộ phận."},
    {kind:"mcq", title:"Part 2: Hoàn thành câu", q:"The report must be submitted ___ Friday afternoon.", opts:["until","by","since","from"], a:1, ex:"by + thời điểm = hạn chót."},
    {kind:"mcq", title:"", q:"We are looking for candidates ___ can work under pressure.", opts:["which","whose","who","whom"], a:2, ex:"who + V (chủ ngữ)."},
    {kind:"mcq", title:"", q:"If the client ___ earlier, we would have prepared better.", opts:["confirms","confirmed","had confirmed","would confirm"], a:2, ex:"Điều kiện loại 3: had + V3."},
    {kind:"mcq", title:"", q:"The company plans ___ a new branch in Singapore next year.", opts:["open","opening","to open","opened"], a:2, ex:"plan to + V."},
    {kind:"mcq", title:"", q:"Due to heavy rain, the outdoor event has been ___.", opts:["cancelled","cancel","cancelling","cancellation"], a:0, ex:"Bị động: has been + V3."},
    {kind:"passage", title:"Part 3: Đọc hiểu", front:true,
     paras:[
       "From: Daniel Park, Operations Manager",
       "To: All warehouse staff",
       "Subject: New inventory system",
       "Starting next Monday, we will begin using a new inventory management system called StockTrack. The system will replace our current paper-based records and will let staff check stock levels on handheld devices. Training sessions will be held on Thursday and Friday this week in Training Room B. Attendance at one session is mandatory. Please bring your staff ID to access the system. If you have questions after the training, you can contact the IT help desk or visit the support page on the company intranet.",
       "Thank you for your cooperation.",
       "Daniel"
     ],
     questions:[
       {q:"What is the purpose of the email?", opts:["To announce a new inventory system","To hire warehouse staff","To report a problem with devices","To change the training room"], a:0, ex:"'...we will begin using a new inventory management system called StockTrack.'"},
       {q:"What must staff bring to the training?", opts:["Their own devices","Their staff ID","Paper records","A printed manual"], a:1, ex:"'Please bring your staff ID to access the system.'"},
       {q:"How can staff get help after the training?", opts:["Ask the operations manager","Contact the IT help desk","Call StockTrack","Read the newspaper"], a:1, ex:"'...you can contact the IT help desk or visit the support page.'"}
     ]}
  ]
},
{
  id:"ielts-1", exam:"IELTS", title:"IELTS Mini Test – Reading & Listening", icon:"🎓", color:"#ff4b4b", minutes:18,
  desc:"Reading học thuật (True/False/Not Given) + Listening + Writing Task 2.",
  sections:[
    {kind:"tfng", title:"Reading: The Decline of the Honeybee", front:true,
     paras:[
       "Honeybees are among the most important pollinators on Earth. Roughly one third of the food we eat depends, directly or indirectly, on pollination by bees and other insects. For more than a decade, however, scientists have reported unusually high losses of honeybee colonies, a phenomenon now widely known as colony collapse disorder.",
       "Although no single cause has been identified, most researchers agree that a combination of factors is responsible. The widespread use of certain pesticides weakens the bees' immune systems, making them more vulnerable to infections. At the same time, the conversion of wildflower meadows into farmland has reduced the variety of plants available to bees, effectively limiting their diet. Parasites such as the varroa mite add further pressure by spreading viruses within the hive.",
       "Some governments have responded by restricting the use of the most harmful chemicals, while others have introduced subsidies for farmers who plant bee-friendly flowers along the edges of their fields. Researchers emphasise that urban environments, surprisingly, are becoming important refuges: parks, gardens and even rooftops can provide a diverse diet at a time when the countryside offers less. The effectiveness of such measures, nevertheless, will depend on continued monitoring, since bee populations fluctuate significantly from year to year."
     ],
     statements:[
       {s:"About one third of human food depends on pollination by insects.", a:"T", ex:"'Roughly one third of the food we eat depends, directly or indirectly, on pollination...'"},
       {s:"Scientists have found one single cause of colony collapse disorder.", a:"F", ex:"'...no single cause has been identified...a combination of factors...'"},
       {s:"Varroa mites spread viruses inside the hive.", a:"T", ex:"'Parasites such as the varroa mite...spreading viruses within the hive.'"},
       {s:"Urban areas are becoming less important for bees.", a:"F", ex:"'...urban environments, surprisingly, are becoming important refuges.'"},
       {s:"All governments have banned the most harmful pesticides.", a:"F", ex:"'Some governments have responded by restricting...while others have introduced subsidies...'"},
       {s:"The number of bees in an area stays exactly the same every year.", a:"F", ex:"'...bee populations fluctuate significantly from year to year.'"}
     ]},
    {kind:"audio-mcq", title:"Listening: Nghe đoạn giảng & chọn đáp án", audio:"Good morning, everyone. Today we will look at how to structure an academic essay. The most important part is the introduction, because it tells the reader what to expect. In the introduction, you should state your topic clearly and give a thesis statement that presents your main argument. After that, each paragraph should develop one idea, supported by evidence such as examples or statistics. Finally, your conclusion should summarise your argument without introducing new information.", q:"What should each paragraph contain?", opts:["Only personal opinions","One idea supported by evidence","New information for the conclusion","A list of statistics only"], a:1, ex:"'...each paragraph should develop one idea, supported by evidence...'"},
    {kind:"audio-mcq", title:"", audio:"And remember, the conclusion should summarise your argument without introducing any new information. A common mistake is to add a new idea at the end, which confuses the reader.", q:"What is a common mistake in conclusions?", opts:["Using examples","Introducing new information","Writing a summary","Stating the topic"], a:1, ex:"'A common mistake is to add a new idea at the end...'"},
    {kind:"mcq", title:"Vocabulary: Chọn từ phù hợp nhất", q:"The government introduced ___ to encourage farmers to plant bee-friendly flowers.", opts:["subsidies","parasites","pesticides","rooftops"], a:0, ex:"subsidies = trợ cấp."},
    {kind:"mcq", title:"", q:"The new policy has been widely ___ by industry experts.", opts:["criticising","criticise","criticised","criticism"], a:2, ex:"Bị động: has been + V3."},
    {kind:"writing", title:"Writing: IELTS Task 2 (kế hoạch bài viết)", prompt:"Some people believe that the best way to learn a language is to live in a country where it is spoken. To what extent do you agree or disagree?",
     model:"Introduction: Language learning has become essential in a globalised world. While living abroad is undoubtedly a powerful way to immerse oneself, I believe that motivated learners can achieve fluency through other means as well.\n\nBody 1 (Đồng ý một phần): Living in the country provides constant exposure – everyday conversations, media and cultural context – which accelerates listening and speaking skills.\n\nBody 2 (Giới hạn): However, immersion alone is not enough. Without deliberate practice and study, many immigrants remain at a basic level for years. Technology (online speaking partners, apps) can recreate much of the immersion at home.\n\nConclusion: In conclusion, living abroad is highly beneficial but not strictly necessary; the decisive factor is consistent, communicative practice.",
     minWords:120},
    {kind:"speaking", title:"Speaking: IELTS Part 2 cue card", prompt:"Describe a skill you would like to learn.\nYou should say: what the skill is, why you want to learn it, how you would learn it, and explain how it would benefit you.", model:"I'd like to talk about a skill I've always wanted to master, which is public speaking. As someone who is preparing for an international career, I believe being able to present my ideas confidently in front of an audience is invaluable. I would probably learn it by joining a public speaking club, where I could practise regularly and receive feedback from other members. I'd also record myself on video to identify my weak points. If I managed to develop this skill, it would help me not only at work but also in everyday communication."}
  ]
},
{
  id:"ielts-2", exam:"IELTS", title:"IELTS Mini Test 2 – Academic", icon:"🏛️", color:"#a568cc", minutes:18,
  desc:"Reading (gap fill) + Listening (note completion) + Writing Task 1.",
  sections:[
    {kind:"fill-passage", title:"Reading: Urban Green Spaces", front:true,
     paras:[
       "Cities around the world are investing in green spaces as a response to climate change and population growth. Parks, community gardens and green roofs are no longer considered mere decoration; they are increasingly viewed as infrastructure. Research shows that trees can lower street temperatures by several degrees, reducing the demand for air conditioning during heatwaves. Green areas also absorb rainwater, which lessens the pressure on drainage systems during heavy storms.",
       "Beyond the environmental benefits, studies have linked access to nature with improved mental health. Employees whose offices overlook trees report lower stress levels, and hospital patients with a view of greenery tend to recover faster. These findings have encouraged architects to design buildings with rooftop gardens and vertical forests.",
       "Critics point out that these projects are often concentrated in wealthy neighbourhoods, leaving poorer districts with less green space. Planners therefore argue that funding should be directed first to areas with the highest population density and the lowest income, so that the benefits of urban nature are shared fairly."
     ],
     gaps:[
       {q:"Trees can lower street temperatures, cutting the demand for ___ during heatwaves.", a:"air conditioning", ex:"'...reducing the demand for air conditioning during heatwaves.'"},
       {q:"Green areas absorb rainwater, reducing pressure on ___ systems.", a:"drainage", ex:"'...lessens the pressure on drainage systems.'"},
       {q:"Hospital patients who can see greenery tend to recover ___ .", a:"faster", ex:"'...tend to recover faster.'"},
       {q:"Critics say green projects are concentrated in ___ neighbourhoods.", a:"wealthy", ex:"'...concentrated in wealthy neighbourhoods.'"}
     ]},
    {kind:"audio-fill", title:"Listening: Notes Completion", audio:"Today I'm going to talk about the history of the bicycle. The first bicycle, invented in eighteen seventeen in Germany, had no pedals; riders pushed it along with their feet. Pedals were added in the eighteen sixties in France, and by eighteen ninety, bicycles with air-filled tyres had become popular in many countries. The bicycle gave people a cheap way to travel long distances before cars existed.", 
     gaps:[
       {q:"First bicycle: invented in 1817 in ___ .", a:"Germany", ex:"'...invented in eighteen seventeen in Germany.'"},
       {q:"Riders pushed it along with their ___ .", a:"feet", ex:"'...pushed it along with their feet.'"},
       {q:"Pedals were added in the eighteen sixties in ___ .", a:"France", ex:"'...in the eighteen sixties in France.'"},
       {q:"By 1890, bicycles with air-filled ___ had become popular.", a:"tyres", alt:["tires"], ex:"'...bicycles with air-filled tyres...'"}
     ]},
    {kind:"mcq", title:"Vocabulary", q:"The benefits of urban nature should be shared ___ among all residents.", opts:["fairly","fair","fairness","unfair"], a:0, ex:"Trạng từ bổ nghĩa cho động từ 'shared'."},
    {kind:"mcq", title:"", q:"These projects are often ___ in wealthy neighbourhoods.", opts:["concentrate","concentration","concentrated","concentrating"], a:2, ex:"Bị động: are + V3."},
    {kind:"writing", title:"Writing: IELTS Task 1 (mô tả biểu đồ)", prompt:"The table shows the percentage of people using public transport in four cities between 2010 and 2020.\nLondon: 45% → 52% | Tokyo: 60% → 64% | New York: 38% → 41% | Ho Chi Minh City: 12% → 24%\nWrite a report (at least 120 words) describing the main features and making comparisons.",
     model:"The table illustrates changes in the proportion of residents using public transport in four major cities between 2010 and 2020. Overall, public transport usage increased in every city, although the rates varied considerably.\n\nTokyo had the highest share throughout the period, rising slightly from 60% to 64%. London followed closely, growing from 45% to 52%. In New York, the figure rose more modestly, from 38% to 41%. By contrast, Ho Chi Minh City recorded the most dramatic growth: its proportion doubled from 12% to 24%, although it remained the lowest of the four cities.\n\nIt is notable that the gap between the highest and lowest figures narrowed over the decade, suggesting that investment in transport networks is gradually changing commuter habits.",
     minWords:120},
    {kind:"speaking", title:"Speaking: IELTS Part 3", prompt:"Discuss: What are the advantages of living in a big city? Do you think cities will become more or less popular in the future?",
     model:"On the one hand, big cities offer far more job opportunities, better universities, and efficient public services such as healthcare. On the other hand, the cost of living and the level of pollution can be overwhelming. As for the future, I believe cities will remain popular among young professionals, but remote work may encourage families to move to smaller towns. This could lead to a more balanced distribution of the population."}
  ]
}];

/* Writing library: luyện viết tự do có gợi ý + bài mẫu */
const WRITING_TOPICS = [
  {level:"A1", icon:"✏️", title:"My family", prompt:"Write 3–5 sentences about your family. (This is my... He/She is...)", model:"This is my family. There are four people in my family: my parents, my sister and me. My father is tall and kind. My mother is a teacher. My sister is ten years old. I love my family very much."},
  {level:"A1", icon:"✏️", title:"My favorite food", prompt:"Write 3–5 sentences about your favorite food. (I like... It is...)", model:"My favorite food is pho. It is a traditional Vietnamese dish. Pho has rice noodles, beef and hot soup. I usually eat pho for breakfast. It is very delicious."},
  {level:"A2", icon:"✏️", title:"My last weekend", prompt:"Write 5–6 sentences about your last weekend using the past simple. (Last weekend, I...)", model:"Last weekend was very nice. On Saturday morning, I cleaned my room and helped my mother. In the afternoon, I met my friends and we played football in the park. On Sunday, I visited my grandparents. We had lunch together and talked a lot. In the evening, I studied English for one hour. I was a little tired, but I was happy."},
  {level:"A2", icon:"✏️", title:"A place I want to visit", prompt:"Write 5–6 sentences about a place you want to visit. Use 'because' and 'there is/are'.", model:"I want to visit Da Lat because the weather there is cool and the views are beautiful. I want to go there in December with my family. There are many flowers and lakes in Da Lat. I would like to visit the night market and try local food. I think it is a romantic city."},
  {level:"B1", icon:"✏️", title:"Technology in my life", prompt:"Write a paragraph (80–120 words): How does technology help you study or work? Use examples, and linking words (First, Also, However, In conclusion).", model:"Technology plays an important role in my daily life. First, I use my smartphone to look up new words and listen to English podcasts. Also, online courses allow me to study at any time, which is very convenient for a busy person like me. However, technology has some disadvantages. Sometimes I spend too much time on social media and forget my tasks. In conclusion, technology is a powerful tool for learning, but we need to use it wisely and control our screen time."},
  {level:"B1", icon:"✏️", title:"An unforgettable experience", prompt:"Write a short story (80–120 words) about an experience you will never forget. Use past simple and past continuous.", model:"I will never forget my first trip to the sea. When I was twelve, my family travelled to Vung Tau. While we were swimming, we saw a big group of dolphins near the beach. Everybody stopped and watched. I was so excited that I almost forgot to take photos. After that, we ate seafood and played on the sand until the sun went down. That day taught me that the best memories often come when you do not expect them."},
  {level:"B2", icon:"✏️", title:"Opinion essay: Remote work", prompt:"Write an essay (120–180 words): 'Working from home is better than working in an office.' Do you agree? Use: However, In addition, In conclusion.", model:"Nowadays, many companies allow their employees to work from home. In my opinion, while remote work has clear advantages, it is not always better than working in an office.\n\nOn the one hand, working from home saves time and money. Employees do not need to commute, so they have more energy for their work and their families. In addition, remote workers can often focus better because there are fewer interruptions.\n\nOn the other hand, offices remain valuable for teamwork. Many creative ideas are born in informal conversations, and new employees learn faster when they sit next to experienced colleagues. What is more, some people find it difficult to separate work from private life at home.\n\nIn conclusion, I believe a balanced model is the best solution: working a few days at home and a few days in the office."},
  {level:"B2", icon:"✏️", title:"Report: Changes in your city", prompt:"Write a report (120–180 words) describing changes in your hometown in the last ten years. Use: has become, have been built, compared to.", model:"My hometown has changed dramatically over the past decade. Compared to ten years ago, the city centre has become much more modern. Many old houses have been replaced by tall apartment buildings, and a new metro line has been built to reduce traffic.\n\nHowever, not all changes are positive. The population has increased quickly, and green spaces have become limited. In addition, the cost of living has risen, which makes life difficult for young families.\n\nOverall, my hometown is more convenient than before, but it has lost some of its traditional atmosphere. I believe the authorities should protect historic areas while continuing to develop public transport."},
  {level:"C2", icon:"✏️", title:"Mastery essay: The price of convenience", prompt:"Write an essay (180–250 words): 'Convenience has made modern life shallower.' To what extent do you agree? Use at least two C2 structures: a participle clause (Having + V3) and an inversion (Not only...).", model:"Few words are as seductive in modern life as 'convenient', and few deserve more scrutiny. It could be plausibly argued that convenience has streamlined existence; nevertheless, it may also have quietly flattened it.\n\nHaving outsourced countless small tasks to apps and algorithms, we have gained hours of leisure, yet we have also lost the incidental texture of daily life: the meandering conversation at the counter, the serendipitous detour, the slow craft of doing something with one's own hands. Not only do these moments appear worthless on a balance sheet, but they are precisely the moments in which meaning tends to accumulate.\n\nTo be fair, the criticism can be overstated. Convenience liberates people with limited time and resources; for them, efficiency is not shallowness but survival. The more subtle issue, then, is not whether convenience is good or bad, but whether we still exercise judgement about which corners of life we allow it to touch.\n\nIn conclusion, convenience is a powerful servant and a quiet master. Albeit tempting to accept its promise uncritically, we would do well to remember that the things we never see on a balance sheet are often the very things worth protecting."},
  {level:"C1", icon:"✏️", title:"Academic essay: The paradox of choice", prompt:"Write an essay (150–220 words): 'Having more choices always makes our lives better.' To what extent do you agree? Use hedging (It could be argued that..., This tends to suggest that...).", model:"It could be argued that the abundance of choices in modern society is one of its greatest achievements. However, a substantial body of research suggests that an excess of options can undermine rather than enhance our wellbeing.\n\nAdmittedly, choice is the foundation of freedom. In fields such as education and healthcare, having alternatives allows individuals to select what best suits their circumstances. Nevertheless, experimental evidence repeatedly demonstrates that when consumers face an overwhelming number of options, they tend both to postpone decisions and to feel less satisfied with their eventual choices. This tends to suggest that the psychology of regret plays a decisive role: every rejected alternative becomes a yardstick against which our chosen option is measured.\n\nIn conclusion, while choice is undoubtedly desirable, its benefits appear to diminish beyond a certain point. It could therefore be argued that what matters most is not the quantity of options but the way they are curated and presented."}
];
