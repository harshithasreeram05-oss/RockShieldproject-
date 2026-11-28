import './style.css';

/* =========================================================
   RockShield
   COMPLETE MAIN.JS

   Features:
   - Hero
   - What RockShield Does
   - Place search
   - Real weather data
   - Rainfall
   - Rain probability
   - Rockslide concern estimate
   - Weather explanation
   - Interactive map
   - Read aloud
   - Multilingual UI
   - Report a problem
   - Safety precautions
========================================================= */

const app = document.querySelector('#app');

/* =========================================================
   TRANSLATIONS
========================================================= */

const translations = {

  en: {

    navAbout: "What RockShield Does",
    navLocation: "Check Location",
    navMap: "Map",
    navReport: "Report",
    navSafety: "Precautions",

    heroLabel: "SMART LANDSLIDE & ROCKSLIDE SAFETY",
    heroTitle: "RockShield",
    heroSubtitle: "KNOW THE RISK. STAY SAFE.",
    heroText: "A smart safety platform that helps people understand weather-related rockslide and landslide concerns around a selected location.",

    checkLocation: "CHECK A LOCATION",
    learnMore: "LEARN MORE",
    scroll: "SCROLL TO EXPLORE",

    aboutLabel: "01 — WHY RockShield?",
    aboutTitle: "WHAT RockShield DOES",
    aboutIntro: "RockShield combines location information, weather conditions and safety guidance to help people understand potential rockslide concerns.",

    locationAware: "LOCATION SEARCH",
    locationAwareText: "Enter a specific place instead of relying only on your live location. RockShield finds the place and checks its current weather conditions.",

    riskAwareness: "RISK AWARENESS",
    riskAwarenessText: "Rainfall and precipitation conditions are used to provide a simple awareness level: Safe, Moderate or Risky.",

    communityReporting: "COMMUNITY REPORTING",
    communityReportingText: "Report rockslides, fallen rocks, blocked roads and other dangerous conditions so problems can be documented.",

    locationLabel: "02 — WEATHER & RISK",
    locationTitle: "CHECK A LOCATION",
    locationIntro: "Enter a city, town, village or other place to check its current weather and rainfall-related rockslide concern.",

    locationPlaceholder: "Example: Araku Valley, Andhra Pradesh",

    voiceInput: "Speak place name",
    voiceListening: "Listening...",
    voiceNotSupported: "Voice input is not supported by this browser.",
    voiceNoSpeech: "No speech detected. Please try again.",

    searchButton: "CHECK RISK",
    useLocation: "USE MY LOCATION",
    searching: "Checking location...",
    noLocation: "Enter a location to begin.",
    locationError: "We could not find that place. Try a more specific location.",

    weatherCondition: "WEATHER CONDITION",
    rainfall: "RAINFALL",
    rainProbability: "RAIN PROBABILITY",
    temperature: "TEMPERATURE",

    concern: "ROCKSLIDE CONCERN",
    possibility: "ROCKSLIDE POSSIBILITY",
    advice: "SAFETY ADVICE",
    explanation: "WHY THIS RESULT?",
    readResult: "READ THIS RESULT ALOUD",

    mapTitle: "LOCATION MAP",
    mapIntro: "The selected place is shown on the map below.",

    riskDisclaimer: "RockShield's concern level is an awareness estimate based on available weather and rainfall conditions. It is not an official landslide warning or a guarantee that a rockslide will occur.",

    reportLabel: "04 — COMMUNITY ALERT",
    reportTitle: "REPORT A PROBLEM",
    reportIntro: "Have you seen a rockslide, fallen rocks, blocked road or another dangerous condition? Report it here.",

    problemType: "TYPE OF PROBLEM",
    selectProblem: "Select a problem",
    rockslide: "Rockslide",
    fallenRocks: "Fallen rocks",
    blockedRoad: "Blocked road",
    unstableSlope: "Crack or unstable slope",
    otherHazard: "Other hazard",

    problemLocation: "LOCATION",
    problemLocationPlaceholder: "Enter the location",

    whatSaw: "WHAT DID YOU SEE?",
    descriptionPlaceholder: "Describe the problem...",

    reportLocation: "USE MY LOCATION",
    submitReport: "SUBMIT REPORT",

    reportSuccess: "REPORT RECEIVED",
    reportSaved: "Your report has been recorded locally in this demo.",
    reportFill: "Please complete all fields before submitting.",

    safetyLabel: "05 — STAY SAFE",
    safetyTitle: "ROCKSLIDE PRECAUTIONS",
    safetyIntro: "If you are in an area where rockslides or landslides may occur, follow these basic safety precautions.",

    moveAway: "MOVE AWAY",
    moveAwayText: "Move away from unstable slopes, cliffs and areas where rocks are falling.",

    shelter: "TAKE SHELTER",
    shelterText: "If you cannot safely leave the area, seek suitable shelter and stay away from exposed slopes.",

    doNotApproach: "DO NOT APPROACH",
    doNotApproachText: "Do not approach fresh rockslide debris because additional movement may occur.",

    reportHazard: "REPORT THE HAZARD",
    reportHazardText: "If it is safe to do so, report the hazard and follow instructions from local authorities.",

    safe: "SAFE",
    moderate: "MODERATE",
    risky: "RISKY",

    possible: "POSSIBLE",
    unlikely: "LOWER POSSIBILITY",
    high: "HIGHER POSSIBILITY",

    clear: "Clear",
    partlyCloudy: "Partly cloudy",
    cloudy: "Cloudy",
    fog: "Fog",
    drizzle: "Drizzle",
    rain: "Rain",
    heavyRain: "Heavy rain",
    snow: "Snow",
    storm: "Thunderstorm",
    unknownWeather: "Weather information available",

    footerText: "SMART LANDSLIDE & ROCKSLIDE SAFETY",

    important: "IMPORTANT",
    importantText: "RockShield is an awareness and reporting tool. Always follow official emergency warnings and instructions from local authorities.",
    notificationTitle: "⚠️ RockShield Safety Alert",
    notificationEnabled: "Safety alerts are enabled.",
    notificationUnsupported: "Browser notifications are not supported on this device.",
    notificationBlocked: "Notifications are blocked. Please allow them in your browser settings.",
    notificationTestBody: "You will receive alerts when a higher rockslide concern is detected.",
    notificationHigher: "Higher rockslide concern detected for PLACE. Please stay away from steep or unstable slopes and follow official warnings.",
    notificationModerate: "Moderate rockslide concern detected for PLACE. Stay alert around steep slopes, cliffs and loose rocks."
  },

  hi: {
    

    navAbout: "रॉकसेफ क्या करता है",
    navLocation: "स्थान जाँचें",
    navMap: "मानचित्र",
    navReport: "रिपोर्ट करें",
    navSafety: "सावधानियाँ",

    heroLabel: "स्मार्ट भूस्खलन और चट्टान खिसकने की सुरक्षा",
    heroTitle: "रॉकसेफ",
    heroSubtitle: "जोखिम जानें। सुरक्षित रहें।",
    heroText: "एक स्मार्ट सुरक्षा प्लेटफ़ॉर्म जो चुने गए स्थान पर मौसम से जुड़े भूस्खलन और चट्टान खिसकने के जोखिम को समझने में मदद करता है।",

    checkLocation: "स्थान जाँचें",
    learnMore: "और जानें",
    scroll: "आगे देखें",

    aboutLabel: "01 — रॉकसेफ क्यों?",
    aboutTitle: "रॉकसेफ क्या करता है",
    aboutIntro: "रॉकसेफ स्थान की जानकारी, मौसम की स्थिति और सुरक्षा मार्गदर्शन को जोड़कर संभावित चट्टान खिसकने के खतरे को समझने में मदद करता है।",

    locationAware: "स्थान खोज",
    locationAwareText: "अपना लाइव स्थान इस्तेमाल करने के बजाय कोई विशेष स्थान दर्ज करें। रॉकसेफ उस स्थान का मौसम जाँचता है।",

    riskAwareness: "जोखिम जागरूकता",
    riskAwarenessText: "बारिश और वर्षा की स्थिति के आधार पर एक सरल जागरूकता स्तर दिया जाता है: सुरक्षित, मध्यम या जोखिमपूर्ण।",

    communityReporting: "सामुदायिक रिपोर्टिंग",
    communityReportingText: "चट्टान खिसकने, गिरे हुए पत्थरों, बंद सड़क और अन्य खतरनाक स्थितियों की रिपोर्ट करें।",

    locationLabel: "02 — मौसम और जोखिम",
    locationTitle: "स्थान जाँचें",
    locationIntro: "किसी शहर, गाँव या स्थान का नाम दर्ज करके वर्तमान मौसम और बारिश से जुड़े चट्टान खिसकने के खतरे की जाँच करें.",

    locationPlaceholder: "उदाहरण: अराकू वैली, आंध्र प्रदेश",

    voiceInput: "स्थान का नाम बोलें",
    voiceListening: "सुन रहा है...",
    voiceNotSupported: "इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है।",
    voiceNoSpeech: "आवाज़ नहीं मिली। कृपया फिर से प्रयास करें।",

    searchButton: "जोखिम जाँचें",
    useLocation: "मेरा स्थान इस्तेमाल करें",
    searching: "स्थान जाँचा जा रहा है...",
    noLocation: "शुरू करने के लिए स्थान दर्ज करें।",
    locationError: "यह स्थान नहीं मिला। कृपया अधिक स्पष्ट स्थान दर्ज करें।",

    weatherCondition: "मौसम की स्थिति",
    rainfall: "बारिश",
    rainProbability: "बारिश की संभावना",
    temperature: "तापमान",

    concern: "चट्टान खिसकने की चिंता",
    possibility: "चट्टान खिसकने की संभावना",
    advice: "सुरक्षा सलाह",
    explanation: "यह परिणाम क्यों?",
    readResult: "यह परिणाम सुनें",

    mapTitle: "स्थान का मानचित्र",
    mapIntro: "चुना गया स्थान नीचे मानचित्र पर दिखाया गया है।",

    riskDisclaimer: "रॉकसेफ का स्तर उपलब्ध मौसम और बारिश की स्थिति पर आधारित जागरूकता अनुमान है। यह आधिकारिक भूस्खलन चेतावनी नहीं है।",

    reportLabel: "04 — सामुदायिक चेतावनी",
    reportTitle: "समस्या की रिपोर्ट करें",
    reportIntro: "क्या आपने चट्टान खिसकना, गिरे हुए पत्थर, बंद सड़क या कोई अन्य खतरनाक स्थिति देखी है? यहाँ रिपोर्ट करें।",

    problemType: "समस्या का प्रकार",
    selectProblem: "समस्या चुनें",
    rockslide: "चट्टान खिसकना",
    fallenRocks: "गिरे हुए पत्थर",
    blockedRoad: "बंद सड़क",
    unstableSlope: "दरार या अस्थिर ढलान",
    otherHazard: "अन्य खतरा",

    problemLocation: "स्थान",
    problemLocationPlaceholder: "स्थान दर्ज करें",

    whatSaw: "आपने क्या देखा?",
    descriptionPlaceholder: "समस्या का वर्णन करें...",

    reportLocation: "मेरा स्थान इस्तेमाल करें",
    submitReport: "रिपोर्ट भेजें",

    reportSuccess: "रिपोर्ट प्राप्त हुई",
    reportSaved: "आपकी रिपोर्ट इस डेमो में स्थानीय रूप से दर्ज की गई है।",
    reportFill: "कृपया सभी जानकारी भरें।",

    safetyLabel: "05 — सुरक्षित रहें",
    safetyTitle: "चट्टान खिसकने से बचाव",
    safetyIntro: "यदि आप ऐसे क्षेत्र में हैं जहाँ चट्टान खिसकने या भूस्खलन की संभावना हो सकती है, तो इन सावधानियों का पालन करें।",

    moveAway: "दूर हटें",
    moveAwayText: "अस्थिर ढलानों, चट्टानों और गिरते पत्थरों वाले क्षेत्रों से दूर जाएँ।",

    shelter: "सुरक्षित स्थान लें",
    shelterText: "यदि क्षेत्र से निकलना सुरक्षित नहीं है, तो उचित आश्रय लें और खुली ढलानों से दूर रहें।",

    doNotApproach: "पास न जाएँ",
    doNotApproachText: "ताज़ा चट्टान खिसकने वाले मलबे के पास न जाएँ क्योंकि अतिरिक्त हलचल हो सकती है।",

    reportHazard: "खतरे की रिपोर्ट करें",
    reportHazardText: "यदि सुरक्षित हो, तो खतरे की रिपोर्ट करें और स्थानीय अधिकारियों के निर्देशों का पालन करें।",

    safe: "सुरक्षित",
    moderate: "मध्यम",
    risky: "जोखिमपूर्ण",

    possible: "संभावित",
    unlikely: "कम संभावना",
    high: "अधिक संभावना",

    clear: "साफ",
    partlyCloudy: "आंशिक बादल",
    cloudy: "बादल",
    fog: "कोहरा",
    drizzle: "बूंदाबांदी",
    rain: "बारिश",
    heavyRain: "भारी बारिश",
    snow: "बर्फ",
    storm: "तूफान",
    unknownWeather: "मौसम की जानकारी उपलब्ध",

    footerText: "स्मार्ट भूस्खलन और चट्टान सुरक्षा",

    important: "महत्वपूर्ण",
    importantText: "रॉकसेफ जागरूकता और रिपोर्टिंग का उपकरण है। हमेशा आधिकारिक चेतावनियों और स्थानीय अधिकारियों के निर्देशों का पालन करें।"

  },

  te: {
    notificationTitle: "⚠️ రాక్‌సేఫ్ భద్రతా హెచ్చరిక",
    notificationEnabled: "భద్రతా హెచ్చరికలు ప్రారంభించబడ్డాయి.",
    notificationUnsupported: "ఈ పరికరంలో బ్రౌజర్ నోటిఫికేషన్‌లు అందుబాటులో లేవు.",
    notificationBlocked: "నోటిఫికేషన్‌లు బ్లాక్ చేయబడ్డాయి. మీ బ్రౌజర్ సెట్టింగ్‌లలో వాటిని అనుమతించండి.",
    notificationTestBody: "ఎక్కువ రాక్‌స్లైడ్ ప్రమాదం గుర్తించబడినప్పుడు మీకు అలర్ట్ వస్తుంది.",
    notificationHigher: "PLACE ప్రాంతంలో రాక్‌స్లైడ్ ప్రమాదం ఎక్కువగా ఉన్నట్లు గుర్తించబడింది. నిటారుగా లేదా అస్థిరంగా ఉన్న వాలులకు దూరంగా ఉండండి మరియు అధికారిక హెచ్చరికలను పాటించండి.",
    notificationModerate: "PLACE ప్రాంతంలో మధ్యస్థ రాక్‌స్లైడ్ ప్రమాదం ఉన్నట్లు గుర్తించబడింది. నిటారుగా ఉన్న వాలు, కొండచరియలు మరియు వదులైన రాళ్ల దగ్గర అప్రమత్తంగా ఉండండి.",

    navAbout: "రాక్‌సేఫ్ ఏమి చేస్తుంది",
    navLocation: "ప్రాంతాన్ని తనిఖీ చేయండి",
    navMap: "మ్యాప్",
    navReport: "రిపోర్ట్",
    navSafety: "జాగ్రత్తలు",

    heroLabel: "స్మార్ట్ కొండచరియలు & రాక్‌స్లైడ్ భద్రత",
    heroTitle: "రాక్‌సేఫ్",
    heroSubtitle: "ప్రమాదాన్ని తెలుసుకోండి. సురక్షితంగా ఉండండి.",
    heroText: "ఎంచుకున్న ప్రాంతంలోని వాతావరణ పరిస్థితులు మరియు రాక్‌స్లైడ్ ప్రమాదాన్ని అర్థం చేసుకోవడానికి సహాయపడే స్మార్ట్ సేఫ్టీ ప్లాట్‌ఫామ్.",

    checkLocation: "ప్రాంతాన్ని తనిఖీ చేయండి",
    learnMore: "మరింత తెలుసుకోండి",
    scroll: "ముందుకు చూడండి",

    aboutLabel: "01 — రాక్‌సేఫ్ ఎందుకు?",
    aboutTitle: "రాక్‌సేఫ్ ఏమి చేస్తుంది",
    aboutIntro: "రాక్‌సేఫ్ ప్రాంత సమాచారం, వాతావరణ పరిస్థితులు మరియు భద్రతా సూచనలను కలిపి రాక్‌స్లైడ్ ప్రమాదాన్ని అర్థం చేసుకోవడంలో సహాయపడుతుంది.",

    locationAware: "ప్రాంత శోధన",
    locationAwareText: "మీ లైవ్ లొకేషన్‌పై మాత్రమే ఆధారపడకుండా ఒక నిర్దిష్ట ప్రాంతాన్ని నమోదు చేయండి. రాక్‌సేఫ్ ఆ ప్రాంత వాతావరణాన్ని తనిఖీ చేస్తుంది.",

    riskAwareness: "ప్రమాద అవగాహన",
    riskAwarenessText: "వర్షపాతం మరియు వర్ష సూచన ఆధారంగా సేఫ్, మోడరేట్ లేదా రిస్కీ అనే స్థాయిని చూపిస్తుంది.",

    communityReporting: "కమ్యూనిటీ రిపోర్టింగ్",
    communityReportingText: "రాక్‌స్లైడ్, పడిన రాళ్లు, రోడ్ బ్లాక్ లేదా ఇతర ప్రమాదకర పరిస్థితులను రిపోర్ట్ చేయండి.",

    locationLabel: "02 — వాతావరణం & ప్రమాదం",
    locationTitle: "ప్రాంతాన్ని తనిఖీ చేయండి",
    locationIntro: "ఒక నగరం, గ్రామం లేదా ప్రాంతం పేరు నమోదు చేసి ప్రస్తుత వాతావరణం మరియు వర్షానికి సంబంధించిన రాక్‌స్లైడ్ ప్రమాదాన్ని తనిఖీ చేయండి.",

    locationPlaceholder: "ఉదాహరణ: అరకు వ్యాలీ, ఆంధ్రప్రదేశ్",

    voiceInput: "ప్రాంతం పేరు చెప్పండి",
    voiceListening: "వింటోంది...",
    voiceNotSupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు.",
    voiceNoSpeech: "వాయిస్ గుర్తించబడలేదు. మళ్లీ ప్రయత్నించండి.",

    searchButton: "రిస్క్ తనిఖీ",
    useLocation: "నా లొకేషన్ ఉపయోగించండి",
    searching: "ప్రాంతాన్ని తనిఖీ చేస్తోంది...",
    noLocation: "ప్రారంభించడానికి ఒక ప్రాంతాన్ని నమోదు చేయండి.",
    locationError: "ఆ ప్రాంతం కనుగొనబడలేదు. మరింత స్పష్టమైన పేరును ప్రయత్నించండి.",

    weatherCondition: "వాతావరణ పరిస్థితి",
    rainfall: "వర్షపాతం",
    rainProbability: "వర్షం అవకాశం",
    temperature: "ఉష్ణోగ్రత",

    concern: "రాక్‌స్లైడ్ ఆందోళన",
    possibility: "రాక్‌స్లైడ్ అవకాశం",
    advice: "భద్రతా సలహా",
    explanation: "ఈ ఫలితం ఎందుకు?",
    readResult: "ఈ ఫలితాన్ని వినండి",

    mapTitle: "ప్రాంత మ్యాప్",
    mapIntro: "ఎంచుకున్న ప్రాంతం క్రింది మ్యాప్‌లో చూపబడుతుంది.",

    riskDisclaimer: "రాక్‌సేఫ్ స్థాయి అందుబాటులో ఉన్న వాతావరణం మరియు వర్షపాతం ఆధారంగా రూపొందించిన అవగాహన అంచనా. ఇది అధికారిక భూస్ఖలనం హెచ్చరిక కాదు.",

    reportLabel: "04 — కమ్యూనిటీ అలర్ట్",
    reportTitle: "సమస్యను రిపోర్ట్ చేయండి",
    reportIntro: "రాక్‌స్లైడ్, పడిన రాళ్లు, రోడ్ బ్లాక్ లేదా ఇతర ప్రమాదకర పరిస్థితిని చూశారా? ఇక్కడ రిపోర్ట్ చేయండి.",

    problemType: "సమస్య రకం",
    selectProblem: "సమస్యను ఎంచుకోండి",
    rockslide: "రాక్‌స్లైడ్",
    fallenRocks: "పడిన రాళ్లు",
    blockedRoad: "రోడ్ బ్లాక్",
    unstableSlope: "పగులు లేదా అస్థిరమైన వాలు",
    otherHazard: "ఇతర ప్రమాదం",

    problemLocation: "ప్రాంతం",
    problemLocationPlaceholder: "ప్రాంతాన్ని నమోదు చేయండి",

    whatSaw: "మీరు ఏమి చూశారు?",
    descriptionPlaceholder: "సమస్యను వివరించండి...",

    reportLocation: "నా లొకేషన్ ఉపయోగించండి",
    submitReport: "రిపోర్ట్ పంపండి",

    reportSuccess: "రిపోర్ట్ అందింది",
    reportSaved: "మీ రిపోర్ట్ ఈ డెమోలో స్థానికంగా నమోదు చేయబడింది.",
    reportFill: "దయచేసి అన్ని వివరాలను పూర్తి చేయండి.",

    safetyLabel: "05 — సురక్షితంగా ఉండండి",
    safetyTitle: "రాక్‌స్లైడ్ జాగ్రత్తలు",
    safetyIntro: "రాక్‌స్లైడ్ లేదా ల్యాండ్‌స్లైడ్ ప్రమాదం ఉన్న ప్రాంతంలో ఉంటే ఈ ప్రాథమిక జాగ్రత్తలను పాటించండి.",

    moveAway: "దూరంగా వెళ్లండి",
    moveAwayText: "అస్థిరమైన వాలు, కొండచరియలు మరియు రాళ్లు పడే ప్రాంతాలకు దూరంగా వెళ్లండి.",

    shelter: "సురక్షితమైన ఆశ్రయం పొందండి",
    shelterText: "ప్రాంతం నుండి బయటకు వెళ్లడం సురక్షితం కాకపోతే తగిన ఆశ్రయం పొందండి మరియు బహిర్గతమైన వాలులకు దూరంగా ఉండండి.",

    doNotApproach: "దగ్గరకు వెళ్లవద్దు",
    doNotApproachText: "కొత్తగా జరిగిన రాక్‌స్లైడ్ మట్టిదిబ్బల దగ్గరకు వెళ్లవద్దు, ఎందుకంటే అదనపు కదలిక సంభవించవచ్చు.",

    reportHazard: "ప్రమాదాన్ని రిపోర్ట్ చేయండి",
    reportHazardText: "సురక్షితంగా ఉంటే ప్రమాదాన్ని రిపోర్ట్ చేసి స్థానిక అధికారుల సూచనలను పాటించండి.",

    safe: "సురక్షితం",
    moderate: "మధ్యస్థం",
    risky: "ప్రమాదకరం",

    possible: "అవకాశం ఉంది",
    unlikely: "తక్కువ అవకాశం",
    high: "ఎక్కువ అవకాశం",

    clear: "ఆకాశం నిర్మలంగా ఉంది",
    partlyCloudy: "పాక్షికంగా మేఘావృతం",
    cloudy: "మేఘావృతం",
    fog: "పొగమంచు",
    drizzle: "చినుకులు",
    rain: "వర్షం",
    heavyRain: "భారీ వర్షం",
    snow: "మంచు",
    storm: "ఉరుములతో కూడిన వర్షం",
    unknownWeather: "వాతావరణ సమాచారం అందుబాటులో ఉంది",

    footerText: "స్మార్ట్ ల్యాండ్‌స్లైడ్ & రాక్‌స్లైడ్ భద్రత",

    important: "ముఖ్యమైనది",
    importantText: "రాక్‌సేఫ్ అవగాహన మరియు రిపోర్టింగ్ సాధనం. ఎల్లప్పుడూ అధికారిక అత్యవసర హెచ్చరికలు మరియు స్థానిక అధికారుల సూచనలను పాటించండి."

  }

};


/* =========================================================
   CURRENT LANGUAGE
========================================================= */

let currentLanguage =
  localStorage.getItem('RockShield-language') || 'en';

if (!translations[currentLanguage]) {
  currentLanguage = 'en';
}

const t = key =>
  translations[currentLanguage][key] ||
  translations.en[key] ||
  key;


/* =========================================================
   PAGE
========================================================= */

app.innerHTML = `
<!-- LOGIN PAGE -->
<div id="loginScreen" class="login-screen">

  <div class="lamp-glow"></div>

  <div class="login-lamp">
  <div class="lamp-shade"></div>
  <div class="lamp-light"></div>

  <div class="lamp-stick"></div>
  <div class="lamp-base"></div>
</div>

  <div class="login-card">

    <div class="login-logo">
      <span>◆</span> ROCKSHIELD
    </div>

    <p class="login-tagline">
      KNOW THE RISK. STAY SAFE.
    </p>

    <form id="loginForm">

      <div class="login-field">
        <label for="loginEmail">EMAIL</label>
        <input
          type="email"
          id="loginEmail"
          placeholder="Enter your email"
          required
        />
      </div>

      <div class="login-field">
        <label for="loginPassword">PASSWORD</label>

        <div class="password-wrapper">
          <input
            type="password"
            id="loginPassword"
            placeholder="Enter your password"
            required
          />

          <button
            type="button"
            id="togglePassword"
            class="password-toggle">
            👁
          </button>
        </div>
      </div>

      <div class="login-options">
        <label class="remember-me">
          <input type="checkbox" id="rememberMe">
          <span>Remember me</span>
        </label>

        <a href="#" id="forgotPassword">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        class="login-button">
        LOGIN
      </button>

      <p id="loginMessage" class="login-message"></p>

    </form>

    <p class="signup-text">
      Don't have an account?
      <a href="#" id="signupLink">Create account</a>
    </p>

  </div>

</div>

<header class="navbar">

  <div class="nav-logo">
    <span class="logo-mark">◆</span>
    RockShield
  </div>

  <nav>
    <a href="#about" data-i18n="navAbout"></a>
    <a href="#location" data-i18n="navLocation"></a>
    <a href="#map-section" data-i18n="navMap"></a>
    <a href="#report" data-i18n="navReport"></a>
    <a href="#precautions" data-i18n="navSafety"></a>
  </nav>

  <div class="language-box">
    🌐
    <select id="languageSelect">
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      <option value="te">తెలుగు</option>
    </select>
  </div>

</header>


<!-- HERO -->

<section class="hero">

  <div class="hero-overlay"></div>

  <div class="hero-content">

    <p class="hero-label" data-i18n="heroLabel"></p>

    <h1>ROCK<span>SHIELD</span></h1>

    <h2 data-i18n="heroSubtitle"></h2>

    <p
      class="hero-description"
      data-i18n="heroText">
    </p>

    <div class="hero-buttons">

      <a
        href="#location"
        class="primary-btn"
        data-i18n="checkLocation">
      </a>

      <a
        href="#about"
        class="secondary-btn"
        data-i18n="learnMore">
      </a>

    </div>

  </div>

  <div class="scroll-indicator">
    <span data-i18n="scroll"></span> ↓
  </div>

</section>


<!-- ABOUT -->

<section id="about" class="section about-section">

  <div class="section-heading">

    <p
      class="section-label"
      data-i18n="aboutLabel">
    </p>

    <h2 data-i18n="aboutTitle"></h2>

    <p
      class="section-intro"
      data-i18n="aboutIntro">
    </p>

  </div>


  <div class="about-grid">

    <article class="feature-card">

      <div class="feature-number">01</div>
      <div class="feature-icon">📍</div>

      <h3 data-i18n="locationAware"></h3>

      <p data-i18n="locationAwareText"></p>

      <button
        class="read-btn"
        data-speak-key="locationAwareText">
        🔊 READ ALOUD
      </button>

    </article>


    <article class="feature-card">

      <div class="feature-number">02</div>
      <div class="feature-icon">⚠️</div>

      <h3 data-i18n="riskAwareness"></h3>

      <p data-i18n="riskAwarenessText"></p>

      <button
        class="read-btn"
        data-speak-key="riskAwarenessText">
        🔊 READ ALOUD
      </button>

    </article>


    <article class="feature-card">

      <div class="feature-number">03</div>
      <div class="feature-icon">📢</div>

      <h3 data-i18n="communityReporting"></h3>

      <p data-i18n="communityReportingText"></p>

      <button
        class="read-btn"
        data-speak-key="communityReportingText">
        🔊 READ ALOUD
      </button>

    </article>

  </div>

</section>


<!-- LOCATION / WEATHER -->

<section id="location" class="section location-section">

  <div class="section-heading">

    <p
      class="section-label"
      data-i18n="locationLabel">
    </p>

    <h2 data-i18n="locationTitle"></h2>

    <p
      class="section-intro"
      data-i18n="locationIntro">
    </p>

  </div>


  <div class="location-search-box">

    <div class="search-row">

      <div class="voice-input-wrapper">

        <input
          id="placeInput"
          type="text"
          autocomplete="off"
          data-i18n-placeholder="locationPlaceholder"
        >

        <button
          id="voicePlaceBtn"
          class="voice-btn"
          type="button"
          aria-label="Speak place name"
          title="Speak place name">
          🎤
        </button>

      </div>

      <button
        id="searchBtn"
        class="primary-btn"
        data-i18n="searchButton">
      </button>

    </div>


    <button
      id="liveLocationBtn"
      class="secondary-btn location-shortcut"
      data-i18n="useLocation">
    </button>


    <div
      id="locationStatus"
      class="location-status"
      data-i18n="noLocation">
    </div>

  </div>
  </div>

  <!-- RESULT -->

  <div
    id="riskResult"
    class="risk-result hidden">

    <div class="result-header">

      <div>

        <p class="result-small">
          RockShield REPORT
        </p>

        <h3 id="resultPlace"></h3>

      </div>

      <div
        id="riskBadge"
        class="risk-badge">
      </div>

    </div>


    <div class="weather-grid">

      <div class="weather-card">

        <span class="weather-icon">🌤️</span>

        <small data-i18n="weatherCondition"></small>

        <strong id="weatherCondition"></strong>

      </div>


      <div class="weather-card">

        <span class="weather-icon">🌧️</span>

        <small data-i18n="rainfall"></small>

        <strong id="rainfall"></strong>

      </div>


      <div class="weather-card">

        <span class="weather-icon">☔</span>

        <small data-i18n="rainProbability"></small>

        <strong id="rainProbability"></strong>

      </div>


      <div class="weather-card">

        <span class="weather-icon">🌡️</span>

        <small data-i18n="temperature"></small>

        <strong id="temperature"></strong>

      </div>

    </div>


    <div class="risk-panel">

      <div>

        <span
          class="risk-panel-label"
          data-i18n="concern">
        </span>

        <h3 id="riskLevel"></h3>

      </div>

      <div class="risk-symbol" id="riskSymbol">
        ⚠
      </div>

    </div>


    <div class="result-explanation">

      <h4 data-i18n="possibility"></h4>

      <p id="possibilityText"></p>

    </div>


    <div class="result-explanation">

      <h4 data-i18n="explanation"></h4>

      <p id="explanationText"></p>

    </div>


    <div class="result-explanation advice-box">

      <h4 data-i18n="advice"></h4>

      <p id="adviceText"></p>

    </div>


    <button
      id="readResultBtn"
      class="read-result-btn"
      data-i18n="readResult">
    </button>


    <p
      class="risk-disclaimer"
      data-i18n="riskDisclaimer">
    </p>

  </div>
  </section>


<!-- LOCATION / WEATHER -->

<section id="location" class="section location-section">

  <!-- location search -->

  <!-- risk result -->

</section>


<!-- SAFETY ALERTS -->

<section id="safety-alerts" class="section safety-alerts-section">

  <div class="section-heading">
    <p class="section-label">03 — SAFETY ALERTS</p>

    <h2>SAFETY ALERTS</h2>

    <p class="section-intro">
      Get an alert when the selected location reaches a higher
      rockslide concern level.
    </p>
  </div>

  <div class="notification-box">

    <button
      id="enableNotificationsBtn"
      class="secondary-btn"
      type="button">
      🔔 ENABLE SAFETY ALERTS
    </button>

    <p id="notificationStatus">
      Get browser alerts when RockShield detects a higher
      weather-related rockslide concern.
    </p>

  </div>

</section>


<!-- MAP -->

<section id="map-section" class="section map-section">

<!-- MAP -->
<section id="map-section" class="section map-section">

<!-- MAP -->

<section id="map-section" class="section map-section">

  <div class="section-heading">

    <p class="section-label">03 — MAP</p>

    <h2 data-i18n="mapTitle"></h2>

    <p
      class="section-intro"
      data-i18n="mapIntro">
    </p>

  </div>


  <div class="map-wrapper">

    <iframe
      id="mapFrame"
      title="RockShield Map"
      loading="lazy"
      src="https://www.openstreetmap.org/export/embed.html?bbox=77.3%2C12.8%2C77.8%2C13.2&layer=mapnik">
    </iframe>

  </div>

</section>


<!-- REPORT -->

<section id="report" class="section report-section">

  <div class="section-heading">

    <p
      class="section-label"
      data-i18n="reportLabel">
    </p>

    <h2 data-i18n="reportTitle"></h2>

    <p
      class="section-intro"
      data-i18n="reportIntro">
    </p>

  </div>


  <div class="report-container">

    <form id="reportForm">

      <div class="form-group">

        <label
          for="problemType"
          data-i18n="problemType">
        </label>

        <select id="problemType" required>

          <option
            value=""
            data-i18n="selectProblem">
          </option>

          <option
            value="Rockslide"
            data-i18n="rockslide">
          </option>

          <option
            value="Fallen rocks"
            data-i18n="fallenRocks">
          </option>

          <option
            value="Blocked road"
            data-i18n="blockedRoad">
          </option>

          <option
            value="Crack or unstable slope"
            data-i18n="unstableSlope">
          </option>

          <option
            value="Other hazard"
            data-i18n="otherHazard">
          </option>

        </select>

      </div>


      <div class="form-group">

        <label
          for="reportLocation"
          data-i18n="problemLocation">
        </label>

        <input
          id="reportLocation"
          type="text"
          data-i18n-placeholder="problemLocationPlaceholder"
          required
        >

      </div>


      <div class="form-group">

        <label
          for="description"
          data-i18n="whatSaw">
        </label>

        <textarea
          id="description"
          rows="5"
          data-i18n-placeholder="descriptionPlaceholder"
          required>
        </textarea>

      </div>


      <button
        type="button"
        id="reportLocationBtn"
        class="secondary-btn"
        data-i18n="reportLocation">
      </button>


      <button
        type="submit"
        class="primary-btn submit-btn"
        data-i18n="submitReport">
      </button>

    </form>


    <div
      id="reportMessage"
      class="report-message">
    </div>

  </div>

</section>


<!-- PRECAUTIONS -->

<section
  id="precautions"
  class="section precautions-section">

  <div class="section-heading">

    <p
      class="section-label"
      data-i18n="safetyLabel">
    </p>

    <h2 data-i18n="safetyTitle"></h2>

    <p
      class="section-intro"
      data-i18n="safetyIntro">
    </p>

  </div>


  <div class="precaution-grid">


    <article class="precaution-card">

      <div class="precaution-icon">🚨</div>

      <h3 data-i18n="moveAway"></h3>

      <p data-i18n="moveAwayText"></p>

      <button
        class="read-btn"
        data-speak-key="moveAwayText">
        🔊 READ ALOUD
      </button>

    </article>


    <article class="precaution-card">

      <div class="precaution-icon">🏠</div>

      <h3 data-i18n="shelter"></h3>

      <p data-i18n="shelterText"></p>

      <button
        class="read-btn"
        data-speak-key="shelterText">
        🔊 READ ALOUD
      </button>

    </article>


    <article class="precaution-card">

      <div class="precaution-icon">🚫</div>

      <h3 data-i18n="doNotApproach"></h3>

      <p data-i18n="doNotApproachText"></p>

      <button
        class="read-btn"
        data-speak-key="doNotApproachText">
        🔊 READ ALOUD
      </button>

    </article>


    <article class="precaution-card">

      <div class="precaution-icon">📱</div>

      <h3 data-i18n="reportHazard"></h3>

      <p data-i18n="reportHazardText"></p>

      <button
        class="read-btn"
        data-speak-key="reportHazardText">
        🔊 READ ALOUD
      </button>

    </article>

  </div>


  <div class="emergency-note">

    <strong data-i18n="important"></strong>

    <p data-i18n="importantText"></p>

  </div>

</section>


<footer>

  <div class="footer-logo">
    ◆ RockShield
  </div>

  <p data-i18n="footerText"></p>

  <p class="copyright">
    © 2026 RockShield
  </p>

</footer>

`;


/* =========================================================
   LANGUAGE SYSTEM
========================================================= */

const languageSelect =
  document.querySelector('#languageSelect');

languageSelect.value = currentLanguage;


function updateLanguage() {

  const language =
    translations[currentLanguage];

  document
    .querySelectorAll('[data-i18n]')
    .forEach(element => {

      const key =
        element.dataset.i18n;

      if (language[key]) {

        element.textContent =
          language[key];

      }

    });


  document
    .querySelectorAll('[data-i18n-placeholder]')
    .forEach(element => {

      const key =
        element.dataset.i18nPlaceholder;

      if (language[key]) {

        element.placeholder =
          language[key];

      }

    });


  const selectedPlace =
    document.querySelector('#resultPlace');

  if (
    selectedPlace &&
    selectedPlace.dataset.rawPlace
  ) {

    selectedPlace.textContent =
      selectedPlace.dataset.rawPlace;

  }


  if (window.lastRiskData) {

    renderRiskResult(
      window.lastRiskData
    );

  }

}


languageSelect.addEventListener('change', () => {

  currentLanguage =
    languageSelect.value;

  localStorage.setItem(
    'RockShield-language',
    currentLanguage
  );

  updateLanguage();

});


/* =========================================================
   WEATHER CODE
========================================================= */

function getWeatherDescription(code) {

  if (code === 0) return t('clear');

  if ([1, 2].includes(code)) {
    return t('partlyCloudy');
  }

  if (code === 3) {
    return t('cloudy');
  }

  if ([45, 48].includes(code)) {
    return t('fog');
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return t('drizzle');
  }

  if ([61, 63, 65, 66, 67, 80, 81].includes(code)) {
    return t('rain');
  }

  if (code === 82) {
    return t('heavyRain');
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return t('snow');
  }

  if ([95, 96, 99].includes(code)) {
    return t('storm');
  }

  return t('unknownWeather');

}


/* =========================================================
   RISK CALCULATION

   This is an awareness estimate.

   It does NOT claim to predict a landslide.

   Rainfall intensity + precipitation probability +
   recent/daily precipitation are used to create
   a simple three-level awareness indicator.
========================================================= */

function calculateRisk(weather) {

  const currentRain =
    Number(weather.current?.rain || 0);

  const currentPrecip =
    Number(weather.current?.precipitation || 0);

  const currentProbability =
    Number(
      weather.hourly?.precipitation_probability?.[0] || 0
    );

  const dailyRain =
    Number(
      weather.daily?.rain_sum?.[0] || 0
    );

  const dailyPrecip =
    Number(
      weather.daily?.precipitation_sum?.[0] || 0
    );

  const tomorrowRain =
    Number(
      weather.daily?.rain_sum?.[1] || 0
    );

  const nextDayRain =
    Number(
      weather.daily?.rain_sum?.[2] || 0
    );


  const threeDayRain =
    dailyRain +
    tomorrowRain +
    nextDayRain;


  let score = 0;


  /*
    Current rainfall.
  */

  if (currentRain >= 10) {

    score += 3;

  } else if (currentRain >= 5) {

    score += 2;

  } else if (currentRain > 0) {

    score += 1;

  }


  /*
    Today's total rainfall.
  */

  if (dailyRain >= 50) {

    score += 4;

  } else if (dailyRain >= 25) {

    score += 3;

  } else if (dailyRain >= 10) {

    score += 2;

  } else if (dailyRain > 0) {

    score += 1;

  }


  /*
    Rain probability.
  */

  if (currentProbability >= 80) {

    score += 2;

  } else if (currentProbability >= 60) {

    score += 1;

  }


  /*
    Multi-day wetness.
  */

  if (threeDayRain >= 100) {

    score += 3;

  } else if (threeDayRain >= 60) {

    score += 2;

  } else if (threeDayRain >= 30) {

    score += 1;

  }


  /*
    Result.
  */

  if (score >= 7) {

    return {
      level: 'risky',
      symbol: '🔴'
    };

  }

  if (score >= 3) {

    return {
      level: 'moderate',
      symbol: '🟠'
    };

  }

  return {
    level: 'safe',
    symbol: '🟢'
  };

}


/* =========================================================
   RISK TEXT
========================================================= */

function getRiskText(risk, weather) {

  const dailyRain =
    Number(weather.daily?.rain_sum?.[0] || 0);

  const probability =
    Number(
      weather.hourly?.precipitation_probability?.[0] || 0
    );


  if (risk.level === 'risky') {

    return {

      possibility:
        currentLanguage === 'en'
          ? "Higher possibility of rainfall-related slope instability. Extra caution is recommended, especially around steep or already unstable slopes."

          : currentLanguage === 'hi'
            ? "बारिश से जुड़ी ढलान की अस्थिरता की संभावना अधिक हो सकती है। खड़ी या पहले से अस्थिर ढलानों के पास विशेष सावधानी रखें।"

            : "వర్షం కారణంగా వాలులు అస్థిరంగా మారే అవకాశం ఎక్కువగా ఉంది. ముఖ్యంగా నిటారుగా లేదా ఇప్పటికే అస్థిరంగా ఉన్న వాలుల దగ్గర జాగ్రత్తగా ఉండండి.",


      explanation:
        currentLanguage === 'en'
          ? `The available weather data shows approximately ${dailyRain.toFixed(1)} mm of rain today with a precipitation probability of ${probability}%. Persistent or heavy rainfall can increase concern in vulnerable slopes.`

          : currentLanguage === 'hi'
            ? `आज उपलब्ध मौसम जानकारी में लगभग ${dailyRain.toFixed(1)} मिमी बारिश और ${probability}% वर्षा संभावना दिखाई दे रही है। लगातार या भारी बारिश संवेदनशील ढलानों में चिंता बढ़ा सकती है।`

            : `అందుబాటులో ఉన్న వాతావరణ సమాచారం ప్రకారం ఈరోజు సుమారు ${dailyRain.toFixed(1)} మిమీ వర్షం మరియు ${probability}% వర్షం అవకాశం ఉంది. నిరంతర లేదా భారీ వర్షం సున్నితమైన వాలుల్లో ప్రమాదాన్ని పెంచవచ్చు.`,


      advice:
        currentLanguage === 'en'
          ? "Avoid exposed steep slopes and rock faces. Follow official warnings if they are issued."

          : currentLanguage === 'hi'
            ? "खुली खड़ी ढलानों और चट्टानी क्षेत्रों से बचें। आधिकारिक चेतावनी जारी होने पर उसका पालन करें।"

            : "బయట ఉన్న నిటారైన వాలు మరియు రాతి ప్రాంతాలకు దూరంగా ఉండండి. అధికారిక హెచ్చరికలు వస్తే వాటిని పాటించండి."

    };

  }


  if (risk.level === 'moderate') {

    return {

      possibility:
        currentLanguage === 'en'
          ? "A rockslide cannot be ruled out in vulnerable terrain, particularly if rain becomes heavy or continues for a long period."

          : currentLanguage === 'hi'
            ? "संवेदनशील इलाके में चट्टान खिसकने की संभावना को पूरी तरह नकारा नहीं जा सकता, खासकर यदि बारिश तेज या लगातार होती रहे।"

            : "సున్నితమైన భూభాగంలో రాక్‌స్లైడ్ అవకాశాన్ని పూర్తిగా తిరస్కరించలేము, ముఖ్యంగా వర్షం ఎక్కువగా లేదా ఎక్కువసేపు కొనసాగితే.",


      explanation:
        currentLanguage === 'en'
          ? `The weather data indicates approximately ${dailyRain.toFixed(1)} mm of rain today with a ${probability}% precipitation probability. These conditions warrant awareness around unstable slopes.`

          : currentLanguage === 'hi'
            ? `मौसम जानकारी के अनुसार आज लगभग ${dailyRain.toFixed(1)} मिमी बारिश और ${probability}% वर्षा संभावना है। ऐसी स्थिति में अस्थिर ढलानों के आसपास सावधानी रखना उचित है।`

            : `వాతావరణ సమాచారం ప్రకారం ఈరోజు సుమారు ${dailyRain.toFixed(1)} మిమీ వర్షం మరియు ${probability}% వర్షం అవకాశం ఉంది. అస్థిరమైన వాలుల దగ్గర జాగ్రత్తగా ఉండటం మంచిది.`,


      advice:
        currentLanguage === 'en'
          ? "Stay alert around steep slopes, cliffs and loose rocks, especially during or after heavy rain."

          : currentLanguage === 'hi'
            ? "खड़ी ढलानों, चट्टानों और ढीले पत्थरों के आसपास सतर्क रहें, विशेषकर भारी बारिश के दौरान या बाद में।"

            : "నిటారుగా ఉన్న వాలు, కొండచరియలు మరియు వదులైన రాళ్ల దగ్గర అప్రమత్తంగా ఉండండి, ముఖ్యంగా భారీ వర్షం సమయంలో లేదా తర్వాత."

    };

  }


  return {

    possibility:
      currentLanguage === 'en'
        ? "Current rainfall conditions indicate a lower weather-related concern. However, naturally unstable slopes can still be dangerous."

        : currentLanguage === 'hi'
          ? "वर्तमान बारिश की स्थिति मौसम से जुड़े कम खतरे का संकेत देती है। फिर भी प्राकृतिक रूप से अस्थिर ढलान खतरनाक हो सकते हैं।"

          : "ప్రస్తుత వర్ష పరిస్థితులు వాతావరణం కారణంగా తక్కువ ఆందోళనను సూచిస్తున్నాయి. అయినప్పటికీ సహజంగా అస్థిరంగా ఉన్న వాలు ప్రమాదకరంగా ఉండవచ్చు.",


    explanation:
      currentLanguage === 'en'
        ? `The weather data indicates approximately ${dailyRain.toFixed(1)} mm of rain today with a ${probability}% precipitation probability.`

        : currentLanguage === 'hi'
          ? `मौसम जानकारी के अनुसार आज लगभग ${dailyRain.toFixed(1)} मिमी बारिश और ${probability}% वर्षा संभावना है।`

          : `వాతావరణ సమాచారం ప్రకారం ఈరోజు సుమారు ${dailyRain.toFixed(1)} మిమీ వర్షం మరియు ${probability}% వర్షం అవకాశం ఉంది.`,


    advice:
      currentLanguage === 'en'
        ? "Normal awareness is recommended. Stay alert if weather conditions change suddenly."

        : currentLanguage === 'hi'
          ? "सामान्य सावधानी रखें। मौसम अचानक बदलने पर सतर्क रहें।"

          : "సాధారణ జాగ్రత్తలు పాటించండి. వాతావరణ పరిస్థితులు అకస్మాత్తుగా మారితే అప్రమత్తంగా ఉండండి."

  };

}


/* =========================================================
   PLACE SEARCH
========================================================= */

const placeInput =
  document.querySelector('#placeInput');

const searchBtn =
  document.querySelector('#searchBtn');

const locationStatus =
  document.querySelector('#locationStatus');


async function searchPlace(placeName) {

   const query = placeName
  .trim()
  .replace(/[.,!?;:]+$/, '')
  .trim();

  if (!query) {

    locationStatus.textContent =
      t('noLocation');

    return;

  }


  locationStatus.textContent =
    t('searching');

  searchBtn.disabled = true;


  try {

    const url =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=${currentLanguage}&format=json`;

    const response =
      await fetch(url);


    if (!response.ok) {
      throw new Error('Geocoding failed');
    }


    const data =
      await response.json();


    if (!data.results || !data.results.length) {

      locationStatus.textContent =
        t('locationError');

      searchBtn.disabled = false;

      return;

    }


    const place =
      data.results[0];


    await getWeather(place);


  } catch (error) {

    console.error(error);

    locationStatus.textContent =
      t('locationError');

  }


  searchBtn.disabled = false;

}


/* =========================================================
   WEATHER
========================================================= */

async function getWeather(place) {

  try {

    const latitude =
      place.latitude;

    const longitude =
      place.longitude;


    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,weather_code,wind_speed_10m` +
      `&hourly=precipitation_probability,rain,precipitation` +
      `&daily=rain_sum,precipitation_sum,precipitation_probability_max,weather_code,temperature_2m_max` +
      `&forecast_days=3` +
      `&timezone=auto`;


    const response =
      await fetch(weatherUrl);


    if (!response.ok) {
      throw new Error('Weather request failed');
    }


    const weather =
      await response.json();


    const risk =
      calculateRisk(weather);


    window.lastRiskData = {
      place,
      weather,
      risk
    };


    renderRiskResult(
      window.lastRiskData
    );


    updateMap(
      latitude,
      longitude,
      place.name
    );


    locationStatus.textContent =
      `${place.name}, ${place.admin1 || place.country || ''}`;


    document
      .querySelector('#riskResult')
      .classList.remove('hidden');


    document
      .querySelector('#riskResult')
      .scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });


  } catch (error) {

    console.error(error);

    locationStatus.textContent =
      'Weather information could not be loaded. Please try again.';

  }

}


/* =========================================================
   RENDER RESULT
========================================================= */

function renderRiskResult(data) {

  if (!data) return;


  const {
    place,
    weather,
    risk
  } = data;


  const resultPlace =
    document.querySelector('#resultPlace');


  resultPlace.dataset.rawPlace =
    `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}`;


  resultPlace.textContent =
    resultPlace.dataset.rawPlace;


  document.querySelector('#weatherCondition')
    .textContent =
      getWeatherDescription(
        weather.current.weather_code
      );


  document.querySelector('#rainfall')
    .textContent =
      `${Number(weather.daily.rain_sum[0] || 0).toFixed(1)} mm`;


  document.querySelector('#rainProbability')
    .textContent =
      `${Number(weather.daily.precipitation_probability_max[0] || 0)}%`;


  document.querySelector('#temperature')
    .textContent =
      `${Number(weather.current.temperature_2m).toFixed(1)} °C`;


  const riskText =
    getRiskText(
      risk,
      weather
    );


  document.querySelector('#riskLevel')
    .textContent =
      t(risk.level);


  document.querySelector('#riskBadge')
    .textContent =
      t(risk.level);


  document.querySelector('#riskSymbol')
    .textContent =
      risk.symbol;


  document.querySelector('#possibilityText')
    .textContent =
      riskText.possibility;


  document.querySelector('#explanationText')
    .textContent =
      riskText.explanation;


  document.querySelector('#adviceText')
    .textContent =
      riskText.advice;


  const riskPanel =
    document.querySelector('.risk-panel');


  riskPanel.classList.remove(
    'safe',
    'moderate',
    'risky'
  );


  riskPanel.classList.add(
    risk.level
  );

}


/* =========================================================
   SEARCH BUTTON
========================================================= */

searchBtn.addEventListener(
  'click',
  () => {

    searchPlace(
      placeInput.value
    );

  }
);


placeInput.addEventListener(
  'keydown',
  event => {

    if (event.key === 'Enter') {

      event.preventDefault();

      searchPlace(
        placeInput.value
      );

    }

  }
);


/* =========================================================
   LIVE LOCATION SHORTCUT

   This does NOT display coordinates.

   It simply uses the user's location to find
   the nearest weather point and then displays
   weather/risk information.
========================================================= */

document
  .querySelector('#liveLocationBtn')
  .addEventListener('click', () => {

    if (!navigator.geolocation) {

      locationStatus.textContent =
        'Location access is not supported by this browser.';

      return;

    }


    locationStatus.textContent =
      t('searching');


    navigator.geolocation.getCurrentPosition(

      async position => {

        const latitude =
          position.coords.latitude;

        const longitude =
          position.coords.longitude;


        try {

          const reverseUrl =
            `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&count=1&language=${currentLanguage}&format=json`;


          const response =
            await fetch(reverseUrl);


          if (!response.ok) {
            throw new Error();
          }


          const data =
            await response.json();


          if (
            data.results &&
            data.results.length
          ) {

            const place =
              data.results[0];


            placeInput.value =
              `${place.name}, ${place.admin1 || place.country || ''}`;


            await getWeather(place);


          } else {

            locationStatus.textContent =
              'Location found, but the place name could not be determined.';

          }


        } catch {

          locationStatus.textContent =
            'Could not determine the place name.';

        }

      },


      () => {

        locationStatus.textContent =
          'Location permission was not granted.';

      },


      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }

    );

  });


/* =========================================================
   MAP
========================================================= */

function updateMap(
  latitude,
  longitude,
  placeName
) {

  const offset = 0.06;


  const bbox =
    `${longitude - offset}%2C${latitude - offset}%2C${longitude + offset}%2C${latitude + offset}`;


  const mapFrame =
    document.querySelector('#mapFrame');


  mapFrame.src =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;


  mapFrame.title =
    `Map showing ${placeName}`;

}


/* =========================================================
   READ ALOUD
========================================================= */

function speak(text) {

  if (!('speechSynthesis' in window)) {

    alert(
      'Read aloud is not supported by this browser.'
    );

    return;

  }


  window.speechSynthesis.cancel();


  const utterance =
    new SpeechSynthesisUtterance(text);


  utterance.rate = 0.88;
  utterance.pitch = 1;
  utterance.volume = 1;


  const languageMap = {

    en: 'en-IN',
    hi: 'hi-IN',
    te: 'te-IN'

  };


  utterance.lang =
    languageMap[currentLanguage] ||
    'en-IN';


  window.speechSynthesis.speak(
    utterance
  );

}


/* =========================================================
   SECTION READ ALOUD
========================================================= */

function setupReadButtons() {

  document
    .querySelectorAll('[data-speak-key]')
    .forEach(button => {

      button.addEventListener(
        'click',
        () => {

          const key =
            button.dataset.speakKey;

          speak(
            t(key)
          );

        }
      );

    });

}


setupReadButtons();


/* =========================================================
   READ WEATHER RESULT
========================================================= */

document
  .querySelector('#readResultBtn')
  .addEventListener('click', () => {

    if (!window.lastRiskData) {

      speak(
        t('noLocation')
      );

      return;

    }


    const {
      place,
      weather,
      risk
    } =
      window.lastRiskData;


    const riskText =
      getRiskText(
        risk,
        weather
      );


    const resultText =
      `${place.name}. ` +
      `${t('weatherCondition')}: ` +
      `${getWeatherDescription(weather.current.weather_code)}. ` +
      `${t('rainfall')}: ` +
      `${Number(weather.daily.rain_sum[0] || 0).toFixed(1)} millimetres. ` +
      `${t('rainProbability')}: ` +
      `${Number(weather.daily.precipitation_probability_max[0] || 0)} percent. ` +
      `${t('temperature')}: ` +
      `${Number(weather.current.temperature_2m).toFixed(1)} degrees Celsius. ` +
      `${t('concern')}: ` +
      `${t(risk.level)}. ` +
      `${riskText.possibility} ` +
      `${riskText.explanation} ` +
      `${t('advice')}: ` +
      `${riskText.advice}`;


    speak(resultText);

  });


/* =========================================================
   REPORT LOCATION
========================================================= */

document
  .querySelector('#reportLocationBtn')
  .addEventListener('click', () => {

    if (!navigator.geolocation) {

      alert(
        'Location access is not supported.'
      );

      return;

    }


    navigator.geolocation.getCurrentPosition(

      async position => {

        try {

          const url =
            `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&count=1&language=${currentLanguage}&format=json`;


          const response =
            await fetch(url);


          const data =
            await response.json();


          if (
            data.results &&
            data.results.length
          ) {

            const place =
              data.results[0];


            document
              .querySelector('#reportLocation')
              .value =
                `${place.name}, ${place.admin1 || place.country || ''}`;

          }

        } catch {

          document
            .querySelector('#reportLocation')
            .value =
              'Current location';

        }

      },


      () => {

        alert(
          'Please allow location access to use this feature.'
        );

      }

    );

  });


/* =========================================================
   REPORT FORM
========================================================= */

document
  .querySelector('#reportForm')
  .addEventListener(
    'submit',
    event => {

      event.preventDefault();


      const type =
        document.querySelector('#problemType').value;


      const location =
        document.querySelector('#reportLocation').value;


      const description =
        document.querySelector('#description').value;


      const message =
        document.querySelector('#reportMessage');


      if (
        !type ||
        !location ||
        !description.trim()
      ) {

        message.className =
          'report-message error';


        message.textContent =
          t('reportFill');


        return;

      }


      message.className =
        'report-message success';


      message.innerHTML = `

        <strong>
          ✓ ${t('reportSuccess')}
        </strong>

        <p>
          ${t('reportSaved')}
        </p>

      `;


      document
        .querySelector('#reportForm')
        .reset();

    }
  );


/* =========================================================
   INITIAL LANGUAGE
========================================================= */

updateLanguage();


/* =========================================================
   VOICE INPUT FOR PLACE SEARCH
========================================================= */

const voicePlaceBtn =
  document.querySelector('#voicePlaceBtn');


let recognition = null;

let isListening = false;


/*
  Browser speech-recognition support.
*/

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;


if (SpeechRecognition) {

  recognition =
    new SpeechRecognition();


  recognition.continuous = false;

  recognition.interimResults = false;


  /*
    Match RockShield's current language.
  */

  const speechLanguageMap = {

    en: 'en-IN',
    hi: 'hi-IN',
    te: 'te-IN'

  };


  recognition.onstart = () => {

    isListening = true;

    voicePlaceBtn.classList.add(
      'listening'
    );

    voicePlaceBtn.textContent = '🔴';

    voicePlaceBtn.title =
      t('voiceListening');

    locationStatus.textContent =
      t('voiceListening');

  };


  recognition.onresult = event => {

    const transcript =
  event.results[0][0].transcript
    .trim()
    .replace(/[.,!?;:]+$/g, '');

if (transcript) {
  placeInput.value =
    transcript;

  locationStatus.textContent =
    transcript;

  searchPlace(transcript);
}
    

     else {

      locationStatus.textContent =
        t('voiceNoSpeech');

    }

  };


  recognition.onerror = event => {

    console.error(
      'Voice input error:',
      event.error
    );


    if (event.error === 'not-allowed') {

      locationStatus.textContent =
        'Please allow microphone access to use voice input.';

    } else if (event.error === 'no-speech') {

      locationStatus.textContent =
        t('voiceNoSpeech');

    } else {

      locationStatus.textContent =
        'Voice input could not be completed. Please try again.';

    }

  };


  recognition.onend = () => {

    isListening = false;

    voicePlaceBtn.classList.remove(
      'listening'
    );

    voicePlaceBtn.textContent = '🎤';

    voicePlaceBtn.title =
      t('voiceInput');

  };


  voicePlaceBtn.addEventListener(
    'click',
    () => {

      if (isListening) {

        recognition.stop();

        return;

      }


      /*
        Use the current RockShield language.
      */

      recognition.lang =
        speechLanguageMap[currentLanguage] ||
        'en-IN';


      try {

        recognition.start();

      } catch (error) {

        console.error(
          'Could not start voice recognition:',
          error
        );

      }

    }
  );


} else {

  /*
    Browser does not support SpeechRecognition.
  */

  voicePlaceBtn.addEventListener(
    'click',
    () => {

      locationStatus.textContent =
        t('voiceNotSupported');

    }
  );

}


/* =========================================================
   UPDATE VOICE BUTTON AFTER LANGUAGE CHANGE
========================================================= */

function updateVoiceButtonLanguage() {

  if (!voicePlaceBtn) return;


  voicePlaceBtn.title =
    isListening
      ? t('voiceListening')
      : t('voiceInput');

}


const originalUpdateLanguage =
  updateLanguage;


/*
  Keep the existing language system intact
  and only update the voice button text/title.
*/

updateLanguage = function () {

  originalUpdateLanguage();

  updateVoiceButtonLanguage();

};


/* =========================================================
   STOP SPEECH WHEN PAGE CLOSES
========================================================= */

window.addEventListener(
  'beforeunload',
  () => {

    if ('speechSynthesis' in window) {

      window.speechSynthesis.cancel();

    }

  }
);
/* =========================================================
   ROCKSHIELD SAFETY NOTIFICATIONS
========================================================= */

const enableNotificationsBtn =
  document.querySelector('#enableNotificationsBtn');

const notificationStatus =
  document.querySelector('#notificationStatus');


/* ENABLE BROWSER NOTIFICATIONS */

if (enableNotificationsBtn) {

  enableNotificationsBtn.addEventListener('click', async () => {

    if (!('Notification' in window)) {

      notificationStatus.textContent =
        'Browser notifications are not supported on this device.';

      return;
    }

    try {

      const permission =
        await Notification.requestPermission();

      if (permission === 'granted') {

        notificationStatus.textContent =
          'Safety alerts are enabled.';

        new Notification('🛡️ RockShield Safety Alerts', {
          body:
            'You will receive alerts when a higher rockslide concern is detected.',
          icon: '/favicon.ico'
        });

      } else {

        notificationStatus.textContent =
          'Notifications are blocked. Please allow them in your browser settings.';

      }

    } catch (error) {

      console.error(
        'Notification error:',
        error
      );

    }

  });

}


/* =========================================================
   CHECK RISK AND SEND ALERT
========================================================= */

function sendRiskNotification(
  place,
  risk
) {

  if (!('Notification' in window)) {
    return;
  }

  if (Notification.permission !== 'granted') {
    return;
  }


  /* Only alert for MODERATE or RISKY */

  if (
    risk.level !== 'moderate' &&
    risk.level !== 'risky'
  ) {
    return;
  }


  const storageKey =
    `rockshield-alert-${place.name}-${risk.level}`;


  /* Prevent repeated notifications */

  if (
    sessionStorage.getItem(storageKey)
  ) {
    return;
  }


  sessionStorage.setItem(
    storageKey,
    'sent'
  );


  let title =
    '⚠️ RockShield Safety Alert';

  let message;


  if (risk.level === 'risky') {

    message =
      `Higher rockslide concern detected for ${place.name}. Please stay away from steep or unstable slopes and follow official warnings.`;

  } else {

    message =
      `Moderate rockslide concern detected for ${place.name}. Stay alert around steep slopes, cliffs and loose rocks.`;

  }


  new Notification(
    title,
    {
      body: message,
      icon: '/favicon.ico',
      tag: 'rockshield-risk-alert'
    }
  );

}


/* =========================================================
   CONNECT NOTIFICATION TO WEATHER RESULT
========================================================= */

const originalGetWeather =
  getWeather;

getWeather = async function(place) {

  await originalGetWeather(place);

  if (window.lastRiskData) {

    sendRiskNotification(
      place,
      window.lastRiskData.risk
    );

  }

};
/* =========================================================
   ROCKSHIELD LOGIN
========================================================= */

const loginForm = document.querySelector('#loginForm');
const loginScreen = document.querySelector('#loginScreen');

const loginEmail =
  document.querySelector('#loginEmail');

const loginPassword =
  document.querySelector('#loginPassword');

const loginMessage =
  document.querySelector('#loginMessage');

const togglePassword =
  document.querySelector('#togglePassword');


/* SHOW / HIDE PASSWORD */

if (togglePassword) {

  togglePassword.addEventListener(
    'click',
    () => {

      if (loginPassword.type === 'password') {

        loginPassword.type = 'text';

        togglePassword.textContent = '🙈';

      } else {

        loginPassword.type = 'password';

        togglePassword.textContent = '👁';

      }

    }
  );

}


/* LOGIN */

if (loginForm) {

  loginForm.addEventListener(
    'submit',
    event => {

      event.preventDefault();

      const email =
        loginEmail.value.trim();

      const password =
        loginPassword.value.trim();


      if (!email || !password) {

        loginMessage.textContent =
          'Please enter your email and password.';

        return;

      }


      /*
        Demo login.

        For now this simply allows the user
        into the RockShield website.

        Real authentication can be connected
        to a backend later.
      */

      loginMessage.textContent =
        'Login successful!';


      setTimeout(() => {

        loginScreen.classList.add('hide');

        document.body.style.overflow = 'auto';

      }, 600);

    }
  );

}


/* PREVENT BACKGROUND SCROLLING */

document.body.style.overflow = 'hidden';