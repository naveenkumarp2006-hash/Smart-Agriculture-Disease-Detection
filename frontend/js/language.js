
"use strict";

const LANGUAGES = {
    en: "English",
    as: "অসমীয়া",
    bn: "বাংলা",
    brx: "बड़ो",
    doi: "डोगरी",
    gu: "ગુજરાતી",
    hi: "हिन्दी",
    kn: "ಕನ್ನಡ",
    ks: "कॉशुर",
    kok: "कोंकणी",
    mai: "मैथिली",
    ml: "മലയാളം",
    mni: "মൈতৈലോൻ",
    mr: "मराठी",
    ne: "नेपाली",
    or: "ଓଡ଼ିଆ",
    pa: "ਪੰਜਾਬੀ",
    sa: "संस्कृतम्",
    sat: "ᱥᱟᱱᱛᱟᱲᱤ",
    sd: "سنڌي",
    ta: "தமிழ்",
    te: "తెలుగు",
    ur: "اردو"
};

const TRANSLATIONS = {
    en: {
        dashboard: "Dashboard",
        scanner: "Disease Scanner",
        history: "Prediction History",
        statistics: "Statistics",
        logout: "Logout",
        language: "Language",

        scannerSubtitle: "AI-Based Plant Disease Detection System",
        plantDetection: "Plant Disease Detection",
        plantDetectionDescription: "Analyze your plant leaf using our AI-powered detection model.",
        startAnalysis: "Start Your Plant Health Analysis",
        startAnalysisDescription: "Upload a leaf image or capture one using your camera.",
        uploadCapture: "Upload or Capture Plant Leaf Image",
        uploadDescription: "Choose an existing image or use your device camera.",
        chooseImage: "Choose Image",
        openCamera: "Open Camera",
        supportedFormats: "Supported formats: JPG, JPEG and PNG. Maximum size: 5 MB.",
        liveCamera: "Live Camera",
        capturePhoto: "Capture Photo",
        stopCamera: "Stop Camera",
        cameraPosition: "Position the leaf clearly inside the camera view.",
        selectedPreview: "Selected Image Preview",
        analyzePlant: "Analyze Plant",
        predictionResult: "AI Prediction Result",
        condition: "Condition",
        confidence: "Confidence",
        symptoms: "Symptoms",
        causes: "Causes",
        spread: "How the Disease Spreads",
        treatment: "Recommended Treatment",
        prevention: "Prevention Methods",
        farmerGuidance: "Farmer Guidance",
        topPredictions: "Top 3 AI Predictions",
        downloadReport: "Download PDF Disease Report",
        note: "Note: AI predictions are estimates. Confirm the condition before applying any treatment. Follow local agricultural recommendations and product label instructions.",
        tips: "Tips for Accurate Detection",
        tip1: "Use a clear and well-lit photograph.",
        tip2: "Make sure the plant leaf is clearly visible.",
        tip3: "Avoid blurry, dark or damaged photographs.",
        tip4: "Use one leaf per image whenever possible.",
        footer: "Smart Agriculture Disease Detection System | AI Powered",
        healthy: "Healthy",
        disease: "Disease",
        pest: "Pest",
        viralDisease: "Viral Disease",
        noInformation: "No information available.",
        noSymptoms: "No symptom information available.",
        noCause: "No cause information available.",
        noSpread: "No spread information available.",
        noGuidance: "No farmer guidance available.",
        selectImage: "Please select or capture a plant leaf image.",
        invalidImage: "Please select a JPG or PNG image.",
        imageTooLarge: "Image size must not exceed 5 MB.",
        imageSelected: "Image selected successfully.",
        clickAnalyze: "Click Analyze Plant to detect the disease.",
        cameraStopped: "Camera stopped.",
        cameraPermission: "Requesting camera permission...",
        cameraReady: "Camera ready. Position your plant leaf and capture a photo.",
        cameraUnavailable: "Camera requires localhost or HTTPS.",
        cameraError: "Unable to open camera. Please check browser permissions.",
        openCameraFirst: "Please open the camera first.",
        captureError: "Unable to capture image.",
        photoCaptured: "Photo captured successfully!",
        serverError: "Unable to connect to the server. Please try again.",
        loginRequired: "Please log in first.",
        loginVerification: "Unable to verify login.",
        analyzeFirst: "Please select or capture a plant leaf image first.",
        analyzing: "Analyzing...",
        pleaseWait: "Analyzing your plant image. Please wait...",
        predictionFailed: "Prediction failed.",
        reportFirst: "Please analyze a plant image first.",
        allowPopups: "Please allow pop-ups for this website and try again.",
        reportError: "Unable to generate the report. Please try again.",
        printReport: "Print / Save as PDF",
        reportTitle: "Plant Disease Report",
        reportDate: "Report Date",
        reportImage: "Plant Leaf Image",
        diseasePrediction: "Disease Prediction",
        important: "Important:",
        reportDisclaimer: "AI predictions are estimates, not confirmed diagnoses. Seek appropriate agricultural advice before applying treatments.",
        reportFooter: "Smart Agriculture Disease Detection System"
    },

    hi: {
        dashboard: "डैशबोर्ड",
        scanner: "पौधों की बीमारी की जाँच",
        history: "जाँच का इतिहास",
        statistics: "आँकड़े",
        logout: "लॉग आउट",
        language: "भाषा",

        scannerSubtitle: "एआई आधारित पौधों की बीमारी पहचान प्रणाली",
        plantDetection: "पौधों में रोग की पहचान",
        plantDetectionDescription: "हमारे एआई मॉडल की मदद से अपने पौधे की पत्ती की जाँच करें।",
        startAnalysis: "पौधे के स्वास्थ्य की जाँच शुरू करें",
        startAnalysisDescription: "पत्ती की तस्वीर अपलोड करें या कैमरे से तस्वीर लें।",
        uploadCapture: "पत्ती की तस्वीर अपलोड करें या लें",
        uploadDescription: "पहले से मौजूद तस्वीर चुनें या अपने डिवाइस का कैमरा इस्तेमाल करें।",
        chooseImage: "तस्वीर चुनें",
        openCamera: "कैमरा खोलें",
        supportedFormats: "समर्थित फॉर्मेट: JPG, JPEG और PNG। अधिकतम आकार: 5 MB।",
        liveCamera: "लाइव कैमरा",
        capturePhoto: "तस्वीर लें",
        stopCamera: "कैमरा बंद करें",
        cameraPosition: "पत्ती को कैमरे के सामने साफ़ तरीके से रखें।",
        selectedPreview: "चुनी गई तस्वीर का पूर्वावलोकन",
        analyzePlant: "पौधे की जाँच करें",
        predictionResult: "एआई जाँच परिणाम",
        condition: "स्थिति",
        confidence: "विश्वास स्तर",
        symptoms: "लक्षण",
        causes: "कारण",
        spread: "रोग कैसे फैलता है",
        treatment: "अनुशंसित उपचार",
        prevention: "रोकथाम के तरीके",
        farmerGuidance: "किसानों के लिए सलाह",
        topPredictions: "एआई की शीर्ष 3 भविष्यवाणियाँ",
        downloadReport: "पीडीएफ रोग रिपोर्ट डाउनलोड करें",
        note: "ध्यान दें: एआई की भविष्यवाणी केवल एक अनुमान है। उपचार करने से पहले बीमारी की पुष्टि करें। स्थानीय कृषि सलाह और उत्पाद के निर्देशों का पालन करें।",
        tips: "सही परिणाम पाने के लिए सुझाव",
        tip1: "साफ़ और अच्छी रोशनी वाली तस्वीर लें।",
        tip2: "पौधे की पत्ती तस्वीर में साफ़ दिखाई देनी चाहिए।",
        tip3: "धुंधली, अंधेरी या खराब तस्वीरों से बचें।",
        tip4: "जहाँ संभव हो, एक तस्वीर में केवल एक पत्ती रखें।",
        footer: "स्मार्ट कृषि रोग पहचान प्रणाली | एआई आधारित",
        healthy: "स्वस्थ",
        disease: "रोग",
        pest: "कीट",
        viralDisease: "वायरल रोग",
        noInformation: "कोई जानकारी उपलब्ध नहीं है।",
        noSymptoms: "लक्षणों की जानकारी उपलब्ध नहीं है।",
        noCause: "कारणों की जानकारी उपलब्ध नहीं है।",
        noSpread: "रोग के फैलने की जानकारी उपलब्ध नहीं है।",
        noGuidance: "किसानों के लिए कोई सलाह उपलब्ध नहीं है।",
        selectImage: "कृपया पौधे की पत्ती की तस्वीर चुनें या लें।",
        invalidImage: "कृपया JPG या PNG तस्वीर चुनें।",
        imageTooLarge: "तस्वीर का आकार 5 MB से अधिक नहीं होना चाहिए।",
        imageSelected: "तस्वीर सफलतापूर्वक चुनी गई।",
        clickAnalyze: "बीमारी की पहचान करने के लिए पौधे की जाँच करें पर क्लिक करें।",
        cameraStopped: "कैमरा बंद हो गया है।",
        cameraPermission: "कैमरे की अनुमति माँगी जा रही है...",
        cameraReady: "कैमरा तैयार है। पत्ती को सही जगह रखें और तस्वीर लें।",
        cameraUnavailable: "कैमरे के लिए localhost या HTTPS आवश्यक है।",
        cameraError: "कैमरा नहीं खुल सका। ब्राउज़र की अनुमति जाँचें।",
        openCameraFirst: "कृपया पहले कैमरा खोलें।",
        captureError: "तस्वीर नहीं ली जा सकी।",
        photoCaptured: "तस्वीर सफलतापूर्वक ली गई!",
        serverError: "सर्वर से कनेक्ट नहीं हो सका। कृपया फिर से प्रयास करें।",
        loginRequired: "कृपया पहले लॉग इन करें।",
        loginVerification: "लॉगिन की पुष्टि नहीं हो सकी।",
        analyzeFirst: "कृपया पहले पौधे की पत्ती की तस्वीर चुनें या लें।",
        analyzing: "जाँच हो रही है...",
        pleaseWait: "आपकी तस्वीर की जाँच हो रही है। कृपया प्रतीक्षा करें...",
        predictionFailed: "बीमारी की पहचान नहीं हो सकी।",
        reportFirst: "कृपया पहले पौधे की तस्वीर की जाँच करें।",
        allowPopups: "कृपया इस वेबसाइट के लिए पॉप-अप की अनुमति दें और फिर प्रयास करें।",
        reportError: "रिपोर्ट तैयार नहीं हो सकी। कृपया फिर से प्रयास करें।",
        printReport: "प्रिंट करें / पीडीएफ के रूप में सेव करें",
        reportTitle: "पौधों की बीमारी की रिपोर्ट",
        reportDate: "रिपोर्ट की तारीख",
        reportImage: "पौधे की पत्ती की तस्वीर",
        diseasePrediction: "बीमारी की पहचान",
        important: "महत्वपूर्ण:",
        reportDisclaimer: "एआई की भविष्यवाणी केवल अनुमान है, निश्चित निदान नहीं। उपचार करने से पहले कृषि विशेषज्ञ की सलाह लें।",
        reportFooter: "स्मार्ट कृषि रोग पहचान प्रणाली"
    },

    kn: {
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        scanner: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ ಸಾಧನ",
        history: "ಪರಿಶೀಲನೆ ಇತಿಹಾಸ",
        statistics: "ಅಂಕಿಅಂಶಗಳು",
        logout: "ಲಾಗ್ ಔಟ್",
        language: "ಭಾಷೆ",

        scannerSubtitle: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಆಧಾರಿತ ಸಸ್ಯ ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ",
        plantDetection: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ",
        plantDetectionDescription: "ನಮ್ಮ AI ಮಾದರಿಯನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಸಸ್ಯದ ಎಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        startAnalysis: "ಸಸ್ಯದ ಆರೋಗ್ಯ ಪರಿಶೀಲನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ",
        startAnalysisDescription: "ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕ್ಯಾಮೆರಾದಿಂದ ಚಿತ್ರ ತೆಗೆಯಿರಿ.",
        uploadCapture: "ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ",
        uploadDescription: "ಈಗಾಗಲೇ ಇರುವ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಸಾಧನದ ಕ್ಯಾಮೆರಾ ಬಳಸಿ.",
        chooseImage: "ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ",
        openCamera: "ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ",
        supportedFormats: "ಬೆಂಬಲಿತ ಫೈಲ್‌ಗಳು: JPG, JPEG ಮತ್ತು PNG. ಗರಿಷ್ಠ ಗಾತ್ರ: 5 MB.",
        liveCamera: "ನೇರ ಕ್ಯಾಮೆರಾ",
        capturePhoto: "ಚಿತ್ರ ಸೆರೆಹಿಡಿಯಿರಿ",
        stopCamera: "ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ",
        cameraPosition: "ಎಲೆಯನ್ನು ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವಂತೆ ಇರಿಸಿ.",
        selectedPreview: "ಆಯ್ಕೆಮಾಡಿದ ಚಿತ್ರದ ಪೂರ್ವವೀಕ್ಷಣೆ",
        analyzePlant: "ಸಸ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ",
        predictionResult: "AI ಪರಿಶೀಲನೆಯ ಫಲಿತಾಂಶ",
        condition: "ಸ್ಥಿತಿ",
        confidence: "ವಿಶ್ವಾಸದ ಮಟ್ಟ",
        symptoms: "ಲಕ್ಷಣಗಳು",
        causes: "ಕಾರಣಗಳು",
        spread: "ರೋಗ ಹೇಗೆ ಹರಡುತ್ತದೆ",
        treatment: "ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ",
        prevention: "ತಡೆಗಟ್ಟುವ ವಿಧಾನಗಳು",
        farmerGuidance: "ರೈತರಿಗೆ ಮಾರ್ಗದರ್ಶನ",
        topPredictions: "AI ಯ ಪ್ರಮುಖ 3 ಊಹೆಗಳು",
        downloadReport: "PDF ರೋಗ ವರದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        note: "ಗಮನಿಸಿ: AI ಫಲಿತಾಂಶಗಳು ಅಂದಾಜು ಮಾತ್ರ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ರೋಗವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ಸಲಹೆ ಮತ್ತು ಉತ್ಪನ್ನದ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ.",
        tips: "ಸರಿಯಾದ ಫಲಿತಾಂಶ ಪಡೆಯಲು ಸಲಹೆಗಳು",
        tip1: "ಸ್ಪಷ್ಟವಾದ ಮತ್ತು ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿರುವ ಚಿತ್ರವನ್ನು ಬಳಸಿ.",
        tip2: "ಸಸ್ಯದ ಎಲೆ ಚಿತ್ರದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಬೇಕು.",
        tip3: "ಮಸುಕಾದ, ಕತ್ತಲೆಯ ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ಚಿತ್ರಗಳನ್ನು ತಪ್ಪಿಸಿ.",
        tip4: "ಸಾಧ್ಯವಾದಷ್ಟು ಒಂದು ಚಿತ್ರದಲ್ಲಿ ಒಂದು ಎಲೆಯನ್ನು ಮಾತ್ರ ಬಳಸಿ.",
        footer: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ | AI ಆಧಾರಿತ",
        healthy: "ಆರೋಗ್ಯಕರ",
        disease: "ರೋಗ",
        pest: "ಕೀಟ",
        viralDisease: "ವೈರಲ್ ರೋಗ",
        noInformation: "ಯಾವುದೇ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noSymptoms: "ಲಕ್ಷಣಗಳ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noCause: "ಕಾರಣಗಳ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noSpread: "ರೋಗ ಹರಡುವಿಕೆಯ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        noGuidance: "ರೈತರಿಗೆ ಯಾವುದೇ ಮಾರ್ಗದರ್ಶನ ಲಭ್ಯವಿಲ್ಲ.",
        selectImage: "ದಯವಿಟ್ಟು ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ.",
        invalidImage: "ದಯವಿಟ್ಟು JPG ಅಥವಾ PNG ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        imageTooLarge: "ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಮೀರಬಾರದು.",
        imageSelected: "ಚಿತ್ರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ.",
        clickAnalyze: "ರೋಗ ಪತ್ತೆ ಮಾಡಲು ಸಸ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ ಎಂಬುದನ್ನು ಒತ್ತಿರಿ.",
        cameraStopped: "ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಲಾಗಿದೆ.",
        cameraPermission: "ಕ್ಯಾಮೆರಾ ಅನುಮತಿಯನ್ನು ಕೇಳಲಾಗುತ್ತಿದೆ...",
        cameraReady: "ಕ್ಯಾಮೆರಾ ಸಿದ್ಧವಾಗಿದೆ. ಎಲೆಯನ್ನು ಸರಿಯಾಗಿ ಇರಿಸಿ ಮತ್ತು ಚಿತ್ರ ತೆಗೆಯಿರಿ.",
        cameraUnavailable: "ಕ್ಯಾಮೆರಾ ಬಳಸಲು localhost ಅಥವಾ HTTPS ಅಗತ್ಯವಿದೆ.",
        cameraError: "ಕ್ಯಾಮೆರಾ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        openCameraFirst: "ದಯವಿಟ್ಟು ಮೊದಲು ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ.",
        captureError: "ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        photoCaptured: "ಚಿತ್ರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ!",
        serverError: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        loginRequired: "ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.",
        loginVerification: "ಲಾಗಿನ್ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        analyzeFirst: "ದಯವಿಟ್ಟು ಮೊದಲು ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ.",
        analyzing: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
        pleaseWait: "ನಿಮ್ಮ ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ...",
        predictionFailed: "ರೋಗ ಪತ್ತೆ ವಿಫಲವಾಗಿದೆ.",
        reportFirst: "ದಯವಿಟ್ಟು ಮೊದಲು ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಿ.",
        allowPopups: "ದಯವಿಟ್ಟು ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಪಾಪ್-ಅಪ್ ಅನುಮತಿಸಿ ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        reportError: "ವರದಿಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        printReport: "ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",
        reportTitle: "ಸಸ್ಯ ರೋಗ ವರದಿ",
        reportDate: "ವರದಿ ದಿನಾಂಕ",
        reportImage: "ಸಸ್ಯದ ಎಲೆಯ ಚಿತ್ರ",
        diseasePrediction: "ರೋಗದ ಮುನ್ಸೂಚನೆ",
        important: "ಮುಖ್ಯ ಸೂಚನೆ:",
        reportDisclaimer: "AI ಫಲಿತಾಂಶಗಳು ಅಂದಾಜು ಮಾತ್ರ; ಖಚಿತ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
        reportFooter: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ"
    }
};

function getSavedLanguage() {
    const saved = localStorage.getItem("plantAppLanguage");
    return LANGUAGES[saved] ? saved : "en";
}

function getTranslation(key) {
    const selected = getSavedLanguage();
    const translations = TRANSLATIONS[selected] || TRANSLATIONS.en;
    return translations[key] || TRANSLATIONS.en[key] || key;
}

function applyLanguage(language) {
    const selected = LANGUAGES[language] ? language : "en";
    const translations = TRANSLATIONS[selected] || TRANSLATIONS.en;

    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent =
            translations[key] ||
            TRANSLATIONS.en[key] ||
            element.textContent;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder =
            translations[key] ||
            TRANSLATIONS.en[key] ||
            element.placeholder;
    });

    localStorage.setItem("plantAppLanguage", selected);

    const selector = document.getElementById("app-language-selector");
    if (selector) {
        selector.value = selected;
    }

    // Refresh dynamically generated scanner results when language changes.
    if (typeof window.refreshScannerLanguage === "function") {
        window.refreshScannerLanguage();
    }
}

function createLanguageSelector() {
    if (document.getElementById("app-language-selector")) return;

    const wrapper = document.createElement("div");
    wrapper.id = "app-language-wrapper";
    wrapper.style.cssText =
        "position:fixed;top:15px;right:18px;z-index:9999;" +
        "background:white;padding:7px 10px;border-radius:8px;" +
        "box-shadow:0 2px 8px rgba(0,0,0,0.15);";

    const label = document.createElement("label");
    label.htmlFor = "app-language-selector";
    label.textContent = "🌐 Language: ";
    label.style.cssText = "font-size:13px;font-weight:600;";

    const selector = document.createElement("select");
    selector.id = "app-language-selector";
    selector.setAttribute("aria-label", "Select language");
    selector.style.cssText =
        "max-width:155px;padding:6px;border:1px solid #ccc;" +
        "border-radius:5px;background:white;";

    Object.entries(LANGUAGES).forEach(([code, name]) => {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = name;
        selector.appendChild(option);
    });

    selector.addEventListener("change", () => {
        applyLanguage(selector.value);
    });

    wrapper.appendChild(label);
    wrapper.appendChild(selector);
    document.body.appendChild(wrapper);

    applyLanguage(getSavedLanguage());
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createLanguageSelector);
} else {
    createLanguageSelector();
}
