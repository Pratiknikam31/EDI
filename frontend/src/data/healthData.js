// src/data/healthData.js

export const healthIssuesEn = [
  {
    id: 'commonCold',
    name: 'Common Cold (Cough, Sore Throat)',
    icon: '😷', 
    description: 'A viral infection of your nose and throat (upper respiratory tract). Symptoms include runny nose, sore throat, cough, congestion, body aches, or a mild headache.',
    symptoms: [
      'Cough',
      'Sore Throat',
      'Runny/Stuffy Nose',
      'Sneezing',
      'Headache',
      'Body Aches',
    ],
    remedies: [
      'Gargle with warm salt water several times a day.',
      'Drink warm liquids like herbal tea with honey and lemon.',
      'Steam inhalation with eucalyptus oil.',
      'Rest adequately to help your body recover.',
      'Use a humidifier to moisten the air.',
    ],
    medicines: [
      'Paracetamol/Acetaminophen (for fever and pain)',
      'Ibuprofen (for inflammation and pain)',
      'Decongestants (e.g., Pseudoephedrine, Phenylephrine)',
      'Cough suppressants (e.g., Dextromethorphan) or expectorants (e.g., Guaifenesin)',
      'Nasal saline sprays',
    ],
    dietPlan: [
      '**Hydration:** Drink plenty of water, clear broths, and fruit juices.',
      '**Soft Foods:** Soups, yogurt, mashed potatoes, and scrambled eggs.',
      '**Vitamin C Rich Foods:** Oranges, bell peppers, strawberries, broccoli.',
      '**Zinc Rich Foods:** Lean meats, nuts, beans.',
      '**Avoid:** Dairy (can thicken mucus), sugary drinks, fatty/fried foods.',
    ],
  },
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    icon: '❤️',
    description: 'A common condition in which the long-term force of the blood against your artery walls is high enough that it may eventually cause health problems, such as heart disease.',
    symptoms: [
      'Often no symptoms ("silent killer")',
      'Headaches (severe)',
      'Shortness of breath',
      'Nosebleeds',
      'Chest pain',
      'Dizziness',
    ],
    remedies: [
      'Regular physical activity (at least 30 mins most days).',
      'Reduce sodium intake.',
      'Maintain a healthy weight.',
      'Manage stress through meditation or yoga.',
      'Limit alcohol consumption.',
    ],
    medicines: [
      'Diuretics (e.g., Hydrochlorothiazide)',
      'ACE inhibitors (e.g., Lisinopril)',
      'ARBs (e.g., Losartan)',
      'Beta-blockers (e.g., Metoprolol)',
      'Calcium channel blockers (e.g., Amlodipine)',
      'Consult a doctor for prescription medications.',
    ],
    dietPlan: [
      '**DASH Diet:** Focus on fruits, vegetables, whole grains, lean protein, and low-fat dairy.',
      '**Potassium Rich Foods:** Bananas, spinach, avocados, sweet potatoes.',
      '**Magnesium Rich Foods:** Leafy greens, nuts, seeds, whole grains.',
      '**Reduce Sodium:** Avoid processed foods, canned soups, fast food.',
      '**Limit Saturated/Trans Fats:** Opt for healthy fats from avocados, olive oil.',
    ],
  },
  {
    id: 'diabetes',
    name: 'Diabetes Mellitus',
    icon: '🍬',
    description: 'A chronic disease that occurs either when the pancreas does not produce enough insulin or when the body cannot effectively use the insulin it produces, leading to high blood sugar levels.',
    symptoms: [
      'Increased thirst',
      'Frequent urination',
      'Increased hunger',
      'Unexplained weight loss',
      'Fatigue',
      'Blurred vision',
      'Slow-healing sores',
    ],
    remedies: [
      'Regular blood sugar monitoring.',
      'Consistent exercise regimen.',
      'Stress management.',
      'Adequate sleep.',
      'Foot care and regular check-ups with a doctor.',
    ],
    medicines: [
      'Metformin (oral medication)',
      'Sulfonylureas (e.g., Glipizide)',
      'DPP-4 inhibitors (e.g., Sitagliptin)',
      'SGLT2 inhibitors (e.g., Empagliflozin)',
      'Insulin therapy (for Type 1 and advanced Type 2 diabetes)',
      'Consult a doctor for prescription medications.',
    ],
    dietPlan: [
      '**Balanced Diet:** Emphasize whole, unprocessed foods.',
      '**Complex Carbs:** Whole grains (oats, brown rice, quinoa), legumes.',
      '**Lean Proteins:** Chicken, fish, tofu, beans.',
      '**Healthy Fats:** Avocados, nuts, seeds, olive oil.',
      '**Non-starchy Vegetables:** Broccoli, spinach, carrots, bell peppers.',
      '**Portion Control:** Especially for carbohydrates.',
      '**Avoid:** Sugary drinks, processed snacks, refined grains, excessive fruit juice.',
    ],
  },
  {
    id: 'indigestion',
    name: 'Indigestion & Acid Reflux',
    icon: '🔥',
    description: 'Discomfort in your upper abdomen, often described as burning, bloating, or gassiness. In Ayurveda, this is often linked to an imbalance of Pitta dosha.',
    symptoms: [
      'Heartburn',
      'Bloating',
      'Nausea',
      'Belching and gas',
      'Acidic taste in the mouth'
    ],
    remedies: [
      'Drink warm water with fennel seeds or cumin.',
      'Chew a piece of fresh ginger before meals to stimulate digestion.',
      'Drink aloe vera juice to soothe the stomach lining.',
      'Avoid lying down immediately after eating.',
      'Eat smaller, more frequent meals.'
    ],
    medicines: [
      'Antacids (e.g., Tums, Gelusil)',
      'H2 blockers (e.g., Famotidine)',
      'Proton pump inhibitors (e.g., Omeprazole)',
      'Ayurvedic formulations like Avipattikar Churna',
      'Consult a doctor for persistent symptoms.'
    ],
    dietPlan: [
      '**Cooling Foods:** Cucumber, melon, coconut water.',
      '**Digestive Spices:** Coriander, fennel, cardamom.',
      '**Avoid:** Spicy, oily, and highly processed foods.',
      '**Limit:** Caffeine, alcohol, and citrus juices.',
      '**Chew well:** Eat mindfully in a calm environment.'
    ]
  },
  {
    id: 'jointPain',
    name: 'Joint Pain (Arthritis)',
    icon: '🦴',
    description: 'Inflammation of one or more joints, causing pain and stiffness that can worsen with age. Often related to Vata aggravation in Ayurvedic terms.',
    symptoms: [
      'Pain and stiffness in joints',
      'Swelling and redness',
      'Decreased range of motion',
      'Cracking or popping sounds in the joints'
    ],
    remedies: [
      'Gentle massage with warm sesame oil or Mahanarayan oil.',
      'Apply heat or cold packs to affected joints.',
      'Drink warm turmeric milk (anti-inflammatory).',
      'Practice gentle yoga and joint rotation exercises.',
      'Stay adequately hydrated.'
    ],
    medicines: [
      'Analgesics (e.g., Acetaminophen)',
      'NSAIDs (e.g., Ibuprofen, Naproxen)',
      'Ayurvedic supplements like Shallaki or Ashwagandha',
      'Topical pain-relieving gels or ointments',
      'Consult a rheumatologist for chronic conditions.'
    ],
    dietPlan: [
      '**Anti-inflammatory Foods:** Berries, fatty fish, leafy greens.',
      '**Healthy Fats:** Olive oil, walnuts, chia seeds.',
      '**Spices:** Turmeric, ginger, garlic.',
      '**Avoid:** Processed meats, refined sugars, and excessive dairy.',
      '**Hydration:** Drink plenty of warm water throughout the day.'
    ]
  },
  {
    id: 'insomnia',
    name: 'Insomnia (Sleep Disorder)',
    icon: '😴',
    description: 'A common sleep disorder that can make it hard to fall asleep, hard to stay asleep, or cause you to wake up too early and not be able to get back to sleep.',
    symptoms: [
      'Difficulty falling asleep at night',
      'Waking up during the night or too early',
      'Not feeling well-rested after a night\'s sleep',
      'Daytime tiredness or sleepiness',
      'Irritability, depression, or anxiety'
    ],
    remedies: [
      'Establish a regular bedtime routine (Dinacharya).',
      'Drink warm milk with a pinch of nutmeg before bed.',
      'Massage soles of feet with warm sesame oil.',
      'Practice deep breathing (Pranayama) or meditation.',
      'Limit screen time at least an hour before sleeping.'
    ],
    medicines: [
      'Melatonin supplements',
      'Ayurvedic herbs like Brahmi or Jatamansi',
      'Over-the-counter sleep aids (use cautiously)',
      'Prescription sleep medications (consult doctor)',
      'Therapies like Cognitive Behavioral Therapy for Insomnia (CBT-I)'
    ],
    dietPlan: [
      '**Sleep-promoting Foods:** Almonds, chamomile tea, kiwi.',
      '**Warm Liquids:** Herbal teas or warm milk in the evening.',
      '**Avoid:** Caffeine and heavy meals close to bedtime.',
      '**Limit:** Alcohol, which can disrupt sleep cycles.',
      '**Regular Meal Times:** Maintain consistent times for breakfast, lunch, and dinner.'
    ]
  }
];

export const healthIssuesHi = [
  {
    id: 'commonCold',
    name: 'सामान्य सर्दी-जुकाम (खांसी, गले में खराश)',
    icon: '😷',
    description: 'आपकी नाक और गले (ऊपरी श्वसन तंत्र) का एक वायरल संक्रमण। लक्षणों में बहती नाक, गले में खराश, खांसी, जकड़न, शरीर में दर्द या हल्का सिरदर्द शामिल हैं।',
    symptoms: [
      'खांसी',
      'गले में खराश',
      'बहती या बंद नाक',
      'छींकें आना',
      'सिरदर्द',
      'शरीर में दर्द'
    ],
    remedies: [
      'दिन में कई बार गुनगुने नमक के पानी से गरारे करें।',
      'शहद और नींबू के साथ हर्बल चाय जैसे गर्म तरल पदार्थ पिएं।',
      'नीलगिरी तेल के साथ भाप लें।',
      'शरीर को स्वस्थ होने के लिए पर्याप्त आराम दें।',
      'हवा को नम रखने के लिए ह्यूमिडिफ़ायर का उपयोग करें।'
    ],
    medicines: [
      'पैरासिटामोल (बुखार और दर्द के लिए)',
      'इबुप्रोफेन (सूजन और दर्द के लिए)',
      'डिकॉन्गेस्टेंट (बंद नाक खोलने के लिए)',
      'खांसी सिरप या एक्सपेक्टोरेंट',
      'नेज़ल सलाइन स्प्रे'
    ],
    dietPlan: [
      '**जलयोजन:** भरपूर पानी, सूप और ताजे फलों का रस पिएं।',
      '**नरम खाद्य पदार्थ:** दाल का सूप, दलिया, खिचड़ी और उबले अंडे।',
      '**विटामिन सी युक्त खाद्य:** संतरा, आंवला, शिमला मिर्च, अमरूद।',
      '**जिंक युक्त खाद्य:** सूखे मेवे, फलियां और बीज।',
      '**परहेज:** ठंडे खाद्य, अत्यधिक डेयरी, मीठे पेय और तली-भुनी चीजें।'
    ]
  },
  {
    id: 'hypertension',
    name: 'उच्च रक्तचाप (हाइपरटेंशन)',
    icon: '❤️',
    description: 'एक आम स्थिति जिसमें धमनी की दीवारों पर रक्त का दबाव लगातार अधिक रहता है, जिससे हृदय रोग और स्ट्रोक का खतरा बढ़ जाता है।',
    symptoms: [
      'अक्सर कोई लक्षण नहीं ("मूक हत्यारा")',
      'गंभीर सिरदर्द',
      'सांस की तकलीफ',
      'नाक से खून बहना',
      'सीने में दर्द या भारीपन',
      'चक्कर आना'
    ],
    remedies: [
      'नियमित शारीरिक गतिविधि (अधिकांश दिन कम से कम 30 मिनट)।',
      'भोजन में नमक (सोडियम) का सेवन कम करें।',
      'स्वस्थ वजन बनाए रखें।',
      'ध्यान या योग के माध्यम से तनाव प्रबंधन करें।',
      'धूम्रपान और शराब से दूर रहें।'
    ],
    medicines: [
      'मूत्रवर्धक (डाययूरेटिक्स)',
      'ऐस इनहिबिटर्स (ACE inhibitors)',
      'एआरबी (ARBs)',
      'बीटा-ब्लॉकर्स',
      'कैल्शियम चैनल ब्लॉकर्स',
      'डॉक्टर द्वारा सुझाई गई प्रिस्क्रिप्शन दवाएं।'
    ],
    dietPlan: [
      '**DASH आहार:** ताजे फल, हरी सब्जियां, साबुत अनाज और कम वसा वाले उत्पाद।',
      '**पोटेशियम युक्त खाद्य:** केले, पालक, शकरकंद, नारियल पानी।',
      '**मैग्नीशियम युक्त खाद्य:** हरी पत्तेदार सब्जियां, बादाम, कद्दू के बीज।',
      '**सोडियम कम करें:** पैकेज्ड फूड, चिप्स, अचार और फास्ट फूड से बचें।',
      '**स्वस्थ वसा:** जैतून का तेल, सरसों का तेल और अखरोट अपनाएं।'
    ]
  },
  {
    id: 'diabetes',
    name: 'मधुमेह (डायबिटीज मेलिटस)',
    icon: '🍬',
    description: 'एक चयापचय विकार जो तब होता है जब अग्न्याशय पर्याप्त इंसुलिन का उत्पादन नहीं करता या शरीर इंसुलिन का प्रभावी उपयोग नहीं कर पाता, जिससे रक्त शर्करा बढ़ जाती है।',
    symptoms: [
      'अत्यधिक प्यास लगना',
      'बार-बार पेशाब आना',
      'भूख में वृद्धि',
      'अकारण वजन घटना',
      'लगातार थकान महसूस होना',
      'धुंधली दृष्टि',
      'घाव देरी से भरना'
    ],
    remedies: [
      'रक्त शर्करा (ब्लड शुगर) की नियमित निगरानी।',
      'प्रतिदिन सुबह की सैर और हल्का व्यायाम।',
      'तनाव मुक्त जीवनशैली और समय पर नींद।',
      'पैरों की विशेष देखभाल और स्वच्छता।',
      'डॉक्टर के साथ नियमित परामर्श।'
    ],
    medicines: [
      'मेटफॉर्मिन (मौखिक दवा)',
      'सल्फोनील्यूरिया',
      'DPP-4 इनहिबिटर्स',
      'SGLT2 इनहिबिटर्स',
      'इंसुलिन थेरेपी (आवश्यकतानुसार)',
      'योग्य चिकित्सक के परामर्श से दवा लें।'
    ],
    dietPlan: [
      '**संतुलित आहार:** साबुत और गैर-प्रसंस्कृत खाद्य पदार्थ।',
      '**जटिल कार्ब्स:** ओट्स, ब्राउन राइस, जौ, रागी और फलियां।',
      '**लीन प्रोटीन:** दालें, पनीर, स्प्राउट्स और टोफू।',
      '**स्वस्थ वसा:** बादाम, अखरोट, अलसी के बीज।',
      '**सब्जियां:** मेथी, करेला, पालक, लौकी, खीरा।',
      '**परहेज:** चीनी, सफेद ब्रेड, कोल्ड ड्रिंक्स और तली चीजें।'
    ]
  },
  {
    id: 'indigestion',
    name: 'अपच और एसिडिटी (अम्लपित्त)',
    icon: '🔥',
    description: 'ऊपरी पेट में असुविधा, जिसे अक्सर जलन, सूजन या गैस के रूप में महसूस किया जाता है। आयुर्वेद में इसे पित्त दोष के असंतुलन और मंदाग्नि से जोड़ा जाता है।',
    symptoms: [
      'सीने और पेट में जलन (हार्टबर्न)',
      'पेट फूलना और भारीपन',
      'जी मिचलाना',
      'खट्टी डकारें और गैस',
      'मुंह में खट्टा या कड़वा स्वाद'
    ],
    remedies: [
      'सौंफ या जीरे का गुनगुना पानी पिएं।',
      'पाचन सुधारने के लिए भोजन से पहले अदरक का छोटा टुकड़ा चबाएं।',
      'पेट को शांत करने के लिए एलोवेरा जूस पिएं।',
      'भोजन के तुरंत बाद लेटने से बचें।',
      'कम मात्रा में और नियमित अंतराल पर भोजन करें।'
    ],
    medicines: [
      'एंटासिड सिरप या गोलियां',
      'H2 ब्लॉकर्स (जैसे फैमोटिडाइन)',
      'प्रोटॉन पंप इनहिबिटर्स (जैसे ओमेप्राजोल)',
      'आयुर्वेदिक औषधियां जैसे अविपत्तिकर चूर्ण या शंख भस्म',
      'गंभीर लक्षणों के लिए चिकित्सक से मिलें।'
    ],
    dietPlan: [
      '**शीतल खाद्य:** खीरा, तरबूज, नारियल पानी, छाछ (तक्र)।',
      '**पाचक मसाले:** धनिया, सौंफ, इलायची, पुदीना।',
      '**परहेज:** अत्यधिक तीखा, तला हुआ और बासी भोजन।',
      '**सीमित करें:** चाय, कॉफी और कार्बोनेटेड ड्रिंक्स।',
      '**शांत वातावरण:** भोजन को अच्छी तरह चबाकर खाएं।'
    ]
  },
  {
    id: 'jointPain',
    name: 'जोड़ों का दर्द (संधिवाता / आर्थराइटिस)',
    icon: '🦴',
    description: 'एक या अधिक जोड़ों में सूजन और दर्द, जो उम्र के साथ बढ़ सकता है। आयुर्वेद में यह मुख्य रूप से वात दोष के बढ़ने और आम (विषाक्त पदार्थों) के संचय से जुड़ा है।',
    symptoms: [
      'जोड़ों में दर्द और अकड़न',
      'सूजन और गर्माहट',
      'उठने-बैठने में कठिनाई',
      'जोड़ों से चटकने की आवाज आना'
    ],
    remedies: [
      'गुनगुने तिल के तेल या महानारायण तेल से हल्की मालिश।',
      'प्रभावित जोड़ों पर गर्म या ठंडी सिकाई।',
      'हल्दी वाला गुनगुना दूध पिएं (सूजन-रोधी)।',
      'हल्के योगासन और जोड़ों के सूक्ष्म व्यायाम करें।',
      'पर्याप्त मात्रा में गुनगुना पानी पिएं।'
    ],
    medicines: [
      'दर्द निवारक (एनाल्जेसिक्स)',
      'एनएसएआईडी (NSAIDs)',
      'आयुर्वेदिक योग जैसे शल्लाकी या अश्वगंधा',
      'स्थानीय दर्द निवारक लेप या मलहम',
      'पुराने दर्द के लिए विशेषज्ञ चिकित्सक से परामर्श लें।'
    ],
    dietPlan: [
      '**सूजनरोधी खाद्य:** चेरी, हरी पत्तेदार सब्जियां, पपीता।',
      '**स्वस्थ वसा:** अखरोट, चिया बीज, तिल।',
      '**मसाले:** हल्दी, सोंठ (सूखा अदरक), लहसुन।',
      '**परहेज:** खट्टी चीजें, ठंडे पेय, परिष्कृत मैदा और चीनी।',
      '**जलयोजन:** दिन भर में गुनगुना पानी पिएं।'
    ]
  },
  {
    id: 'insomnia',
    name: 'अनिद्रा (नींद न आने का विकार)',
    icon: '😴',
    description: 'एक सामान्य नींद विकार जो रात में सोने में कठिनाई पैदा करता है, रात में बार-बार नींद तोड़ता है, या सुबह बहुत जल्दी जगा देता है।',
    symptoms: [
      'रात में सोने में कठिनाई',
      'रात में बार-बार जागना',
      'सुबह उठने पर ताजगी महसूस न होना',
      'दिन में अत्यधिक थकान या सुस्ती',
      'चिड़चिड़ापन, तनाव या बेचैनी'
    ],
    remedies: [
      'सोने और जागने का नियमित समय निर्धारित करें (दिनचर्या)।',
      'सोने से पहले एक चुटकी जायफल के साथ गुनगुना दूध पिएं।',
      'पैरों के तलवों की गुनगुने तिल के तेल से मालिश करें (पादभ्यंग)।',
      'गहरे श्वास का अभ्यास (प्राणायाम) या ध्यान करें।',
      'सोने से कम से कम 1 घंटा पहले मोबाइल/स्क्रीन बंद करें।'
    ],
    medicines: [
      'मेलाटोनिन सप्लीमेंट्स',
      'आयुर्वेदिक औषधियां जैसे ब्राह्मी या जटामांसी',
      'हर्बल शामक चाय (कैमोमाइल)',
      'डॉक्टर द्वारा सुझाई गई नींद की दवाएं',
      'संज्ञानात्मक व्यवहार थेरेपी (CBT-I)'
    ],
    dietPlan: [
      '**नींद प्रेरक खाद्य:** बादाम, कद्दू के बीज, गर्म दूध, केला।',
      '**शाम के पेय:** कैमोमाइल चाय या अश्वगंधा दूध।',
      '**परहेज:** रात में कैफीन, भारी भोजन और अत्यधिक मसाले।',
      '**सीमित करें:** रात में अत्यधिक पानी पीने से बचें ताकि नींद में बाधा न आए।',
      '**नियमित भोजन:** सोने से 2-3 घंटे पहले हल्का भोजन करें।'
    ]
  }
];

export const healthIssuesMr = [
  {
    id: 'commonCold',
    name: 'सामान्य सर्दी-पडसे (खोकला, घसा खवखवणे)',
    icon: '😷',
    description: 'नाक आणि घशाचा (वरच्या श्वसनमार्गाचा) विषाणूजन्य संसर्ग. लक्षणांमध्ये वाहणारे नाक, घसा खवखवणे, खोकला, कफ, अंगदुखी किंवा हलके डोकेदुखी यांचा समावेश होतो.',
    symptoms: [
      'खोकला',
      'घसा खवखवणे',
      'वाहणारे किंवा बंद नाक',
      'शिंका येणे',
      'डोकेदुखी',
      'अंगदुखी'
    ],
    remedies: [
      'दिवसातून अनेक वेळा कोमट मिठाच्या पाण्याने गुळण्या करा.',
      'मध आणि लिंबू टाकून कोमट हर्बल चहा किंवा काढा प्या.',
      'निलगिरी तेलाने वाफ (स्टीम) घ्या.',
      'शरीराला पूर्ण विश्रांती द्या.',
      'हवेतील ओलावा टिकवण्यासाठी ह्युमिडिफायर वापरा.'
    ],
    medicines: [
      'पॅरासिटामॉल (ताप आणि अंगदुखीसाठी)',
      'इबुप्रोफेन (सूज आणि वेदनेसाठी)',
      'डिकंजेस्टंट्स (नाक मोकळे करण्यासाठी)',
      'खोकल्याचे सिरप किंवा काढा',
      'सलाइन नेझल स्प्रे'
    ],
    dietPlan: [
      '**हायड्रेशन:** भरपूर कोमट पाणी, मूग डाळीचे सूप आणि गरम पेय प्या.',
      '**मऊ अन्न:** मऊ भात, दलिया, सूप आणि उकडलेले पदार्थ.',
      '**व्हिटॅमिन सी समृद्ध अन्न:** आवळा, संत्री, पेरू, लिंबू.',
      '**झिंक समृद्ध अन्न:** सुकामेवा, कडधान्ये आणि बिया.',
      '**टाळा:** थंड पाणी, आईस्क्रीम, जड दुग्धजन्य पदार्थ आणि तेलकट अन्न.'
    ]
  },
  {
    id: 'hypertension',
    name: 'उच्च रक्तदाब (हायपरटेन्शन)',
    icon: '❤️',
    description: 'एक सामान्य स्थिती ज्यामध्ये रक्तवाहिन्यांच्या भिंतींवर रक्ताचा दाब सतत जास्त असतो, ज्यामुळे हृदयविकार आणि पक्षाघाताचा धोका वाढतो.',
    symptoms: [
      'सहसा कोणतीही लक्षणे नसतात ("शांत मारेकरी")',
      'तीव्र डोकेदुखी',
      'श्वास घेण्यास त्रास होणे',
      'नाकातून रक्त येणे',
      'छातीत अस्वस्थता किंवा जडपणा',
      'चक्कर येणे'
    ],
    remedies: [
      'नियमित शारीरिक व्यायाम (दररोज किमान ३० मिनिटे चालणे).',
      'आहारातील मिठाचे प्रमाण कमी करा.',
      'वजन नियंत्रणात ठेवा.',
      'ध्यान किंवा योगाद्वारे मानसिक तणाव कमी करा.',
      'धूम्रपान आणि मद्यपान टाळा.'
    ],
    medicines: [
      'डाययुरेटिक्स (लघवीचे प्रमाण वाढवणारी औषधे)',
      'एसीई इनहिबिटर्स (ACE inhibitors)',
      'एआरबी (ARBs)',
      'बीटा-ब्लॉकर्स',
      'कॅल्शियम चॅनेल ब्लॉकर्स',
      'डॉक्टरांच्या सल्ल्यानेच औषधे घ्या.'
    ],
    dietPlan: [
      '**DASH आहार:** ताजी फळे, हिरव्या पालेभाज्या, संपूर्ण धान्य आणि कमी चरबीयुक्त आहार.',
      '**पोटॅशियमयुक्त अन्न:** केळी, पालक, रताळे, नारळ पाणी.',
      '**मॅग्नेशियमयुक्त अन्न:** बदाम, भोपळ्याच्या बिया, हिरव्या भाज्या.',
      '**मीठ कमी करा:** प्रक्रिया केलेले पदार्थ, पापड, लोणचे आणि जंक फूड टाळा.',
      '**निरोगी चरबी:** ऑलिव्ह ऑईल, मोहरीचे तेल आणि अक्रोड वापरा.'
    ]
  },
  {
    id: 'diabetes',
    name: 'मधुमेह (डायबिटीज मेलिटस)',
    icon: '🍬',
    description: 'एक जुनाट आजार ज्यामध्ये स्वादुपिंड पुरेसे इन्सुलिन तयार करत नाही किंवा शरीर त्याचा योग्य वापर करू शकत नाही, ज्यामुळे रक्तातील साखरेची पातळी वाढते.',
    symptoms: [
      'वारंवार तहान लागणे',
      'वारंवार लघवीला होणे',
      'जास्त भूक लागणे',
      'अचानक वजन कमी होणे',
      'सतत थकवा जाणवणे',
      'दृष्टी अंधुक होणे',
      'जखमा उशिरा भरणे'
    ],
    remedies: [
      'रक्तातील साखरेची नियमित तपासणी करणे.',
      'दररोज नियमित व्यायाम आणि पायी चालणे.',
      'तणावाचे व्यवस्थापन आणि पुरेशी शांत झोप.',
      'पायांची काळजी आणि स्वच्छता ठेवणे.',
      'तज्ज्ञ डॉक्टरांचा नियमित सल्ला घेणे.'
    ],
    medicines: [
      'मेटफॉर्मिन (तोंडावाटे घेण्याची गोळी)',
      'सल्फोनील्युरिया',
      'डीपीपी-४ इनहिबिटर्स',
      'एसजीएलटी२ इनहिबिटर्स',
      'इन्सुलिन थेरपी (आवश्यकतेनुसार)',
      'डॉक्टरांच्या प्रिस्क्रिप्शननुसार नियमित औषधोपचार.'
    ],
    dietPlan: [
      '**संतुलित आहार:** नैसर्गिक आणि कमी प्रक्रिया केलेले अन्न खा.',
      '**कॉम्प्लेक्स कार्ब्स:** नाचणी, ज्वारीची भाकरी, ओट्स, ब्राऊन राइस.',
      '**लीन प्रोटीन:** डाळी, कडधान्ये, पनीर आणि मोड आलेली कडधान्ये.',
      '**निरोगी फॅट्स:** बदाम, अक्रोड, जवस आणि मेथी दाणे.',
      '**भाज्या:** कारले, मेथी, पालक, दुधी भोपळा, काकडी.',
      '**टाळा:** साखर, गोड पेये, मैद्याचे पदार्थ आणि तळलेले अन्न.'
    ]
  },
  {
    id: 'indigestion',
    name: 'अपचन आणि पित्त (अ‍ॅसिडिटी)',
    icon: '🔥',
    description: 'पोटाच्या वरच्या भागात अस्वस्थता, जळजळ, पोट फुगणे किंवा गॅस होणे. आयुर्वेदात हे पित्त दोषाच्या असंतुलनाशी आणि मंदाग्नीशी संबंधित मानले जाते.',
    symptoms: [
      'छातीत आणि पोटात जळजळ (हार्टबर्न)',
      'पोट फुगणे आणि जड वाटणे',
      'मळमळ होणे',
      'आंबट ढेकर आणि गॅस',
      'तोंडात आंबट किंवा कडू चव येणे'
    ],
    remedies: [
      'बडीशेप किंवा जिऱ्याचे कोमट पाणी प्या.',
      'पचन सुधारण्यासाठी जेवणापूर्वी आल्याचा तुकडा सैंधव मिठासोबत चावून खा.',
      'पोटातील दाह शांत करण्यासाठी कोरफडीचा रस किंवा ताक प्या.',
      'जेवल्यानंतर लगेच झोपणे टाळा.',
      'थोड्या थोड्या अंतराने हलके जेवण करा.'
    ],
    medicines: [
      'अ‍ॅण्टासिड सिरप किंवा गोळ्या',
      'H2 ब्लॉकर्स (उदा. फॅमोटिडाइन)',
      'प्रोटॉन पंप इनहिबिटर्स (उदा. ओमेप्राझोल)',
      'आयुर्वेदिक औषधे जसे अविपत्तिकर चूर्ण किंवा कामदुधा रस',
      'लक्षणे कायम राहिल्यास वैद्यांचा सल्ला घ्या.'
    ],
    dietPlan: [
      '**थंड पदार्थ:** काकडी, टरबूज, नारळ पाणी, ताजे ताक (तक्र).',
      '**पाचक मसाले:** धणे, बडीशेप, वेलची, पुदिना.',
      '**टाळा:** अति तिखट, तेलकट, मसालेदार आणि शिळे अन्न.',
      '**मर्यादित करा:** चहा, कॉफी आणि कोल्ड्रिंक्स.',
      '**शांतपणे खा:** जेवण शांत वातावरणात चांगले चावून खा.'
    ]
  },
  {
    id: 'jointPain',
    name: 'सांधेदुखी (संधिवात / आर्थरायटिस)',
    icon: '🦴',
    description: 'एका किंवा अधिक सांध्यांमध्ये सूज आणि वेदना, जी वयानुसार वाढू शकते. आयुर्वेदानुसार हे प्रामुख्याने वात प्रकोपाशी आणि आमदोषाशी संबंधित आहे.',
    symptoms: [
      'सांध्यांमध्ये वेदना आणि कडकपणा',
      'सांध्यांवर सूज आणि लालसरपणा',
      'हालचाल करताना त्रास होणे',
      'सांध्यांमधून कटकट आवाज येणे'
    ],
    remedies: [
      'कोमट तिळाच्या तेलाने किंवा महानारायण तेलाने हळुवार मालिश.',
      'वेदना असलेल्या सांध्यांवर कोमट शेक घ्या.',
      'हळदीचे कोमट दूध प्या (सूज कमी करणारे).',
      'हलकी योगासने आणि सांध्यांचे सूक्ष्म व्यायाम करा.',
      'भरपूर कोमट पाणी पिऊन हायड्रेटेड रहा.'
    ],
    medicines: [
      'वेदना कमी करणारी औषधे (अ‍ॅनाल्जेसिक्स)',
      'एनएसएआयडी (NSAIDs)',
      'आयुर्वेदिक पूरक जसे शल्लाकी किंवा अश्वगंधा',
      'वेदना निवारक मलम किंवा तेल',
      'तीव्र त्रासासाठी डॉक्टरांचा सल्ला घ्या.'
    ],
    dietPlan: [
      '**दाहशामक अन्न:** बेरी, हिरव्या पालेभाज्या, पपई.',
      '**निरोगी फॅट्स:** अक्रोड, जवस, तीळ.',
      '**मसाले:** हळद, सुंठ, लसूण.',
      '**टाळा:** आंबट पदार्थ, थंड पेय, प्रक्रिया केलेले पदार्थ आणि मैदा.',
      '**हायड्रेशन:** दिवसभरात कोमट पाण्याचे सेवन करा.'
    ]
  },
  {
    id: 'insomnia',
    name: 'अनिद्रा (झोपेचा विकार / इन्सोम्निया)',
    icon: '😴',
    description: 'एक सामान्य झोपेचा विकार ज्यामध्ये झोप न येणे, रात्री वारंवार जाग येणे किंवा सकाळी खूप लवकर जाग येऊन पुन्हा झोप न लागणे अशा समस्या उद्भवतात.',
    symptoms: [
      'रात्री लवकर झोप न लागणे',
      'रात्री वारंवार जाग येणे',
      'झोपेतून उठल्यावर ताजेतवाने न वाटणे',
      'दिवसभर थकवा किंवा सुस्ती जाणवणे',
      'चिडचिड, चिंता किंवा नैराश्य'
    ],
    remedies: [
      'झोपण्याची आणि उठण्याची नियमित वेळ पाळा (दिनचर्या).',
      'झोपण्यापूर्वी एक चिमूट जायफळ टाकून कोमट दूध प्या.',
      'तळपायांना कोमट तिळाच्या तेलाने मालिश करा (पादाभ्यंग).',
      'दीर्घ श्वसन (प्राणायाम) किंवा ध्यान करा.',
      'झोपण्याच्या किमान १ तास आधी मोबाईल/टीव्ही बंद करा.'
    ],
    medicines: [
      'मेलाटोनिन सप्लिमेंट्स',
      'आयुर्वेदिक औषधी जसे ब्राह्मी किंवा जटामांसी',
      'कॅमोमाइल हर्बल चहा',
      'डॉक्टरांच्या सल्ल्याने झोपेची औषधे',
      'कॉग्निटिव्ह बिहेव्हियरल थेरपी (CBT-I)'
    ],
    dietPlan: [
      '**झोप आणणारे अन्न:** बदाम, कोमट दूध, केळी, भोपळ्याच्या बिया.',
      '**संध्याकाळची पेये:** कॅमोमाइल चहा किंवा अश्वगंधा दूध.',
      '**टाळा:** रात्री उशिरा चहा, कॉफी आणि जड जेवण.',
      '**मर्यादित करा:** रात्री झोपण्यापूर्वी अति पाणी पिणे टाळा.',
      '**नियमित जेवण:** झोपण्याच्या किमान २-३ तास आधी हलके जेवण करा.'
    ]
  }
];

export const healthIssues = healthIssuesEn;

export const getHealthIssues = (language = 'en') => {
  if (language === 'hi') return healthIssuesHi;
  if (language === 'mr') return healthIssuesMr;
  return healthIssuesEn;
};