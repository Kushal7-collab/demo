/*
 * Demo Care Clinic - ALL editable content lives in this one file.
 * To set up a real clinic, replace every value below (names, phone,
 * address, doctors, rates, last-updated date, siteUrl, and the
 * patient-information sample text), set demoMode to false, and use
 * the clinic's own details.
 * Nothing here is fetched from a server; just save and reload.
 */
window.CLINIC_DATA = {

  /* Live website address (used for the poster QR code).
     Replace this placeholder with the real deployed URL, e.g.
     "https://yourclinic.github.io/" (GitHub Pages) - see README.md. */
  siteUrl: "https://example.github.io/demo-care-clinic/",

  /* Google Maps link opened by the Directions button. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Demo+Care+Clinic+Pune+Maharashtra",

  /* Demo mode: while true, the Call and WhatsApp buttons do not dial -
     they show a "disabled in demo" message instead, and the phone
     number is plain text (not a tel: link). Set to false for a real
     clinic after replacing the fake numbers below. */
  demoMode: true,

  /* Obviously fake demo contact numbers - replace with the real ones. */
  phoneDisplay: "+91 90000 00000",
  phoneTel: "+919000000000",
  whatsappNumber: "919000000000", /* country code + number, no "+" or spaces */

  /* ---- Clinic details per language ---- */
  clinicName: {
    en: "Demo Care Clinic",
    mr: "डेमो केअर क्लिनिक",
    hi: "डेमो केयर क्लिनिक"
  },
  tagline: {
    en: "General OPD Clinic",
    mr: "सामान्य ओपीडी क्लिनिक",
    hi: "सामान्य ओपीडी क्लिनिक"
  },
  address: {
    en: ["Shop 4, Demo Plaza, Sample Road,", "Pune, Maharashtra - 411001"],
    mr: ["दुकान क्रमांक ४, डेमो प्लाझा, सॅम्पल रोड,", "पुणे, महाराष्ट्र - ४११००१"],
    hi: ["दुकान नंबर ४, डेमो प्लाज़ा, सैंपल रोड,", "पुणे, महाराष्ट्र - ४११००१"]
  },
  timings: {
    en: "Mon-Sat 9 AM - 8 PM | Sun 10 AM - 1 PM",
    mr: "सोम-शनि सकाळी ९ - रात्री ८ | रवि सकाळी १० - दुपारी १",
    hi: "सोम-शनि सुबह ९ - रात ८ | रवि सुबह १० - दोपहर १"
  },

  /* Date the rate list was last changed. Shown on screen and in print.
     Format: YYYY-MM-DD. Update this whenever rates change. */
  ratesLastUpdated: "2026-12-30",

  /* ---- Doctors (obviously fake names and registration numbers) ---- */
  doctors: [
    {
      name: { en: "Dr. Asha Example", mr: "डॉ. आशा एक्झाम्पल", hi: "डॉ. आशा एग्ज़ाम्पल" },
      qualification: "MBBS, MD (General Medicine)",
      regNo: "DEMO-MH-000001"
    },
    {
      name: { en: "Dr. Rahul Sample", mr: "डॉ. राहुल सॅम्पल", hi: "डॉ. राहुल सैंपल" },
      qualification: "MBBS, DCH (Child Health)",
      regNo: "DEMO-MH-000002"
    },
    {
      name: { en: "Dr. Sneha Demo", mr: "डॉ. स्नेहा डेमो", hi: "डॉ. स्नेहा डेमो" },
      qualification: "MBBS, DVD (Skin)",
      regNo: "DEMO-MH-000003"
    }
  ],

  /* ---- Rate list: price in rupees (₹), name in 3 languages ---- */
  rates: [
    { category: "consultation", price: 300, name: { en: "General consultation (new patient)", mr: "सामान्य सल्ला (नवीन रुग्ण)", hi: "सामान्य परामर्श (नया रोगी)" } },
    { category: "consultation", price: 150, name: { en: "Follow-up consultation (within 7 days)", mr: "फॉलो-अप सल्ला (७ दिवसांच्या आत)", hi: "फॉलो-अप परामर्श (७ दिनों के भीतर)" } },
    { category: "consultation", price: 250, name: { en: "Senior citizen consultation", mr: "ज्येष्ठ नागरिक सल्ला", hi: "वरिष्ठ नागरिक परामर्श" } },
    { category: "procedures", price: 200, name: { en: "Wound dressing (basic)", mr: "जखमेची मलमपट्टी (साधी)", hi: "घाव की पट्टी (साधारण)" } },
    { category: "procedures", price: 300, name: { en: "Nebulisation", mr: "नेब्युलायझर", hi: "नेब्युलाइज़र" } },
    { category: "procedures", price: 500, name: { en: "IV fluids administration", mr: "IV सलाईन / द्रवपदार्थ देणे", hi: "IV सलाइन / द्रव देना" } },
    { category: "procedures", price: 150, name: { en: "Stitch removal", mr: "टाके काढणे", hi: "टांके निकालना" } },
    { category: "tests", price: 100, name: { en: "Blood pressure check", mr: "रक्तदाब तपासणी", hi: "रक्तचाप जाँच" } },
    { category: "tests", price: 100, name: { en: "Blood sugar test (random)", mr: "रक्तातील साखर तपासणी", hi: "रक्त शर्करा जाँच" } },
    { category: "tests", price: 300, name: { en: "ECG", mr: "ECG (हृदय तपासणी)", hi: "ECG (हृदय जाँच)" } },
    { category: "tests", price: 350, name: { en: "CBC (Complete Blood Count)", mr: "CBC (पूर्ण रक्त गणना)", hi: "CBC (पूर्ण रक्त गणना)" } }
  ],

  categories: ["consultation", "procedures", "tests"],

  /* ---- All interface text in 3 languages ---- */
  i18n: {
    en: {
      demoBanner: "DEMO - SAMPLE DATA ONLY",
      demoBannerSub: "Fictional clinic for demonstration - names, numbers and prices are examples.",
      addressLabel: "Address",
      timingsLabel: "Timings",
      call: "Call Clinic",
      whatsapp: "WhatsApp",
      directions: "Directions",
      demoDisabledMessage: "Disabled in demo - sample data only, so calling and WhatsApp are turned off.",
      whatsappMessage: "Hello Demo Care Clinic, I would like to ask about an appointment.",
      rateListTitle: "Rate List",
      lastUpdated: "Last updated",
      searchLabel: "Search services",
      searchPlaceholder: "Search e.g. consultation, blood test...",
      printRateList: "Print rate list",
      printPoster: "Print poster",
      posterHint: "Wall poster with QR code (A4).",
      categoryNames: { consultation: "Consultation", procedures: "Procedures", tests: "Tests / Investigations" },
      service: "Service",
      price: "Price",
      noResults: "No services match your search.",
      doctorsTitle: "Our Doctors",
      qualification: "Qualification",
      regNo: "Reg. No.",
      patientInfoTitle: "Patient Information",
      patientRightsTitle: "Patient Rights",
      requestRecordsTitle: "Requesting a Bill or Medical Records",
      sampleBadge: "Sample",
      rightsSample: "Sample text: the clinic will explain your condition, treatment options and charges, and keep your personal information private.",
      billSample: "Sample text: to request a bill or copies of records, ask at the reception desk with your visit details. The clinic will confirm the process and timeline.",
      footerNote: "Demo website template. Replace all content in data.js before real use. This website makes no claim of government approval or legal compliance.",
      posterTitle: "Rate List",
      posterSub: "Scan the QR code to see the rate list on your phone.",
      posterOrVisit: "Or visit:",
      backToRateList: "Back to rate list",
      printPosterButton: "Print poster",
      printHint: "Tip: choose A4, portrait. Headers and footers can be turned off in the print dialog."
    },
    mr: {
      demoBanner: "डेमो - केवळ नमुना डेटा",
      demoBannerSub: "काल्पनिक क्लिनिक - केवळ प्रात्यक्षिकासाठी. नावे, नंबर आणि दर ही उदाहरणे आहेत.",
      addressLabel: "पत्ता",
      timingsLabel: "वेळा",
      call: "क्लिनिकला कॉल करा",
      whatsapp: "WhatsApp",
      directions: "दिशानिर्देश / मॅप",
      demoDisabledMessage: "डेमोमध्ये अक्षम - हा नमुना डेटा आहे, म्हणून कॉल आणि WhatsApp बंद आहेत.",
      whatsappMessage: "नमस्कार डेमो केअर क्लिनिक, मला अपॉइंटमेंटबद्दल विचारायचे आहे.",
      rateListTitle: "दर यादी",
      lastUpdated: "शेवटचे अपडेट",
      searchLabel: "सेवा शोधा",
      searchPlaceholder: "शोधा, उदा. सल्ला, रक्त तपासणी...",
      printRateList: "दर यादी छापा",
      printPoster: "पोस्टर छापा (A4)",
      posterHint: "QR कोडसह भिंतीचे पोस्टर (A4).",
      categoryNames: { consultation: "सल्ला", procedures: "प्रक्रिया / उपचार", tests: "तपासण्या" },
      service: "सेवा",
      price: "दर",
      noResults: "तुमच्या शोधाशी कोणतीही सेवा जुळत नाही.",
      doctorsTitle: "आमचे डॉक्टर",
      qualification: "पात्रता",
      regNo: "नोंदणी क्र.",
      patientInfoTitle: "रुग्ण माहिती",
      patientRightsTitle: "रुग्णांचे हक्क",
      requestRecordsTitle: "बिल किंवा वैद्यकीय नोंदींची विनंती",
      sampleBadge: "नमुना",
      rightsSample: "नमुना मजकूर: क्लिनिक तुमची स्थिती, उपचारांचे पर्याय आणि शुल्क समजावून सांगेल आणि तुमची वैयक्तिक माहिती गोपनीय ठेवेल.",
      billSample: "नमुना मजकूर: बिल किंवा रेकॉर्डच्या प्रतींसाठी तुमच्या भेटीचे तपशील घेऊन रिसेप्शन डेस्कवर विचारा. प्रक्रिया आणि वेळ क्लिनिक कळवेल.",
      footerNote: "डेमो वेबसाइट टेम्पलेट. खऱ्या वापरापूर्वी data.js मधील सर्व मजकूर बदला. ही वेबसाइट सरकारी मंजुरी किंवा कायदेशीर अनुपालन असल्याचा दावा करत नाही.",
      posterTitle: "दर यादी",
      posterSub: "दर यादी फोनवर पाहण्यासाठी QR कोड स्कॅन करा.",
      posterOrVisit: "किंवा भेट द्या:",
      backToRateList: "दर यादीवर परत जा",
      printPosterButton: "पोस्टर छापा",
      printHint: "टीप: A4, उभा (portrait) आकार निवडा. प्रिंट डायलॉगमध्ये हेडर/फूटर बंद करता येतात."
    },
    hi: {
      demoBanner: "डेमो - केवल नमूना डेटा",
      demoBannerSub: "काल्पनिक क्लिनिक - केवल प्रदर्शन के लिए। नाम, नंबर और दर उदाहरण हैं।",
      addressLabel: "पता",
      timingsLabel: "समय",
      call: "क्लिनिक को कॉल करें",
      whatsapp: "WhatsApp",
      directions: "दिशा / मैप",
      demoDisabledMessage: "डेमो में अक्षम - यह नमूना डेटा है, इसलिए कॉल और WhatsApp बंद हैं।",
      whatsappMessage: "नमस्ते डेमो केयर क्लिनिक, मुझे नियुक्ति के बारे में पूछना है।",
      rateListTitle: "दर सूची",
      lastUpdated: "अंतिम अपडेट",
      searchLabel: "सेवाएँ खोजें",
      searchPlaceholder: "खोजें, जैसे परामर्श, रक्त जाँच...",
      printRateList: "दर सूची छापें",
      printPoster: "पोस्टर छापें (A4)",
      posterHint: "QR कोड के साथ दीवार पोस्टर (A4)।",
      categoryNames: { consultation: "परामर्श", procedures: "प्रक्रियाएँ / उपचार", tests: "जाँचें" },
      service: "सेवा",
      price: "दर",
      noResults: "आपकी खोज से कोई सेवा मेल नहीं खाती।",
      doctorsTitle: "हमारे डॉक्टर",
      qualification: "योग्यता",
      regNo: "पंजीकरण सं.",
      patientInfoTitle: "रोगी जानकारी",
      patientRightsTitle: "रोगी अधिकार",
      requestRecordsTitle: "बिल या मेडिकल रिकॉर्ड का अनुरोध",
      sampleBadge: "नमूना",
      rightsSample: "नमूना पाठ: क्लिनिक आपकी स्थिति, उपचार के विकल्प और शुल्क समझाएगा, और आपकी व्यक्तिगत जानकारी गोपनीय रखेगा।",
      billSample: "नमूना पाठ: बिल या रिकॉर्ड की प्रति के लिए अपनी मुलाक़ात का विवरण लेकर रिसेप्शन डेस्क पर पूछें। प्रक्रिया और समय क्लिनिक बताएगा।",
      footerNote: "डेमो वेबसाइट टेम्पलेट। असली उपयोग से पहले data.js की सारी सामग्री बदलें। यह वेबसाइट सरकारी अनुमोदन या कानूनी अनुपालन का दावा नहीं करती है।",
      posterTitle: "दर सूची",
      posterSub: "दर सूची फ़ोन पर देखने के लिए QR कोड स्कैन करें।",
      posterOrVisit: "या देखें:",
      backToRateList: "दर सूची पर वापस जाएँ",
      printPosterButton: "पोस्टर छापें",
      printHint: "सुझाव: A4, portrait चुनें। प्रिंट डायलॉग में हेडर/फूटर बंद किया जा सकता है।"
    }
  }
};
