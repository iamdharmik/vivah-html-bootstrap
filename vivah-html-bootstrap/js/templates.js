(function (global) {
  'use strict';

  var TEMPLATES = [
    {
      id: 'royal-maroon-gold',
      name: 'Royal Maroon Gold',
      subtitle: 'Scalloped Gold Arch & Calligraphy',
      badge: 'Royal',
      category: 'traditional',
      layoutVariant: 'royal-maroon-gold',
      isDarkTheme: true,
      description:
        'Deep royal maroon backdrop with scalloped gold mandala borders, calligraphy Ganesh invocation, and crisp ivory typography.',
      primaryColor: '#E6B84C',
      secondaryColor: '#D4AF37',
      surfaceTint: '#4B060B',
      borderColor: '#E6B84C',
      textColor: '#FAF3E0',
      labelColor: '#FAF3E0',
      headingAlign: 'left',
      photoPosition: 'top-right',
      defaultPhotoShape: 'square',
      defaultInvocation: 'श्री गणेशाय नमः',
      defaultTitle: '',
      defaultEmblem: 'none',
      borderStyle: 'ornate',
      showOmWatermark: false
    },
    {
      id: 'blush-floral',
      name: 'Blush Pink Floral',
      subtitle: 'Burgundy Double Frame & Corners',
      badge: 'Classic',
      category: 'traditional',
      layoutVariant: 'blush-floral',
      isDarkTheme: false,
      description:
        'Soft blush rose-pink sheet framed by double burgundy borders, corner floral flourishes, and clean editorial typography.',
      primaryColor: '#6B1829',
      secondaryColor: '#8C2D41',
      surfaceTint: '#FCEFF2',
      borderColor: '#6B1829',
      textColor: '#1F1F1F',
      labelColor: '#525252',
      headingAlign: 'left',
      photoPosition: 'top-right',
      defaultPhotoShape: 'rounded',
      defaultInvocation: '॥ ॐ गणेशाय नमः ॥',
      defaultTitle: 'BIODATA',
      defaultEmblem: 'ganesha',
      borderStyle: 'double',
      showOmWatermark: false
    },
    {
      id: 'ivory-gold-scroll',
      name: 'Ivory Gold Scrollwork',
      subtitle: 'Botanical Corners & Centered Headings',
      badge: 'Elegant',
      category: 'modern',
      layoutVariant: 'ivory-gold-scroll',
      isDarkTheme: false,
      description:
        'Crisp ivory layout with leafy gold corner scrollwork, side diamond border accents, and centered section headings.',
      primaryColor: '#A68B3C',
      secondaryColor: '#C5AA55',
      surfaceTint: '#FFFFFF',
      borderColor: '#A68B3C',
      textColor: '#1A1A1A',
      labelColor: '#3F3F3F',
      headingAlign: 'center',
      photoPosition: 'top-right',
      defaultPhotoShape: 'square',
      defaultInvocation: '',
      defaultTitle: 'BIODATA',
      defaultEmblem: 'none',
      borderStyle: 'geometric',
      showOmWatermark: false
    },
    {
      id: 'midnight-teal-mandala',
      name: 'Midnight Teal Mandala',
      subtitle: 'Centered Portrait & Gold Mandalas',
      badge: 'Premium',
      category: 'royal',
      layoutVariant: 'midnight-teal-mandala',
      isDarkTheme: true,
      description:
        'Deep peacock-teal design with gold corner & edge mandalas, centered circular portrait, and luminous gold labels.',
      primaryColor: '#E5C158',
      secondaryColor: '#D4AF37',
      surfaceTint: '#05333C',
      borderColor: '#D4AF37',
      textColor: '#FFFFFF',
      labelColor: '#E5C158',
      headingAlign: 'center',
      photoPosition: 'top-center',
      defaultPhotoShape: 'circle',
      defaultInvocation: '',
      defaultTitle: '',
      defaultEmblem: 'none',
      borderStyle: 'ornate',
      showOmWatermark: false
    }
  ];

  var ACCENT_COLOR_SWATCHES = [
    { label: 'Default Theme', value: '' },
    { label: 'Crimson', value: '#800020' },
    { label: 'Royal Gold', value: '#AA7C11' },
    { label: 'Sapphire', value: '#0A1931' },
    { label: 'Emerald', value: '#0F5132' },
    { label: 'Rose', value: '#B85C38' },
    { label: 'Obsidian', value: '#0D0D0D' }
  ];

  var INVOCATION_PRESETS = [
    '॥ श्री गणेशाय नमः ॥',
    '|| Shree Ganeshaya Namah ||',
    '|| Om Namah Shivaya ||',
    '॥ जय श्री कृष्ण ॥',
    'Ik Onkar Satnam',
    'Bismillah-ir-Rahman-ir-Rahim',
    'Namo Arihantanam',
    ''
  ];

  var LANGUAGE_LABELS = {
    en: {
      personalSection: 'Personal & Horoscope Details',
      careerSection: 'Education & Profession',
      familySection: 'Family Background',
      expectationsSection: 'Partner Expectations',
      contactSection: 'Contact Details',
      fullName: 'Full Name',
      dob: 'Date of Birth',
      birthTime: 'Time of Birth',
      birthPlace: 'Place of Birth',
      rashiGothra: 'Rashi / Nakshatra / Gothra',
      height: 'Height',
      complexion: 'Complexion',
      bloodGroup: 'Blood Group',
      manglik: 'Manglik Status',
      diet: 'Dietary Preference',
      religionCaste: 'Religion / Caste',
      hobbies: 'Hobbies & Interests',
      languagesKnown: 'Languages Known',
      education: 'Qualification',
      college: 'University / College',
      occupation: 'Occupation',
      employer: 'Employer / Business',
      workLocation: 'Work Location',
      annualIncome: 'Annual Income',
      fatherName: "Father's Name",
      motherName: "Mother's Name",
      siblings: 'Siblings',
      familyWealth: 'Family Property / Assets',
      nativePlace: 'Native Place',
      contactPhone: 'Contact Number',
      parentPhone: "Parent's Contact",
      address: 'Residential Address',
      email: 'Email Address'
    },
    hi: {
      personalSection: 'व्यक्तिगत एवं कुंडली विवरण',
      careerSection: 'शिक्षा एवं व्यवसाय',
      familySection: 'पारिवारिक विवरण',
      expectationsSection: 'जीवनसाथी से अपेक्षाएं',
      contactSection: 'संपर्क विवरण',
      fullName: 'पूरा नाम',
      dob: 'जन्म तिथि',
      birthTime: 'जन्म समय',
      birthPlace: 'जन्म स्थान',
      rashiGothra: 'राशि / नक्षत्र / गोत्र',
      height: 'ऊंचाई',
      complexion: 'रंग',
      bloodGroup: 'ब्लड ग्रुप',
      manglik: 'मांगलिक स्थिति',
      diet: 'खान-पान',
      religionCaste: 'धर्म / जाति',
      hobbies: 'रुचियां',
      languagesKnown: 'ज्ञात भाषाएं',
      education: 'शैक्षणिक योग्यता',
      college: 'संस्थान / कॉलेज',
      occupation: 'व्यवसाय / पद',
      employer: 'कंपनी / संस्था',
      workLocation: 'कार्य स्थान',
      annualIncome: 'वार्षिक आय',
      fatherName: 'पिता का नाम',
      motherName: 'माता का नाम',
      siblings: 'भाई-बहन',
      familyWealth: 'पारिवारिक संपत्ति',
      nativePlace: 'मूल निवास',
      contactPhone: 'संपर्क सूत्र',
      parentPhone: 'अभिभावक का नंबर',
      address: 'वर्तमान पता',
      email: 'ईमेल'
    },
    gu: {
      personalSection: 'વ્યક્તિગત અને જન્માક્ષર વિગતો',
      careerSection: 'શિક્ષણ અને વ્યવસાય',
      familySection: 'કૌટુંબિક વિગતો',
      expectationsSection: 'જીવનસાથી અંગે અપેક્ષા',
      contactSection: 'સંપર્ક વિગતો',
      fullName: 'પૂરું નામ',
      dob: 'જન્મ તારીખ',
      birthTime: 'જન્મ સમય',
      birthPlace: 'જન્મ સ્થળ',
      rashiGothra: 'રાશિ / નક્ષત્ર / ગોત્ર',
      height: 'ઊંચાઈ',
      complexion: 'વર્ણ',
      bloodGroup: 'બ્લડ ગ્રુપ',
      manglik: 'માંગલિક સ્થિતિ',
      diet: 'આહાર',
      religionCaste: 'ધર્મ / જ્ઞાતિ',
      hobbies: 'શોખ',
      languagesKnown: 'જાણતી ભાષાઓ',
      education: 'શૈક્ષણિક લાયકાત',
      college: 'કોલેજ / યુનિવર્સિટી',
      occupation: 'વ્યવસાય / હોદ્દો',
      employer: 'કંપની / વ્યવસાયનું નામ',
      workLocation: 'કાર્ય સ્થળ',
      annualIncome: 'વાર્ષિક આવક',
      fatherName: 'પિતાનું નામ',
      motherName: 'માતાનું નામ',
      siblings: 'ભાઈ-બહેન',
      familyWealth: 'કૌટુંબિક મિલકત',
      nativePlace: 'મૂળ વતન',
      contactPhone: 'મોબાઈલ નંબર',
      parentPhone: 'વાલીનો સંપર્ક',
      address: 'રહેઠાણનું સરનામું',
      email: 'ઈમેલ'
    },
    mr: {
      personalSection: 'वैयक्तिक आणि पत्रिका माहिती',
      careerSection: 'शिक्षण आणि नोकरी / व्यवसाय',
      familySection: 'कौटुंबिक माहिती',
      expectationsSection: 'जोडीदाराबद्दल अपेक्षा',
      contactSection: 'संपर्क माहिती',
      fullName: 'संपूर्ण नाव',
      dob: 'जन्म तारीख',
      birthTime: 'जन्म वेळ',
      birthPlace: 'जन्म ठिकाण',
      rashiGothra: 'रास / नक्षत्र / गोत्र',
      height: 'उंची',
      complexion: 'वर्ण',
      bloodGroup: 'रक्तगट',
      manglik: 'मांगलिक',
      diet: 'आहार',
      religionCaste: 'धर्म / जात',
      hobbies: 'छंद',
      languagesKnown: 'अवगत भाषा',
      education: 'शिक्षण',
      college: 'महाविद्यालय / विद्यापीठ',
      occupation: 'नोकरी / व्यवसाय',
      employer: 'कंपनीचे नाव',
      workLocation: 'कामाचे ठिकाण',
      annualIncome: 'वार्षिक उत्पन्न',
      fatherName: 'वडिलांचे नाव',
      motherName: 'आईचे नाव',
      siblings: 'भावंडे',
      familyWealth: 'कौटुंबिक मालमत्ता',
      nativePlace: 'मूळ गाव',
      contactPhone: 'संपर्क क्रमांक',
      parentPhone: 'पालकांचा संपर्क',
      address: 'पत्ता',
      email: 'ईमेल'
    }
  };

  var BIODATA_PLACEHOLDERS = {
    fullName: 'e.g. Devendra R. Patel',
    dob: 'e.g. Oct 14, 1996',
    birthTime: 'e.g. 08:35 AM',
    birthPlace: 'e.g. Ahmedabad, Gujarat',
    rashiGothra: 'e.g. Tula / Chitra / Kashyap',
    height: 'e.g. 5 ft 10 in',
    complexion: 'e.g. Fair',
    bloodGroup: 'e.g. B+ Positive',
    manglik: 'e.g. No',
    diet: 'e.g. Vegetarian',
    religionCaste: 'e.g. Hindu / Patel (Leuva)',
    hobbies: 'e.g. Classical Music, Reading, Badminton',
    languagesKnown: 'e.g. English, Gujarati, Hindi',
    education: 'e.g. B.Tech Computer Science',
    college: 'e.g. NIT Surat',
    occupation: 'e.g. Senior Software Engineer',
    employer: 'e.g. Tech Corp Software',
    workLocation: 'e.g. Pune, Maharashtra',
    annualIncome: 'e.g. ₹ 22 LPA',
    fatherName: 'e.g. Rajesh Patel (Industrialist)',
    motherName: 'e.g. Sunita Patel (Homemaker)',
    siblings: 'e.g. 1 Younger Sister (Married)',
    familyWealth: 'e.g. Owns 3 BHK Residence & Agri Land in Gujarat',
    nativePlace: 'e.g. Anand, Gujarat',
    partnerExpectations:
      'e.g. Looking for a well-educated, family-oriented life partner who values respect and mutual growth.',
    contactPhone: 'e.g. +91 98765 43210',
    parentPhone: 'e.g. +91 98250 11223',
    address: 'e.g. Satellite Road, Ahmedabad, Gujarat',
    email: 'e.g. patel.family@example.com'
  };

  var SAMPLE_BIODATA = {
    templateId: 'royal-maroon-gold',
    language: 'en',
    emblem: 'none',
    invocation: 'श्री गणेशाय नमः',
    documentTitle: '',
    accentColorOverride: '',
    fontStyle: 'serif',
    showPhoto: true,
    photoShape: 'square',
    photoDataUrl: '',
    fullName: 'Devendra R. Patel',
    dob: 'Oct 14, 1996',
    birthTime: '08:35 AM',
    birthPlace: 'Ahmedabad, Gujarat',
    rashiGothra: 'Tula / Chitra / Kashyap',
    height: '5 ft 10 in',
    complexion: 'Fair',
    bloodGroup: 'B+ Positive',
    manglik: 'No',
    diet: 'Vegetarian',
    religionCaste: 'Hindu / Patel (Leuva)',
    hobbies: 'Classical Music, Reading, Badminton',
    languagesKnown: 'English, Gujarati, Hindi',
    education: 'B.Tech Computer Science',
    college: 'NIT Surat',
    occupation: 'Senior Software Engineer',
    employer: 'Tech Corp Software',
    workLocation: 'Pune, Maharashtra',
    annualIncome: '₹ 22 LPA',
    showFamilySection: true,
    fatherName: 'Rajesh Patel (Industrialist)',
    motherName: 'Sunita Patel (Homemaker)',
    siblings: '1 Younger Sister (Married)',
    familyWealth: 'Owns 3 BHK Residence & Agri Land in Gujarat',
    nativePlace: 'Anand, Gujarat',
    showPartnerExpectations: true,
    partnerExpectations:
      'Looking for a well-educated, family-oriented life partner who values respect, warmth, and mutual growth.',
    showContactSection: true,
    contactPhone: '+91 98765 43210',
    parentPhone: '+91 98250 11223',
    address: 'Satellite Road, Ahmedabad, Gujarat',
    email: 'patel.family@example.com',
    removedFields: [],
    customFields: []
  };

  var DEFAULT_BIODATA = {
    templateId: 'royal-maroon-gold',
    language: 'en',
    emblem: 'none',
    invocation: 'श्री गणेशाय नमः',
    documentTitle: '',
    accentColorOverride: '',
    fontStyle: 'serif',
    showPhoto: true,
    photoShape: 'square',
    photoDataUrl: '',
    fullName: '',
    dob: '',
    birthTime: '',
    birthPlace: '',
    rashiGothra: '',
    height: '',
    complexion: '',
    bloodGroup: '',
    manglik: '',
    diet: '',
    religionCaste: '',
    hobbies: '',
    languagesKnown: '',
    education: '',
    college: '',
    occupation: '',
    employer: '',
    workLocation: '',
    annualIncome: '',
    showFamilySection: true,
    fatherName: '',
    motherName: '',
    siblings: '',
    familyWealth: '',
    nativePlace: '',
    showPartnerExpectations: true,
    partnerExpectations: '',
    showContactSection: true,
    contactPhone: '',
    parentPhone: '',
    address: '',
    email: '',
    removedFields: [],
    customFields: []
  };

  var SHOWCASE_PORTRAITS = {
    'royal-maroon-gold': 'assets/portraits/portrait_maroon.jpg',
    'blush-floral': 'assets/portraits/portrait_blush.jpg',
    'ivory-gold-scroll': 'assets/portraits/portrait_ivory.jpg',
    'midnight-teal-mandala': 'assets/portraits/portrait_teal.jpg'
  };

  var TESTIMONIALS = [
    {
      name: 'Rameshbhai & Sunita Patel',
      location: 'Ahmedabad, Gujarat',
      role: 'Parents of Groom',
      quote:
        'We created our son’s Gujarati and English biodata in less than five minutes. The Royal Maroon border and clean A4 print looked like a designer studio card.'
    },
    {
      name: 'Meera Kulkarni',
      location: 'Pune, Maharashtra',
      role: 'Software Engineer',
      quote:
        'Being able to hide fields I did not need and preview everything live before downloading made it effortless. Both my parents loved the Marathi headings.'
    },
    {
      name: 'Mahendra Singh Rathore',
      location: 'Jaipur, Rajasthan',
      role: 'Father of Bride',
      quote:
        'We needed to update job location twice after a transfer—loading the existing biodata with our Pass Code saved us from typing everything from scratch.'
    },
    {
      name: 'Dr. Kavita Shah',
      location: 'Mumbai, Maharashtra',
      role: 'Medical Resident',
      quote:
        'The PNG export stays sharp on every phone without blurred fonts, and the Ivory Gold template felt dignified and modern for our family.'
    }
  ];

  var FAQS = [
    {
      q: 'Is the downloaded PDF formatted cleanly for A4 printouts and WhatsApp sharing?',
      a: 'Yes. All templates render to a crisp high-resolution A4 PDF and a ready-to-share PNG image, with balanced margins and clean regional script typography.'
    },
    {
      q: 'Can I preview my complete biodata before downloading?',
      a: 'Yes. You can customize colors, emblems, photo framing, inspect the complete biodata live, and open the full confirmation preview modal before downloading your PDF or PNG.'
    },
    {
      q: 'Can I edit an existing biodata later if my job, income, or photo changes?',
      a: 'Yes. Every downloaded biodata receives a unique Pass Code. You can load an existing biodata anytime via My Biodatas to update details and re-download.'
    },
    {
      q: 'Can I create a biodata in Hindi, Gujarati, Marathi, or English?',
      a: 'Yes. Choose your preferred section heading language in Step 1 of the builder, and enter or paste Unicode text in Hindi, Gujarati, Marathi, or English.'
    }
  ];

  function getTemplateById(id, allTemplates) {
    var list = Array.isArray(allTemplates) && allTemplates.length ? allTemplates : TEMPLATES;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    for (var j = 0; j < TEMPLATES.length; j++) {
      if (TEMPLATES[j].id === id) return TEMPLATES[j];
    }
    return list[0] || TEMPLATES[0];
  }

  global.VIVAH_DATA = {
    TEMPLATES: TEMPLATES,
    ACCENT_COLOR_SWATCHES: ACCENT_COLOR_SWATCHES,
    INVOCATION_PRESETS: INVOCATION_PRESETS,
    LANGUAGE_LABELS: LANGUAGE_LABELS,
    BIODATA_PLACEHOLDERS: BIODATA_PLACEHOLDERS,
    SAMPLE_BIODATA: SAMPLE_BIODATA,
    DEFAULT_BIODATA: DEFAULT_BIODATA,
    SHOWCASE_PORTRAITS: SHOWCASE_PORTRAITS,
    TESTIMONIALS: TESTIMONIALS,
    FAQS: FAQS,
    getTemplateById: getTemplateById
  };
})(window);
