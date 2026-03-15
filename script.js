/* ======================================================
   RuralShield — Cybersecurity Framework
   script.js — Complete Application Logic
   Includes: English / Hindi Language Toggle
   ====================================================== */

/* ======================================================
   TRANSLATIONS DICTIONARY
   ====================================================== */
const TRANSLATIONS = {
  en: {
    /* Navbar */
    nav_home:     'Home',
    nav_features: 'Features',
    nav_how:      'How It Works',
    nav_login:    'Login →',

    /* Hero */
    hero_badge:  '🔒 Cybersecurity Awareness Initiative',
    hero_title:  'Protecting <span class="highlight">Rural India</span><br/>from Digital Fraud',
    hero_sub:    'A comprehensive cybersecurity framework designed for rural banking users — detect fraud, identify phishing, and stay safe online.',
    hero_cta:    'Get Started →',
    hero_learn:  'Learn More',
    stat1:       'Lost to cyber fraud annually',
    stat2:       'Victims in rural areas',
    stat3:       'Rise in UPI fraud since 2021',

    /* Problem */
    prob_label:  'The Problem',
    prob_title:  'Why Rural Banking Users Are at Risk',
    prob1_h:     'Rapid Digital Adoption',
    prob1_p:     'Rural users are rapidly adopting UPI and mobile banking without adequate cybersecurity education.',
    prob2_h:     'Phishing Attacks',
    prob2_p:     'Fraudsters send fake SMS and WhatsApp links disguised as bank notifications to steal credentials.',
    prob3_h:     'OTP Fraud',
    prob3_p:     'Scammers pose as bank officials and trick users into sharing One-Time Passwords over phone calls.',
    prob4_h:     'Lottery & Prize Scams',
    prob4_p:     'Fake lottery and reward schemes lure rural users into transferring money to fraudulent UPI IDs.',

    /* Features */
    feat_label:  'What We Offer',
    feat_title:  'Powerful Security Features',
    feat1_h:     'Fraud Detection',
    feat1_p:     'Simulate UPI transactions and detect potentially fraudulent activities before you send money.',
    feat1_tag:   'AI-Powered Rules',
    feat2_h:     'Phishing Link Checker',
    feat2_p:     "Paste any suspicious URL and instantly know whether it's a phishing attempt or safe to visit.",
    feat2_tag:   'Real-time Analysis',
    feat3_h:     'Awareness Tips',
    feat3_p:     'Simple, easy-to-understand cybersecurity tips tailored for rural digital banking users.',
    feat3_tag:   'Multilingual Ready',
    feat4_h:     'Security Alerts',
    feat4_p:     'View simulated real-time alerts for suspicious activities, blocked logins, and verified transactions.',
    feat4_tag:   'Live Feed',
    feat5_h:     'OTP Simulation',
    feat5_p:     'Experience how OTP-based authentication works and learn what to never share with strangers.',
    feat5_tag:   'Secure Login',
    feat6_h:     'Security Dashboard',
    feat6_p:     'A unified dashboard showing your security status, risk score, and recent activity at a glance.',
    feat6_tag:   'Centralized View',

    /* How It Works */
    how_label:   'Process',
    how_title:   'How RuralShield Works',
    step1_h:     'Login Securely',
    step1_p:     'Enter your mobile number and verify with a simulated OTP. No passwords to remember.',
    step2_h:     'Simulate Transactions',
    step2_p:     'Enter receiver details and amount. Our engine instantly checks for fraud patterns.',
    step3_h:     'Check Suspicious Links',
    step3_p:     'Paste any URL you received via SMS or WhatsApp to verify if it\'s phishing or safe.',
    step4_h:     'Learn & Stay Safe',
    step4_p:     'Browse awareness tips and security alerts to build your cybersecurity knowledge.',

    /* Footer */
    footer_tagline: "Protecting rural India's digital future — one transaction at a time.",
    footer_note:    '⚠ Prototype for educational purposes only. Not a real banking product.',

    /* Login */
    back_btn:         '← Back',
    login_title:      'RuralShield Login',
    login_sub:        'Secure OTP-based authentication',
    mobile_label:     'Mobile Number',
    mobile_placeholder: 'Enter 10-digit mobile number',
    send_otp_btn:     'Send OTP →',
    demo_otp_label:   '📱 Demo OTP:',
    otp_sent:         '✅ OTP sent to +91',
    otp_label:        'Enter OTP',
    verify_btn:       'Verify & Login →',
    resend_btn:       'Resend OTP',

    /* Dashboard */
    secured_badge:   '🟢 Secured',
    logout_btn:      '⏻ Logout',
    logout_btn2:     '⏻ Logout',
    dash_title:      'Security Dashboard',
    dash_sub:        'Stay protected. Monitor your digital safety in real-time.',
    risk_label:      'Risk Level',
    risk_val:        'LOW',

    /* Quick Cards */
    qc_fraud_title:  'Fraud Detector',
    qc_fraud_sub:    'Simulate a transaction',
    qc_phish_title:  'Phishing Checker',
    qc_phish_sub:    'Check suspicious links',
    qc_tips_title:   'Awareness Tips',
    qc_tips_sub:     'Learn to stay safe',
    qc_alert_title:  'Security Alerts',
    qc_alert_sub:    'View recent activity',
    qc_hist_title:   'Account Activity',
    qc_hist_sub:     'Check transaction history',

    /* Fraud Panel */
    fraud_panel_h:   '🔍 Fraud Detection Simulator',
    fraud_panel_sub: 'Enter transaction details to check for potential fraud',
    recv_name_label: 'Receiver Name',
    recv_name_ph:    'e.g. Ramesh Kumar',
    recv_upi_label:  'Receiver UPI ID',
    recv_upi_ph:     'e.g. ramesh@upi',
    amount_label:    'Amount (₹)',
    amount_ph:       'e.g. 500',
    check_txn_btn:   'Check Transaction →',

    /* Phishing Panel */
    phish_panel_h:   '🕵️ Phishing Link Checker',
    phish_panel_sub: "Paste a URL to check if it's safe or a phishing attempt",
    url_label:       'Suspicious URL',
    url_ph:          'https://example.com',
    analyze_btn:     'Analyze Link →',

    /* Tips Panel */
    tips_panel_h:    '📚 Rural Cybersecurity Awareness',
    tips_panel_sub:  'Simple tips to keep your digital money safe',
    tip1_h: 'Never Share Your OTP',
    tip1_p: 'Your OTP is private. Never share it with anyone — not even someone claiming to be from your bank.',
    tip2_h: 'Banks Never Call for OTP',
    tip2_p: 'Legitimate banks never ask for OTP, PIN, or password over a phone call. Hang up immediately.',
    tip3_h: "Don't Click Unknown Links",
    tip3_p: 'Avoid clicking links received via SMS, WhatsApp, or email from unknown numbers or senders.',
    tip4_h: 'Verify UPI Before Paying',
    tip4_p: "Always double-check the receiver's UPI ID and name before confirming any payment.",
    tip5_h: 'Use Strong Passwords',
    tip5_p: 'Use a mix of letters, numbers, and symbols. Never use your name, birthday, or "1234" as password.',
    tip6_h: 'Beware of Lottery Scams',
    tip6_p: 'If you haven\'t bought a lottery ticket, you cannot have won one. "Free prize" messages are scams.',
    tip7_h: 'Lock Your Phone',
    tip7_p: 'Always keep your phone screen locked with a PIN or fingerprint to prevent unauthorized access.',
    tip8_h: 'Use Official Banking Apps',
    tip8_p: "Only download your bank's app from Google Play Store or Apple App Store — never from websites.",

    /* Alerts Panel */
    alerts_panel_h:   '🔔 Security Alerts',
    alerts_panel_sub: 'Recent security activity from your account',
    refresh_btn:      '↻ Refresh Alerts',

    /* History Panel */
    hist_panel_h:     '🏦 Check Account Activity',
    hist_panel_sub:   'Simulate your bank transaction history and detect suspicious transactions',
    acc_label:        'Account Number',
    acc_ph:           'Enter 10-16 digit account number',
    view_txn_btn:     'View Transactions →',
    acc_display_label:'Account',
    th_date:          'Date',
    th_type:          'Type',
    th_amount:        'Amount',
    th_party:         'Receiver / Sender',
    th_status:        'Status',
    legend_safe:      '✔ Verified',
    legend_safe_text: 'Safe transaction',
    legend_susp:      '⚠ Suspicious',
    legend_susp_text: 'High risk — review immediately',

    /* Dynamic result messages */
    loader_fraud:        'Analyzing transaction...',
    loader_phishing:     'Scanning link for threats...',
    loader_history:      'Fetching transaction history...',
    fraud_warn_title:    '⚠️ WARNING: This transaction may be fraudulent!',
    fraud_warn_reasons:  'Reasons',
    fraud_warn_advice:   'Do NOT proceed. Contact your bank immediately if you are being pressured.',
    fraud_safe_title:    '✅ Transaction appears safe.',
    fraud_safe_detail:   'No suspicious patterns detected. Always verify receiver before paying.',
    phish_warn_title:    '⚠️ PHISHING ALERT: This link is suspicious!',
    phish_warn_patterns: 'Matched patterns',
    phish_warn_advice:   'DO NOT click this link. Report it at cybercrime.gov.in',
    phish_safe_title:    '✔️ This link appears safe.',
    phish_safe_detail:   'No phishing patterns detected. Always check the domain matches your bank\'s official website.',
    err_recv_name:       'Receiver name is required.',
    err_upi_required:    'UPI ID is required.',
    err_upi_format:      'UPI ID must contain "@" (e.g. name@upi)',
    err_amount_required: 'Amount is required.',
    err_amount_format:   'Amount must be a valid positive number.',
    err_url_required:    'Please enter a URL to check.',
    err_url_format:      'URL must start with http:// or https://',
    err_mobile_format:   'Please enter a valid 10-digit mobile number.',
    err_otp_incomplete:  'Please enter all 4 digits of the OTP.',
    err_otp_digits:      'OTP must contain digits only.',
    err_otp_wrong:       '❌ Incorrect OTP. Please try again.',
    err_acc_required:    'Please enter an account number.',
    err_acc_digits:      'Account number must contain digits only.',
    err_acc_length:      'Account number must be between 10 and 16 digits.',
    credits_label:       'Total Credits',
    debits_label:        'Total Debits',
    suspicious_label:    'Suspicious',
    badge_credit:        '↑ Credit',
    badge_debit:         '↓ Debit',
    badge_verified:      '✔ Verified',
    badge_suspicious:    '⚠ Suspicious',
    alert_susp_txn:      'suspicious transaction(s) found on account',
    alert_safe_txn:      'all transactions verified safe — account',
    resend_confirm:      'New OTP generated. Check demo box.',
    high_amount:         'High amount',
    susp_keywords:       'Suspicious keywords detected in UPI/Name',
  },

  hi: {
    /* Navbar */
    nav_home:     'होम',
    nav_features: 'विशेषताएं',
    nav_how:      'कैसे काम करता है',
    nav_login:    'लॉगिन →',

    /* Hero */
    hero_badge:  '🔒 साइबर सुरक्षा जागरूकता अभियान',
    hero_title:  '<span class="highlight">ग्रामीण भारत</span> को<br/>डिजिटल धोखाधड़ी से बचाना',
    hero_sub:    'ग्रामीण बैंकिंग उपयोगकर्ताओं के लिए एक संपूर्ण साइबर सुरक्षा ढांचा — धोखाधड़ी पहचानें, फ़िशिंग रोकें, और ऑनलाइन सुरक्षित रहें।',
    hero_cta:    'शुरू करें →',
    hero_learn:  'और जानें',
    stat1:       'हर साल साइबर धोखाधड़ी से नुकसान',
    stat2:       'पीड़ित ग्रामीण क्षेत्रों में',
    stat3:       '2021 से UPI धोखाधड़ी में वृद्धि',

    /* Problem */
    prob_label:  'समस्या',
    prob_title:  'ग्रामीण बैंकिंग उपयोगकर्ता क्यों हैं खतरे में?',
    prob1_h:     'तेज़ डिजिटल अपनाना',
    prob1_p:     'ग्रामीण उपयोगकर्ता बिना पर्याप्त साइबर सुरक्षा ज्ञान के UPI और मोबाइल बैंकिंग तेज़ी से अपना रहे हैं।',
    prob2_h:     'फ़िशिंग हमले',
    prob2_p:     'ठग नकली SMS और WhatsApp लिंक भेजते हैं जो बैंक सूचनाओं की तरह लगती हैं और जानकारी चुराती हैं।',
    prob3_h:     'OTP धोखाधड़ी',
    prob3_p:     'जालसाज़ बैंक अधिकारी बनकर फ़ोन पर OTP साझा करवाते हैं।',
    prob4_h:     'लॉटरी और इनाम घोटाले',
    prob4_p:     'नकली लॉटरी और इनाम योजनाएं ग्रामीण उपयोगकर्ताओं को फर्जी UPI ID पर पैसे भेजने के लिए फंसाती हैं।',

    /* Features */
    feat_label:  'हम क्या देते हैं',
    feat_title:  'शक्तिशाली सुरक्षा सुविधाएं',
    feat1_h:     'धोखाधड़ी पहचान',
    feat1_p:     'UPI लेनदेन सिमुलेट करें और पैसे भेजने से पहले संभावित धोखाधड़ी पकड़ें।',
    feat1_tag:   'AI-आधारित नियम',
    feat2_h:     'फ़िशिंग लिंक जांचकर्ता',
    feat2_p:     'कोई भी संदिग्ध URL चिपकाएं और तुरंत जानें कि वह फ़िशिंग है या सुरक्षित।',
    feat2_tag:   'रियल-टाइम विश्लेषण',
    feat3_h:     'जागरूकता सुझाव',
    feat3_p:     'ग्रामीण डिजिटल बैंकिंग उपयोगकर्ताओं के लिए सरल और समझने योग्य साइबर सुरक्षा सुझाव।',
    feat3_tag:   'बहुभाषी तैयार',
    feat4_h:     'सुरक्षा अलर्ट',
    feat4_p:     'संदिग्ध गतिविधियों, अवरुद्ध लॉगिन और सत्यापित लेनदेन के लिए सिमुलेटेड अलर्ट देखें।',
    feat4_tag:   'लाइव फ़ीड',
    feat5_h:     'OTP सिमुलेशन',
    feat5_p:     'OTP-आधारित प्रमाणीकरण कैसे काम करता है यह जानें और किसे कभी साझा नहीं करना सीखें।',
    feat5_tag:   'सुरक्षित लॉगिन',
    feat6_h:     'सुरक्षा डैशबोर्ड',
    feat6_p:     'आपकी सुरक्षा स्थिति, जोखिम स्कोर और हाल की गतिविधि एक ही जगह।',
    feat6_tag:   'केंद्रीकृत दृश्य',

    /* How It Works */
    how_label:   'प्रक्रिया',
    how_title:   'RuralShield कैसे काम करता है',
    step1_h:     'सुरक्षित लॉगिन करें',
    step1_p:     'अपना मोबाइल नंबर दर्ज करें और OTP से सत्यापन करें। कोई पासवर्ड याद रखने की जरूरत नहीं।',
    step2_h:     'लेनदेन सिमुलेट करें',
    step2_p:     'प्राप्तकर्ता का विवरण और राशि दर्ज करें। हमारा इंजन तुरंत धोखाधड़ी की जांच करेगा।',
    step3_h:     'संदिग्ध लिंक जांचें',
    step3_p:     'SMS या WhatsApp पर मिला कोई भी URL चिपकाएं और जांचें कि वह फ़िशिंग है या सुरक्षित।',
    step4_h:     'सीखें और सुरक्षित रहें',
    step4_p:     'साइबर सुरक्षा ज्ञान बढ़ाने के लिए जागरूकता सुझाव और सुरक्षा अलर्ट देखें।',

    /* Footer */
    footer_tagline: 'ग्रामीण भारत के डिजिटल भविष्य की रक्षा — एक लेनदेन एक बार में।',
    footer_note:    '⚠ यह केवल शैक्षणिक उद्देश्यों के लिए एक प्रोटोटाइप है। यह कोई वास्तविक बैंकिंग उत्पाद नहीं है।',

    /* Login */
    back_btn:         '← वापस',
    login_title:      'RuralShield लॉगिन',
    login_sub:        'OTP-आधारित सुरक्षित प्रमाणीकरण',
    mobile_label:     'मोबाइल नंबर',
    mobile_placeholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
    send_otp_btn:     'OTP भेजें →',
    demo_otp_label:   '📱 डेमो OTP:',
    otp_sent:         '✅ OTP भेजा गया +91',
    otp_label:        'OTP दर्ज करें',
    verify_btn:       'सत्यापित करें और लॉगिन →',
    resend_btn:       'OTP पुनः भेजें',

    /* Dashboard */
    secured_badge:   '🟢 सुरक्षित',
    logout_btn:      '⏻ लॉगआउट',
    logout_btn2:     '⏻ लॉगआउट',
    dash_title:      'सुरक्षा डैशबोर्ड',
    dash_sub:        'सुरक्षित रहें। अपनी डिजिटल सुरक्षा रियल-टाइम में देखें।',
    risk_label:      'जोखिम स्तर',
    risk_val:        'कम',

    /* Quick Cards */
    qc_fraud_title:  'धोखाधड़ी पहचानकर्ता',
    qc_fraud_sub:    'लेनदेन सिमुलेट करें',
    qc_phish_title:  'फ़िशिंग जांचकर्ता',
    qc_phish_sub:    'संदिग्ध लिंक जांचें',
    qc_tips_title:   'जागरूकता सुझाव',
    qc_tips_sub:     'सुरक्षित रहना सीखें',
    qc_alert_title:  'सुरक्षा अलर्ट',
    qc_alert_sub:    'हालिया गतिविधि देखें',
    qc_hist_title:   'खाता गतिविधि',
    qc_hist_sub:     'लेनदेन इतिहास जांचें',

    /* Fraud Panel */
    fraud_panel_h:   '🔍 धोखाधड़ी पहचान सिम्युलेटर',
    fraud_panel_sub: 'संभावित धोखाधड़ी जांचने के लिए लेनदेन विवरण दर्ज करें',
    recv_name_label: 'प्राप्तकर्ता का नाम',
    recv_name_ph:    'जैसे: रमेश कुमार',
    recv_upi_label:  'प्राप्तकर्ता UPI ID',
    recv_upi_ph:     'जैसे: ramesh@upi',
    amount_label:    'राशि (₹)',
    amount_ph:       'जैसे: 500',
    check_txn_btn:   'लेनदेन जांचें →',

    /* Phishing Panel */
    phish_panel_h:   '🕵️ फ़िशिंग लिंक जांचकर्ता',
    phish_panel_sub: 'URL चिपकाएं और जांचें कि वह सुरक्षित है या फ़िशिंग प्रयास',
    url_label:       'संदिग्ध URL',
    url_ph:          'https://example.com',
    analyze_btn:     'लिंक विश्लेषण करें →',

    /* Tips Panel */
    tips_panel_h:    '📚 ग्रामीण साइबर सुरक्षा जागरूकता',
    tips_panel_sub:  'अपनी डिजिटल संपत्ति सुरक्षित रखने के सरल सुझाव',
    tip1_h: 'OTP कभी साझा न करें',
    tip1_p: 'आपका OTP निजी है। इसे किसी के साथ साझा न करें — यहां तक कि बैंक का दावा करने वाले को भी नहीं।',
    tip2_h: 'बैंक कभी OTP नहीं मांगता',
    tip2_p: 'असली बैंक कभी फ़ोन पर OTP, PIN या पासवर्ड नहीं मांगते। ऐसे कॉल तुरंत काटें।',
    tip3_h: 'अज्ञात लिंक पर क्लिक न करें',
    tip3_p: 'अज्ञात नंबरों से SMS, WhatsApp या ईमेल में मिले लिंक पर क्लिक करने से बचें।',
    tip4_h: 'भुगतान से पहले UPI जांचें',
    tip4_p: 'कोई भी भुगतान पुष्टि करने से पहले प्राप्तकर्ता की UPI ID और नाम जरूर जांचें।',
    tip5_h: 'मजबूत पासवर्ड उपयोग करें',
    tip5_p: 'अक्षर, संख्या और चिह्नों का मिश्रण उपयोग करें। नाम, जन्मतिथि या "1234" पासवर्ड न रखें।',
    tip6_h: 'लॉटरी घोटालों से सावधान रहें',
    tip6_p: 'अगर आपने लॉटरी नहीं खरीदी तो जीत नहीं सकते। "मुफ्त इनाम" वाले संदेश घोटाला हैं।',
    tip7_h: 'अपना फ़ोन लॉक रखें',
    tip7_p: 'अनधिकृत पहुंच रोकने के लिए हमेशा फ़ोन की स्क्रीन PIN या फ़िंगरप्रिंट से लॉक रखें।',
    tip8_h: 'सरकारी बैंकिंग ऐप उपयोग करें',
    tip8_p: 'बैंक का ऐप केवल Google Play Store या Apple App Store से डाउनलोड करें — वेबसाइट से नहीं।',

    /* Alerts Panel */
    alerts_panel_h:   '🔔 सुरक्षा अलर्ट',
    alerts_panel_sub: 'आपके खाते की हालिया सुरक्षा गतिविधि',
    refresh_btn:      '↻ अलर्ट ताज़ा करें',

    /* History Panel */
    hist_panel_h:     '🏦 खाता गतिविधि जांचें',
    hist_panel_sub:   'अपना बैंक लेनदेन इतिहास सिमुलेट करें और संदिग्ध लेनदेन पहचानें',
    acc_label:        'खाता संख्या',
    acc_ph:           '10-16 अंकों की खाता संख्या दर्ज करें',
    view_txn_btn:     'लेनदेन देखें →',
    acc_display_label:'खाता',
    th_date:          'तारीख',
    th_type:          'प्रकार',
    th_amount:        'राशि',
    th_party:         'प्राप्तकर्ता / प्रेषक',
    th_status:        'स्थिति',
    legend_safe:      '✔ सत्यापित',
    legend_safe_text: 'सुरक्षित लेनदेन',
    legend_susp:      '⚠ संदिग्ध',
    legend_susp_text: 'उच्च जोखिम — तुरंत समीक्षा करें',

    /* Dynamic messages */
    loader_fraud:        'लेनदेन विश्लेषण हो रहा है...',
    loader_phishing:     'लिंक खतरों के लिए स्कैन हो रहा है...',
    loader_history:      'लेनदेन इतिहास लाया जा रहा है...',
    fraud_warn_title:    '⚠️ चेतावनी: यह लेनदेन धोखाधड़ी हो सकता है!',
    fraud_warn_reasons:  'कारण',
    fraud_warn_advice:   'आगे न बढ़ें। यदि दबाव डाला जा रहा है तो तुरंत अपने बैंक से संपर्क करें।',
    fraud_safe_title:    '✅ लेनदेन सुरक्षित लगता है।',
    fraud_safe_detail:   'कोई संदिग्ध पैटर्न नहीं मिला। भुगतान से पहले हमेशा प्राप्तकर्ता सत्यापित करें।',
    phish_warn_title:    '⚠️ फ़िशिंग अलर्ट: यह लिंक संदिग्ध है!',
    phish_warn_patterns: 'मिले पैटर्न',
    phish_warn_advice:   'इस लिंक पर क्लिक न करें। cybercrime.gov.in पर रिपोर्ट करें।',
    phish_safe_title:    '✔️ यह लिंक सुरक्षित लगता है।',
    phish_safe_detail:   'कोई फ़िशिंग पैटर्न नहीं मिला। लॉगिन से पहले डोमेन जरूर जांचें।',
    err_recv_name:       'प्राप्तकर्ता का नाम आवश्यक है।',
    err_upi_required:    'UPI ID आवश्यक है।',
    err_upi_format:      'UPI ID में "@" होना चाहिए (जैसे: name@upi)',
    err_amount_required: 'राशि आवश्यक है।',
    err_amount_format:   'राशि एक वैध धनात्मक संख्या होनी चाहिए।',
    err_url_required:    'कृपया जांचने के लिए URL दर्ज करें।',
    err_url_format:      'URL http:// या https:// से शुरू होना चाहिए',
    err_mobile_format:   'कृपया वैध 10 अंकों का मोबाइल नंबर दर्ज करें।',
    err_otp_incomplete:  'कृपया OTP के सभी 4 अंक दर्ज करें।',
    err_otp_digits:      'OTP में केवल अंक होने चाहिए।',
    err_otp_wrong:       '❌ गलत OTP। कृपया पुनः प्रयास करें।',
    err_acc_required:    'कृपया खाता संख्या दर्ज करें।',
    err_acc_digits:      'खाता संख्या में केवल अंक होने चाहिए।',
    err_acc_length:      'खाता संख्या 10 से 16 अंकों के बीच होनी चाहिए।',
    credits_label:       'कुल जमा',
    debits_label:        'कुल निकासी',
    suspicious_label:    'संदिग्ध',
    badge_credit:        '↑ जमा',
    badge_debit:         '↓ निकासी',
    badge_verified:      '✔ सत्यापित',
    badge_suspicious:    '⚠ संदिग्ध',
    alert_susp_txn:      'संदिग्ध लेनदेन मिले खाते में',
    alert_safe_txn:      'सभी लेनदेन सत्यापित — खाता',
    resend_confirm:      'नया OTP बनाया गया। डेमो बॉक्स देखें।',
    high_amount:         'अधिक राशि',
    susp_keywords:       'UPI/नाम में संदिग्ध शब्द मिले',
  }
};

/* ======================================================
   LANGUAGE STATE
   ====================================================== */
let currentLang = 'en';

/**
 * Get translated string for a key
 */
function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;
}

/**
 * Toggle between English and Hindi
 */
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  applyLanguage();
}

/**
 * Apply current language to all elements with data-key
 */
function applyLanguage() {
  const isHindi = currentLang === 'hi';

  // Update body class for font switching
  document.body.classList.toggle('lang-hi', isHindi);
  document.getElementById('html-root').setAttribute('lang', isHindi ? 'hi' : 'en');

  // Update toggle button labels
  const labels = ['lang-label', 'lang-label-mobile', 'lang-label-dash'];
  labels.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = isHindi ? 'English' : 'हिंदी';
  });

  // Mark active state on all lang toggle buttons
  document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.classList.toggle('active', isHindi);
  });

  // Update all data-key text elements with fade
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach(el => {
    el.classList.add('lang-switching');
  });

  setTimeout(() => {
    elements.forEach(el => {
      const key = el.getAttribute('data-key');
      const translation = TRANSLATIONS[currentLang][key];
      if (translation !== undefined) {
        el.innerHTML = translation;
      }
      el.classList.remove('lang-switching');
    });

    // Update placeholders
    document.querySelectorAll('[data-key-placeholder]').forEach(el => {
      const key = el.getAttribute('data-key-placeholder');
      const ph = TRANSLATIONS[currentLang][key];
      if (ph) el.placeholder = ph;
    });

    // Re-attach onclick for hero_cta button (innerHTML wipes event listeners)
    const heroCta = document.querySelector('[data-key="hero_cta"]');
    if (heroCta && heroCta.tagName === 'BUTTON') {
      heroCta.onclick = () => showSection('login');
    }

  }, 150);
}

/* ======================================================
   NAVIGATION
   ====================================================== */
function showSection(name) {
  ['landing', 'login', 'dashboard'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== name);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  showSection('landing');
  setTimeout(() => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

function navTo(sectionId) {
  showSection('landing');
  setTimeout(() => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

/* ======================================================
   LOGIN — OTP SIMULATION
   ====================================================== */
const state = { currentOTP: null, loggedInMobile: null };

function sendOTP() {
  const input = document.getElementById('mobile-input');
  const mobile = input.value.trim();
  clearError('mobile-error');
  input.classList.remove('input-error');

  if (!/^\d{10}$/.test(mobile)) {
    showError('mobile-error', t('err_mobile_format'));
    input.classList.add('input-error');
    return;
  }

  state.currentOTP    = String(Math.floor(1000 + Math.random() * 9000));
  state.loggedInMobile = mobile;

  const box = document.getElementById('otp-demo-box');
  document.getElementById('demo-otp-display').textContent = state.currentOTP;
  box.style.display = 'block';

  setTimeout(() => {
    document.getElementById('step-mobile').style.display = 'none';
    document.getElementById('step-otp').style.display    = 'block';
    document.getElementById('otp-mobile-display').textContent =
      mobile.slice(0, 2) + 'XXXXXXXX' + mobile.slice(-2);
    document.getElementById('otp0').focus();
  }, 400);
}

function resendOTP() {
  state.currentOTP = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('demo-otp-display').textContent = state.currentOTP;
  clearError('otp-error');
  document.querySelectorAll('.otp-digit').forEach(d => d.value = '');
  document.getElementById('otp0').focus();
  const err = document.getElementById('otp-error');
  err.style.color = '#4ade80';
  err.textContent = t('resend_confirm') + ' OTP: ' + state.currentOTP;
  setTimeout(() => { err.textContent = ''; err.style.color = ''; }, 5000);
}

function verifyOTP() {
  const digits = ['otp0','otp1','otp2','otp3'].map(id => document.getElementById(id).value.trim());
  clearError('otp-error');

  if (digits.some(d => d === '')) { showError('otp-error', t('err_otp_incomplete')); return; }
  if (digits.some(d => !/^\d$/.test(d))) { showError('otp-error', t('err_otp_digits')); return; }

  if (digits.join('') === state.currentOTP) {
    document.getElementById('dash-mobile-display').textContent = '+91 ' + state.loggedInMobile;
    showSection('dashboard');
    loadAlerts();
    openTool('fraud');
  } else {
    showError('otp-error', t('err_otp_wrong'));
    document.querySelectorAll('.otp-digit').forEach(el => {
      el.classList.add('input-error');
      setTimeout(() => el.classList.remove('input-error'), 2000);
    });
  }
}

/* ======================================================
   LOGOUT
   ====================================================== */
function logout() {
  state.loggedInMobile = null;
  state.currentOTP     = null;
  document.getElementById('mobile-input').value = '';
  document.getElementById('otp-demo-box').style.display = 'none';
  document.querySelectorAll('.otp-digit').forEach(d => d.value = '');
  document.getElementById('step-mobile').style.display = 'block';
  document.getElementById('step-otp').style.display    = 'none';
  clearError('mobile-error');
  clearError('otp-error');
  showSection('landing');
}

/* ======================================================
   DASHBOARD — Tool Navigation
   ====================================================== */
function openTool(tool) {
  const tools = ['fraud','phishing','tips','alerts','history'];
  tools.forEach(t => {
    const p = document.getElementById('tool-' + t);
    if (p) p.classList.add('hidden');
  });
  document.querySelectorAll('.quick-card').forEach(c => c.classList.remove('active'));

  const target = document.getElementById('tool-' + tool);
  if (target) {
    target.classList.remove('hidden');
    target.style.animation = 'none';
    void target.offsetWidth;
    target.style.animation = '';
  }

  const cardMap = { fraud:0, phishing:1, tips:2, alerts:3, history:4 };
  const cards = document.querySelectorAll('.quick-card');
  if (cards[cardMap[tool]]) cards[cardMap[tool]].classList.add('active');

  if (tool === 'alerts') loadAlerts();
}

/* ======================================================
   FRAUD DETECTION
   ====================================================== */
const FRAUD_KEYWORDS = ['lottery','reward','gift','prize','win','free','lucky','jackpot','bonus'];

function checkFraud() {
  const name   = document.getElementById('recv-name').value.trim();
  const upiID  = document.getElementById('recv-upi').value.trim();
  const amount = document.getElementById('trans-amount').value.trim();

  clearError('recv-name-error');
  clearError('recv-upi-error');
  clearError('trans-amount-error');
  clearResult('fraud-result');

  let hasError = false;
  if (!name)   { showError('recv-name-error', t('err_recv_name')); hasError = true; }
  if (!upiID)  { showError('recv-upi-error',  t('err_upi_required')); hasError = true; }
  else if (!upiID.includes('@')) { showError('recv-upi-error', t('err_upi_format')); hasError = true; }
  if (!amount) { showError('trans-amount-error', t('err_amount_required')); hasError = true; }
  else if (!/^\d+(\.\d{1,2})?$/.test(amount) || parseFloat(amount) <= 0) {
    showError('trans-amount-error', t('err_amount_format')); hasError = true;
  }
  if (hasError) return;

  showLoader(t('loader_fraud'));
  setTimeout(() => {
    hideLoader();
    const amountNum  = parseFloat(amount);
    const isHigh     = amountNum > 10000;
    const hasKeyword = FRAUD_KEYWORDS.some(kw => upiID.toLowerCase().includes(kw) || name.toLowerCase().includes(kw));
    const resultEl   = document.getElementById('fraud-result');
    resultEl.style.display = 'block';

    if (isHigh || hasKeyword) {
      const reasons = [];
      if (isHigh)     reasons.push(t('high_amount') + ': ₹' + amountNum.toLocaleString('en-IN'));
      if (hasKeyword) reasons.push(t('susp_keywords'));
      resultEl.className   = 'result-box result-danger';
      resultEl.innerHTML   = `<div class="result-title">${t('fraud_warn_title')}</div>
        <div class="result-detail">${t('fraud_warn_reasons')}: ${reasons.join(' · ')}<br/>${t('fraud_warn_advice')}</div>`;
      addAlert('⚠️ ' + t('qc_fraud_title') + ' — UPI: ' + upiID, 'warn');
    } else {
      resultEl.className = 'result-box result-safe';
      resultEl.innerHTML = `<div class="result-title">${t('fraud_safe_title')}</div>
        <div class="result-detail">₹${amountNum.toLocaleString('en-IN')} → ${name} (${upiID})<br/>${t('fraud_safe_detail')}</div>`;
      addAlert('✅ ' + t('badge_verified') + ' — ₹' + amountNum.toLocaleString('en-IN') + ' → ' + upiID, 'ok');
    }
  }, 2000);
}

/* ======================================================
   PHISHING CHECKER
   ====================================================== */
const PHISHING_PATTERNS = ['bit.ly','tinyurl','free-money','claim-prize','lottery','gift','prize','reward','win-cash','lucky-draw','free-recharge','cashback-offer','verify-account','account-suspended','kyc-update'];

function checkPhishing() {
  const url = document.getElementById('phishing-url').value.trim();
  clearError('phishing-url-error');
  clearResult('phishing-result');

  if (!url)                        { showError('phishing-url-error', t('err_url_required')); return; }
  if (!/^https?:\/\//i.test(url)) { showError('phishing-url-error', t('err_url_format'));    return; }

  showLoader(t('loader_phishing'));
  setTimeout(() => {
    hideLoader();
    const matched  = PHISHING_PATTERNS.filter(p => url.toLowerCase().includes(p));
    const resultEl = document.getElementById('phishing-result');
    resultEl.style.display = 'block';

    if (matched.length > 0) {
      resultEl.className = 'result-box result-danger';
      resultEl.innerHTML = `<div class="result-title">${t('phish_warn_title')}</div>
        <div class="result-detail">${t('phish_warn_patterns')}: <strong>${matched.join(', ')}</strong><br/>${t('phish_warn_advice')}</div>`;
      addAlert('⚠️ ' + t('phish_warn_title') + ': ' + url.slice(0,40), 'err');
    } else {
      resultEl.className = 'result-box result-safe';
      resultEl.innerHTML = `<div class="result-title">${t('phish_safe_title')}</div>
        <div class="result-detail">${t('phish_safe_detail')}</div>`;
      addAlert('✅ Link safe: ' + url.slice(0,40), 'ok');
    }
  }, 1800);
}

/* ======================================================
   SECURITY ALERTS
   ====================================================== */
const SIMULATED_ALERTS = [
  { type:'warn', msg:'⚠️ Suspicious login attempt blocked from unknown device.',    time:'2 min ago' },
  { type:'ok',   msg:'✅ Transaction of ₹500 to ravi@upi verified successfully.',   time:'8 min ago' },
  { type:'err',  msg:'🚨 Possible phishing link detected in recent activity.',       time:'15 min ago' },
  { type:'ok',   msg:'✅ OTP verified successfully. Login authorized.',              time:'22 min ago' },
  { type:'warn', msg:'⚠️ Large transaction of ₹15,000 flagged for review.',         time:'1 hr ago' },
  { type:'ok',   msg:'✅ Account password changed successfully.',                    time:'2 hr ago' },
  { type:'err',  msg:'🚨 UPI ID "lottery.win@ybl" flagged as suspicious.',          time:'3 hr ago' },
  { type:'warn', msg:'⚠️ Multiple failed PIN attempts detected.',                   time:'5 hr ago' },
];

const SIMULATED_ALERTS_HI = [
  { type:'warn', msg:'⚠️ अज्ञात डिवाइस से संदिग्ध लॉगिन प्रयास अवरुद्ध।',          time:'2 मिनट पहले' },
  { type:'ok',   msg:'✅ ₹500 का लेनदेन ravi@upi को सफलतापूर्वक सत्यापित।',         time:'8 मिनट पहले' },
  { type:'err',  msg:'🚨 हालिया गतिविधि में संभावित फ़िशिंग लिंक मिला।',            time:'15 मिनट पहले' },
  { type:'ok',   msg:'✅ OTP सफलतापूर्वक सत्यापित। लॉगिन अधिकृत।',                 time:'22 मिनट पहले' },
  { type:'warn', msg:'⚠️ ₹15,000 का बड़ा लेनदेन समीक्षा के लिए चिह्नित।',          time:'1 घंटे पहले' },
  { type:'ok',   msg:'✅ खाता पासवर्ड सफलतापूर्वक बदला।',                           time:'2 घंटे पहले' },
  { type:'err',  msg:'🚨 UPI ID "lottery.win@ybl" संदिग्ध चिह्नित।',                time:'3 घंटे पहले' },
  { type:'warn', msg:'⚠️ कई गलत PIN प्रयास पहचाने गए।',                             time:'5 घंटे पहले' },
];

const sessionAlerts = [];

function addAlert(msg, type) {
  sessionAlerts.unshift({ type, msg, time: currentLang === 'hi' ? 'अभी' : 'Just now' });
}

function loadAlerts() {
  const list = document.getElementById('alerts-list');
  if (!list) return;
  list.innerHTML = '';
  const baseAlerts = currentLang === 'hi' ? SIMULATED_ALERTS_HI : SIMULATED_ALERTS;
  const all = [...sessionAlerts, ...baseAlerts];
  const iconMap = { warn:'⚠️', ok:'✅', err:'🚨' };
  all.forEach((alert, i) => {
    const item = document.createElement('div');
    item.className = `alert-item alert-${alert.type}`;
    item.style.animationDelay = `${i * 0.05}s`;
    item.innerHTML = `<div class="alert-icon">${iconMap[alert.type]||'🔔'}</div>
      <div class="alert-info">
        <div class="alert-msg">${escapeHTML(alert.msg)}</div>
        <div class="alert-time">${escapeHTML(alert.time)}</div>
      </div>`;
    list.appendChild(item);
  });
}

function refreshAlerts() {
  const freshEN = [
    { type:'ok',   msg:'✅ Security scan completed. No threats found.',      time:'Just now' },
    { type:'warn', msg:'⚠️ Unusual activity detected from new location.',    time:'Just now' },
    { type:'ok',   msg:'✅ Digital signature verified for last transaction.', time:'Just now' },
    { type:'err',  msg:'🚨 Fake KYC update SMS detected and blocked.',       time:'Just now' },
  ];
  const freshHI = [
    { type:'ok',   msg:'✅ सुरक्षा स्कैन पूरा। कोई खतरा नहीं।',              time:'अभी' },
    { type:'warn', msg:'⚠️ नए स्थान से असामान्य गतिविधि पहचानी।',            time:'अभी' },
    { type:'ok',   msg:'✅ अंतिम लेनदेन का डिजिटल हस्ताक्षर सत्यापित।',       time:'अभी' },
    { type:'err',  msg:'🚨 नकली KYC अपडेट SMS पकड़ा और ब्लॉक किया।',          time:'अभी' },
  ];
  const pool = currentLang === 'hi' ? freshHI : freshEN;
  const r    = pool[Math.floor(Math.random() * pool.length)];
  addAlert(r.msg, r.type);
  loadAlerts();
  showToast(currentLang === 'hi' ? 'अलर्ट ताज़ा किए गए!' : 'Alerts refreshed!', 'success');
}

/* ======================================================
   ACCOUNT TRANSACTION HISTORY
   ====================================================== */
const TXN_FRAUD_KEYWORDS = ['lottery','reward','gift','win','prize','lucky','jackpot','free'];

const TXN_POOL = [
  { dateEN:'12 Mar 2026', dateHI:'12 मार्च 2026', type:'Debit',  typeHI:'निकासी', amount:4500,  party:'UPI: rahul@upi',     partyHI:'UPI: rahul@upi',           forceFlag:false },
  { dateEN:'10 Mar 2026', dateHI:'10 मार्च 2026', type:'Credit', typeHI:'जमा',    amount:12000, party:'Salary - Tech Corp',  partyHI:'वेतन - टेक कॉर्प',         forceFlag:false },
  { dateEN:'08 Mar 2026', dateHI:'08 मार्च 2026', type:'Debit',  typeHI:'निकासी', amount:15000, party:'lottery@upi',         partyHI:'lottery@upi',               forceFlag:true  },
  { dateEN:'05 Mar 2026', dateHI:'05 मार्च 2026', type:'Debit',  typeHI:'निकासी', amount:2000,  party:'Grocery Store',       partyHI:'किराना स्टोर',              forceFlag:false },
  { dateEN:'03 Mar 2026', dateHI:'03 मार्च 2026', type:'Credit', typeHI:'जमा',    amount:5000,  party:'UPI: mom@sbi',        partyHI:'UPI: mom@sbi',              forceFlag:false },
  { dateEN:'01 Mar 2026', dateHI:'01 मार्च 2026', type:'Debit',  typeHI:'निकासी', amount:500,   party:'Electricity Bill',    partyHI:'बिजली बिल',                 forceFlag:false },
  { dateEN:'28 Feb 2026', dateHI:'28 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:18000, party:'win-prize@paytm',     partyHI:'win-prize@paytm',           forceFlag:true  },
  { dateEN:'25 Feb 2026', dateHI:'25 फ़र 2026',   type:'Credit', typeHI:'जमा',    amount:3000,  party:'Freelance Payment',   partyHI:'फ्रीलांस भुगतान',           forceFlag:false },
  { dateEN:'22 Feb 2026', dateHI:'22 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:750,   party:'Swiggy Order',        partyHI:'स्विगी ऑर्डर',              forceFlag:false },
  { dateEN:'20 Feb 2026', dateHI:'20 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:11500, party:'gift-claim@ybl',      partyHI:'gift-claim@ybl',            forceFlag:true  },
  { dateEN:'18 Feb 2026', dateHI:'18 फ़र 2026',   type:'Credit', typeHI:'जमा',    amount:25000, party:'NEFT: Ramesh Kumar',  partyHI:'NEFT: रमेश कुमार',          forceFlag:false },
  { dateEN:'15 Feb 2026', dateHI:'15 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:1200,  party:'Mobile Recharge',     partyHI:'मोबाइल रिचार्ज',            forceFlag:false },
  { dateEN:'12 Feb 2026', dateHI:'12 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:350,   party:'Amazon Pay',          partyHI:'अमेज़न पे',                  forceFlag:false },
  { dateEN:'10 Feb 2026', dateHI:'10 फ़र 2026',   type:'Debit',  typeHI:'निकासी', amount:9800,  party:'reward.upi@oksbi',    partyHI:'reward.upi@oksbi',          forceFlag:true  },
  { dateEN:'07 Feb 2026', dateHI:'07 फ़र 2026',   type:'Credit', typeHI:'जमा',    amount:12000, party:'Salary - Tech Corp',  partyHI:'वेतन - टेक कॉर्प',         forceFlag:false },
];

function isTxnSuspicious(txn) {
  if (txn.forceFlag === true)  return true;
  if (txn.forceFlag === false) return false;
  const p = txn.party.toLowerCase();
  return txn.amount > 10000 || TXN_FRAUD_KEYWORDS.some(kw => p.includes(kw));
}

function maskAccount(acc) {
  return ('X'.repeat(acc.length - 4) + acc.slice(-4)).replace(/(.{4})/g, '$1 ').trim();
}

function getTransactionsForAccount(acc) {
  const seed  = parseInt(acc.slice(-1), 10);
  const count = 6 + (seed % 4);
  const start = seed % 3;
  return Array.from({ length: count }, (_, i) => TXN_POOL[(start + i) % TXN_POOL.length]);
}

function viewTransactions() {
  const input  = document.getElementById('acc-number');
  const accNum = input.value.trim();
  clearError('acc-number-error');
  document.getElementById('txn-result-area').style.display = 'none';

  if (!accNum)               { showError('acc-number-error', t('err_acc_required')); return; }
  if (!/^\d+$/.test(accNum)) { showError('acc-number-error', t('err_acc_digits'));   return; }
  if (accNum.length < 10 || accNum.length > 16) {
    showError('acc-number-error', t('err_acc_length')); return;
  }

  showLoader(t('loader_history'));
  const tbody = document.getElementById('txn-tbody');
  tbody.innerHTML = '';

  setTimeout(() => {
    hideLoader();
    const txns = getTransactionsForAccount(accNum);
    let totalCredit=0, totalDebit=0, suspCount=0;
    txns.forEach(tx => {
      if (tx.type==='Credit') totalCredit += tx.amount;
      else                    totalDebit  += tx.amount;
      if (isTxnSuspicious(tx)) suspCount++;
    });

    document.getElementById('txn-acc-display').textContent = maskAccount(accNum);
    document.getElementById('txn-summary').innerHTML = `
      <div class="txn-stat">
        <span class="txn-stat-val credit">+₹${totalCredit.toLocaleString('en-IN')}</span>
        <span class="txn-stat-label">${t('credits_label')}</span>
      </div>
      <div class="txn-stat">
        <span class="txn-stat-val debit">-₹${totalDebit.toLocaleString('en-IN')}</span>
        <span class="txn-stat-label">${t('debits_label')}</span>
      </div>
      <div class="txn-stat">
        <span class="txn-stat-val warn">${suspCount}</span>
        <span class="txn-stat-label">${t('suspicious_label')}</span>
      </div>`;

    // Update table headers via data-key
    document.querySelectorAll('[data-key="th_date"]').forEach(el => el.textContent = t('th_date'));
    document.querySelectorAll('[data-key="th_type"]').forEach(el => el.textContent = t('th_type'));
    document.querySelectorAll('[data-key="th_amount"]').forEach(el => el.textContent = t('th_amount'));
    document.querySelectorAll('[data-key="th_party"]').forEach(el => el.textContent = t('th_party'));
    document.querySelectorAll('[data-key="th_status"]').forEach(el => el.textContent = t('th_status'));

    tbody.innerHTML = '';
    txns.forEach((txn, idx) => {
      const susp     = isTxnSuspicious(txn);
      const row      = document.createElement('tr');
      row.style.animationDelay = `${idx * 0.06}s`;
      if (susp) row.classList.add('row-suspicious');

      const isHI      = currentLang === 'hi';
      const dateText  = isHI ? txn.dateHI  : txn.dateEN;
      const typeText  = isHI ? txn.typeHI  : txn.type;
      const partyText = isHI ? txn.partyHI : txn.party;

      const partyHTML = susp
        ? `<span class="recv-suspicious">${escapeHTML(partyText)}</span>`
        : escapeHTML(partyText);

      const amtClass  = txn.type==='Credit' ? 'amount-credit' : 'amount-debit';
      const amtPfx    = txn.type==='Credit' ? '+' : '-';
      const typeBadge = txn.type==='Credit'
        ? `<span class="badge badge-credit">${t('badge_credit')}</span>`
        : `<span class="badge badge-debit">${t('badge_debit')}</span>`;
      const statusBadge = susp
        ? `<span class="badge badge-susp">${t('badge_suspicious')}</span>`
        : `<span class="badge badge-safe">${t('badge_verified')}</span>`;

      row.innerHTML = `
        <td class="date-cell">${escapeHTML(dateText)}</td>
        <td>${typeBadge}</td>
        <td class="amount-cell ${amtClass}">${amtPfx}₹${txn.amount.toLocaleString('en-IN')}</td>
        <td>${partyHTML}</td>
        <td>${statusBadge}</td>`;
      tbody.appendChild(row);
    });

    document.getElementById('txn-result-area').style.display = 'block';

    if (suspCount > 0) {
      addAlert(`⚠️ ${suspCount} ${t('alert_susp_txn')} ...${accNum.slice(-4)}`, 'warn');
    } else {
      addAlert(`✅ ${t('alert_safe_txn')} ...${accNum.slice(-4)}`, 'ok');
    }
  }, 2200);
}

/* ======================================================
   LOADER
   ====================================================== */
function showLoader(text) {
  document.getElementById('loader-text').textContent = text || '...';
  document.getElementById('loading-overlay').classList.remove('hidden');
}
function hideLoader() {
  document.getElementById('loading-overlay').classList.add('hidden');
}

/* ======================================================
   UTILITIES
   ====================================================== */
function showError(id, msg) { const el=document.getElementById(id); if(el) el.textContent=msg; }
function clearError(id)     { const el=document.getElementById(id); if(el){el.textContent='';el.style.color='';} }
function clearResult(id)    { const el=document.getElementById(id); if(el){el.style.display='none';el.innerHTML='';el.className='result-box';} }
function escapeHTML(str)    { const d=document.createElement('div'); d.textContent=str; return d.innerHTML; }

function showToast(msg, type) {
  const ex = document.getElementById('rs-toast');
  if (ex) ex.remove();
  const toast = document.createElement('div');
  toast.id = 'rs-toast';
  toast.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;background:${type==='success'?'#166534':type==='error'?'#991b1b':'#1e3a8a'};color:white;padding:.9rem 1.5rem;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:.9rem;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,.4);animation:fadeInUp .3s ease;max-width:320px;`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.animation='fadeIn .3s ease reverse'; setTimeout(()=>toast.remove(),300); }, 3000);
}

/* ======================================================
   DOM READY — Event Listeners
   ====================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* OTP digit auto-advance */
  const otpDigits = document.querySelectorAll('.otp-digit');
  otpDigits.forEach((input, index) => {
    input.addEventListener('input', e => {
      e.target.value = e.target.value.replace(/\D/g, '');
      if (e.target.value && index < otpDigits.length-1) otpDigits[index+1].focus();
    });
    input.addEventListener('keydown', e => {
      if (e.key==='Backspace' && !e.target.value && index>0) otpDigits[index-1].focus();
    });
    input.addEventListener('paste', e => {
      e.preventDefault();
      const pasted = (e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'').slice(0,4);
      pasted.split('').forEach((c,i) => { if(otpDigits[i]) otpDigits[i].value=c; });
      if (pasted.length < 4) otpDigits[pasted.length].focus();
      else otpDigits[3].focus();
    });
  });

  /* Mobile number digits only */
  document.getElementById('mobile-input')?.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g,'').slice(0,10);
  });

  /* Account number digits only */
  document.getElementById('acc-number')?.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g,'').slice(0,16);
  });

  /* Enter key shortcuts */
  document.getElementById('mobile-input')?.addEventListener('keydown',  e => { if(e.key==='Enter') sendOTP(); });
  document.getElementById('otp3')?.addEventListener('keydown',          e => { if(e.key==='Enter') verifyOTP(); });
  document.getElementById('trans-amount')?.addEventListener('keydown',  e => { if(e.key==='Enter') checkFraud(); });
  document.getElementById('phishing-url')?.addEventListener('keydown',  e => { if(e.key==='Enter') checkPhishing(); });
  document.getElementById('acc-number')?.addEventListener('keydown',    e => { if(e.key==='Enter') viewTransactions(); });

  /* Navbar scroll effect */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* Mobile hamburger */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.style.display === 'flex';
      navLinks.style.display = isOpen ? '' : 'flex';
      if (!isOpen) {
        Object.assign(navLinks.style, {
          flexDirection:'column', position:'absolute', top:'68px',
          left:'0', right:'0', background:'rgba(11,15,26,0.98)',
          padding:'1.5rem 2rem', borderBottom:'1px solid rgba(255,255,255,0.08)',
          backdropFilter:'blur(12px)', zIndex:'99'
        });
      }
    });
  }

  /* Smooth anchor scrolling */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
    });
  });

  /* Apply initial language */
  applyLanguage();
});

/* Navbar scrolled style injection */
const s = document.createElement('style');
s.textContent = `.navbar.scrolled{background:rgba(11,15,26,.97);box-shadow:0 2px 20px rgba(0,0,0,.4);}`;
document.head.appendChild(s);