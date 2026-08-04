/*
const books = [
  
  {
    id: 1,
    title: "मन की लालच",
    category: "PSYCHOLOGY",
    subtitle: "मन की उन इच्छाओं को समझें, जो कभी भरती नहीं।",
    price: "₹199",
    rating: "4.9",
    readers: "450+ Readers",
    cover: "/image /book1.jpg",
    link: "/cloud.html"
  },
  
  {
    id: 2,
    title: "प्रेम यात्रा",
    category: "RELATIONSHIPS",
    subtitle: "जब प्रेम सुकून नहीं, भीतर का दर्द बन जाए।",
    price: "₹199",
    rating: "4.8",
    readers: "380+ Readers",
    cover: "/image /book2.jpg",
    link: "book.html?id=2"
  },
  
  {
    id: 3,
    title: "खुद का निर्माण",
    category: "SELF GROWTH",
    subtitle: "खुद को समझें, फिर खुद को नए सिरे से गढ़ें और बेहतर बनें।",
    price: "₹99",
    rating: "4.5",
    readers: "790+ Readers",
    cover: "/image /book3.jpg",
    link: "book.html?id=3"
  }
  
];
*/




const books = [
    {
      id: 1,
      title: 'मन का लालच',
      category: 'PSYCHOLOGY',
      subtitle: "मन की उन इच्छाओं को समझें, जो कभी भरती नहीं।",
      rating: "4.8", 
      readers: "450+ Readers",
     
      author: 'P SAGAR KUMAR',
      ratingCount: 630, 
      pages: 201, 
      format: 'ebook',
      priceOld: "₹299", 
      priceNow: "₹199",
      price : "₹199",
      language: 'Hindi', 
      fileSize: '6.53 MB',
      description: `क्या आपने कभी गौर किया है कि एक इच्छा पूरी होते ही मन दूसरी इच्छा पैदा कर देता है ? थोड़ा और पैसा, थोड़ा और प्यार, थोड़ी और सफलता— और हम सोचते रहते हैं, “बस यह मिल जाए, फिर सब ठीक होगा।”

लेकिन लालच हमेशा लालच बनकर नहीं आता। कभी वह ज़रूरत लगता है, कभी महत्त्वाकांक्षा, कभी तुलना और कभी खो देने का डर।

“ मन का लालच” मन के इसी अदृश्य खेल को खोलती है। मनोविज्ञान और जीवन से जुड़ी कहानियों के माध्यम से यह किताब दिखाती है कि हमारी इच्छाएँ कब हमारे फैसलों, रिश्तों और शांति पर हावी होने लगती हैं।

इसे पढ़ते हुए शायद आप दूसरों को नहीं, खुद को पहचानने लगें।

क्योंकि असली सवाल यह नहीं कि आपके अंदर लालच है या नहीं। सवाल यह है— आपके कितने फैसले सच में आपके हैं, और कितने उस आवाज़ के जो आज भी कह रही है—“ थोड़ा और।”`,
      cover: 'man-cover.jpg',
      cover3d: 'Man3D.png',
      gallery:[
        'man-page1.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'Man-last.png'
      ],
      preview: [
        'man-page1.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'man-page2.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'man-page1.jpg',
        'man-page2.jpg',
        'man-page4.jpg'
      ],
      
      //yeha aapna razorpay link add krna hai
      razorpayLink: "https://rzp.io/rzp/SyOVF7K",
      
      // yaha aapna image ka link add krna hai
      razorpayPreview: "man-razor-priv.jpg",
      ratingDist: [72,20,5,2,1],
      bestSeller: true,
      //link: "book.html?id=1",
      link: "./cloud.html?id=1"
    },
    {
  id: 2,
  title: 'प्रेम यात्रा',
  author: 'P SAGAR KUMAR',
  category: 'RELATIONSHIP',
  subtitle:'प्रेम, बिछड़ने और खुद तक लौटने की एक भावनात्मक यात्रा।',
  rating: "4.7",
  readers: "270+ Readers",
  ratingCount: 369,
  pages: 140,
  format: 'ebook',
  priceOld: "₹299",
  priceNow: "₹199",
  price: '₹199',
  language: 'Hindi',
  fileSize: '3.90 MB',
  description: `प्रेम यात्रा

कुछ लोग हमारी ज़िंदगी में हमेशा रहने के लिए नहीं आते… वे बस हमें यह सिखाने आते हैं कि किसी को चाहना कितना खूबसूरत और कभी - कभी कितना दर्दनाक हो सकता है।“ प्रेम यात्रा” उसी सफ़र की कहानी है— किसी के संदेश का इंतज़ार, उसकी आवाज़ से मिलने वाला सुकून और धीरे - धीरे किसी एक इंसान का हमारी पूरी दुनिया बन जाना।

लेकिन हर प्रेम वैसा नहीं रहता, जैसा शुरुआत में दिखाई देता है। कभी उम्मीदें बढ़ती हैं, कभी दूरियाँ और कभी हम किसी को खोने के डर में खुद को ही खोने लगते हैं। फिर एक दिन वही इंसान, जिसके बिना एक पल मुश्किल लगता था, सिर्फ यादों में रह जाता है।

और शायद असली“ प्रेम यात्रा” वहीं से शुरू होती है— जहाँ सवाल यह नहीं रहता कि वह हमें छोड़कर क्यों गया, बल्कि यह होता है कि किसी को इतना चाहने के बाद हम खुद के पास वापस कैसे लौटें ?
  
  अगर आपने कभी प्रेम किया है, इंतज़ार किया है या किसी ऐसे इंसान को आज भी याद करते हैं जो अब आपका नहीं है— तो इस किताब के कुछ पन्ने आपको अपनी ही कहानी जैसे लगेंगे।

“ यह कहानी मेरी ही तो है…”

प्रेम · रिश्ते · भावनाएँ · मनोविज्ञान · लगाव · दिल टूटना · अधूरा प्रेम · आत्म-खोज · रिश्तों की समझ · Emotional Healing · Love Psychology · Self Love`,
cover: 'prem-cover.jpg',
cover3d: 'Prem3D.png',
  gallery: [
    'prem-page1.jpg',
    'prem-page4.jpg',
    'prem-page3.jpg',
    'Prem-last.png'
  ],
  preview: [
    'prem-page1.jpg',
    'prem-page4.jpg',
    'prem-page3.jpg',
    'prem-page2.jpg',
  ],
  //yeha aapna razorpay link add krna hai
razorpayLink: "https://rzp.io/rzp/w64FzYHu",
  
  // yaha aapna image ka link add krna hai
  razorpayPreview: "Prem-razor-priv.jpg",
  ratingDist: [72, 20, 5, 2, 1],
  bestSeller: true,
  link: "./cloud.html?id=2"
},
{
  id: 3,
  title: 'खुद का निर्माण',
  author: 'P SAGAR KUMAR',
  category: 'SELF-IMPROVEMENT',
  subtitle: 'जिस इंसान की तलाश है, उसका निर्माण खुद करो।',
  rating: "4.5",
  readers: "540+ Readers",
  ratingCount: 261,
  pages: 135,
  format: 'ebook',
  priceOld: "₹199",
  priceNow: "₹99",
  price: '₹99',
  language: 'Hindi',
  fileSize: '4.06 MB',
  description: `खुद का निर्माण

ज़िंदगी बदलने के लिए हमेशा परिस्थितियों का बदलना ज़रूरी नहीं होता… कई बार शुरुआत खुद के भीतर से करनी पड़ती है। “खुद का निर्माण” उसी सफ़र की किताब है—अपनी कमजोरियों को पहचानने, डर का सामना करने और उन आदतों से बाहर निकलने की, जो हमें वहीं रोककर रखती हैं जहाँ हम नहीं रहना चाहते।

यह किताब आपको परफेक्ट इंसान बनने का सपना नहीं दिखाती, बल्कि उस इंसान को बनाने की बात करती है जो गिरने के बाद खुद को संभालना जानता हो, अपने फैसले खुद ले सके और दूसरों की राय से अपनी कीमत तय न करे। क्योंकि असली बदलाव उस दिन शुरू होता है, जब हम दुनिया को बदलने से पहले खुद पर काम करना शुरू करते हैं।

अगर आपको लगता है कि आप आज जहाँ हैं, उससे कहीं बेहतर बन सकते हैं, तो शायद यह किताब आपको उसी इंसान से मिलाएगी जो हमेशा से आपके भीतर था—क्योंकि आपका सबसे बड़ा निर्माण कोई सपना, पैसा या पहचान नहीं… बल्कि आप खुद हैं।

आत्म-विकास · आत्मविश्वास · अनुशासन · मानसिक मजबूती · अच्छी आदतें · स्वयं की पहचान · व्यक्तिगत विकास`,
  cover: 'Khud-cover.jpg', // main page
  cover3d: 'Khud3D1.jpg', // cloud page
  gallery: [
    'Khud-page1.jpg',
    'Khud-page2.jpg',
    'Khud-page3.jpg',
    'Khud-page4.jpg',
    'Khud-last.png',
  ],
  preview: [
    'Khud-page1.jpg',
    'Khud-page2.jpg',
    'Khud-page3.jpg',
    'Khud-page4.jpg',
    'Khud-page5.jpg'
  ],
  //yeha aapna razorpay link add krna hai
razorpayLink: "https://rzp.io/rzp/0yzVyTvj",
  
  // yaha aapna image ka link add krna hai
  razorpayPreview: "Khud-razor-priv.jpg",
  ratingDist: [72, 20, 5, 2, 1],
  bestSeller: true,
  link: "./cloud.html?id=3"
}]

const BOOKS = books;