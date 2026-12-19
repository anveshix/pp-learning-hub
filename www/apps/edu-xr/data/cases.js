/* HOTS Case Study Simulator data. XR.cases[lessonId] = {t,story,d:[{q,o:[{t,v,n,f}]}],c}. v: good | warn | bad ; n: node indices of the lesson that react in 3D. */
window.XR=window.XR||{courses:[],add(c){this.courses.push(c)}};XR.cases=XR.cases||{};
(function(){
let seq=0;const K=(id,t,story,c,ds)=>{XR.cases[id]={t,story,c,d:ds.map(d=>{const o=d[1].map(o=>({t:o[0],v:o[1],n:o[2],f:o[3]})),r=(seq++*2+1)%3;return{q:d[0],o:o.slice(r).concat(o.slice(0,r))}})}};
/* ---------------- BST XI ---------------- */
K('b11-1-business-risk',['Fire in the godown','गोदाम में आग'],
 ['Mehta Textiles stocks cloth worth ₹40 lakh in one godown. Last month a short circuit destroyed part of it. This month the workers are threatening a strike, and cotton prices are expected to fall.','मेहता टेक्सटाइल्स के गोदाम में ₹40 लाख का कपड़ा है। पिछले महीने शॉर्ट सर्किट से कुछ माल जल गया। इस माह श्रमिक हड़ताल की धमकी दे रहे हैं और कपास के भाव गिरने की आशंका है।'],
 [['Business risk','व्यावसायिक जोखिम'],['Insurable and uninsurable risk','बीमा योग्य और अबीमा योग्य जोखिम']],[
 [['How should the owner treat the risk of fire?','मालिक को आग के जोखिम से कैसे निपटना चाहिए?'],[
  [['Accept it as a normal part of business','इसे व्यवसाय का सामान्य अंग मानकर स्वीकारें'],'bad',[5],['Fire is a pure risk of loss from a human or natural cause. It can be insured, so leaving it uncovered is poor risk management.','आग शुद्ध हानि-जोखिम है और इसका बीमा हो सकता है। इसे खुला छोड़ना कमज़ोर जोखिम प्रबंधन है।']],
  [['Insure the stock with an insurance company','माल का बीमा कराएँ'],'good',[5],['Correct. Transferring the loss to an insurer is the standard way to handle an insurable risk.','सही। हानि बीमाकर्ता को हस्तांतरित करना बीमा योग्य जोखिम का मानक उपाय है।']],
  [['Move all stock to a single, bigger godown','सारा माल एक बड़े गोदाम में रखें'],'warn',[4],['Concentrating stock raises the loss from one event. Spreading and insuring is safer.','माल एक जगह रखने से एक घटना में हानि बढ़ती है। बाँटना और बीमा कराना अधिक सुरक्षित है।']]]],
 [['Cotton prices may fall below purchase cost. Which statement is correct?','कपास के भाव खरीद लागत से नीचे जा सकते हैं। कौन-सा कथन सही है?'],[
  [['It can be fully insured like fire','इसका आग की तरह पूरा बीमा हो सकता है'],'bad',[7],['Price fall is an economic cause and a speculative market risk. Insurers do not cover it.','मूल्य गिरावट आर्थिक कारण है और बाज़ार जोखिम है। बीमाकर्ता इसे कवर नहीं करते।']],
  [['It cannot be insured, so manage it through stock and pricing policy','इसका बीमा नहीं होता, इसे स्टॉक व मूल्य नीति से सँभालें'],'good',[3,7],['Correct. Price risk is uninsurable and is handled by sound planning.','सही। मूल्य जोखिम अबीमा योग्य है और इसे सही नियोजन से सँभाला जाता है।']],
  [['Ignore it because profit is the reward for taking risk','इसे अनदेखा करें, क्योंकि लाभ जोखिम का प्रतिफल है'],'warn',[3],['Profit is the reward for risk, but the owner should still limit avoidable loss.','लाभ जोखिम का प्रतिफल है, फिर भी टाली जा सकने वाली हानि सीमित करनी चाहिए।']]]]]);
K('b11-2-choice-of-form',['Three friends, one restaurant','तीन मित्र, एक रेस्तरां'],
 ['Asha, Bilal and Charu want to open a restaurant with ₹12 lakh of combined savings. They wish to share management and keep registration simple. After two years they plan to open ten outlets and raise ₹5 crore.','आशा, बिलाल और चारू ₹12 लाख की संयुक्त बचत से रेस्तरां खोलना चाहते हैं। वे प्रबंधन साझा करना और पंजीकरण सरल रखना चाहते हैं। दो वर्ष बाद दस शाखाएँ खोलकर ₹5 करोड़ जुटाने की योजना है।'],
 [['Choice of form of organisation','संगठन के स्वरूप का चयन'],['Capital and liability','पूँजी और दायित्व']],[
 [['Which form suits the starting stage?','प्रारंभिक चरण के लिए कौन-सा स्वरूप उपयुक्त है?'],[
  [['Sole proprietorship in Asha\'s name','आशा के नाम पर एकल स्वामित्व'],'bad',[4],['A sole proprietor cannot share ownership and management with two friends.','एकल स्वामी के साथ दो मित्रों का स्वामित्व और प्रबंधन साझा नहीं हो सकता।']],
  [['Public company','सार्वजनिक कंपनी'],'warn',[8],['It raises large funds, but formation and regulation are heavy for ₹12 lakh.','इससे बड़ी पूँजी मिलती है, पर ₹12 लाख के लिए गठन व नियमन भारी है।']],
  [['Partnership with a written deed','लिखित विलेख सहित साझेदारी'],'good',[1,4,6],['Correct. Easy to form, shared management, and enough capital for the start.','सही। गठन आसान, प्रबंधन साझा और शुरुआत के लिए पर्याप्त पूँजी।']]]],
 [['For ₹5 crore and protection of personal assets, what next?','₹5 करोड़ और निजी संपत्ति की सुरक्षा के लिए आगे क्या?'],[
  [['Convert to a company with limited liability','सीमित दायित्व वाली कंपनी में बदलें'],'good',[2,3,5],['Correct. A company gives limited liability, continuity and wider access to capital.','सही। कंपनी से सीमित दायित्व, निरंतरता और अधिक पूँजी की सुविधा मिलती है।']],
  [['Stay a partnership and borrow personally','साझेदारी रखें और निजी ऋण लें'],'bad',[2],['Partners would carry unlimited liability for a much larger business.','इतने बड़े कारोबार में साझेदारों का दायित्व असीमित रहेगा।']],
  [['Admit fifty more partners','पचास और साझेदार जोड़ें'],'warn',[5],['This breaches the limit on the number of partners and weakens control.','इससे साझेदारों की संख्या की सीमा टूटती है और नियंत्रण घटता है।']]]]]);
K('b11-3-sectors',['A metro rail for the city','शहर की मेट्रो रेल'],
 ['A State government wants a metro rail line but lacks full funds and technical skill. Separately, it wants a power distribution body that has commercial freedom yet remains owned by the State.','एक राज्य सरकार मेट्रो रेल बनाना चाहती है, पर पूरा धन और तकनीकी कौशल नहीं है। साथ ही वह ऐसी विद्युत वितरण संस्था चाहती है जो वाणिज्यिक स्वतंत्रता रखे पर राज्य के स्वामित्व में रहे।'],
 [['Public and private sector','सार्वजनिक और निजी क्षेत्र'],['Forms of public sector enterprises','सार्वजनिक क्षेत्र उपक्रमों के रूप']],[
 [['How should the metro be built and run?','मेट्रो का निर्माण और संचालन कैसे हो?'],[
  [['Public-private partnership with a private operator','निजी संचालक के साथ सार्वजनिक-निजी भागीदारी'],'good',[3],['Correct. A PPP brings private funds and expertise while the State keeps public interest.','सही। PPP से निजी धन व कौशल मिलता है और राज्य जनहित बनाए रखता है।']],
  [['Run it as a departmental undertaking','विभागीय उपक्रम के रूप में चलाएँ'],'warn',[4],['Possible, but it would depend on the budget and lacks commercial flexibility.','संभव है, पर बजट पर निर्भर रहेगा और वाणिज्यिक लचीलापन नहीं मिलेगा।']],
  [['Hand it wholly to the private sector','इसे पूरी तरह निजी क्षेत्र को सौंप दें'],'bad',[1],['Public interest in fares and access would no longer be safeguarded.','किराये और पहुँच में जनहित की रक्षा नहीं हो पाएगी।']]]],
 [['Which form fits the power body?','विद्युत संस्था के लिए कौन-सा रूप उचित है?'],[
  [['Departmental undertaking','विभागीय उपक्रम'],'bad',[4],['It works as a part of a ministry and has little commercial autonomy.','यह मंत्रालय का अंग होता है और वाणिज्यिक स्वायत्तता कम होती है।']],
  [['Government company','सरकारी कंपनी'],'warn',[6],['It is workable, but it is registered under the Companies Act, which was not the aim.','यह चल सकती है, पर कंपनी अधिनियम में पंजीकृत होती है, जो लक्ष्य नहीं था।']],
  [['Statutory corporation created by a special Act','विशेष अधिनियम से बना सांविधिक निगम'],'good',[5],['Correct. It has its own Act, financial and operational autonomy and public ownership.','सही। इसका अपना अधिनियम, वित्तीय व संचालन स्वायत्तता और सार्वजनिक स्वामित्व होता है।']]]]]);
K('b11-4-services',['A village shop goes modern','गाँव की दुकान आधुनिक'],
 ['Ramesh runs a village general store. He loses time counting cash and fears theft. His stock of ₹3 lakh is uninsured, and he must send goods to a nearby town.','रमेश गाँव की किराना दुकान चलाते हैं। नकदी गिनने में समय जाता है और चोरी का डर है। ₹3 लाख का माल बीमा-रहित है और माल पास के शहर भेजना है।'],
 [['Business services','व्यावसायिक सेवाएँ'],['Banking, insurance, digital payments','बैंकिंग, बीमा, डिजिटल भुगतान']],[
 [['How can he reduce cash handling and theft risk?','नकदी संभालने और चोरी का जोखिम कैसे घटाए?'],[
  [['Accept digital payments into his bank account','डिजिटल भुगतान सीधे बैंक खाते में लें'],'good',[1,4],['Correct. Digital payments reduce cash holding and give a record.','सही। डिजिटल भुगतान से नकदी कम रहती है और रिकॉर्ड बनता है।']],
  [['Keep the cash at home','नकदी घर पर रखें'],'bad',[4],['This does not remove the risk and gives no record.','इससे जोखिम नहीं हटता और रिकॉर्ड भी नहीं बनता।']],
  [['Stop selling on credit only','केवल उधार बिक्री बंद करें'],'warn',[0],['Useful, but it does not address theft or cash counting.','उपयोगी है, पर चोरी और नकदी गिनने की समस्या हल नहीं होती।']]]],
 [['What protects the ₹3 lakh stock against fire and theft?','₹3 लाख के माल को आग और चोरी से क्या बचाएगा?'],[
  [['A fire and burglary insurance policy','अग्नि व चोरी बीमा पॉलिसी'],'good',[2],['Correct. Insurance transfers the loss to the insurer for a premium.','सही। प्रीमियम देकर हानि बीमाकर्ता को हस्तांतरित हो जाती है।']],
  [['A larger lock only','केवल बड़ा ताला'],'warn',[5],['It lowers the chance but gives no compensation after a loss.','इससे संभावना घटती है, पर हानि के बाद क्षतिपूर्ति नहीं मिलती।']],
  [['A savings account','बचत खाता'],'bad',[1],['A savings account does not cover stock losses.','बचत खाता माल की हानि को कवर नहीं करता।']]]]]);
K('b11-5-ebusiness',['The portal decision','पोर्टल का निर्णय'],
 ['PureWear, a garment maker, builds an online portal. It wants to sell in bulk to retailers, sell single pieces to buyers, and share a notice board with its own staff.','प्योरवियर नामक परिधान निर्माता ऑनलाइन पोर्टल बना रहा है। वह खुदरा विक्रेताओं को थोक में, ग्राहकों को एकल वस्त्र बेचना और अपने कर्मचारियों से सूचना साझा करना चाहता है।'],
 [['Types of e-business','ई-व्यवसाय के प्रकार'],['B2B, B2C, Intra-B','B2B, B2C, इंट्रा-B']],[
 [['Bulk orders from retailers belong to which transaction type?','खुदरा विक्रेताओं के थोक आदेश किस प्रकार के लेन-देन हैं?'],[
  [['B2C','B2C'],'bad',[2],['B2C is business to consumer, not retailer orders.','B2C व्यवसाय से उपभोक्ता का है, खुदरा विक्रेता के आदेश का नहीं।']],
  [['C2C','C2C'],'warn',[3],['C2C is consumer to consumer, as on a resale platform.','C2C उपभोक्ता से उपभोक्ता का है, जैसे पुनर्विक्रय मंच।']],
  [['B2B','B2B'],'good',[1],['Correct. Business to business covers orders between firms.','सही। B2B में फर्मों के बीच आदेश आते हैं।']]]],
 [['The staff notice board and leave application portal is which type?','कर्मचारी सूचना पटल और अवकाश आवेदन पोर्टल किस प्रकार का है?'],[
  [['Intra-B','इंट्रा-B'],'good',[4],['Correct. Intra-B is e-business within the firm.','सही। इंट्रा-B फर्म के भीतर का ई-व्यवसाय है।']],
  [['B2C','B2C'],'bad',[2],['No consumer is involved.','इसमें कोई उपभोक्ता शामिल नहीं है।']],
  [['B2B','B2B'],'warn',[1],['No outside business is involved.','इसमें कोई बाहरी व्यवसाय शामिल नहीं है।']]]]]);
K('b11-6-responsibility',['The river and the factory','नदी और कारखाना'],
 ['Greenfield Dyes discharges untreated water into a river. Villagers complain of illness. Treatment equipment costs ₹30 lakh, which would cut this year\'s profit. Workers also use machines without safety guards.','ग्रीनफील्ड डाइज़ बिना उपचार का पानी नदी में छोड़ती है। ग्रामीण बीमारी की शिकायत करते हैं। उपचार संयंत्र ₹30 लाख का है, जिससे इस वर्ष का लाभ घटेगा। श्रमिक सुरक्षा-रक्षक के बिना मशीन चलाते हैं।'],
 [['Social responsibility of business','व्यवसाय का सामाजिक उत्तरदायित्व'],['Responsibility towards community and employees','समुदाय और कर्मचारियों के प्रति उत्तरदायित्व']],[
 [['What should management do about the pollution?','प्रदूषण के बारे में प्रबंधन क्या करे?'],[
  [['Pay any fine and continue','जुर्माना भरकर जारी रखें'],'warn',[4],['A fine does not remove the harm to the community.','जुर्माने से समुदाय को हो रही हानि नहीं रुकती।']],
  [['Install the treatment plant','उपचार संयंत्र लगाएँ'],'good',[5],['Correct. A firm is answerable to society and must prevent harm it causes.','सही। फर्म समाज के प्रति उत्तरदायी है और अपने कारण हुई हानि रोकनी चाहिए।']],
  [['Wait for a legal notice','कानूनी नोटिस की प्रतीक्षा करें'],'bad',[5],['Waiting shows indifference and risks the firm\'s reputation.','प्रतीक्षा उदासीनता दिखाती है और साख को जोखिम में डालती है।']]]],
 [['How should the firm treat its workers?','फर्म को श्रमिकों के साथ कैसा व्यवहार करना चाहिए?'],[
  [['Provide guards and safe working conditions','सुरक्षा-रक्षक और सुरक्षित कार्य-दशाएँ दें'],'good',[2],['Correct. Safe conditions and fair treatment are duties towards employees.','सही। सुरक्षित दशाएँ और उचित व्यवहार कर्मचारियों के प्रति कर्तव्य हैं।']],
  [['Give a bonus instead of safety','सुरक्षा की जगह बोनस दें'],'bad',[2],['A bonus cannot replace a safe workplace.','बोनस सुरक्षित कार्यस्थल का विकल्प नहीं है।']],
  [['Safety only for supervisors','सुरक्षा केवल पर्यवेक्षकों के लिए'],'warn',[1],['Safety should cover everyone who faces the risk.','सुरक्षा उन सभी के लिए हो जिन्हें जोखिम है।']]]]]);
K('b11-7-sources',['Funding a new plant','नया संयंत्र और धन'],
 ['Nova Foods needs ₹2 crore for a permanent plant and ₹6 lakh to pay a raw material bill for two months while buyers settle their dues.','नोवा फूड्स को स्थायी संयंत्र के लिए ₹2 करोड़ और दो माह के लिए ₹6 लाख कच्चे माल के बिल हेतु चाहिए, जब तक ग्राहक अपना बकाया चुकाते हैं।'],
 [['Sources of business finance','व्यावसायिक वित्त के स्रोत'],['Owners\' funds and borrowed funds','स्वामी की निधि और उधार निधि']],[
 [['Which source suits the permanent plant most?','स्थायी संयंत्र के लिए सबसे उपयुक्त स्रोत कौन-सा है?'],[
  [['Trade credit','व्यापार उधार'],'bad',[8],['Trade credit is short term and cannot finance a permanent asset.','व्यापार उधार अल्पकालिक है, स्थायी संपत्ति के लिए उपयुक्त नहीं।']],
  [['Debentures','ऋणपत्र'],'warn',[6],['Debentures give long-term funds but add a fixed interest burden.','ऋणपत्र दीर्घकालीन धन देते हैं, पर स्थिर ब्याज का भार जोड़ते हैं।']],
  [['Equity shares','समता अंश'],'good',[3],['Correct. Equity gives permanent capital with no fixed repayment.','सही। समता अंश स्थायी पूँजी देते हैं, निश्चित चुकौती नहीं।']]]],
 [['What fits the two-month raw material need?','दो माह की कच्चे माल की आवश्यकता के लिए क्या उपयुक्त है?'],[
  [['Issue new equity shares','नए समता अंश जारी करें'],'bad',[3],['Equity is too slow and costly for a short need.','अल्पकालीन आवश्यकता के लिए समता अंश धीमे और महँगे हैं।']],
  [['Trade credit from the supplier','आपूर्तिकर्ता से व्यापार उधार'],'good',[8],['Correct. Trade credit is a quick short-term source.','सही। व्यापार उधार तेज़ अल्पकालीन स्रोत है।']],
  [['Use retained earnings','संचित लाभ का उपयोग करें'],'warn',[5],['Possible, but retained earnings are a long-term resource and may be needed for growth.','संभव है, पर संचित लाभ दीर्घकालीन संसाधन है और वृद्धि के लिए चाहिए।']]]]]);
K('b11-8-msme',['A small unit with a new design','नए डिज़ाइन की छोटी इकाई'],
 ['Meena starts a handloom unit in a district town. She needs help with raw material and marketing, and she has created a unique design that rivals may copy.','मीना ज़िला नगर में हथकरघा इकाई शुरू करती हैं। उन्हें कच्चे माल व विपणन में सहायता चाहिए और उनका बनाया अनूठा डिज़ाइन प्रतिद्वंद्वी नकल कर सकते हैं।'],
 [['MSME support','MSME सहायता'],['Intellectual property rights','बौद्धिक संपदा अधिकार']],[
 [['Which agency can help with raw material and marketing?','कच्चे माल व विपणन में कौन-सी संस्था सहायक है?'],[
  [['NSIC','NSIC'],'good',[2],['Correct. NSIC supports small units with raw material, marketing and technology.','सही। NSIC छोटी इकाइयों को कच्चा माल, विपणन व तकनीक में सहायता देता है।']],
  [['Stock exchange','शेयर बाज़ार'],'bad',[0],['A stock exchange does not provide such support.','शेयर बाज़ार ऐसी सहायता नहीं देता।']],
  [['Wait for a large buyer to approach','किसी बड़े खरीदार के आने की प्रतीक्षा करें'],'warn',[1],['Passive waiting wastes the support schemes available.','निष्क्रिय प्रतीक्षा से उपलब्ध योजनाओं का लाभ छूटता है।']]]],
 [['How should she protect the design?','डिज़ाइन की सुरक्षा कैसे करे?'],[
  [['Register it under intellectual property laws','बौद्धिक संपदा कानूनों में पंजीकृत कराए'],'good',[5],['Correct. Registration gives legal protection against copying.','सही। पंजीकरण नकल के विरुद्ध कानूनी सुरक्षा देता है।']],
  [['Keep it informal','अनौपचारिक रखे'],'bad',[5],['Without registration she has little legal remedy.','पंजीकरण के बिना कानूनी उपाय सीमित रहते हैं।']],
  [['Ask the DIC for general advice only','केवल DIC से सामान्य सलाह ले'],'warn',[3],['Guidance helps, but protection comes from registration.','मार्गदर्शन सहायक है, सुरक्षा पंजीकरण से मिलती है।']]]]]);
K('b11-9-internal-trade',['Reaching the villages','गाँवों तक पहुँच'],
 ['A soap manufacturer sells only to a few cities. It wants its product in many villages at low cost. In a new colony, residents need milk, bread and daily items near their homes.','एक साबुन निर्माता केवल कुछ शहरों में बेचता है। वह कम लागत पर कई गाँवों तक पहुँचना चाहता है। नई कॉलोनी के निवासियों को दूध, ब्रेड व दैनिक वस्तुएँ घर के पास चाहिए।'],
 [['Internal trade','आंतरिक व्यापार'],['Wholesaler and retailer','थोक व्यापारी और खुदरा व्यापारी']],[
 [['What is the cheapest way to reach many villages?','कई गाँवों तक पहुँचने का सबसे सस्ता तरीका क्या है?'],[
  [['Use wholesalers who supply many retailers','थोक व्यापारियों के माध्यम से कई खुदरा विक्रेताओं तक'],'good',[1],['Correct. Wholesalers buy in bulk and distribute to many retailers.','सही। थोक व्यापारी बड़ी मात्रा में खरीदकर कई खुदरा विक्रेताओं में बाँटते हैं।']],
  [['Open its own shop in each village','हर गाँव में अपनी दुकान खोलें'],'bad',[2],['This is very costly for a single product.','एक उत्पाद के लिए यह बहुत महँगा है।']],
  [['Sell only through hawkers','केवल फेरीवालों से बेचें'],'warn',[3],['Hawkers reach homes but cannot carry large stocks.','फेरीवाले घर तक पहुँचते हैं, पर बड़ा स्टॉक नहीं रख सकते।']]]],
 [['Which retailer best serves daily needs in the colony?','कॉलोनी की दैनिक आवश्यकताओं के लिए कौन-सा खुदरा विक्रेता उपयुक्त है?'],[
  [['A large department store far away','दूर स्थित बड़ा विभागीय भंडार'],'bad',[5],['It is not near homes for daily purchases.','यह दैनिक खरीद के लिए घर के पास नहीं है।']],
  [['An itinerant seller once a week','सप्ताह में एक बार आने वाला फेरीवाला'],'warn',[3],['Too infrequent for milk and bread.','दूध-ब्रेड के लिए बहुत कम आता है।']],
  [['A small-scale fixed shop in the colony','कॉलोनी में छोटी स्थायी दुकान'],'good',[4],['Correct. A neighbourhood shop gives convenience and credit.','सही। पड़ोस की दुकान सुविधा और उधार देती है।']]]]]);
K('b11-10-import-procedure',['Importing machinery','मशीनरी का आयात'],
 ['Kiran Mills wants to import a machine from Germany. The importer has made a trade enquiry and received a quotation. Later the goods reach the port.','किरण मिल्स जर्मनी से मशीन आयात करना चाहती है। आयातक ने व्यापार पूछताछ की और कोटेशन मिला। बाद में माल बंदरगाह पर पहुँचता है।'],
 [['Import procedure','आयात प्रक्रिया'],['Customs clearance','सीमा शुल्क निकासी']],[
 [['What must the importer arrange before placing the order?','आदेश देने से पहले आयातक को क्या करना होगा?'],[
  [['Place the order first and obtain the licence later','पहले आदेश दें, लाइसेंस बाद में लें'],'bad',[3],['The licence is a prerequisite for importing controlled goods.','नियंत्रित वस्तुओं के आयात के लिए लाइसेंस पूर्वापेक्षा है।']],
  [['Obtain an import licence and arrange foreign exchange','आयात लाइसेंस लें और विदेशी मुद्रा की व्यवस्था करें'],'good',[1,2],['Correct. Licence and foreign exchange come before the indent.','सही। लाइसेंस और विदेशी मुद्रा आदेश से पहले आते हैं।']],
  [['Send shipment advice','शिपमेंट सूचना भेजें'],'warn',[5],['Shipment advice is given by the exporter after the order.','शिपमेंट सूचना आदेश के बाद निर्यातक देता है।']]]],
 [['The goods have arrived. What is the right next step?','माल आ गया है। उचित अगला कदम क्या है?'],[
  [['Complete customs clearance and pay the dues','सीमा शुल्क निकासी कराएँ और बकाया चुकाएँ'],'good',[6,7],['Correct. Delivery is taken only after customs formalities and payment of dues.','सही। सीमा शुल्क औपचारिकताएँ व बकाया भुगतान के बाद ही माल मिलता है।']],
  [['Sell the machine before clearance','निकासी से पहले मशीन बेच दें'],'bad',[6],['The goods are not yet legally released to the importer.','माल अभी विधिक रूप से आयातक को मुक्त नहीं हुआ है।']],
  [['Open a new letter of credit','नया साख पत्र खोलें'],'warn',[4],['The letter of credit was meant for payment before shipment.','साख पत्र शिपमेंट से पहले भुगतान के लिए था।']]]]]);
/* ---------------- BST XII ---------------- */
K('b12-1-levels',['Who decides what?','निर्णय किसका?'],
 ['Rao Auto has three layers. A decision is needed on a five-year expansion, and on how many workers handle tomorrow\'s assembly.','राव ऑटो में तीन स्तर हैं। पाँच वर्ष के विस्तार और कल की असेंबली में कितने श्रमिक लगें, इन दोनों पर निर्णय चाहिए।'],
 [['Levels of management','प्रबंध के स्तर']],[
 [['Who should decide the five-year expansion plan?','पाँच वर्षीय विस्तार योजना कौन तय करे?'],[
  [['Supervisors','पर्यवेक्षक'],'bad',[0],['Supervisors handle day-to-day operations.','पर्यवेक्षक दैनिक संचालन देखते हैं।']],
  [['Middle management','मध्यम प्रबंध'],'warn',[1],['They carry out plans and link top and operating levels.','वे योजनाएँ लागू करते हैं और शीर्ष व संचालन स्तर को जोड़ते हैं।']],
  [['Top management','शीर्ष प्रबंध'],'good',[2],['Correct. Top management sets objectives and long-term strategy.','सही। शीर्ष प्रबंध उद्देश्य व दीर्घकालीन रणनीति तय करता है।']]]],
 [['Who allocates workers to tomorrow\'s assembly?','कल की असेंबली में श्रमिक कौन लगाए?'],[
  [['Supervisory management','पर्यवेक्षीय प्रबंध'],'good',[0],['Correct. Supervisors direct workers in daily operations.','सही। पर्यवेक्षक दैनिक कार्य में श्रमिकों को निर्देश देते हैं।']],
  [['The board of directors','निदेशक मंडल'],'bad',[2],['The board does not assign shop-floor tasks.','निदेशक मंडल कारखाने के कार्य नहीं बाँटता।']],
  [['Middle management','मध्यम प्रबंध'],'warn',[1],['They issue departmental plans, not daily allocation.','वे विभागीय योजना देते हैं, दैनिक आवंटन नहीं।']]]]]);
K('b12-2-fayol-part1',['Two bosses, one worker','दो मालिक, एक कर्मचारी'],
 ['At Vihaan Exports, Seema gets orders from both the sales head and the production head, and they often conflict. Her pay is also much lower than colleagues doing the same work.','विहान एक्सपोर्ट्स में सीमा को बिक्री प्रमुख और उत्पादन प्रमुख दोनों से आदेश मिलते हैं, जो अक्सर टकराते हैं। उसी कार्य के साथी कर्मचारियों से उसका वेतन भी बहुत कम है।'],
 [['Fayol\'s principles of management','फेयोल के प्रबंध सिद्धांत']],[
 [['Which principle is being violated by the conflicting orders?','परस्पर विरोधी आदेशों से कौन-सा सिद्धांत टूट रहा है?'],[
  [['Discipline','अनुशासन'],'bad',[3],['Discipline concerns obedience and respect for rules.','अनुशासन आज्ञापालन व नियमों के सम्मान से जुड़ा है।']],
  [['Unity of direction','निर्देश की एकता'],'warn',[5],['This is about one plan for a group with the same objective.','यह एक उद्देश्य वाले समूह की एक योजना से जुड़ा है।']],
  [['Unity of command','आदेश की एकता'],'good',[4],['Correct. An employee should receive orders from one superior only.','सही। कर्मचारी को आदेश केवल एक अधिकारी से मिलना चाहिए।']]]],
 [['What does Seema\'s pay gap show?','सीमा का वेतन-अंतर क्या दिखाता है?'],[
  [['Remuneration should be just and fair to all','पारिश्रमिक सभी के लिए उचित और न्यायसंगत होना चाहिए'],'good',[7],['Correct. Fayol required fair pay that satisfies both employer and employee.','सही। फेयोल ने ऐसा उचित वेतन माना जो नियोक्ता व कर्मचारी दोनों को संतुष्ट करे।']],
  [['Division of work is being followed','कार्य विभाजन का पालन हो रहा है'],'bad',[1],['Division of work does not explain unequal pay.','कार्य विभाजन से असमान वेतन की व्याख्या नहीं होती।']],
  [['Authority is not matched with responsibility','अधिकार और उत्तरदायित्व बराबर नहीं हैं'],'warn',[2],['It is a different principle and not the issue here.','यह दूसरा सिद्धांत है, यहाँ मुद्दा नहीं।']]]]]);
K('b12-3-dimensions',['Plastic ban and green buyers','प्लास्टिक प्रतिबंध और हरित ग्राहक'],
 ['PackIt makes plastic carry bags. The government bans single-use plastic, and customers are moving to eco-friendly brands. A rival also launches a cheaper machine process.','पैकइट प्लास्टिक थैलियाँ बनाती है। सरकार एकल-उपयोग प्लास्टिक पर रोक लगाती है और ग्राहक पर्यावरण-अनुकूल ब्रांड की ओर जा रहे हैं। एक प्रतिद्वंद्वी सस्ती मशीन प्रक्रिया भी लाता है।'],
 [['Business environment dimensions','व्यावसायिक पर्यावरण के आयाम']],[
 [['The ban belongs to which dimension, and what should PackIt do?','प्रतिबंध किस आयाम का है और पैकइट को क्या करना चाहिए?'],[
  [['Legal: shift to permitted products','विधिक: अनुमत उत्पादों की ओर बढ़ें'],'good',[5],['Correct. Laws set the limits of business. Compliance and adaptation are essential.','सही। कानून व्यवसाय की सीमा तय करते हैं। अनुपालन व अनुकूलन आवश्यक है।']],
  [['Economic: wait for prices to change','आर्थिक: भाव बदलने की प्रतीक्षा करें'],'bad',[1],['The ban is a legal change, not a price change.','प्रतिबंध कानूनी परिवर्तन है, भाव का नहीं।']],
  [['Political: lobby and carry on as before','राजनीतिक: पैरवी करें और पूर्ववत चलें'],'warn',[4],['Lobbying is possible, but a law in force cannot be ignored.','पैरवी संभव है, पर लागू कानून की उपेक्षा नहीं हो सकती।']]]],
 [['Eco-friendly buying habits and the cheaper rival process are:','पर्यावरण-अनुकूल खरीद की आदत और सस्ती प्रतिद्वंद्वी प्रक्रिया हैं:'],[
  [['Social and technological changes to respond to','सामाजिक और तकनीकी परिवर्तन, जिन पर प्रतिक्रिया करनी है'],'good',[2,3],['Correct. Customer values are social; the new process is technological.','सही। ग्राहक के मूल्य सामाजिक और नई प्रक्रिया तकनीकी है।']],
  [['Only economic matters','केवल आर्थिक बातें'],'bad',[1],['They go beyond economic factors.','ये आर्थिक कारकों से परे हैं।']],
  [['Not relevant to the business','व्यवसाय से अप्रासंगिक'],'bad',[0],['Business must scan all its environment.','व्यवसाय को पूरे पर्यावरण पर नज़र रखनी चाहिए।']]]]]);
K('b12-4-process',['Entering a new market','नए बाज़ार में प्रवेश'],
 ['Sunrise Dairy wants to enter a neighbouring state. After the plan starts, sales stay below target in the first quarter.','सनराइज़ डेयरी पड़ोसी राज्य में प्रवेश करना चाहती है। योजना शुरू होने के बाद पहली तिमाही में बिक्री लक्ष्य से कम रहती है।'],
 [['Planning process','नियोजन प्रक्रिया']],[
 [['Which step comes first?','सबसे पहला चरण कौन-सा है?'],[
  [['Evaluate alternatives','विकल्पों का मूल्यांकन'],'bad',[3],['Alternatives can be assessed only after objectives are set.','उद्देश्य तय होने के बाद ही विकल्प आँके जाते हैं।']],
  [['Set objectives','उद्देश्य निर्धारित करें'],'good',[0],['Correct. Planning begins with objectives.','सही। नियोजन उद्देश्यों से आरंभ होता है।']],
  [['Implement the plan','योजना लागू करें'],'bad',[5],['Implementation is a late step.','क्रियान्वयन बाद का चरण है।']]]],
 [['Sales are below target. What is the planning step now?','बिक्री लक्ष्य से कम है। अब नियोजन का कौन-सा चरण है?'],[
  [['Drop the plan at once','योजना तुरंत छोड़ दें'],'bad',[6],['Review the plan before abandoning it.','त्यागने से पहले योजना की समीक्षा करें।']],
  [['Follow-up action to check and correct','जाँच और सुधार हेतु अनुवर्ती कार्रवाई'],'good',[6],['Correct. Follow-up checks whether the plan is working and corrects it.','सही। अनुवर्ती कार्रवाई जाँचती है कि योजना चल रही है या नहीं और सुधार करती है।']],
  [['Select a new alternative blindly','बिना जाँचे नया विकल्प चुनें'],'warn',[4],['Selection should rest on evaluation.','चयन मूल्यांकन पर आधारित होना चाहिए।']]]]]);
K('b12-5-delegation',['The overloaded owner','अत्यधिक बोझ वाले मालिक'],
 ['Mr. Gupta handles everything himself in his textile firm. When he asks Anil to handle dispatch he gives no power to approve vehicles, so Anil keeps asking him.','श्री गुप्ता अपनी वस्त्र फर्म में सब कुछ स्वयं सँभालते हैं। अनिल को डिस्पैच देखने को कहते हैं, पर वाहन स्वीकृत करने का अधिकार नहीं देते, इसलिए अनिल बार-बार उन्हीं से पूछता है।'],
 [['Delegation of authority','अधिकार का प्रत्यायोजन']],[
 [['What is missing in this delegation?','इस प्रत्यायोजन में क्या कमी है?'],[
  [['Authority to match the assigned task','सौंपे गए कार्य के अनुरूप अधिकार'],'good',[3,4],['Correct. Authority must be granted with the task for it to be completed.','सही। कार्य पूरा होने के लिए उसके साथ अधिकार भी देना आवश्यक है।']],
  [['Accountability must be handed to Anil','उत्तरदायिता अनिल को सौंपनी चाहिए'],'bad',[5],['Accountability to the superior cannot be delegated away.','वरिष्ठ के प्रति उत्तरदायिता पूरी तरह सौंपी नहीं जा सकती।']],
  [['Nothing is missing','कोई कमी नहीं'],'bad',[0],['Without authority, Anil cannot act.','अधिकार के बिना अनिल कार्य नहीं कर सकता।']]]],
 [['What benefit does Mr. Gupta gain from correct delegation?','सही प्रत्यायोजन से श्री गुप्ता को क्या लाभ होगा?'],[
  [['Employees lose interest','कर्मचारियों की रुचि घटेगी'],'bad',[7],['It tends to develop and motivate employees.','यह कर्मचारियों का विकास व अभिप्रेरण करता है।']],
  [['Free time for important decisions','महत्त्वपूर्ण निर्णयों के लिए समय'],'warn',[6],['Right, but it also develops staff and eases growth.','सही, साथ ही यह कर्मचारियों का विकास व वृद्धि भी आसान करता है।']],
  [['Free time, employee growth and room to expand','समय, कर्मचारी विकास और विस्तार की गुंजाइश'],'good',[6,7,8],['Correct. Delegation reduces workload, develops employees and supports growth.','सही। प्रत्यायोजन से कार्यभार घटता है, कर्मचारी विकसित होते हैं और वृद्धि सहज होती है।']]]]]);
K('b12-6-process',['Staffing a new hospital','नए अस्पताल में स्टाफ'],
 ['CityCare is opening a hospital. It must decide how many nurses it needs, then ensure that the newly hired nurses can handle the equipment.','सिटीकेयर नया अस्पताल खोल रहा है। उसे तय करना है कि कितनी नर्सें चाहिए और यह भी कि नई भर्ती नर्सें उपकरण चला सकें।'],
 [['Staffing process','कर्मचारी-नियोजन प्रक्रिया']],[
 [['What should the HR team do first?','एचआर टीम पहले क्या करे?'],[
  [['Select candidates immediately','तुरंत उम्मीदवार चुन लें'],'bad',[2],['Selection comes after estimating needs and recruiting.','चयन आवश्यकता आकलन और भर्ती के बाद आता है।']],
  [['Estimate manpower requirements','जनशक्ति की आवश्यकता का आकलन'],'good',[0],['Correct. Staffing begins by estimating the workforce needed.','सही। स्टाफिंग आवश्यक कार्यबल के आकलन से शुरू होती है।']],
  [['Promote existing staff','मौजूदा स्टाफ को पदोन्नत करें'],'warn',[6],['Promotion cannot replace a workforce estimate.','पदोन्नति कार्यबल आकलन का विकल्प नहीं है।']]]],
 [['New nurses are unfamiliar with the equipment. The step needed is:','नई नर्सें उपकरणों से अपरिचित हैं। आवश्यक चरण है:'],[
  [['Performance appraisal','निष्पादन मूल्यांकन'],'warn',[5],['Appraisal reviews performance later, not a skill gap now.','मूल्यांकन बाद में कार्य जाँचता है, अभी की कौशल कमी नहीं।']],
  [['Compensation revision','पारिश्रमिक संशोधन'],'bad',[7],['Pay will not remove a lack of skill.','वेतन से कौशल की कमी दूर नहीं होती।']],
  [['Training and development','प्रशिक्षण और विकास'],'good',[4],['Correct. Training fills the skill gap.','सही। प्रशिक्षण कौशल की कमी भरता है।']]]]]);
K('b12-7-elements',['The silent team','शांत टीम'],
 ['At Orbit Software salaries are fair, but the team is dull and slow. A manager\'s instructions were also misread, causing rework.','ऑर्बिट सॉफ़्टवेयर में वेतन उचित है, फिर भी टीम सुस्त और धीमी है। एक प्रबंधक के निर्देश भी गलत समझे गए, जिससे दोबारा काम करना पड़ा।'],
 [['Directing: motivation and communication','निर्देशन: अभिप्रेरणा और संप्रेषण']],[
 [['What should the manager work on to lift the team?','टीम को सक्रिय करने के लिए प्रबंधक किस पर कार्य करे?'],[
  [['Motivate with recognition and growth','मान्यता व विकास द्वारा अभिप्रेरित करे'],'good',[2],['Correct. Motivation moves people to act beyond pay.','सही। अभिप्रेरणा लोगों को वेतन से आगे कार्य करने को प्रेरित करती है।']],
  [['Cut breaks to speed up','गति बढ़ाने के लिए अवकाश घटाए'],'bad',[1],['Heavier supervision rarely raises morale.','कड़ी निगरानी से मनोबल शायद ही बढ़ता है।']],
  [['Reduce salaries','वेतन घटाए'],'bad',[2],['It lowers motivation further.','इससे अभिप्रेरणा और घटती है।']]]],
 [['How can misread instructions be avoided?','गलत समझे गए निर्देशों से कैसे बचें?'],[
  [['Use clear communication and take feedback','स्पष्ट संप्रेषण और प्रतिपुष्टि लें'],'good',[4],['Correct. Clear messages with feedback reduce misunderstanding.','सही। स्पष्ट संदेश और प्रतिपुष्टि से गलतफहमी कम होती है।']],
  [['Give longer orders in one go','एक साथ लंबे आदेश दें'],'warn',[0],['Length alone does not give clarity.','केवल लंबाई से स्पष्टता नहीं आती।']],
  [['Blame the receiver','पाने वाले को दोष दें'],'bad',[3],['It does not fix the communication gap.','इससे संप्रेषण की कमी दूर नहीं होती।']]]]]);
K('b12-8-process',['Defects above the standard','मानक से अधिक दोष'],
 ['At Bright Bottles the standard is 2 defects per 100 bottles. This week the inspection shows 8. The cause is traced to a worn machine part.','ब्राइट बॉटल्स में मानक प्रति 100 बोतलों पर 2 दोष है। इस सप्ताह निरीक्षण में 8 दोष मिले। कारण घिसा हुआ मशीन-पुर्ज़ा निकला।'],
 [['Controlling process','नियंत्रण प्रक्रिया']],[
 [['What is the step after measuring actual performance?','वास्तविक निष्पादन मापने के बाद कौन-सा चरण है?'],[
  [['Compare it with the standard','इसकी मानक से तुलना करें'],'good',[2],['Correct. Actual performance is compared with the standard to find deviation.','सही। विचलन जानने के लिए वास्तविक की मानक से तुलना होती है।']],
  [['Raise the standard','मानक बढ़ा दें'],'bad',[0],['Standards are not changed to hide a problem.','समस्या छिपाने के लिए मानक नहीं बदले जाते।']],
  [['Punish the operator','संचालक को दंड दें'],'warn',[3],['Analyse the cause before assigning blame.','दोष देने से पहले कारण का विश्लेषण करें।']]]],
 [['The cause is a worn part. What is the right action?','कारण घिसा पुर्ज़ा है। उचित कार्रवाई क्या है?'],[
  [['Replace the part as a corrective action','सुधारात्मक कार्रवाई के रूप में पुर्ज़ा बदलें'],'good',[4],['Correct. Corrective action removes the cause of deviation.','सही। सुधारात्मक कार्रवाई विचलन का कारण दूर करती है।']],
  [['Accept the 8 defects as normal','8 दोष को सामान्य मान लें'],'bad',[1],['The deviation is critical and must be corrected.','विचलन गंभीर है और सुधारना ज़रूरी है।']],
  [['Measure again and wait','फिर नापें और प्रतीक्षा करें'],'warn',[1],['Measurement alone will not fix the machine.','केवल माप से मशीन ठीक नहीं होती।']]]]]);
K('b12-9-decisions',['Surplus profit','अतिरिक्त लाभ'],
 ['Zenith Pumps earns a surplus profit of ₹80 lakh. A new product line promises a higher return than the cost of capital, and shareholders expect a dividend.','ज़ेनिथ पंप्स को ₹80 लाख का अधिशेष लाभ हुआ है। नई उत्पाद शृंखला पूँजी की लागत से अधिक प्रतिफल का वादा करती है और अंशधारक लाभांश की अपेक्षा रखते हैं।'],
 [['Financial decisions','वित्तीय निर्णय']],[
 [['Putting the funds into the new product line is which decision?','इन निधियों को नई उत्पाद शृंखला में लगाना कौन-सा निर्णय है?'],[
  [['Dividend decision','लाभांश निर्णय'],'bad',[3],['Dividend concerns how much profit is paid out.','लाभांश निर्णय लाभ के वितरण से जुड़ा है।']],
  [['Financing decision','वित्तीय संरचना निर्णय'],'warn',[2],['Financing is about the sources of funds.','वित्तपोषण निर्णय धन के स्रोतों से जुड़ा है।']],
  [['Investment decision','निवेश निर्णय'],'good',[1],['Correct. Choosing where to put funds for return is the investment decision.','सही। प्रतिफल हेतु धन कहाँ लगाना है, यह निवेश निर्णय है।']]]],
 [['How should the firm treat dividend and retention?','फर्म लाभांश व संचय को कैसे देखे?'],[
  [['Retain all profit and pay nothing','सारा लाभ रोके, कुछ न दे'],'bad',[3],['Shareholders expect a fair share, so total retention harms confidence.','अंशधारक उचित हिस्से की अपेक्षा रखते हैं, पूरा संचय भरोसा घटाता है।']],
  [['Balance a fair dividend with retention for growth','उचित लाभांश और वृद्धि हेतु संचय का संतुलन'],'good',[0,3],['Correct. The aim is to maximise shareholders\' wealth over time.','सही। उद्देश्य समय के साथ अंशधारकों की संपत्ति बढ़ाना है।']],
  [['Pay the entire profit as dividend','सारा लाभ लाभांश में दें'],'warn',[3],['It would leave nothing for the profitable new line.','इससे लाभकारी नई शृंखला के लिए कुछ नहीं बचेगा।']]]]]);
K('b12-10-markets',['Short and long funds','अल्प और दीर्घ धन'],
 ['Delta Foods needs ₹50 lakh for ninety days to buy grain, and ₹40 crore for a permanent factory.','डेल्टा फूड्स को अनाज खरीदने के लिए नब्बे दिन हेतु ₹50 लाख और स्थायी कारखाने हेतु ₹40 करोड़ चाहिए।'],
 [['Financial markets','वित्तीय बाज़ार']],[
 [['Where should it raise the ninety-day funds?','नब्बे दिन के धन के लिए कहाँ जाए?'],[
  [['Capital market through an IPO','पूँजी बाज़ार में IPO द्वारा'],'bad',[2],['IPO is a long-term source, not for 90 days.','IPO दीर्घकालीन स्रोत है, 90 दिन के लिए नहीं।']],
  [['Money market instruments','मुद्रा बाज़ार के साधन'],'good',[1,4],['Correct. The money market deals in short-term funds.','सही। मुद्रा बाज़ार अल्पकालीन धन का बाज़ार है।']],
  [['Secondary market purchase','द्वितीयक बाज़ार से क्रय'],'warn',[7],['The secondary market trades existing securities.','द्वितीयक बाज़ार में मौजूदा प्रतिभूतियों का क्रय-विक्रय होता है।']]]],
 [['Where does the new issue for the factory first reach the investors?','कारखाने के लिए नया निर्गम निवेशकों तक पहले कहाँ पहुँचता है?'],[
  [['Money market','मुद्रा बाज़ार'],'bad',[1],['It does not fund long-term assets.','यह दीर्घकालीन संपत्तियों को वित्त नहीं देता।']],
  [['Treasury bills','राजकोष बिल'],'bad',[3],['They are government short-term instruments.','ये सरकार के अल्पकालीन साधन हैं।']],
  [['Primary market','प्राथमिक बाज़ार'],'good',[6],['Correct. New securities are first sold in the primary market.','सही। नई प्रतिभूतियाँ पहले प्राथमिक बाज़ार में बिकती हैं।']]]]]);
K('b12-11-philosophies',['From scarcity to society','अभाव से समाज तक'],
 ['In an early market for fans, demand exceeds supply and Cool Fans simply tries to produce more. Years later it studies customer needs and also cares for waste and energy use.','पंखों के शुरुआती बाज़ार में माँग आपूर्ति से अधिक है और कूल फैन्स केवल अधिक उत्पादन करने का प्रयास करती है। वर्षों बाद वह ग्राहक की आवश्यकताओं का अध्ययन करती है और अपशिष्ट व ऊर्जा-उपयोग का भी ध्यान रखती है।'],
 [['Marketing management philosophies','विपणन प्रबंध की अवधारणाएँ']],[
 [['The early approach of simply producing more is:','अधिक उत्पादन करने का शुरुआती दृष्टिकोण है:'],[
  [['Marketing concept','विपणन अवधारणा'],'bad',[3],['It begins with customer needs.','यह ग्राहक की आवश्यकताओं से आरंभ होती है।']],
  [['Production concept','उत्पादन अवधारणा'],'good',[0],['Correct. Focus on availability and low cost when demand exceeds supply.','सही। माँग अधिक होने पर उपलब्धता और कम लागत पर ज़ोर।']],
  [['Selling concept','विक्रय अवधारणा'],'warn',[2],['Selling relies on promotion to push sales.','विक्रय अवधारणा प्रचार से बिक्री बढ़ाने पर निर्भर है।']]]],
 [['Satisfying customers while caring for society and environment is:','समाज और पर्यावरण की चिंता के साथ ग्राहक को संतुष्ट करना है:'],[
  [['Product concept','उत्पाद अवधारणा'],'bad',[1],['It stresses quality and features of the product.','यह उत्पाद की गुणवत्ता व विशेषताओं पर बल देती है।']],
  [['Societal marketing concept','सामाजिक विपणन अवधारणा'],'good',[4],['Correct. It adds the long-term welfare of society to customer satisfaction.','सही। यह ग्राहक संतुष्टि में समाज के दीर्घकालीन कल्याण को जोड़ती है।']],
  [['Production concept','उत्पादन अवधारणा'],'warn',[0],['It ignores customer and society needs.','यह ग्राहक व समाज की आवश्यकताओं की अनदेखी करती है।']]]]]);
K('b12-12-redressal',['Where to file the complaint','शिकायत कहाँ दर्ज करें'],
 ['A buyer paid ₹80 lakh for a flat that was never delivered and wants compensation. Later she is unhappy with the first order and wishes to appeal.','एक खरीदार ने ₹80 लाख देकर फ्लैट लिया, जो कभी नहीं मिला, और वह क्षतिपूर्ति चाहती है। बाद में पहले आदेश से असंतुष्ट होकर वह अपील करना चाहती है।'],
 [['Consumer Protection Act, 2019 and redressal','उपभोक्ता संरक्षण अधिनियम 2019 और निवारण']],[
 [['Where should she file the complaint for ₹80 lakh?','₹80 लाख के लिए शिकायत कहाँ दर्ज करे?'],[
  [['District Commission','ज़िला आयोग'],'warn',[0],['The District Commission hears claims up to ₹50 lakh.','ज़िला आयोग ₹50 लाख तक के दावे सुनता है।']],
  [['National Commission','राष्ट्रीय आयोग'],'bad',[2],['The National Commission hears claims above ₹2 crore.','राष्ट्रीय आयोग ₹2 करोड़ से अधिक के दावे सुनता है।']],
  [['State Commission','राज्य आयोग'],'good',[1],['Correct. The State Commission hears claims above ₹50 lakh and up to ₹2 crore.','सही। राज्य आयोग ₹50 लाख से अधिक और ₹2 करोड़ तक के दावे सुनता है।']]]],
 [['She wants to appeal against the State Commission order. Where?','वह राज्य आयोग के आदेश के विरुद्ध अपील करना चाहती है। कहाँ?'],[
  [['National Commission','राष्ट्रीय आयोग'],'good',[2],['Correct. Appeals from the State Commission lie to the National Commission.','सही। राज्य आयोग के आदेश की अपील राष्ट्रीय आयोग में होती है।']],
  [['District Commission','ज़िला आयोग'],'bad',[0],['A lower forum cannot hear the appeal.','निचला मंच अपील नहीं सुन सकता।']],
  [['The consumer court of another State','अन्य राज्य का उपभोक्ता न्यायालय'],'bad',[1],['Appeals follow the hierarchy, not another State.','अपील पदानुक्रम से चलती है, अन्य राज्य में नहीं।']]]]]);
})();
