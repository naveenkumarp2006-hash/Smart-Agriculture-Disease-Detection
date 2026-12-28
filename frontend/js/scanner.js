
"use strict";

const API_URL = "http://127.0.0.1:5000";

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const predictBtn = document.getElementById("predictBtn");
const resultArea = document.getElementById("result");

const openCameraBtn = document.getElementById("openCameraBtn");
const cameraSection = document.getElementById("cameraSection");
const cameraVideo = document.getElementById("cameraVideo");
const cameraCanvas = document.getElementById("cameraCanvas");
const captureBtn = document.getElementById("captureBtn");
const stopCameraBtn = document.getElementById("stopCameraBtn");
const cameraMessage = document.getElementById("cameraMessage");

let authenticated = false;
let selectedImageFile = null;
let cameraStream = null;
let previewURL = null;
let latestPrediction = null;

const blueButtonStyle = `
    background:linear-gradient(135deg,#1685c5,#08669f);
    color:white;
    border:none;
    border-radius:9px;
    padding:12px 22px;
    cursor:pointer;
    font-weight:600;
`;

[openCameraBtn, captureBtn, stopCameraBtn].forEach(button => {
    if (button) button.style.cssText += blueButtonStyle;
});


// ==================================================
// 1. USER INTERFACE TRANSLATIONS
// ==================================================

const UI_TEXT = {
    en: {
        unknown:"Unknown",
        noInfo:"No information available.",
        noSymptoms:"No symptom information available.",
        noCauses:"No cause information available.",
        noSpread:"No spread information available.",
        noGuidance:"No farmer guidance available.",
        selected:"Image selected successfully.",
        clickAnalyze:"Click Analyze Plant to detect the disease.",
        stopped:"Camera stopped.",
        permission:"Requesting camera permission...",
        ready:"Camera ready. Position your plant leaf and capture a photo.",
        cameraUnavailable:"Camera requires localhost or HTTPS.",
        cameraError:"Unable to open camera. Please check browser permissions.",
        openFirst:"Please open the camera first.",
        captureError:"Unable to capture image.",
        captured:"Photo captured successfully!",
        serverError:"Unable to connect to the server. Please try again.",
        login:"Please log in first.",
        loginError:"Unable to verify login.",
        select:"Please select or capture a plant leaf image.",
        invalid:"Please select a JPG or PNG image.",
        large:"Image size must not exceed 5 MB.",
        analyzing:"Analyzing...",
        wait:"Analyzing your plant image. Please wait...",
        failed:"Prediction failed.",
        reportFirst:"Please analyze a plant image first.",
        popup:"Please allow pop-ups for this website and try again.",
        reportError:"Unable to generate the report. Please try again.",
        print:"Print / Save as PDF",
        report:"Plant Disease Report",
        date:"Report Date",
        image:"Plant Leaf Image",
        prediction:"Disease Prediction",
        disease:"Disease",
        condition:"Condition",
        confidence:"Confidence",
        symptoms:"Symptoms",
        causes:"Causes",
        spread:"How the Disease Spreads",
        treatment:"Recommended Treatment",
        prevention:"Prevention Methods",
        guidance:"Farmer Guidance",
        top:"Top 3 AI Predictions",
        important:"Important:",
        disclaimer:"AI predictions are estimates, not confirmed diagnoses. Seek appropriate agricultural advice before applying treatments.",
        footer:"Smart Agriculture Disease Detection System",
        note:"Note: AI predictions are estimates. Confirm the condition before applying any treatment. Follow local agricultural recommendations and product label instructions.",
        tips:"Tips for Accurate Detection",
        tip1:"Use a clear and well-lit photograph.",
        tip2:"Make sure the plant leaf is clearly visible.",
        tip3:"Avoid blurry, dark or damaged photographs.",
        tip4:"Use one leaf per image whenever possible.",
        healthy:"Healthy",
        pest:"Pest",
        viral:"Viral Disease",
        analyzePlant:"Analyze Plant"
    },

    hi: {
        unknown:"अज्ञात",
        noInfo:"कोई जानकारी उपलब्ध नहीं है।",
        noSymptoms:"लक्षणों की जानकारी उपलब्ध नहीं है।",
        noCauses:"कारणों की जानकारी उपलब्ध नहीं है।",
        noSpread:"रोग के फैलने की जानकारी उपलब्ध नहीं है।",
        noGuidance:"किसानों के लिए कोई सलाह उपलब्ध नहीं है।",
        selected:"तस्वीर सफलतापूर्वक चुनी गई।",
        clickAnalyze:"रोग की पहचान के लिए पौधे की जाँच करें पर क्लिक करें।",
        stopped:"कैमरा बंद कर दिया गया है।",
        permission:"कैमरे की अनुमति माँगी जा रही है...",
        ready:"कैमरा तैयार है। पत्ती को सही जगह रखें और तस्वीर लें।",
        cameraUnavailable:"कैमरे के लिए localhost या HTTPS आवश्यक है।",
        cameraError:"कैमरा नहीं खुल सका। ब्राउज़र की अनुमति जाँचें।",
        openFirst:"कृपया पहले कैमरा खोलें।",
        captureError:"तस्वीर नहीं ली जा सकी।",
        captured:"तस्वीर सफलतापूर्वक ली गई!",
        serverError:"सर्वर से संपर्क नहीं हो सका। कृपया फिर से प्रयास करें।",
        login:"कृपया पहले लॉगिन करें।",
        loginError:"लॉगिन की पुष्टि नहीं हो सकी।",
        select:"कृपया पौधे की पत्ती की तस्वीर चुनें या लें।",
        invalid:"कृपया JPG या PNG तस्वीर चुनें।",
        large:"तस्वीर का आकार 5 MB से अधिक नहीं होना चाहिए।",
        analyzing:"जाँच हो रही है...",
        wait:"आपकी तस्वीर की जाँच हो रही है। कृपया प्रतीक्षा करें...",
        failed:"रोग की पहचान नहीं हो सकी।",
        reportFirst:"कृपया पहले पौधे की तस्वीर की जाँच करें।",
        popup:"कृपया इस वेबसाइट के लिए पॉप-अप की अनुमति दें।",
        reportError:"रिपोर्ट तैयार नहीं हो सकी। कृपया फिर प्रयास करें।",
        print:"प्रिंट करें / PDF के रूप में सेव करें",
        report:"पौधों की बीमारी की रिपोर्ट",
        date:"रिपोर्ट की तारीख",
        image:"पौधे की पत्ती की तस्वीर",
        prediction:"रोग की पहचान",
        disease:"रोग",
        condition:"स्थिति",
        confidence:"विश्वास स्तर",
        symptoms:"लक्षण",
        causes:"कारण",
        spread:"रोग कैसे फैलता है",
        treatment:"अनुशंसित उपचार",
        prevention:"रोकथाम के तरीके",
        guidance:"किसानों के लिए सलाह",
        top:"AI की शीर्ष 3 भविष्यवाणियाँ",
        important:"महत्वपूर्ण:",
        disclaimer:"AI की भविष्यवाणी केवल अनुमान है, निश्चित निदान नहीं। उपचार से पहले कृषि विशेषज्ञ की सलाह लें।",
        footer:"स्मार्ट कृषि रोग पहचान प्रणाली",
        note:"ध्यान दें: AI की भविष्यवाणी एक अनुमान है। उपचार से पहले स्थिति की पुष्टि करें। स्थानीय कृषि सलाह और उत्पाद के निर्देशों का पालन करें।",
        tips:"सही पहचान के लिए सुझाव",
        tip1:"साफ और अच्छी रोशनी वाली तस्वीर लें।",
        tip2:"पौधे की पत्ती तस्वीर में स्पष्ट दिखाई देनी चाहिए।",
        tip3:"धुंधली, अंधेरी या क्षतिग्रस्त तस्वीरों से बचें।",
        tip4:"जहाँ संभव हो, एक तस्वीर में केवल एक पत्ती रखें।",
        healthy:"स्वस्थ",
        pest:"कीट",
        viral:"वायरल रोग",
        analyzePlant:"पौधे की जाँच करें"
    },

    kn: {
        unknown:"ತಿಳಿದಿಲ್ಲ",
        noInfo:"ಯಾವುದೇ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noSymptoms:"ರೋಗಲಕ್ಷಣಗಳ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noCauses:"ಕಾರಣಗಳ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noSpread:"ರೋಗ ಹರಡುವಿಕೆಯ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noGuidance:"ರೈತರಿಗೆ ಯಾವುದೇ ಸಲಹೆ ಲಭ್ಯವಿಲ್ಲ.",
        selected:"ಚಿತ್ರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ.",
        clickAnalyze:"ರೋಗ ಪತ್ತೆ ಮಾಡಲು ಸಸ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.",
        stopped:"ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಲಾಗಿದೆ.",
        permission:"ಕ್ಯಾಮೆರಾ ಅನುಮತಿಯನ್ನು ಕೇಳಲಾಗುತ್ತಿದೆ...",
        ready:"ಕ್ಯಾಮೆರಾ ಸಿದ್ಧವಾಗಿದೆ. ಎಲೆಯನ್ನು ಸರಿಯಾಗಿ ಇರಿಸಿ ಮತ್ತು ಚಿತ್ರ ತೆಗೆಯಿರಿ.",
        cameraUnavailable:"ಕ್ಯಾಮೆರಾಗೆ localhost ಅಥವಾ HTTPS ಅಗತ್ಯವಿದೆ.",
        cameraError:"ಕ್ಯಾಮೆರಾ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        openFirst:"ದಯವಿಟ್ಟು ಮೊದಲು ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ.",
        captureError:"ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        captured:"ಚಿತ್ರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ!",
        serverError:"ಸರ್ವರ್ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        login:"ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.",
        loginError:"ಲಾಗಿನ್ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        select:"ದಯವಿಟ್ಟು ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ.",
        invalid:"ದಯವಿಟ್ಟು JPG ಅಥವಾ PNG ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        large:"ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಮೀರಬಾರದು.",
        analyzing:"ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
        wait:"ನಿಮ್ಮ ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ...",
        failed:"ರೋಗ ಪತ್ತೆ ವಿಫಲವಾಗಿದೆ.",
        reportFirst:"ದಯವಿಟ್ಟು ಮೊದಲು ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಿ.",
        popup:"ದಯವಿಟ್ಟು ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಪಾಪ್-ಅಪ್ ಅನುಮತಿಸಿ.",
        reportError:"ವರದಿ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        print:"ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",
        report:"ಸಸ್ಯ ರೋಗ ವರದಿ",
        date:"ವರದಿ ದಿನಾಂಕ",
        image:"ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರ",
        prediction:"ರೋಗ ಪತ್ತೆ",
        disease:"ರೋಗ",
        condition:"ಸ್ಥಿತಿ",
        confidence:"ವಿಶ್ವಾಸದ ಮಟ್ಟ",
        symptoms:"ಲಕ್ಷಣಗಳು",
        causes:"ಕಾರಣಗಳು",
        spread:"ರೋಗ ಹೇಗೆ ಹರಡುತ್ತದೆ",
        treatment:"ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ",
        prevention:"ತಡೆಗಟ್ಟುವ ವಿಧಾನಗಳು",
        guidance:"ರೈತರಿಗೆ ಮಾರ್ಗದರ್ಶನ",
        top:"AI ಯ ಪ್ರಮುಖ 3 ಊಹೆಗಳು",
        important:"ಮುಖ್ಯ ಸೂಚನೆ:",
        disclaimer:"AI ಫಲಿತಾಂಶಗಳು ಅಂದಾಜು ಮಾತ್ರ; ಖಚಿತ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
        footer:"ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ",
        note:"ಗಮನಿಸಿ: AI ಫಲಿತಾಂಶಗಳು ಅಂದಾಜು ಮಾತ್ರ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಸ್ಥಿತಿಯನ್ನು ದೃಢಪಡಿಸಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ಸಲಹೆ ಮತ್ತು ಉತ್ಪನ್ನದ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ.",
        tips:"ಸರಿಯಾದ ಪತ್ತೆಗಾಗಿ ಸಲಹೆಗಳು",
        tip1:"ಸ್ಪಷ್ಟವಾದ ಮತ್ತು ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿರುವ ಚಿತ್ರವನ್ನು ಬಳಸಿ.",
        tip2:"ಸಸ್ಯದ ಎಲೆ ಚಿತ್ರದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಬೇಕು.",
        tip3:"ಮಸುಕಾದ, ಕತ್ತಲೆಯ ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ಚಿತ್ರಗಳನ್ನು ತಪ್ಪಿಸಿ.",
        tip4:"ಸಾಧ್ಯವಾದರೆ ಒಂದು ಚಿತ್ರದಲ್ಲಿ ಒಂದು ಎಲೆಯನ್ನು ಮಾತ್ರ ಬಳಸಿ.",
        healthy:"ಆರೋಗ್ಯಕರ",
        pest:"ಕೀಟ",
        viral:"ವೈರಲ್ ರೋಗ",
        analyzePlant:"ಸಸ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ"
    }
};


// ==================================================
// 2. DISEASE NAME TRANSLATIONS
// ==================================================

const DISEASE_NAMES = {
    Pepper__bell___Bacterial_spot:{
        hi:"शिमला मिर्च का जीवाणु धब्बा रोग",
        kn:"ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿಯ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ"
    },
    Pepper__bell___healthy:{
        hi:"स्वस्थ शिमला मिर्च",
        kn:"ಆರೋಗ್ಯಕರ ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ"
    },
    Potato___Early_blight:{
        hi:"आलू का अगेती झुलसा रोग",
        kn:"ಆಲೂಗಡ್ಡೆಯ ಆರಂಭಿಕ ಅಂಗಮಾರಿ ರೋಗ"
    },
    Potato___Late_blight:{
        hi:"आलू का पछेती झुलसा रोग",
        kn:"ಆಲೂಗಡ್ಡೆಯ ತಡವಾದ ಅಂಗಮಾರಿ ರೋಗ"
    },
    Potato___healthy:{
        hi:"स्वस्थ आलू",
        kn:"ಆರೋಗ್ಯಕರ ಆಲೂಗಡ್ಡೆ"
    },
    Tomato_Bacterial_spot:{
        hi:"टमाटर का जीवाणु धब्बा रोग",
        kn:"ಟೊಮೇಟೊದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ"
    },
    Tomato_Early_blight:{
        hi:"टमाटर का अगेती झुलसा रोग",
        kn:"ಟೊಮೇಟೊದ ಆರಂಭಿಕ ಅಂಗಮಾರಿ ರೋಗ"
    },
    Tomato_Late_blight:{
        hi:"टमाटर का पछेती झुलसा रोग",
        kn:"ಟೊಮೇಟೊದ ತಡವಾದ ಅಂಗಮಾರಿ ರೋಗ"
    },
    Tomato_Leaf_Mold:{
        hi:"टमाटर का पत्ती फफूंद रोग",
        kn:"ಟೊಮೇಟೊದ ಎಲೆ ಬೂಷ್ಟು ರೋಗ"
    },
    Tomato_Septoria_leaf_spot:{
        hi:"टमाटर का सेप्टोरिया पत्ती धब्बा रोग",
        kn:"ಟೊಮೇಟೊದ ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
    },
    Tomato_Spider_mites_Two_spotted_spider_mite:{
        hi:"टमाटर में दो-धब्बे वाले मकड़ी के कण",
        kn:"ಟೊಮೇಟೊದ ಎರಡು ಚುಕ್ಕೆ ಜೇಡ ಹುಳಗಳು"
    },
    Tomato__Target_Spot:{
        hi:"टमाटर का लक्ष्य धब्बा रोग",
        kn:"ಟೊಮೇಟೊದ ಗುರಿ ಚುಕ್ಕೆ ರೋಗ"
    },
    Tomato__Tomato_YellowLeaf__Curl_Virus:{
        hi:"टमाटर का पीली पत्ती मोड़ विषाणु रोग",
        kn:"ಟೊಮೇಟೊದ ಹಳದಿ ಎಲೆ ಮುದುಡುವ ವೈರಸ್ ರೋಗ"
    },
    Tomato__Tomato_mosaic_virus:{
        hi:"टमाटर का मोज़ेक विषाणु रोग",
        kn:"ಟೊಮೇಟೊದ ಮೊಸಾಯಿಕ್ ವೈರಸ್ ರೋಗ"
    },
    Tomato_healthy:{
        hi:"स्वस्थ टमाटर",
        kn:"ಆರೋಗ್ಯಕರ ಟೊಮೇಟೊ"
    }
};


// ==================================================
// 3. DISEASE INFORMATION TRANSLATIONS
// ==================================================

// Exact English sentences from treatment_data.py
// and recommendations.py are translated here.

const CONTENT_TRANSLATIONS = {
    "Small water-soaked spots that become dark brown or black on leaves.":{
        hi:"पत्तियों पर पानी से भीगे छोटे धब्बे दिखाई देते हैं, जो बाद में गहरे भूरे या काले हो जाते हैं।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ನೀರಿನಿಂದ ಒದ್ದೆಯಾದ ಸಣ್ಣ ಕಲೆಗಳು ಕಾಣಿಸಿಕೊಂಡು ನಂತರ ಗಾಢ ಕಂದು ಅಥವಾ ಕಪ್ಪು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತವೆ."
    },
    "No visible signs of disease.":{
        hi:"रोग के कोई स्पष्ट लक्षण दिखाई नहीं देते हैं।",
        kn:"ರೋಗದ ಯಾವುದೇ ಸ್ಪಷ್ಟ ಲಕ್ಷಣಗಳು ಕಾಣಿಸುವುದಿಲ್ಲ."
    },
    "Brown leaf spots, often with concentric rings.":{
        hi:"पत्तियों पर भूरे धब्बे दिखाई देते हैं, जिनमें अक्सर गोल छल्ले होते हैं।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಬಣ್ಣದ ಕಲೆಗಳು ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ವೃತ್ತಾಕಾರದ ಉಂಗುರಗಳು ಕಾಣಿಸುತ್ತವೆ."
    },
    "Dark, water-soaked leaf patches that may develop white growth underneath in humid conditions.":{
        hi:"पत्तियों पर गहरे, पानी से भीगे धब्बे दिखाई देते हैं। नमी में इनके नीचे सफेद फफूंद बन सकती है।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಗಾಢವಾದ ನೀರಿನಿಂದ ಒದ್ದೆಯಾದ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ. ತೇವಾಂಶ ಹೆಚ್ಚಾದಾಗ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಶಿಲೀಂಧ್ರ ಬೆಳೆಯಬಹುದು."
    },
    "Small dark spots on leaves, stems and sometimes fruits.":{
        hi:"पत्तियों, तनों और कभी-कभी फलों पर छोटे गहरे धब्बे दिखाई देते हैं।",
        kn:"ಎಲೆಗಳು, ಕಾಂಡಗಳು ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ಹಣ್ಣುಗಳ ಮೇಲೆ ಸಣ್ಣ ಗಾಢ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
    },
    "Brown circular leaf spots with concentric rings and yellowing around them.":{
        hi:"पत्तियों पर भूरे गोल धब्बे और उनके चारों ओर पीले रंग के छल्ले दिखाई देते हैं।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಬಣ್ಣದ ವೃತ್ತಾಕಾರದ ಕಲೆಗಳು ಮತ್ತು ಅವುಗಳ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣದ ಉಂಗುರಗಳು ಕಾಣಿಸುತ್ತವೆ."
    },
    "Large, irregular dark lesions on leaves and stems.":{
        hi:"पत्तियों और तनों पर बड़े, अनियमित आकार के गहरे धब्बे दिखाई देते हैं।",
        kn:"ಎಲೆಗಳು ಮತ್ತು ಕಾಂಡಗಳ ಮೇಲೆ ದೊಡ್ಡದಾದ ಅಸಮವಾದ ಗಾಢ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
    },
    "Yellow patches on upper leaf surfaces and olive-green mold underneath.":{
        hi:"पत्तियों की ऊपरी सतह पर पीले धब्बे और नीचे जैतूनी हरे रंग की फफूंद दिखाई देती है।",
        kn:"ಎಲೆಗಳ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಕೆಳಭಾಗದಲ್ಲಿ ಆಲಿವ್ ಹಸಿರು ಬಣ್ಣದ ಬೂಷ್ಟು ಕಾಣಿಸುತ್ತದೆ."
    },
    "Small circular spots with light centers and dark borders.":{
        hi:"पत्तियों पर छोटे गोल धब्बे दिखाई देते हैं, जिनका बीच हल्का और किनारा गहरा होता है।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ ವೃತ್ತಾಕಾರದ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ. ಅವುಗಳ ಮಧ್ಯಭಾಗ ತಿಳಿ ಬಣ್ಣದಲ್ಲಿದ್ದು ಅಂಚು ಗಾಢವಾಗಿರುತ್ತದೆ."
    },
    "Fine webbing, tiny pale spots and yellowing leaves.":{
        hi:"पत्तियों पर महीन जाले, छोटे हल्के धब्बे और पत्तियों का पीला होना दिखाई देता है।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಸೂಕ್ಷ್ಮ ಜಾಲಗಳು, ಸಣ್ಣ ತಿಳಿ ಕಲೆಗಳು ಮತ್ತು ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು ಕಾಣಿಸುತ್ತದೆ."
    },
    "Brown circular lesions with target-like rings on leaves.":{
        hi:"पत्तियों पर भूरे गोल धब्बे दिखाई देते हैं, जिनमें लक्ष्य जैसे छल्ले होते हैं।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಗುರಿಯ ಆಕಾರದ ಉಂಗುರಗಳನ್ನು ಹೊಂದಿರುವ ಕಂದು ಬಣ್ಣದ ವೃತ್ತಾಕಾರದ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
    },
    "Yellow curled leaves, stunted growth and reduced fruit production.":{
        hi:"पत्तियाँ पीली होकर मुड़ जाती हैं, पौधे की वृद्धि रुक जाती है और फल कम लगते हैं।",
        kn:"ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಮುದುಡುತ್ತವೆ, ಸಸ್ಯದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ ಮತ್ತು ಹಣ್ಣುಗಳ ಉತ್ಪಾದನೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ."
    },
    "Mottled light and dark green leaves with possible leaf distortion.":{
        hi:"पत्तियों पर हल्के और गहरे हरे रंग के धब्बे तथा पत्तियों का विकृत होना दिखाई दे सकता है।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಮತ್ತು ಗಾಢ ಹಸಿರು ಬಣ್ಣದ ಮಚ್ಚೆಗಳು ಹಾಗೂ ಎಲೆಗಳ ಆಕಾರದಲ್ಲಿ ಬದಲಾವಣೆ ಕಾಣಿಸಬಹುದು."
    },

    "No disease treatment is required.":{
        hi:"किसी रोग के उपचार की आवश्यकता नहीं है।",
        kn:"ಯಾವುದೇ ರೋಗದ ಚಿಕಿತ್ಸೆಯ ಅಗತ್ಯವಿಲ್ಲ."
    },
    "Remove severely infected leaves.":{
        hi:"बहुत अधिक संक्रमित पत्तियों को हटा दें।",
        kn:"ತೀವ್ರವಾಗಿ ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid watering directly onto leaves.":{
        hi:"पत्तियों पर सीधे पानी डालने से बचें।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ನೇರವಾಗಿ ನೀರು ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Use disease-free seeds and seedlings.":{
        hi:"रोग-मुक्त बीज और पौधों का उपयोग करें।",
        kn:"ರೋಗಮುಕ್ತ ಬೀಜಗಳು ಮತ್ತು ಸಸಿಗಳನ್ನು ಬಳಸಿ."
    },
    "Follow locally recommended bacterial spot management practices.":{
        hi:"स्थानीय कृषि विशेषज्ञों द्वारा सुझाए गए जीवाणु धब्बा रोग नियंत्रण उपाय अपनाएँ।",
        kn:"ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರು ಶಿಫಾರಸು ಮಾಡಿದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ."
    },
    "Maintain proper spacing between plants.":{
        hi:"पौधों के बीच उचित दूरी बनाए रखें।",
        kn:"ಸಸ್ಯಗಳ ನಡುವೆ ಸರಿಯಾದ ಅಂತರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Clean gardening tools regularly.":{
        hi:"बागवानी के औजारों को नियमित रूप से साफ करें।",
        kn:"ತೋಟಗಾರಿಕೆ ಉಪಕರಣಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಸ್ವಚ್ಛಗೊಳಿಸಿ."
    },
    "Avoid working with wet plants.":{
        hi:"गीले पौधों पर काम करने से बचें।",
        kn:"ಒದ್ದೆಯಾದ ಸಸ್ಯಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Remove infected leaves.":{
        hi:"संक्रमित पत्तियों को हटा दें।",
        kn:"ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid overhead irrigation.":{
        hi:"पौधों के ऊपर से पानी डालने से बचें।",
        kn:"ಸಸ್ಯಗಳ ಮೇಲಿನಿಂದ ನೀರು ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Use locally registered fungicides when recommended by an agricultural expert.":{
        hi:"कृषि विशेषज्ञ की सलाह पर स्थानीय रूप से स्वीकृत फफूंदनाशकों का उपयोग करें।",
        kn:"ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆಯಂತೆ ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬಳಸಿ."
    },
    "Rotate crops.":{
        hi:"फसल चक्र अपनाएँ।",
        kn:"ಬೆಳೆ ಪರಿವರ್ತನೆ ಪದ್ಧತಿಯನ್ನು ಅನುಸರಿಸಿ."
    },
    "Remove infected plant debris.":{
        hi:"संक्रमित पौधों के अवशेषों को हटा दें।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯದ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Maintain adequate plant spacing.":{
        hi:"पौधों के बीच पर्याप्त दूरी रखें।",
        kn:"ಸಸ್ಯಗಳ ನಡುವೆ ಸಾಕಷ್ಟು ಅಂತರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Remove infected plant material promptly.":{
        hi:"संक्रमित पौधों के हिस्सों को तुरंत हटा दें।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯದ ಭಾಗಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid handling wet plants.":{
        hi:"गीले पौधों को छूने से बचें।",
        kn:"ಒದ್ದೆಯಾದ ಸಸ್ಯಗಳನ್ನು ಮುಟ್ಟುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Seek local agricultural advice for appropriate late-blight control.":{
        hi:"पछेती झुलसा रोग के नियंत्रण के लिए स्थानीय कृषि विशेषज्ञ की सलाह लें।",
        kn:"ತಡವಾದ ಅಂಗಮಾರಿ ರೋಗ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Use certified disease-free seed potatoes.":{
        hi:"प्रमाणित रोग-मुक्त आलू के बीजों का उपयोग करें।",
        kn:"ಪ್ರಮಾಣೀಕೃತ ರೋಗಮುಕ್ತ ಆಲೂಗಡ್ಡೆ ಬೀಜಗಳನ್ನು ಬಳಸಿ."
    },
    "Avoid excessive leaf moisture.":{
        hi:"पत्तियों में अधिक नमी होने से बचाएँ।",
        kn:"ಎಲೆಗಳಲ್ಲಿ ಅತಿಯಾದ ತೇವಾಂಶ ಉಂಟಾಗುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Monitor crops during cool, humid weather.":{
        hi:"ठंडे और नम मौसम में फसलों की निगरानी करें।",
        kn:"ತಂಪಾದ ಮತ್ತು ತೇವಾಂಶವಿರುವ ಹವಾಮಾನದಲ್ಲಿ ಬೆಳೆಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "Remove severely infected plant parts.":{
        hi:"बहुत अधिक संक्रमित पौधों के हिस्सों को हटा दें।",
        kn:"ತೀವ್ರವಾಗಿ ಸೋಂಕಿತ ಸಸ್ಯದ ಭಾಗಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Use locally recommended bacterial disease management practices.":{
        hi:"स्थानीय कृषि विशेषज्ञों द्वारा सुझाए गए जीवाणु रोग नियंत्रण उपाय अपनाएँ।",
        kn:"ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರು ಶಿಫಾರಸು ಮಾಡಿದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ ನಿಯಂತ್ರಣ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ."
    },
    "Use disease-free seeds.":{
        hi:"रोग-मुक्त बीजों का उपयोग करें।",
        kn:"ರೋಗಮುಕ್ತ ಬೀಜಗಳನ್ನು ಬಳಸಿ."
    },
    "Disinfect tools.":{
        hi:"औजारों को कीटाणुरहित करें।",
        kn:"ಉಪಕರಣಗಳನ್ನು ಸೋಂಕುರಹಿತಗೊಳಿಸಿ."
    },
    "Avoid handling plants when wet.":{
        hi:"गीले पौधों को संभालने से बचें।",
        kn:"ಒದ್ದೆಯಾದ ಸಸ್ಯಗಳನ್ನು ಮುಟ್ಟುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Remove affected lower leaves.":{
        hi:"प्रभावित निचली पत्तियों को हटा दें।",
        kn:"ಬಾಧಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Keep foliage as dry as possible.":{
        hi:"पत्तियों को यथासंभव सूखा रखें।",
        kn:"ಎಲೆಗಳನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಒಣಗಿರಿಸಿ."
    },
    "Use locally registered fungicides according to label instructions when needed.":{
        hi:"आवश्यकता पड़ने पर लेबल के निर्देशों के अनुसार स्थानीय रूप से स्वीकृत फफूंदनाशकों का उपयोग करें।",
        kn:"ಅಗತ್ಯವಿದ್ದಾಗ ಲೇಬಲ್ ಸೂಚನೆಗಳ ಪ್ರಕಾರ ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬಳಸಿ."
    },
    "Mulch around plants.":{
        hi:"पौधों के आसपास मल्चिंग करें।",
        kn:"ಸಸ್ಯಗಳ ಸುತ್ತ ಮಲ್ಚಿಂಗ್ ಮಾಡಿ."
    },
    "Provide sufficient spacing.":{
        hi:"पर्याप्त दूरी बनाए रखें।",
        kn:"ಸಾಕಷ್ಟು ಅಂತರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Remove infected plant material.":{
        hi:"संक्रमित पौधों के हिस्सों को हटा दें।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯದ ಭಾಗಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Get prompt local agricultural advice because the disease can spread rapidly.":{
        hi:"यह रोग तेजी से फैल सकता है, इसलिए तुरंत स्थानीय कृषि विशेषज्ञ की सलाह लें।",
        kn:"ಈ ರೋಗವು ವೇಗವಾಗಿ ಹರಡಬಹುದು. ಆದ್ದರಿಂದ ತಕ್ಷಣ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Use healthy seedlings.":{
        hi:"स्वस्थ पौधों का उपयोग करें।",
        kn:"ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಬಳಸಿ."
    },
    "Monitor plants during humid weather.":{
        hi:"नम मौसम में पौधों की निगरानी करें।",
        kn:"ತೇವಾಂಶವಿರುವ ಹವಾಮಾನದಲ್ಲಿ ಸಸ್ಯಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "Maintain good airflow.":{
        hi:"पौधों के आसपास हवा का अच्छा संचार बनाए रखें।",
        kn:"ಸಸ್ಯಗಳ ಸುತ್ತ ಉತ್ತಮ ಗಾಳಿಯ ಸಂಚಾರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Improve ventilation.":{
        hi:"हवा के आवागमन में सुधार करें।",
        kn:"ಗಾಳಿಯ ಸಂಚಾರವನ್ನು ಸುಧಾರಿಸಿ."
    },
    "Avoid excessive humidity.":{
        hi:"अधिक नमी से बचें।",
        kn:"ಅತಿಯಾದ ತೇವಾಂಶವನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Water at the soil level.":{
        hi:"पौधों की जड़ों के पास मिट्टी में पानी दें।",
        kn:"ಸಸ್ಯಗಳ ಬುಡದಲ್ಲಿರುವ ಮಣ್ಣಿಗೆ ನೀರು ಹಾಕಿ."
    },
    "Keep greenhouse humidity under control.":{
        hi:"ग्रीनहाउस में नमी को नियंत्रित रखें।",
        kn:"ಹಸಿರುಮನೆಯ ತೇವಾಂಶವನ್ನು ನಿಯಂತ್ರಣದಲ್ಲಿಡಿ."
    },
    "Avoid splashing water onto foliage.":{
        hi:"पत्तियों पर पानी के छींटे पड़ने से बचाएँ।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ನೀರು ಚಿಮ್ಮುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Use locally recommended fungicide management if necessary.":{
        hi:"आवश्यकता होने पर स्थानीय विशेषज्ञों द्वारा सुझाए गए फफूंदनाशक उपाय अपनाएँ।",
        kn:"ಅಗತ್ಯವಿದ್ದರೆ ಸ್ಥಳೀಯ ತಜ್ಞರು ಶಿಫಾರಸು ಮಾಡಿದ ಶಿಲೀಂಧ್ರನಾಶಕ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ."
    },
    "Use mulch to reduce soil splash.":{
        hi:"मिट्टी के छींटों को कम करने के लिए मल्च का उपयोग करें।",
        kn:"ಮಣ್ಣಿನ ಸಿಡಿತವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಮಲ್ಚ್ ಬಳಸಿ."
    },
    "Inspect the undersides of leaves.":{
        hi:"पत्तियों की निचली सतह की जाँच करें।",
        kn:"ಎಲೆಗಳ ಕೆಳಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ."
    },
    "Wash mites off with a controlled stream of water.":{
        hi:"नियंत्रित पानी की धार से माइट्स को हटाएँ।",
        kn:"ನಿಯಂತ್ರಿತ ನೀರಿನ ಹರಿವಿನಿಂದ ಹುಳಗಳನ್ನು ತೊಳೆಯಿರಿ."
    },
    "Use an appropriate locally registered miticide or biological control if necessary.":{
        hi:"आवश्यकता होने पर स्थानीय रूप से स्वीकृत माइटनाशक या जैविक नियंत्रण का उपयोग करें।",
        kn:"ಅಗತ್ಯವಿದ್ದರೆ ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ಮೈಟ್ ನಾಶಕ ಅಥವಾ ಜೈವಿಕ ನಿಯಂತ್ರಣ ವಿಧಾನ ಬಳಸಿ."
    },
    "Monitor plants regularly.":{
        hi:"पौधों की नियमित निगरानी करें।",
        kn:"ಸಸ್ಯಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಗಮನಿಸಿ."
    },
    "Avoid excessive dust.":{
        hi:"अधिक धूल से बचें।",
        kn:"ಅತಿಯಾದ ಧೂಳನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Protect beneficial insects.":{
        hi:"लाभदायक कीटों की रक्षा करें।",
        kn:"ಉಪಯುಕ್ತ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
    },
    "There is no curative treatment for infected plants.":{
        hi:"संक्रमित पौधों के लिए कोई उपचार उपलब्ध नहीं है जो रोग को पूरी तरह ठीक कर सके।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಗುಣಪಡಿಸುವ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿಲ್ಲ."
    },
    "Remove severely infected plants where appropriate.":{
        hi:"आवश्यकता होने पर गंभीर रूप से संक्रमित पौधों को हटा दें।",
        kn:"ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ತೀವ್ರವಾಗಿ ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Manage whitefly populations using locally recommended integrated pest management.":{
        hi:"स्थानीय रूप से सुझाई गई एकीकृत कीट प्रबंधन विधियों से सफेद मक्खियों को नियंत्रित करें।",
        kn:"ಸ್ಥಳೀಯವಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣಾ ವಿಧಾನಗಳಿಂದ ಬಿಳಿ ನೊಣಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ."
    },
    "Use resistant varieties where available.":{
        hi:"उपलब्ध होने पर रोग-प्रतिरोधी किस्मों का उपयोग करें।",
        kn:"ಲಭ್ಯವಿದ್ದಲ್ಲಿ ರೋಗ ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ."
    },
    "Control whitefly vectors.":{
        hi:"वायरस फैलाने वाली सफेद मक्खियों को नियंत्रित करें।",
        kn:"ವೈರಸ್ ಹರಡುವ ಬಿಳಿ ನೊಣಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ."
    },
    "Remove nearby weed hosts.":{
        hi:"आसपास के खरपतवारों को हटा दें।",
        kn:"ಹತ್ತಿರದ ಕಳೆ ಗಿಡಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Remove infected plants where appropriate.":{
        hi:"आवश्यकता होने पर संक्रमित पौधों को हटा दें।",
        kn:"ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Clean tools and hands after handling infected plants.":{
        hi:"संक्रमित पौधों को छूने के बाद हाथों और औजारों को साफ करें।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ಮುಟ್ಟಿದ ನಂತರ ಕೈಗಳು ಮತ್ತು ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ."
    },
    "Use certified virus-free seeds.":{
        hi:"प्रमाणित वायरस-मुक्त बीजों का उपयोग करें।",
        kn:"ಪ್ರಮಾಣೀಕೃತ ವೈರಸ್ ಮುಕ್ತ ಬೀಜಗಳನ್ನು ಬಳಸಿ."
    },
    "Avoid tobacco contamination when handling plants.":{
        hi:"पौधों को संभालते समय तंबाकू के संपर्क से बचें।",
        kn:"ಸಸ್ಯಗಳನ್ನು ನಿರ್ವಹಿಸುವಾಗ ತಂಬಾಕಿನ ಸಂಪರ್ಕವನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Water regularly without overwatering.":{
        hi:"अधिक पानी दिए बिना नियमित रूप से सिंचाई करें।",
        kn:"ಅತಿಯಾಗಿ ನೀರು ಹಾಕದೆ ನಿಯಮಿತವಾಗಿ ನೀರುಣಿಸಿ."
    },
    "Maintain balanced soil nutrition.":{
        hi:"मिट्टी में संतुलित पोषक तत्व बनाए रखें।",
        kn:"ಮಣ್ಣಿನಲ್ಲಿ ಸಮತೋಲಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Inspect leaves regularly.":{
        hi:"पत्तियों की नियमित जाँच करें।",
        kn:"ಎಲೆಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
    },
    "Use healthy seed potatoes.":{
        hi:"स्वस्थ आलू के बीजों का उपयोग करें।",
        kn:"ಆರೋಗ್ಯಕರ ಆಲೂಗಡ್ಡೆ ಬೀಜಗಳನ್ನು ಬಳಸಿ."
    },
    "Maintain proper irrigation.":{
        hi:"उचित सिंचाई व्यवस्था बनाए रखें।",
        kn:"ಸರಿಯಾದ ನೀರಾವರಿ ವ್ಯವಸ್ಥೆಯನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Provide adequate sunlight.":{
        hi:"पर्याप्त धूप उपलब्ध कराएँ।",
        kn:"ಸಾಕಷ್ಟು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಒದಗಿಸಿ."
    },
    "A bacterial infection, often associated with infected seeds, seedlings and contaminated plant material.":{
        hi:"यह जीवाणु संक्रमण है, जो संक्रमित बीजों, पौधों और दूषित पौध सामग्री से जुड़ा हो सकता है।",
        kn:"ಇದು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸೋಂಕಾಗಿದ್ದು, ಸೋಂಕಿತ ಬೀಜಗಳು, ಸಸಿಗಳು ಮತ್ತು ಕಲುಷಿತ ಸಸ್ಯ ವಸ್ತುಗಳಿಗೆ ಸಂಬಂಧಿಸಿರಬಹುದು."
    },
    "Bacterial infection, often associated with infected seeds, seedlings and contaminated plant material.":{
        hi:"यह जीवाणु संक्रमण है, जो संक्रमित बीजों, पौधों और दूषित पौध सामग्री से जुड़ा हो सकता है।",
        kn:"ಇದು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸೋಂಕಾಗಿದ್ದು, ಸೋಂಕಿತ ಬೀಜಗಳು, ಸಸಿಗಳು ಮತ್ತು ಕಲುಷಿತ ಸಸ್ಯ ವಸ್ತುಗಳಿಗೆ ಸಂಬಂಧಿಸಿರಬಹುದು."
    },
    "Can spread through splashing water, contaminated tools and handling infected plants.":{
        hi:"यह पानी के छींटों, दूषित औजारों और संक्रमित पौधों को छूने से फैल सकता है।",
        kn:"ನೀರಿನ ಸಿಡಿತ, ಕಲುಷಿತ ಉಪಕರಣಗಳು ಮತ್ತು ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ಮುಟ್ಟುವುದರಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "A fungal disease commonly associated with Alternaria species.":{
        hi:"यह एक फफूंद जनित रोग है, जो आमतौर पर Alternaria प्रजातियों से जुड़ा होता है।",
        kn:"ಇದು ಸಾಮಾನ್ಯವಾಗಿ Alternaria ಪ್ರಭೇದಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಶಿಲೀಂಧ್ರ ರೋಗವಾಗಿದೆ."
    },
    "A fungal disease commonly caused by Alternaria species.":{
        hi:"यह एक फफूंद जनित रोग है, जो आमतौर पर Alternaria प्रजातियों के कारण होता है।",
        kn:"ಇದು ಸಾಮಾನ್ಯವಾಗಿ Alternaria ಪ್ರಭೇದಗಳಿಂದ ಉಂಟಾಗುವ ಶಿಲೀಂಧ್ರ ರೋಗವಾಗಿದೆ."
    },
    "Can spread through infected plant debris, spores and splashing rain or irrigation water.":{
        hi:"यह संक्रमित पौध अवशेषों, बीजाणुओं और बारिश या सिंचाई के पानी के छींटों से फैल सकता है।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯದ ಅವಶೇಷಗಳು, ಬೀಜಕಣಗಳು ಮತ್ತು ಮಳೆ ಅಥವಾ ನೀರಾವರಿ ನೀರಿನ ಸಿಡಿತದಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "Caused by the pathogen Phytophthora infestans.":{
        hi:"यह Phytophthora infestans नामक रोगजनक के कारण होता है।",
        kn:"ಇದು Phytophthora infestans ಎಂಬ ರೋಗಕಾರಕದಿಂದ ಉಂಟಾಗುತ್ತದೆ."
    },
    "Can spread rapidly through airborne spores and water, especially in cool and humid conditions.":{
        hi:"यह हवा में मौजूद बीजाणुओं और पानी से तेजी से फैल सकता है, विशेषकर ठंडे और नम मौसम में।",
        kn:"ವಿಶೇಷವಾಗಿ ತಂಪಾದ ಮತ್ತು ತೇವಾಂಶವಿರುವ ವಾತಾವರಣದಲ್ಲಿ ಗಾಳಿಯಲ್ಲಿರುವ ಬೀಜಕಣಗಳು ಮತ್ತು ನೀರಿನಿಂದ ಇದು ವೇಗವಾಗಿ ಹರಡಬಹುದು."
    },
    "Can spread through airborne spores and water under favorable humid conditions.":{
        hi:"अनुकूल नम परिस्थितियों में यह हवा के बीजाणुओं और पानी से फैल सकता है।",
        kn:"ಅನುಕೂಲಕರ ತೇವಾಂಶದ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಗಾಳಿಯಲ್ಲಿರುವ ಬೀಜಕಣಗಳು ಮತ್ತು ನೀರಿನಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "A fungal disease associated with high humidity and poor air circulation.":{
        hi:"यह फफूंद जनित रोग है, जो अधिक नमी और खराब हवा के संचार से जुड़ा होता है।",
        kn:"ಇದು ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಮತ್ತು ಕಡಿಮೆ ಗಾಳಿಯ ಸಂಚಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಶಿಲೀಂಧ್ರ ರೋಗವಾಗಿದೆ."
    },
    "Spores can spread through air, water and infected plant material.":{
        hi:"बीजाणु हवा, पानी और संक्रमित पौध सामग्री के माध्यम से फैल सकते हैं।",
        kn:"ಬೀಜಕಣಗಳು ಗಾಳಿ, ನೀರು ಮತ್ತು ಸೋಂಕಿತ ಸಸ್ಯ ವಸ್ತುಗಳ ಮೂಲಕ ಹರಡಬಹುದು."
    },
    "A fungal disease caused by Septoria lycopersici.":{
        hi:"यह Septoria lycopersici नामक फफूंद से होने वाला रोग है।",
        kn:"ಇದು Septoria lycopersici ಎಂಬ ಶಿಲೀಂಧ್ರದಿಂದ ಉಂಟಾಗುವ ರೋಗವಾಗಿದೆ."
    },
    "Can spread through splashing water, infected debris and contaminated tools.":{
        hi:"यह पानी के छींटों, संक्रमित अवशेषों और दूषित औजारों से फैल सकता है।",
        kn:"ನೀರಿನ ಸಿಡಿತ, ಸೋಂಕಿತ ಅವಶೇಷಗಳು ಮತ್ತು ಕಲುಷಿತ ಉಪಕರಣಗಳಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "Infestation by two-spotted spider mites, which feed on plant cells.":{
        hi:"यह दो-धब्बे वाले मकड़ी के कणों का प्रकोप है, जो पौधों की कोशिकाओं को खाते हैं।",
        kn:"ಇದು ಸಸ್ಯದ ಕೋಶಗಳನ್ನು ತಿನ್ನುವ ಎರಡು ಚುಕ್ಕೆ ಜೇಡ ಹುಳಗಳ ಹಾವಳಿಯಾಗಿದೆ."
    },
    "Mites can move between plants through contact, wind and infested plant material.":{
        hi:"ये कण संपर्क, हवा और संक्रमित पौध सामग्री के माध्यम से एक पौधे से दूसरे पौधे तक जा सकते हैं।",
        kn:"ಈ ಹುಳಗಳು ಸಂಪರ್ಕ, ಗಾಳಿ ಮತ್ತು ಸೋಂಕಿತ ಸಸ್ಯ ವಸ್ತುಗಳ ಮೂಲಕ ಒಂದು ಸಸ್ಯದಿಂದ ಮತ್ತೊಂದು ಸಸ್ಯಕ್ಕೆ ಹರಡಬಹುದು."
    },
    "A fungal disease commonly associated with Corynespora cassiicola.":{
        hi:"यह एक फफूंद जनित रोग है, जो आमतौर पर Corynespora cassiicola से जुड़ा होता है।",
        kn:"ಇದು ಸಾಮಾನ್ಯವಾಗಿ Corynespora cassiicola ಗೆ ಸಂಬಂಧಿಸಿದ ಶಿಲೀಂಧ್ರ ರೋಗವಾಗಿದೆ."
    },
    "Can spread through spores, infected plant debris and splashing water.":{
        hi:"यह बीजाणुओं, संक्रमित पौध अवशेषों और पानी के छींटों से फैल सकता है।",
        kn:"ಬೀಜಕಣಗಳು, ಸೋಂಕಿತ ಸಸ್ಯದ ಅವಶೇಷಗಳು ಮತ್ತು ನೀರಿನ ಸಿಡಿತದಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "A viral disease transmitted mainly by infected whiteflies.":{
        hi:"यह एक विषाणु जनित रोग है, जो मुख्य रूप से संक्रमित सफेद मक्खियों से फैलता है।",
        kn:"ಇದು ಮುಖ್ಯವಾಗಿ ಸೋಂಕಿತ ಬಿಳಿ ನೊಣಗಳಿಂದ ಹರಡುವ ವೈರಸ್ ರೋಗವಾಗಿದೆ."
    },
    "Can spread when whiteflies carry the virus from infected plants to healthy plants.":{
        hi:"जब सफेद मक्खियाँ संक्रमित पौधों से स्वस्थ पौधों तक वायरस ले जाती हैं, तब यह फैल सकता है।",
        kn:"ಬಿಳಿ ನೊಣಗಳು ಸೋಂಕಿತ ಸಸ್ಯಗಳಿಂದ ಆರೋಗ್ಯಕರ ಸಸ್ಯಗಳಿಗೆ ವೈರಸ್ ಸಾಗಿಸಿದಾಗ ಇದು ಹರಡಬಹುದು."
    },
    "Infection by Tomato mosaic virus.":{
        hi:"यह टमाटर मोज़ेक वायरस के संक्रमण के कारण होता है।",
        kn:"ಇದು ಟೊಮೇಟೊ ಮೊಸಾಯಿಕ್ ವೈರಸ್ ಸೋಂಕಿನಿಂದ ಉಂಟಾಗುತ್ತದೆ."
    },
    "Can spread through contaminated hands, tools, plant contact and infected seeds.":{
        hi:"यह दूषित हाथों, औजारों, पौधों के संपर्क और संक्रमित बीजों से फैल सकता है।",
        kn:"ಕಲುಷಿತ ಕೈಗಳು, ಉಪಕರಣಗಳು, ಸಸ್ಯಗಳ ಸಂಪರ್ಕ ಮತ್ತು ಸೋಂಕಿತ ಬೀಜಗಳಿಂದ ಇದು ಹರಡಬಹುದು."
    },
    "No visible disease symptoms were identified by the model.":{
        hi:"मॉडल को रोग के कोई स्पष्ट लक्षण दिखाई नहीं दिए।",
        kn:"ಮಾದರಿಯು ರೋಗದ ಯಾವುದೇ ಸ್ಪಷ್ಟ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಿಲ್ಲ."
    },
    "No disease spread is indicated by this prediction.":{
        hi:"इस अनुमान के अनुसार रोग फैलने का कोई संकेत नहीं है।",
        kn:"ಈ ಊಹೆಯ ಪ್ರಕಾರ ರೋಗ ಹರಡುವ ಯಾವುದೇ ಸೂಚನೆ ಇಲ್ಲ."
    },
    "Continue regular watering and balanced nutrition.":{
        hi:"नियमित सिंचाई और संतुलित पोषण जारी रखें।",
        kn:"ನಿಯಮಿತ ನೀರಾವರಿ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಣೆಯನ್ನು ಮುಂದುವರಿಸಿ."
    },
    "Inspect leaves and stems regularly.":{
        hi:"पत्तियों और तनों की नियमित जाँच करें।",
        kn:"ಎಲೆಗಳು ಮತ್ತು ಕಾಂಡಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
    },
    "Maintain good field hygiene.":{
        hi:"खेत में अच्छी स्वच्छता बनाए रखें।",
        kn:"ಹೊಲದಲ್ಲಿ ಉತ್ತಮ ಸ್ವಚ್ಛತೆಯನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Continue monitoring the crop.":{
        hi:"फसल की निगरानी जारी रखें।",
        kn:"ಬೆಳೆಯನ್ನು ಗಮನಿಸುವುದನ್ನು ಮುಂದುವರಿಸಿ."
    },
    "Separate visibly infected plants when practical.":{
        hi:"जहाँ संभव हो, स्पष्ट रूप से संक्रमित पौधों को अलग रखें।",
        kn:"ಸಾಧ್ಯವಾದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಸೋಂಕಿತ ಸಸ್ಯಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ."
    },
    "Avoid working with plants when their leaves are wet.":{
        hi:"पत्तियाँ गीली होने पर पौधों पर काम करने से बचें।",
        kn:"ಎಲೆಗಳು ಒದ್ದೆಯಾಗಿರುವಾಗ ಸಸ್ಯಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Use healthy seeds and seedlings.":{
        hi:"स्वस्थ बीजों और पौधों का उपयोग करें।",
        kn:"ಆರೋಗ್ಯಕರ ಬೀಜಗಳು ಮತ್ತು ಸಸಿಗಳನ್ನು ಬಳಸಿ."
    },
    "Seek local agricultural advice if the infection spreads.":{
        hi:"संक्रमण फैलने पर स्थानीय कृषि विशेषज्ञ की सलाह लें।",
        kn:"ಸೋಂಕು ಹರಡಿದರೆ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Remove badly infected leaves.":{
        hi:"बहुत अधिक संक्रमित पत्तियों को हटा दें।",
        kn:"ತೀವ್ರವಾಗಿ ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid leaving infected plant debris in the field.":{
        hi:"खेत में संक्रमित पौधों के अवशेष न छोड़ें।",
        kn:"ಹೊಲದಲ್ಲಿ ಸೋಂಕಿತ ಸಸ್ಯದ ಅವಶೇಷಗಳನ್ನು ಬಿಡಬೇಡಿ."
    },
    "Monitor older leaves for new symptoms.":{
        hi:"नए लक्षणों के लिए पुरानी पत्तियों की निगरानी करें।",
        kn:"ಹೊಸ ಲಕ್ಷಣಗಳಿಗಾಗಿ ಹಳೆಯ ಎಲೆಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "Inspect the crop frequently.":{
        hi:"फसल का बार-बार निरीक्षण करें।",
        kn:"ಬೆಳೆಯನ್ನು ಆಗಾಗ್ಗೆ ಪರಿಶೀಲಿಸಿ."
    },
    "Remove infected plant material safely.":{
        hi:"संक्रमित पौध सामग्री को सुरक्षित रूप से हटाएँ।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯ ವಸ್ತುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid moving infected plant material between fields.":{
        hi:"संक्रमित पौध सामग्री को एक खेत से दूसरे खेत में न ले जाएँ।",
        kn:"ಸೋಂಕಿತ ಸಸ್ಯ ವಸ್ತುಗಳನ್ನು ಒಂದು ಹೊಲದಿಂದ ಮತ್ತೊಂದು ಹೊಲಕ್ಕೆ ಸಾಗಿಸಬೇಡಿ."
    },
    "Seek immediate local agricultural advice.":{
        hi:"तुरंत स्थानीय कृषि विशेषज्ञ की सलाह लें।",
        kn:"ತಕ್ಷಣ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Disinfect tools regularly.":{
        hi:"औजारों को नियमित रूप से कीटाणुरहित करें।",
        kn:"ಉಪಕರಣಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಸೋಂಕುರಹಿತಗೊಳಿಸಿ."
    },
    "Monitor nearby tomato and potato plants.":{
        hi:"आसपास के टमाटर और आलू के पौधों की निगरानी करें।",
        kn:"ಹತ್ತಿರದ ಟೊಮೇಟೊ ಮತ್ತು ಆಲೂಗಡ್ಡೆ ಸಸ್ಯಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "Improve air circulation around plants.":{
        hi:"पौधों के आसपास हवा का संचार बेहतर बनाएँ।",
        kn:"ಸಸ್ಯಗಳ ಸುತ್ತ ಗಾಳಿಯ ಸಂಚಾರವನ್ನು ಉತ್ತಮಗೊಳಿಸಿ."
    },
    "Remove severely affected leaves.":{
        hi:"बहुत अधिक प्रभावित पत्तियों को हटा दें।",
        kn:"ತೀವ್ರವಾಗಿ ಬಾಧಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Water near the soil rather than over the leaves.":{
        hi:"पत्तियों के ऊपर पानी डालने के बजाय मिट्टी के पास पानी दें।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ನೀರು ಹಾಕುವ ಬದಲು ಮಣ್ಣಿನ ಬಳಿ ನೀರು ಹಾಕಿ."
    },
    "Remove infected lower leaves.":{
        hi:"संक्रमित निचली पत्तियों को हटा दें।",
        kn:"ಸೋಂಕಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Avoid splashing soil onto foliage.":{
        hi:"पत्तियों पर मिट्टी के छींटे पड़ने से बचाएँ।",
        kn:"ಎಲೆಗಳ ಮೇಲೆ ಮಣ್ಣು ಚಿಮ್ಮುವುದನ್ನು ತಪ್ಪಿಸಿ."
    },
    "Maintain sufficient spacing.":{
        hi:"पर्याप्त दूरी बनाए रखें।",
        kn:"ಸಾಕಷ್ಟು ಅಂತರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ."
    },
    "Check nearby plants for fine webbing.":{
        hi:"आसपास के पौधों पर महीन जालों की जाँच करें।",
        kn:"ಹತ್ತಿರದ ಸಸ್ಯಗಳಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಜಾಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
    },
    "Seek advice before using pest-control products.":{
        hi:"कीट नियंत्रण उत्पादों का उपयोग करने से पहले सलाह लें।",
        kn:"ಕೀಟ ನಿಯಂತ್ರಣ ಉತ್ಪನ್ನಗಳನ್ನು ಬಳಸುವ ಮೊದಲು ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Remove affected leaves.":{
        hi:"प्रभावित पत्तियों को हटा दें।",
        kn:"ಬಾಧಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
    },
    "Monitor nearby plants for symptoms.":{
        hi:"आसपास के पौधों में लक्षणों की निगरानी करें।",
        kn:"ಹತ್ತಿರದ ಸಸ್ಯಗಳಲ್ಲಿ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "Monitor plants for whiteflies.":{
        hi:"पौधों पर सफेद मक्खियों की निगरानी करें।",
        kn:"ಸಸ್ಯಗಳ ಮೇಲೆ ಬಿಳಿ ನೊಣಗಳಿವೆಯೇ ಎಂದು ಗಮನಿಸಿ."
    },
    "Consult a qualified agricultural expert.":{
        hi:"योग्य कृषि विशेषज्ञ से सलाह लें।",
        kn:"ಅರ್ಹ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
    },
    "Inspect the affected plant carefully.":{
        hi:"प्रभावित पौधे की सावधानीपूर्वक जाँच करें।",
        kn:"ಬಾಧಿತ ಸಸ್ಯವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ."
    },
    "Monitor nearby plants for similar symptoms.":{
        hi:"आसपास के पौधों में इसी तरह के लक्षणों की निगरानी करें।",
        kn:"ಹತ್ತಿರದ ಸಸ್ಯಗಳಲ್ಲಿ ಇದೇ ರೀತಿಯ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ."
    },
    "The exact cause requires confirmation by an agricultural expert.":{
        hi:"सटीक कारण की पुष्टि कृषि विशेषज्ञ द्वारा की जानी चाहिए।",
        kn:"ನಿಖರವಾದ ಕಾರಣವನ್ನು ಕೃಷಿ ತಜ್ಞರು ದೃಢಪಡಿಸಬೇಕು."
    },
    "Spread depends on the specific disease or pest.":{
        hi:"रोग का फैलाव संबंधित बीमारी या कीट पर निर्भर करता है।",
        kn:"ರೋಗದ ಹರಡುವಿಕೆಯು ನಿರ್ದಿಷ್ಟ ರೋಗ ಅಥವಾ ಕೀಟವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ."
    }
};


// ==================================================
// 4. TRANSLATION FUNCTIONS
// ==================================================

function currentLanguage() {
    const language = typeof getSavedLanguage === "function"
        ? getSavedLanguage()
        : "en";

    return ["en", "hi", "kn"].includes(language) ? language : "en";
}

function t(key) {
    const lang = currentLanguage();
    return UI_TEXT[lang][key] || UI_TEXT.en[key] || key;
}

function translateContent(value) {
    if (value === null || value === undefined) {
        return t("noInfo");
    }

    const text = String(value);
    const lang = currentLanguage();

    if (lang === "en") return text;

    const translated = CONTENT_TRANSLATIONS[text];

    return translated && translated[lang]
        ? translated[lang]
        : text;
}

function translateDisease(name) {
    const lang = currentLanguage();
    const item = DISEASE_NAMES[name];

    if (lang !== "en" && item && item[lang]) {
        return item[lang];
    }

    return formatDiseaseName(name);
}

function escapeHTML(value) {
    const element = document.createElement("span");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}

function formatDiseaseName(name) {
    return String(name || "Unknown")
        .replace(/_/g, " ")
        .replace(/__+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function createList(items) {
    if (!Array.isArray(items) || items.length === 0) {
        return `<li>${escapeHTML(t("noInfo"))}</li>`;
    }

    return items.map(item =>
        `<li>${escapeHTML(translateContent(item))}</li>`
    ).join("");
}

function translatedStatus(status) {
    const value = String(status || "").toLowerCase();

    if (value === "healthy") return t("healthy");
    if (value === "pest") return t("pest");
    if (value === "viral disease") return t("viral");

    if (value === "disease") {
        return currentLanguage() === "hi"
            ? "रोग"
            : currentLanguage() === "kn"
                ? "ರೋಗ"
                : "Disease";
    }

    return translateContent(status || t("unknown"));
}


// ==================================================
// 5. IMAGE VALIDATION AND PREVIEW
// ==================================================

function validateImage(file) {
    if (!file) {
        alert(t("select"));
        return false;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
        alert(t("invalid"));
        return false;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert(t("large"));
        return false;
    }

    return true;
}

function showPreview(file) {
    if (previewURL) URL.revokeObjectURL(previewURL);

    previewURL = URL.createObjectURL(file);
    preview.src = previewURL;
    preview.style.display = "block";

    latestPrediction = null;

    if (resultArea) {
        resultArea.innerHTML = `
            <p><strong>${escapeHTML(t("selected"))}</strong></p>
            <p>${escapeHTML(t("clickAnalyze"))}</p>
        `;
    }
}


// ==================================================
// 6. CAMERA FUNCTIONS
// ==================================================

function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    if (cameraVideo) cameraVideo.srcObject = null;
    if (cameraSection) cameraSection.style.display = "none";
    if (cameraMessage) cameraMessage.textContent = t("stopped");
}

async function openCamera() {
    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {
        alert(t("cameraUnavailable"));
        return;
    }

    try {
        stopCamera();
        cameraMessage.textContent = t("permission");

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: "environment" } },
            audio: false
        });

        cameraVideo.srcObject = cameraStream;
        cameraSection.style.display = "block";

        await cameraVideo.play();
        cameraMessage.textContent = t("ready");

    } catch (error) {
        console.error("Camera error:", error);
        alert(t("cameraError"));
        stopCamera();
    }
}

function capturePhoto() {
    if (!cameraStream || !cameraVideo.videoWidth) {
        alert(t("openFirst"));
        return;
    }

    const context = cameraCanvas.getContext("2d");

    cameraCanvas.width = cameraVideo.videoWidth;
    cameraCanvas.height = cameraVideo.videoHeight;

    context.drawImage(
        cameraVideo,
        0,
        0,
        cameraCanvas.width,
        cameraCanvas.height
    );

    cameraCanvas.toBlob(blob => {
        if (!blob) {
            alert(t("captureError"));
            return;
        }

        const capturedFile = new File(
            [blob],
            `plant_capture_${Date.now()}.jpg`,
            { type: "image/jpeg" }
        );

        if (!validateImage(capturedFile)) return;

        selectedImageFile = capturedFile;
        imageInput.value = "";
        showPreview(capturedFile);

        cameraMessage.textContent = t("captured");
        stopCamera();

    }, "image/jpeg", 0.92);
}


// ==================================================
// 7. EVENT LISTENERS
// ==================================================

if (imageInput) {
    imageInput.addEventListener("change", function () {
        const file = imageInput.files[0];
        if (!file) return;

        if (!validateImage(file)) {
            imageInput.value = "";
            selectedImageFile = null;
            preview.style.display = "none";
            predictBtn.disabled = !authenticated;
            return;
        }

        selectedImageFile = file;
        showPreview(file);
    });
}

if (openCameraBtn) openCameraBtn.addEventListener("click", openCamera);
if (captureBtn) captureBtn.addEventListener("click", capturePhoto);
if (stopCameraBtn) stopCameraBtn.addEventListener("click", stopCamera);


// ==================================================
// 8. LOGIN CHECK
// ==================================================

async function checkScannerAccess() {
    predictBtn.disabled = true;

    try {
        const response = await fetch(`${API_URL}/me`, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401) {
            window.location.replace("login.html");
            return;
        }

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(t("loginError"));
        }

        authenticated = true;
        predictBtn.disabled = false;
        predictBtn.textContent = t("analyzePlant");

    } catch (error) {
        resultArea.textContent = t("serverError");
        console.error(error);
    }
}


// ==================================================
// 9. PREDICTION DISPLAY
// ==================================================

function displayPrediction(result) {
    if (!resultArea) return;

    latestPrediction = result;

    const disease = translateDisease(result.predicted_disease);
    const status = translatedStatus(result.status);
    const confidence = Number(result.confidence || 0);

    const symptoms = translateContent(
        result.symptoms || t("noSymptoms")
    );

    const causes = translateContent(
        result.causes || t("noCauses")
    );

    const spread = translateContent(
        result.spread || t("noSpread")
    );

    const treatment = result.treatment || [];
    const prevention = result.prevention || [];
    const farmerGuidance = result.farmer_guidance || [];
    const topPredictions = result.top_predictions || [];

    resultArea.innerHTML = `
        <div class="prediction-result">

            <h2>${escapeHTML(t("prediction"))}</h2>

            <div class="result-summary">
                <h3>${escapeHTML(disease)}</h3>

                <p>
                    <strong>${escapeHTML(t("condition"))}:</strong>
                    ${escapeHTML(status)}
                </p>

                <p>
                    <strong>${escapeHTML(t("confidence"))}:</strong>
                    ${confidence.toFixed(2)}%
                </p>

                <div style="background:#e5e7eb;border-radius:20px;height:10px;overflow:hidden;">
                    <div style="
                        width:${Math.min(100, Math.max(0, confidence))}%;
                        height:10px;
                        background:linear-gradient(135deg,#1685c5,#08669f);
                        border-radius:20px;">
                    </div>
                </div>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("symptoms"))}</h3>
                <p>${escapeHTML(symptoms)}</p>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("causes"))}</h3>
                <p>${escapeHTML(causes)}</p>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("spread"))}</h3>
                <p>${escapeHTML(spread)}</p>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("treatment"))}</h3>
                <ul>${createList(treatment)}</ul>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("prevention"))}</h3>
                <ul>${createList(prevention)}</ul>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("guidance"))}</h3>
                <ul>${createList(farmerGuidance)}</ul>
            </div>

            <div class="treatment-section">
                <h3>${escapeHTML(t("top"))}</h3>
                <ul>
                    ${topPredictions.length
                        ? topPredictions.map(item => `
                            <li>
                                ${escapeHTML(translateDisease(item.disease))}
                                - ${Number(item.confidence || 0).toFixed(2)}%
                            </li>
                        `).join("")
                        : `<li>${escapeHTML(t("noInfo"))}</li>`
                    }
                </ul>
            </div>

            <button
                type="button"
                id="downloadReportBtn"
                style="${blueButtonStyle} margin-top:20px; width:100%;">
                ${escapeHTML(t("report"))}
            </button>

            <p class="result-note">${escapeHTML(t("note"))}</p>

            <div class="treatment-section">
                <h3>${escapeHTML(t("tips"))}</h3>
                <ul>
                    <li>${escapeHTML(t("tip1"))}</li>
                    <li>${escapeHTML(t("tip2"))}</li>
                    <li>${escapeHTML(t("tip3"))}</li>
                    <li>${escapeHTML(t("tip4"))}</li>
                </ul>
            </div>

        </div>
    `;

    document.getElementById("downloadReportBtn")
        .addEventListener("click", downloadPDFReport);
}


// Refresh result when the selected language changes.
window.refreshScannerLanguage = function () {
    if (latestPrediction) {
        displayPrediction(latestPrediction);
    }
};


// ==================================================
// 10. PDF REPORT
// ==================================================

function getImageBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(
            new Error("Unable to load plant image.")
        );

        reader.readAsDataURL(file);
    });
}

async function downloadPDFReport() {
    if (!latestPrediction || !selectedImageFile) {
        alert(t("reportFirst"));
        return;
    }

    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
        alert(t("popup"));
        return;
    }

    reportWindow.document.write(`
        <!DOCTYPE html>
        <html lang="${currentLanguage()}">
        <head>
            <meta charset="UTF-8">
            <title>${escapeHTML(t("report"))}</title>

            <style>
                body {
                    font-family:Arial,sans-serif;
                    padding:35px;
                    color:#263746;
                }

                h1,h2 { color:#08669f; }

                h1 { text-align:center; }

                h2 {
                    border-bottom:1px solid #cfe5f5;
                    padding-bottom:7px;
                    margin-top:25px;
                }

                .header {
                    text-align:center;
                    border-bottom:3px solid #1685c5;
                    padding-bottom:18px;
                }

                .summary {
                    background:#eef7fd;
                    padding:15px;
                    border-radius:9px;
                    margin-top:20px;
                }

                .plant-image {
                    display:block;
                    max-width:350px;
                    max-height:300px;
                    margin:20px auto;
                    object-fit:contain;
                }

                li { margin-bottom:8px; }

                .note {
                    background:#fff8e8;
                    padding:12px;
                    margin-top:25px;
                    font-size:12px;
                }

                .footer {
                    margin-top:35px;
                    border-top:1px solid #ddd;
                    padding-top:12px;
                    text-align:center;
                    font-size:11px;
                    color:#667788;
                }

                @media print {
                    body { padding:10px; }
                    .no-print { display:none; }
                }
            </style>
        </head>

        <body>
            <div class="header">
                <h1>Smart Agriculture</h1>
                <p>${escapeHTML(t("report"))}</p>
            </div>

            <p>
                <strong>${escapeHTML(t("date"))}:</strong>
                ${escapeHTML(new Date().toLocaleString())}
            </p>

            <div id="reportContent">${escapeHTML(t("wait"))}</div>

            <div class="footer">${escapeHTML(t("footer"))}</div>
        </body>
        </html>
    `);

    reportWindow.document.close();

    try {
        const imageData = await getImageBase64(selectedImageFile);
        const result = latestPrediction;

        const topHTML = (result.top_predictions || []).map(item => `
            <li>
                ${escapeHTML(translateDisease(item.disease))}
                - ${Number(item.confidence || 0).toFixed(2)}%
            </li>
        `).join("");

        reportWindow.document.getElementById("reportContent").innerHTML = `
            <h2>${escapeHTML(t("image"))}</h2>

            <img
                src="${imageData}"
                class="plant-image"
                alt="Plant leaf"
            >

            <div class="summary">
                <h2>${escapeHTML(t("prediction"))}</h2>

                <p>
                    <strong>${escapeHTML(t("disease"))}:</strong>
                    ${escapeHTML(translateDisease(result.predicted_disease))}
                </p>

                <p>
                    <strong>${escapeHTML(t("condition"))}:</strong>
                    ${escapeHTML(translatedStatus(result.status))}
                </p>

                <p>
                    <strong>${escapeHTML(t("confidence"))}:</strong>
                    ${Number(result.confidence || 0).toFixed(2)}%
                </p>
            </div>

            <h2>${escapeHTML(t("symptoms"))}</h2>
            <p>${escapeHTML(translateContent(result.symptoms || t("noSymptoms")))}</p>

            <h2>${escapeHTML(t("causes"))}</h2>
            <p>${escapeHTML(translateContent(result.causes || t("noCauses")))}</p>

            <h2>${escapeHTML(t("spread"))}</h2>
            <p>${escapeHTML(translateContent(result.spread || t("noSpread")))}</p>

            <h2>${escapeHTML(t("treatment"))}</h2>
            <ul>${createList(result.treatment)}</ul>

            <h2>${escapeHTML(t("prevention"))}</h2>
            <ul>${createList(result.prevention)}</ul>

            <h2>${escapeHTML(t("guidance"))}</h2>
            <ul>${createList(result.farmer_guidance)}</ul>

            <h2>${escapeHTML(t("top"))}</h2>
            <ul>${topHTML || `<li>${escapeHTML(t("noInfo"))}</li>`}</ul>

            <div class="note">
                <strong>${escapeHTML(t("important"))}</strong>
                ${escapeHTML(t("disclaimer"))}
            </div>

            <div class="no-print" style="margin-top:25px;text-align:center;">
                <button
                    onclick="window.print()"
                    style="${blueButtonStyle}">
                    ${escapeHTML(t("print"))}
                </button>
            </div>
        `;

        reportWindow.focus();

    } catch (error) {
        console.error("PDF report error:", error);
        reportWindow.close();
        alert(t("reportError"));
    }
}


// ==================================================
// 11. ANALYZE PLANT IMAGE
// ==================================================

predictBtn.addEventListener("click", async function () {
    if (!authenticated) {
        alert(t("login"));
        window.location.href = "login.html";
        return;
    }

    if (!selectedImageFile) {
        alert(t("select"));
        return;
    }

    if (!validateImage(selectedImageFile)) return;

    const formData = new FormData();
    formData.append("file", selectedImageFile);

    predictBtn.disabled = true;
    predictBtn.textContent = t("analyzing");
    resultArea.textContent = t("wait");

    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: "POST",
            credentials: "include",
            body: formData
        });

        const data = await response.json();

        if (response.status === 401) {
            window.location.replace("login.html");
            return;
        }

        if (!response.ok || !data.success) {
            throw new Error(data.message || t("failed"));
        }

        displayPrediction(data.result);

    } catch (error) {
        resultArea.textContent = error.message;
        console.error("Prediction error:", error);

    } finally {
        predictBtn.disabled = !authenticated;
        predictBtn.textContent = t("analyzePlant");
    }
});


// ==================================================
// 12. INITIALIZATION
// ==================================================

window.addEventListener("pagehide", stopCamera);

checkScannerAccess();
