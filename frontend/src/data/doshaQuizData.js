// src/data/doshaQuizData.js

export const doshaQuizEn = {
  title: "Discover Your Ayurvedic Dosha",
  description: "Answer these questions based on your natural tendencies, not how you wish to be. Be honest for the most accurate result!",
  questions: [
    {
      id: 1,
      text: "Which best describes your physical build?",
      options: [
        { text: "Slim, light, often underweight", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Medium, athletic, well-proportioned", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Sturdy, heavy, prone to weight gain", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 2,
      text: "How is your energy level generally?",
      options: [
        { text: "Bursts of energy, but tires easily", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "High, intense, and sustained", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Consistent and steady, but can be sluggish", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 3,
      text: "What is your typical appetite like?",
      options: [
        { text: "Variable, sometimes strong, sometimes weak", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Strong, intense, can get 'hangry' if hungry", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Steady, consistent, rarely misses a meal", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 4,
      text: "How do you handle stress?",
      options: [
        { text: "Tend to worry, anxious, can't sit still", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Get irritable, frustrated, intense", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Withdraw, feel heavy, become complacent", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 5,
      text: "Describe your skin and hair:",
      options: [
        { text: "Dry, thin, cool, often rough hair", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Oily, prone to acne, reddish, fine hair", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Thick, oily, cool, abundant hair", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 6,
      text: "How is your sleep pattern?",
      options: [
        { text: "Light, broken, sometimes difficulty falling asleep", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Sound, but can wake up due to heat or intense dreams", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Deep, long, can be hard to wake up", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 7,
      text: "Which weather do you prefer?",
      options: [
        { text: "Warm, humid weather", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "Cool, dry weather", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "Hot, sunny weather", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    }
  ],
  doshaResults: {
    Vata: {
      name: "Vata (वात)",
      description: "Vata individuals are often creative, enthusiastic, and highly energetic. However, they can also be prone to anxiety, dryness, and irregular digestion. They tend to be thin, have dry skin, and light sleep.",
      balanceTips: [
        "Maintain a regular daily routine (Dinacharya).",
        "Eat warm, cooked, nourishing foods with healthy fats.",
        "Stay well-hydrated with warm water and herbal teas.",
        "Practice calming activities like meditation and gentle restorative yoga."
      ],
      dominantColor: "ayuBlue"
    },
    Pitta: {
      name: "Pitta (पित्त)",
      description: "Pitta individuals are typically intelligent, ambitious, and strong-willed, with a fiery nature. They may experience irritability, acidity, and inflammation. They tend to have a medium build, oily skin, and intense focus.",
      balanceTips: [
        "Avoid excessive midday heat and very spicy, fried foods.",
        "Practice cooling, relaxing activities and drink coconut water.",
        "Engage in moderate, non-competitive exercise.",
        "Cultivate patience, compassion, and spend time in nature."
      ],
      dominantColor: "ayuGreen"
    },
    Kapha: {
      name: "Kapha (कफ)",
      description: "Kapha individuals are generally calm, stable, and nurturing, with good stamina. However, they can also be prone to lethargy, weight gain, and congestion. They tend to have a sturdy build, smooth skin, and deep sleep.",
      balanceTips: [
        "Stay physically active and engage in vigorous daily exercise.",
        "Eat light, warm, and spicy foods; minimize heavy dairy and sweets.",
        "Wake up early before sunrise to avoid sluggishness.",
        "Seek stimulating new experiences and avoid sedentary habits."
      ],
      dominantColor: "yellow-500"
    },
    "Dual-Dosha": {
      name: "Dual-Dosha (द्वि-दोष)",
      description: "You show a significant balance or strong presence of two doshas. This often results in a blend of characteristics from both. Understanding both dominant doshas will help you in your journey.",
      balanceTips: [
        "Focus on balancing the most aggravated dosha first according to the season.",
        "Observe how your body and mind respond to different foods and activities.",
        "Seek personalized Ayurvedic lifestyle routines.",
        "Maintain variety in your routine to cater to both constitutional types."
      ],
      dominantColor: "purple-500"
    },
    "Tri-Dosha": {
      name: "Tri-Dosha / Sama Dosha (त्रिदोष समत्व)",
      description: "You exhibit a balanced presence of all three doshas, known as 'Sama Dosha'. This is considered the ideal state in Ayurveda, indicating great inherent balance, resilience, and adaptability.",
      balanceTips: [
        "Continue to live a balanced and mindful lifestyle.",
        "Listen closely to your body's subtle circadian signals.",
        "Maintain seasonal variety in diet, yoga, and dinacharya.",
        "Regularly review your practices for smooth seasonal transitions (Ritucharya)."
      ],
      dominantColor: "gray-500"
    }
  }
};

export const doshaQuizHi = {
  title: "अपने आयुर्वेदिक दोष की खोज करें",
  description: "इन प्रश्नों के उत्तर अपनी स्वाभाविक और जन्मजात प्रवृत्तियों के आधार पर दें, न कि इस आधार पर कि आप कैसा बनना चाहते हैं। सबसे सटीक परिणाम के लिए ईमानदार रहें!",
  questions: [
    {
      id: 1,
      text: "आपके शारीरिक गठन का सबसे अच्छा वर्णन कौन करता है?",
      options: [
        { text: "दुबला, हल्का, अक्सर कम वजन वाला", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "मध्यम, एथलेटिक, सुडौल और संतुलित", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "मजबूत, भारी, आसानी से वजन बढ़ने वाला", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 2,
      text: "आपका ऊर्जा स्तर आमतौर पर कैसा रहता है?",
      options: [
        { text: "ऊर्जा की अचानक लहरें, लेकिन जल्दी थकान होना", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "उच्च, तीव्र और लंबे समय तक लगातार", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "स्थिर और निरंतर, लेकिन कभी-कभी सुस्त", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 3,
      text: "आपकी भूख और पाचन आमतौर पर कैसा होता है?",
      options: [
        { text: "अनियमित, कभी बहुत तेज तो कभी बिल्कुल नहीं", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "तीव्र और मजबूत, भूख लगने पर बेचैनी होना", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "स्थिर और मध्यम, शायद ही कभी भोजन छोड़ते हैं", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 4,
      text: "आप तनाव को कैसे संभालते हैं?",
      options: [
        { text: "जल्दी चिंता होना, घबराहट, शांत न बैठ पाना", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "चिड़चिड़ापन, गुस्सा, अधीरता और आक्रामकता", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "चुप हो जाना, भारीपन महसूस करना, निष्क्रिय होना", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 5,
      text: "आपकी त्वचा और बालों की प्रकृति कैसी है?",
      options: [
        { text: "रूखी, पतली, ठंडी त्वचा और खुरदरे बाल", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "तैलीय, मुंहासों की प्रवृत्ति, लालिमा युक्त त्वचा", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "मोटी, चमकदार, ठंडी, मुलायम त्वचा और घने बाल", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 6,
      text: "आपकी नींद का पैटर्न कैसा है?",
      options: [
        { text: "हल्की, बीच-बीच में टूटने वाली, सोने में कठिनाई", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "मध्यम, लेकिन गर्मी या तीव्र सपनों से जागना", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "गहरी, लंबी, सुबह उठने में भारीपन लगना", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 7,
      text: "आप किस प्रकार का मौसम सबसे अधिक पसंद करते हैं?",
      options: [
        { text: "गर्म और आर्द्र मौसम (ठंड सहन नहीं होती)", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "ठंडा और हवादार मौसम (गर्मी सहन नहीं होती)", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "गर्म और धूपदार सूखा मौसम", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    }
  ],
  doshaResults: {
    Vata: {
      name: "वात (Vata)",
      description: "वात प्रकृति के व्यक्ति रचनात्मक, उत्साही और अत्यधिक ऊर्जावान होते हैं। हालांकि, असंतुलन होने पर वे चिंता, त्वचा में रूखापन और अनियमित पाचन से ग्रस्त हो सकते हैं। वे सामान्यतः पतले होते हैं और उनकी नींद हल्की होती है।",
      balanceTips: [
        "नियमित दैनिक दिनचर्या (दिनचर्या) का कड़ाई से पालन करें।",
        "गर्म, पका हुआ और पौष्टिक भोजन करें जिसमें स्वस्थ तेल और घी शामिल हो।",
        "गुनगुने पानी और हर्बल चाय के साथ हमेशा हाइड्रेटेड रहें।",
        "ध्यान, प्राणायाम और धीमी गति के योगासन जैसी शांत गतिविधियों का अभ्यास करें।"
      ],
      dominantColor: "ayuBlue"
    },
    Pitta: {
      name: "Pitta (पित्त)",
      description: "पित्त प्रकृति के व्यक्ति बुद्धिमान, महत्वाकांक्षी, तेज-तर्रार और दृढ़ इच्छाशक्ति वाले होते हैं। असंतुलन होने पर वे चिड़चिड़ापन, एसिडिटी और सूजन का अनुभव कर सकते हैं। उनका शरीर मध्यम, त्वचा संवेदनशील और ध्यान तीव्र होता है।",
      balanceTips: [
        "अत्यधिक दोपहर की धूप और बहुत तीखे, तले हुए भोजन से बचें।",
        "शीतलता देने वाली गतिविधियां करें और नारियल पानी व ताजे फलों का सेवन करें।",
        "मध्यम और गैर-प्रतिस्पर्धी व्यायाम करें।",
        "धैर्य, करुणा का अभ्यास करें और प्रकृति के बीच समय बिताएं।"
      ],
      dominantColor: "ayuGreen"
    },
    Kapha: {
      name: "Kapha (कफ)",
      description: "कफ प्रकृति के व्यक्ति शांत, स्थिर, स्नेही और अच्छी शारीरिक सहनशक्ति वाले होते हैं। हालांकि, असंतुलन होने पर वे सुस्ती, वजन बढ़ने और कफ जमाव से ग्रस्त हो सकते हैं। उनका शरीर मजबूत, त्वचा मुलायम और नींद गहरी होती है।",
      balanceTips: [
        "सक्रिय रहें और प्रतिदिन सुबह पसीना बहाने वाला तीव्र व्यायाम करें।",
        "हल्का, गर्म और पाचक मसालों से युक्त भोजन करें; भारी मीठे और दुग्ध उत्पादों से बचें।",
        "सूर्योदय से पहले सुबह जल्दी उठें ताकि दिन भर स्फूर्ति बनी रहे।",
        "नई और उत्साहवर्धक गतिविधियों में भाग लें और निष्क्रियता से बचें।"
      ],
      dominantColor: "yellow-500"
    },
    "Dual-Dosha": {
      name: "द्वि-दोष (Dual-Dosha)",
      description: "आप दो दोषों का महत्वपूर्ण और संतुलित प्रभाव प्रदर्शित करते हैं। यह दोनों दोषों के मिले-जुले गुणों का सुंदर सामंजस्य है। दोनों प्रमुख दोषों को समझना आपके स्वास्थ्य संतुलन के लिए आवश्यक है।",
      balanceTips: [
        "मौसम के अनुसार जो दोष अधिक असंतुलित हो, उसे पहले शांत करने पर ध्यान दें।",
        "अवलोकन करें कि विभिन्न खाद्य पदार्थ और गतिविधियां आपके शरीर और मन पर क्या प्रभाव डालती हैं।",
        "व्यक्तिगत आयुर्वेदिक जीवनशैली परामर्श अपनाएं।",
        "दोनों दोषों की जरूरतों को पूरा करने के लिए अपनी दिनचर्या में विविधता बनाए रखें।"
      ],
      dominantColor: "purple-500"
    },
    "Tri-Dosha": {
      name: "त्रिदोष समत्व (Tri-Dosha / Sama Dosha)",
      description: "आप तीनों दोषों की संतुलित उपस्थिति प्रदर्शित करते हैं, जिसे आयुर्वेद में 'सम दोष' कहा जाता है। इसे स्वास्थ्य की आदर्श और दुर्लभ स्थिति माना जाता है, जो उत्तम आंतरिक संतुलन और रोग प्रतिरोधक क्षमता का प्रतीक है।",
      balanceTips: [
        "संतुलित और सचेत जीवनशैली जारी रखें।",
        "अपने शरीर के सूक्ष्म संकेतों और जैविक लय को ध्यान से सुनें।",
        "ऋतुचर्या (मौसम के अनुसार जीवनशैली में परिवर्तन) का पालन करें।",
        "आहार, योग और विश्राम में समरसता बनाए रखें।"
      ],
      dominantColor: "gray-500"
    }
  }
};

export const doshaQuizMr = {
  title: "तुमचा आयुर्वेदिक दोष शोधा",
  description: "या प्रश्नांची उत्तरे तुमच्या मूळ नैसर्गिक प्रवृत्तींनुसार द्या, तुम्हाला जसे बनायचे आहे त्यानुसार नाही. अचूक निकालासाठी प्रामाणिकपणे उत्तरे द्या!",
  questions: [
    {
      id: 1,
      text: "तुमच्या शारीरिक बांधणीचे सर्वात अचूक वर्णन कोणते आहे?",
      options: [
        { text: "बारीक, हलके, सहसा कमी वजन असणारे", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "मध्यम, सुडौल, खेळाडूंसारखे संतुलित", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "मजबूत, जड, सहज वजन वाढणारे", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 2,
      text: "तुमची ऊर्जा पातळी सामान्यतः कशी असते?",
      options: [
        { text: "ऊर्जेचे अचानक उमाळे येतात, पण पटकन थकवा येतो", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "उच्च, तीव्र आणि दीर्घकाळ टिकणारी ऊर्जा", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "स्थिर आणि संथ, पण कधीकधी आळस जाणवतो", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 3,
      text: "तुमची भूक आणि पचन सामान्यतः कसे असते?",
      options: [
        { text: "अनियमित, कधी खूप भूक लागते तर कधी अजिबात नाही", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "तीव्र आणि वेळेवर, भूक लागल्यास अस्वस्थता होते", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "स्थिर आणि मध्यम, सहसा जेवणाची वेळ चुकत नाही", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 4,
      text: "तुम्ही मानसिक ताण कसा हाताळता?",
      options: [
        { text: "लगेच काळजी वाटते, चिंता आणि अस्वस्थता येते", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "चिडचिड, राग, आक्रमकता आणि अधीरता येते", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "शांत बसणे, सुन्न होणे आणि अलिप्त राहणे", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 5,
      text: "तुमची त्वचा आणि केसांचे स्वरूप कसे आहे?",
      options: [
        { text: "कोरडी, पातळ, थंड त्वचा आणि कोरडे केस", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "तेलकट, मुरुमे येणारी, लालसर त्वचा आणि मऊ केस", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "जाड, मऊ, तेलकट, चमकदार त्वचा आणि दाट केस", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 6,
      text: "तुमची झोप कशी असते?",
      options: [
        { text: "हलकी, वारंवार तुटणारी, झोप लागण्यास त्रास", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "मध्यम, पण उष्णतेमुळे किंवा स्वप्नांमुळे जाग येते", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "गाढ, प्रदीर्घ, सकाळी उठायला जड जाते", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    },
    {
      id: 7,
      text: "तुम्हाला कोणते हवामान जास्त आवडते?",
      options: [
        { text: "उबदार आणि दमट हवामान (थंडी अजिबात सहन होत नाही)", doshaImpact: { vata: 3, pitta: 0, kapha: 0 } },
        { text: "थंड आणि कोरडे हवामान (उष्णता सहन होत नाही)", doshaImpact: { vata: 0, pitta: 3, kapha: 0 } },
        { text: "उष्ण आणि सूर्यप्रकाशाचे कोरडे हवामान", doshaImpact: { vata: 0, pitta: 0, kapha: 3 } }
      ]
    }
  ],
  doshaResults: {
    Vata: {
      name: "वात (Vata)",
      description: "वात प्रकृतीचे लोक सर्जनशील, उत्साही आणि अत्यंत उत्साही असतात. तथापि, असंतुलन झाल्यास ते चिंता, कोरडेपणा आणि अनियमित पचनास बळी पडू शकतात. ते सहसा सडपातळ असतात आणि त्यांची झोप हलकी असते.",
      balanceTips: [
        "नियमित दैनिक दिनचर्येचे काटेकोरपणे पालन करा.",
        "उबदार, ताजे शिजवलेले आणि पौष्टिक अन्न खा ज्यात साजूक तूप समाविष्ट असेल.",
        "कोमट पाणी आणि हर्बल चहा पिऊन सतत हायड्रेटेड रहा.",
        "ध्यान, प्राणायाम आणि शांतता देणाऱ्या योगासनांचा सराव करा."
      ],
      dominantColor: "ayuBlue"
    },
    Pitta: {
      name: "Pitta (पित्त)",
      description: "पित्त प्रकृतीचे लोक हुशार, महत्त्वाकांक्षी आणि दृढनिश्चयी असतात. असंतुलन झाल्यास त्यांना चिडचिड, आम्लपित्त (ॲसिडिटी) आणि जळजळ होऊ शकते. त्यांचा बांधा मध्यम आणि एकाग्रता तीव्र असते.",
      balanceTips: [
        "दुपारचे कडक ऊन आणि अति तिखट, मसालेदार, तळलेले अन्न टाळा.",
        "शरीराला थंडावा देणारे पदार्थ (नारळ पाणी, ताक, काकडी) खा.",
        "मध्यम स्वरूपाचा व्यायाम करा, अति ताण घेणे टाळा.",
        "मनात संयम, दयाळूपणा जोपासा आणि निसर्गात वेळ घालवा."
      ],
      dominantColor: "ayuGreen"
    },
    Kapha: {
      name: "Kapha (कफ)",
      description: "कफ प्रकृतीचे लोक शांत, स्थिर, प्रेमळ आणि उत्तम शारीरिक सहनशक्ती असणारे असतात. असंतुलन झाल्यास त्यांना आळस, वजन वाढणे आणि कफाचा त्रास होऊ शकतो. त्यांचा बांधा मजबूत आणि झोप गाढ असते.",
      balanceTips: [
        "दररोज नियमित व्यायाम करून शारीरिक हालचाल वाढवा.",
        "हलके, गरम आणि पाचक मसाले असलेले अन्न खा; गोड आणि जड दुग्धजन्य पदार्थ टाळा.",
        "आळस टाळण्यासाठी सूर्योदयापूर्वी सकाळी लवकर उठा.",
        "नवनवीन आणि उत्साहवर्धक अनुभव घ्या, निष्क्रिय राहणे टाळा."
      ],
      dominantColor: "yellow-500"
    },
    "Dual-Dosha": {
      name: "द्वि-दोष (Dual-Dosha)",
      description: "तुमच्यात दोन दोषांचे महत्त्वपूर्ण आणि संतुलित अस्तित्व दिसून येते. यामुळे दोन्ही दोषांची संमिश्र वैशिष्ट्ये मिळतात. दोन्ही प्रबळ दोषांची काळजी घेणे तुमच्या आरोग्यासाठी अत्यंत गरजेचे आहे.",
      balanceTips: [
        "ऋतूनुसार जो दोष जास्त बिघडलेला असेल तो आधी संतुलित करण्यावर भर द्या.",
        "विविध अन्नपदार्थ आणि व्यायामाचा तुमच्या शरीरावर काय परिणाम होतो याचे निरीक्षण करा.",
        "आयुर्वेदिक वैद्यांचा वैयक्तिक जीवनशैली सल्ला घ्या.",
        "दोन्ही दोषांच्या गरजा पूर्ण करण्यासाठी दैनंदिन दिनक्रमात विविधता ठेवा."
      ],
      dominantColor: "purple-500"
    },
    "Tri-Dosha": {
      name: "त्रिदोष समत्व (Tri-Dosha / Sama Dosha)",
      description: "तुमच्यात तिन्ही दोषांचे समतोल अस्तित्व आहे, ज्याला आयुर्वेदात 'समदोष' म्हटले जाते. ही आरोग्याची सर्वोच्च आदर्श आणि दुर्मिळ स्थिती मानली जाते, जी उत्तम आंतरिक संतुलन आणि रोगप्रतिकारक शक्ती दर्शवते.",
      balanceTips: [
        "संतुलित आणि सजग जीवनशैली पुढे चालू ठेवा.",
        "शरीराच्या नैसर्गिक जैविक संकेतांचे बारकाईने ऐका.",
        "ऋतुचर्येनुसार (हवामानानुसार) आहारात आणि व्यायामात बदल करा.",
        "नियमित योग, ध्यान आणि शांत झोपेची दिनचर्या पाळा."
      ],
      dominantColor: "gray-500"
    }
  }
};

export const getDoshaQuizData = (language = 'en') => {
  if (language === 'hi') return doshaQuizHi;
  if (language === 'mr') return doshaQuizMr;
  return doshaQuizEn;
};
