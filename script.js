/* ============================================================
   JobShield AI — Core Logic, Detection Engine & UI Controls
   100% Client-Side JavaScript (No frameworks, no backend)
   ============================================================ */

(() => {
  'use strict';

  /* ----------------------------------------------------------
     Storage Keys
     ---------------------------------------------------------- */
  const STORAGE_KEYS = {
    theme: 'jobshield_theme',
    lang: 'jobshield_lang',
    history: 'jobshield_history_v1',
    reports: 'jobshield_reports_v1',
    tips: 'jobshield_tips_v1',
    checksCount: 'jobshield_checks_count_v1',
  };

  /* ----------------------------------------------------------
     i18n Dictionary (English / Tamil)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_check: 'Check Job',
      nav_database: 'Scam Database',
      nav_report: 'Report Scam',
      nav_how: 'How It Works',
      nav_tips: 'Safety Tips',
      lang_btn: 'தமிழ்',

      hero_badge: 'For Students & Freshers',
      hero_title: 'Spot Fake Jobs Before You Pay',
      hero_subtitle:
        'Protect yourself from registration fee traps, fake offer letters, WhatsApp task scams, and spoofed HR emails across India. 100% private — all checks run right in your browser.',
      hero_cta_primary: 'Check a Job Now',
      hero_cta_secondary: 'Report a Scam',
      stat_checked: 'Jobs Checked',
      stat_reported: 'Scams Reported',
      stat_warned: 'Users Warned in Time',

      checker_tag: 'AI Scam Analyzer',
      checker_title: 'Check Any Job, Offer Letter, or HR Email',
      checker_subtitle:
        'Paste suspicious details below or try one of the sample buttons to see how JobShield AI flags hidden risks.',
      tab_job: 'Job Post',
      tab_offer: 'Offer Letter',
      tab_email: 'Recruiter Email',
      sample_label: 'Try a sample:',
      sample_scam: 'Scam Job',
      sample_suspicious: 'Suspicious Job',
      sample_genuine: 'Genuine Job',

      label_job_desc: 'Job Description / WhatsApp Message *',
      label_offer_text: 'Offer Letter Text *',
      label_company: 'Company Name',
      label_recruiter_email: 'Recruiter Email',
      label_recruiter_email_req: 'Recruiter Email Address *',
      label_email_snippet: 'Email Subject / Message Preview (Optional)',
      label_salary_month: 'Salary per Month (₹)',
      label_salary: 'Salary per Month (₹)',
      label_hr_phone: 'HR Phone Number',
      label_joining_fee: 'Joining Fee Asked (₹)',

      btn_analyze: 'Analyze Job Risk',
      btn_analyze_offer: 'Analyze Offer Letter',
      btn_analyze_email: 'Analyze Recruiter Email',
      btn_clear: 'Clear',
      btn_copy_report: 'Copy Report',
      btn_share_wa: 'Share on WhatsApp',
      btn_download_txt: 'Download Report (.txt)',
      btn_check_another: 'Check Another Job',
      btn_clear_history: 'Clear History',
      btn_submit_report: 'Submit Scam Report',
      btn_reset: 'Reset Form',

      result_risk_score: 'Risk Score',
      result_red_flags: 'Red Flags Found',
      result_positive: 'Positive Signals',
      result_next_steps: 'What To Do Next',

      history_title: 'Recent Check History',
      history_sub: 'Your last 5 checks saved privately on this device.',
      history_empty: 'No checks yet. Analyze a job above to see your history here.',

      db_tag: 'Community Alert Feed',
      db_title: 'Verified Scam Database',
      db_subtitle:
        'Search reported fake HR numbers, upfront fee demands, and WhatsApp task scams shared by Indian job seekers.',
      filter_all: 'All',
      filter_fee: 'Upfront Fee',
      filter_offer: 'Fake Offer',
      filter_task: 'Task Scam',
      filter_wa: 'WhatsApp HR',
      db_empty: 'No scam reports match your search or filter. Try clearing the search box.',

      report_tag: 'Help Others Stay Safe',
      report_title: 'Report a Job Scam',
      report_subtitle:
        'Encountered a fake recruiter or upfront fee trap? Add it here — your report immediately appears at the top of the Scam Database.',
      report_company: 'Company / HR Name *',
      report_phone: 'Phone Number',
      report_email: 'Recruiter Email',
      report_type: 'Scam Type *',
      report_amount: 'Amount Asked (₹)',
      report_privacy_title: 'Privacy Note',
      report_privacy_desc:
        'Please avoid posting your own Aadhaar, PAN, OTP, or bank account numbers. Only share scammer details.',
      report_desc: 'Description of the Scam *',

      how_tag: 'Simple 3-Step Protection',
      how_title: 'How JobShield AI Works',
      how_subtitle:
        'Verify suspicious messages in seconds before paying any deposit or forwarding ID proofs.',
      step1_title: 'Paste Job',
      step1_desc:
        'Copy the job post, WhatsApp message, offer letter text, or recruiter email and paste it into the checker tool.',
      step2_title: 'AI Checks Red Flags',
      step2_desc:
        'Our rule-based risk engine scans for 13+ scam indicators like UPI fees, free-mail HR IDs, and OTP requests — plus genuine trust signals.',
      step3_title: 'Get Risk Report',
      step3_desc:
        'Receive an instant 0–100 risk score, explained flags, and clear next steps you can copy, download, or share on WhatsApp.',

      common_tag: 'Know The Patterns',
      common_title: '6 Common Job Scams in India',
      common_subtitle:
        'Recognize these tactics early so scammers can never catch you off guard.',
      scam1_title: 'Registration Fee Scam',
      scam2_title: 'Fake Offer Letter',
      scam3_title: 'Like / Review Task Scam',
      scam4_title: 'Data Entry Scam',
      scam5_title: 'Fake HR on WhatsApp',
      scam6_title: 'Equipment / Laptop Scam',

      tips_tag: 'Fresher Safety Checklist',
      tips_title: 'Golden Rules Before Accepting Any Job',
      tips_subtitle:
        'Tick each safety check before replying to a recruiter or sharing personal documents.',
      tips_progress_label: 'Checklist Progress',
      tip1_title: 'Never pay for a job',
      tip2_title: 'Verify company email domain',
      tip3_title: 'Check LinkedIn & official website',
      tip4_title: 'Never share OTP, Aadhaar, or PAN early',
      tip5_title: 'Attend a proper interview',
      tip6_title: "Know India's cybercrime helpline (1930)",

      faq_tag: 'Questions & Answers',
      faq_title: 'Frequently Asked Questions',

      footer_tagline:
        'Protecting Indian students, freshers, and job seekers from fake jobs before they lose money or identity documents.',
      footer_quick: 'Quick Links',
      footer_emergency: 'Emergency Help (India)',
      footer_disclaimer:
        'JobShield AI is a guidance tool and does not guarantee a job is genuine. Always verify on the official company website.',
    },
    ta: {
      nav_check: 'வேலை சரிபார்',
      nav_database: 'மோசடி தரவுத்தளம்',
      nav_report: 'மோசடி புகார்',
      nav_how: 'செயல்படும் விதம்',
      nav_tips: 'பாதுகாப்பு குறிப்புகள்',
      lang_btn: 'English',

      hero_badge: 'மாணவர்கள் & புதியவர்களுக்கு',
      hero_title: 'பணம் செலுத்தும் முன் போலி வேலைகளை கண்டறியுங்கள்',
      hero_subtitle:
        'பதிவு கட்டண மோசடிகள், போலி ஆஃபர் லெட்டர்கள், WhatsApp டாஸ்க் மோசடிகள் மற்றும் போலி HR மின்னஞ்சல்களிலிருந்து உங்களைப் பாதுகாத்துக்கொள்ளுங்கள். 100% தனிப்பட்டது.',
      hero_cta_primary: 'வேலையை இப்போது சரிபார்',
      hero_cta_secondary: 'மோசடியை புகாரளி',
      stat_checked: 'சரிபார்க்கப்பட்ட வேலைகள்',
      stat_reported: 'புகாரளிக்கப்பட்ட மோசடிகள்',
      stat_warned: 'சரியான நேரத்தில் எச்சரிக்கப்பட்டவர்கள்',

      checker_tag: 'AI மோசடி பகுப்பாய்வி',
      checker_title: 'வேலை பதிவு, ஆஃபர் லெட்டர் அல்லது HR மின்னஞ்சலை சரிபார்க்கவும்',
      checker_subtitle:
        'சந்தேகத்திற்குரிய தகவலை கீழே ஒட்டவும் அல்லது மாதிரி பொத்தான்களை அழுத்தி பரிசோதிக்கவும்.',
      tab_job: 'வேலை பதிவு',
      tab_offer: 'ஆஃபர் லெட்டர்',
      tab_email: 'HR மின்னஞ்சல்',
      sample_label: 'மாதிரியை முயற்சிக்க:',
      sample_scam: 'மோசடி வேலை',
      sample_suspicious: 'சந்தேக வேலை',
      sample_genuine: 'உண்மையான வேலை',

      label_job_desc: 'வேலை விவரம் / WhatsApp செய்தி *',
      label_offer_text: 'ஆஃபர் லெட்டர் உரை *',
      label_company: 'நிறுவனத்தின் பெயர்',
      label_recruiter_email: 'HR மின்னஞ்சல்',
      label_recruiter_email_req: 'HR மின்னஞ்சல் முகவரி *',
      label_email_snippet: 'மின்னஞ்சல் தலைப்பு / செய்தி (விருப்பம்)',
      label_salary_month: 'மாத சம்பளம் (₹)',
      label_salary: 'மாத சம்பளம் (₹)',
      label_hr_phone: 'HR தொலைபேசி எண்',
      label_joining_fee: 'கேட்கப்பட்ட சேர்க்கை கட்டணம் (₹)',

      btn_analyze: 'வேலை ஆபத்தை பகுப்பாய்வு செய்',
      btn_analyze_offer: 'ஆஃபர் லெட்டரை சரிபார்',
      btn_analyze_email: 'மின்னஞ்சலை சரிபார்',
      btn_clear: 'அழி',
      btn_copy_report: 'அறிக்கையை நகலெடு',
      btn_share_wa: 'WhatsApp-ல் பகிர்',
      btn_download_txt: 'அறிக்கை பதிவிறக்கு (.txt)',
      btn_check_another: 'மற்றொரு வேலையை சரிபார்',
      btn_clear_history: 'வரலாற்றை அழி',
      btn_submit_report: 'புகாரை சமர்ப்பி',
      btn_reset: 'மீட்டமை',

      result_risk_score: 'ஆபத்து மதிப்பெண்',
      result_red_flags: 'கண்டறியப்பட்ட எச்சரிக்கைகள்',
      result_positive: 'நம்பகமான அறிகுறிகள்',
      result_next_steps: 'அடுத்து என்ன செய்ய வேண்டும்',

      history_title: 'சமீபத்திய சரிபார்ப்பு வரலாறு',
      history_sub: 'உங்கள் சாதனத்தில் சேமிக்கப்பட்ட கடைசி 5 சரிபார்ப்புகள்.',
      history_empty: 'இன்னும் சரிபார்ப்புகள் இல்லை. மேலே உள்ள கருவியைப் பயன்படுத்தவும்.',

      db_tag: 'சமூக எச்சரிக்கை பட்டியல்',
      db_title: 'மோசடி தரவுத்தளம்',
      db_subtitle:
        'இந்திய வேலை தேடுபவர்கள் புகாரளித்த போலி HR எண்கள் மற்றும் கட்டண மோசடிகளைத் தேடுங்கள்.',
      filter_all: 'அனைத்தும்',
      filter_fee: 'முன்பண மோசடி',
      filter_offer: 'போலி ஆஃபர்',
      filter_task: 'டாஸ்க் மோசடி',
      filter_wa: 'WhatsApp HR',
      db_empty: 'உங்கள் தேடலுக்கு பொருந்தும் மோசடி புகார்கள் இல்லை.',

      report_tag: 'மற்றவர்களைப் பாதுகாக்க உதவுங்கள்',
      report_title: 'வேலை மோசடியை புகாரளி',
      report_subtitle:
        'போலி HR அல்லது கட்டண மோசடியை சந்தித்தீர்களா? கீழே பதிவிட்டால் உடனே தரவுத்தளத்தின் மேலே சேர்க்கப்படும்.',
      report_company: 'நிறுவனம் / HR பெயர் *',
      report_phone: 'தொலைபேசி எண்',
      report_email: 'HR மின்னஞ்சல்',
      report_type: 'மோசடி வகை *',
      report_amount: 'கேட்கப்பட்ட தொகை (₹)',
      report_privacy_title: 'தனியுரிமை குறிப்பு',
      report_privacy_desc:
        'உங்கள் ஆதார், PAN, OTP அல்லது வங்கி விவரங்களைப் பதிவிட வேண்டாம். மோசடியாளர் விவரங்களை மட்டும் பகிரவும்.',
      report_desc: 'மோசடி விவரம் *',

      how_tag: 'எளிய 3-படி பாதுகாப்பு',
      how_title: 'JobShield AI செயல்படும் விதம்',
      how_subtitle:
        'பணம் செலுத்தும் முன் சந்தேகத்திற்குரிய செய்திகளை சில நொடிகளில் சரிபார்க்கவும்.',
      step1_title: 'வேலை விவரத்தை ஒட்டவும்',
      step1_desc: 'வேலை பதிவு, WhatsApp செய்தி, ஆஃபர் லெட்டர் அல்லது HR மின்னஞ்சலை ஒட்டவும்.',
      step2_title: 'AI எச்சரிக்கைகளை சரிபார்க்கும்',
      step2_desc: 'UPI கட்டணம், போலி மின்னஞ்சல், OTP கேட்பது உள்ளிட்ட 13+ மோசடி அறிகுறிகளைக் கண்டறியும்.',
      step3_title: 'ஆபத்து அறிக்கையைப் பெறுங்கள்',
      step3_desc: '0–100 மதிப்பெண், விளக்கம் மற்றும் பாதுகாப்பான அடுத்த படிகளைப் பெறுங்கள்.',

      common_tag: 'மோசடி முறைகளை அறிந்துகொள்ளுங்கள்',
      common_title: 'இந்தியாவில் பொதுவான 6 வேலை மோசடிகள்',
      common_subtitle: 'இந்த தந்திரங்களை முன்கூட்டியே அறிந்து பாதுகாப்பாக இருங்கள்.',
      scam1_title: 'பதிவு கட்டண மோசடி',
      scam2_title: 'போலி ஆஃபர் லெட்டர்',
      scam3_title: 'லைக் / ரிவ்யூ டாஸ்க் மோசடி',
      scam4_title: 'டேட்டா என்ட்ரி மோசடி',
      scam5_title: 'WhatsApp போலி HR',
      scam6_title: 'லேப்டாப் / உபகரண மோசடி',

      tips_tag: 'பாதுகாப்பு சரிபார்ப்புப் பட்டியல்',
      tips_title: 'வேலையை ஏற்கும் முன் பொன்னான விதிகள்',
      tips_subtitle: 'பதில் அளிக்கும் முன் ஒவ்வொரு பாதுகாப்பு விதியையும் சரிபார்க்கவும்.',
      tips_progress_label: 'சரிபார்ப்பு முன்னேற்றம்',
      tip1_title: 'வேலைக்காக ஒருபோதும் பணம் செலுத்தாதீர்கள்',
      tip2_title: 'நிறுவன மின்னஞ்சல் டொமைனைச் சரிபார்க்கவும்',
      tip3_title: 'LinkedIn மற்றும் அதிகாரப்பூர்வ தளத்தைச் சரிபார்க்கவும்',
      tip4_title: 'OTP, ஆதார், PAN முன்கூட்டியே பகிர வேண்டாம்',
      tip5_title: 'முறையான நேர்காணலில் கலந்துகொள்ளுங்கள்',
      tip6_title: 'சைபர் கிரைம் உதவி எண் (1930)',

      faq_tag: 'கேள்விகள் & பதில்கள்',
      faq_title: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',

      footer_tagline:
        'பணம் அல்லது ஆவணங்களை இழப்பதற்கு முன் இந்திய மாணவர்கள் மற்றும் புதியவர்களை போலி வேலைகளிலிருந்து பாதுகாக்கிறது.',
      footer_quick: 'விரைவு இணைப்புகள்',
      footer_emergency: 'அவசர உதவி (இந்தியா)',
      footer_disclaimer:
        'JobShield AI ஒரு வழிகாட்டி கருவி மட்டுமே; வேலை உண்மையானது என்பதற்கு உத்தரவாதம் அளிக்காது. எப்போதும் அதிகாரப்பூர்வ நிறுவன இணையதளத்தில் சரிபார்க்கவும்.',
    },
  };

  /* ----------------------------------------------------------
     Reference Lists for Detection Engine
     ---------------------------------------------------------- */
  const FREE_EMAIL_DOMAINS = [
    'gmail.com',
    'yahoo.com',
    'yahoo.in',
    'yahoo.co.in',
    'outlook.com',
    'hotmail.com',
    'live.com',
    'rediffmail.com',
    'ymail.com',
    'protonmail.com',
    'icloud.com',
    'mail.com',
  ];

  const BIG_COMPANIES = [
    'tcs',
    'tata consultancy',
    'infosys',
    'wipro',
    'hcl',
    'tech mahindra',
    'cognizant',
    'accenture',
    'capgemini',
    'amazon',
    'google',
    'microsoft',
    'meta',
    'facebook',
    'apple',
    'ibm',
    'oracle',
    'deloitte',
    'ernst & young',
    'kpmg',
    'pwc',
    'flipkart',
    'swiggy',
    'zomato',
    'paytm',
    'phonepe',
    'hdfc',
    'icici',
    'sbi',
    'state bank',
    'axis bank',
    'kotak',
    'reliance',
    'jio',
    'tata',
    'mahindra',
    'larsen',
    'l&t',
    'zoho',
    'freshworks',
    'byju',
    'ola',
    'uber',
    'meesho',
    'indigo',
    'air india',
    'cisco',
    'adobe',
    'salesforce',
    'intel',
    'nvidia',
    'qualcomm',
    'samsung',
    'siemens',
    'bosch',
    'ltimindtree',
    'mindtree',
    'mphasis',
    'genpact',
    'hexaware',
  ];

  /* ----------------------------------------------------------
     Default Sample Scam Database (8+ realistic Indian cases)
     ---------------------------------------------------------- */
  const DEFAULT_SCAM_DB = [
    {
      id: 'db-1',
      company: 'Fake Infosys HR — Priya Sharma',
      phone: '+91 98XXX 00412',
      email: 'infosys.hr.careers@gmail.com',
      type: 'Upfront Fee',
      amount: '₹2,500',
      date: '2026-12-28',
      risk: 'Critical',
      desc: 'Sent PDF offer letter without interview and demanded ₹2,500 refundable registration & ID card fee via personal GPay.',
      isUserReport: false,
    },
    {
      id: 'db-2',
      company: 'IndiGo Ground Staff Recruitment',
      phone: '+91 87XXX 91204',
      email: 'indigo.jobs.india@outlook.com',
      type: 'Fake Offer',
      amount: '₹6,800',
      date: '2026-12-26',
      risk: 'Critical',
      desc: 'Used copied IndiGo logo on a fake airport ground staff appointment letter asking for uniform & security deposit.',
      isUserReport: false,
    },
    {
      id: 'db-3',
      company: 'YouTube Like & Google Review Desk',
      phone: '+91 70XXX 44819',
      email: 'Not provided',
      type: 'Task Scam',
      amount: '₹45,000',
      date: '2026-12-24',
      risk: 'Critical',
      desc: 'Paid ₹200 for liking 3 videos, then shifted victim to Telegram group promising ₹5,000/day via prepaid hotel rating tasks.',
      isUserReport: false,
    },
    {
      id: 'db-4',
      company: 'Amazon WFH Hiring Team (WhatsApp)',
      phone: '+44 74XXX 88210',
      email: 'amazon.wfh.desk@yahoo.com',
      type: 'WhatsApp HR',
      amount: '₹1,999',
      date: '2026-12-21',
      risk: 'High',
      desc: 'Contacted freshers only on WhatsApp from an international number offering ₹75,000/month part-time work with no interview.',
      isUserReport: false,
    },
    {
      id: 'db-5',
      company: 'TCS Direct Joining Portal',
      phone: '+91 91XXX 55671',
      email: 'tcs.careers.portal@gmail.com',
      type: 'Fake Offer',
      amount: '₹3,950',
      date: '2026-12-19',
      risk: 'Critical',
      desc: 'Claimed direct selection for System Engineer Trainee and asked for PhonePe transfer for "training kit & biometric slot".',
      isUserReport: false,
    },
    {
      id: 'db-6',
      company: 'SwiftType Data Entry Services',
      phone: '+91 96XXX 33092',
      email: 'swifttype.hr@hotmail.com',
      type: 'Upfront Fee',
      amount: '₹5,000',
      date: '2026-12-16',
      risk: 'High',
      desc: 'Promised ₹48,000/month for simple PDF typing, then demanded ₹5,000 penalty threatening fake legal notice over WhatsApp.',
      isUserReport: false,
    },
    {
      id: 'db-7',
      company: 'Flipkart Seller Rating Group',
      phone: '+91 82XXX 19034',
      email: 'Not provided',
      type: 'Task Scam',
      amount: '₹18,500',
      date: '2026-12-12',
      risk: 'High',
      desc: 'Invited students to complete prepaid product rating tasks via Paytm UPI; froze account dashboard after third deposit.',
      isUserReport: false,
    },
    {
      id: 'db-8',
      company: 'Wipro Remote Laptop Desk — Arjun K',
      phone: '+91 93XXX 77420',
      email: 'wipro.onboarding.hr@gmail.com',
      type: 'WhatsApp HR',
      amount: '₹8,500',
      date: '2026-12-08',
      risk: 'Critical',
      desc: 'Refused video interview or official email verification and asked fresher to pay refundable laptop shipping deposit via UPI.',
      isUserReport: false,
    },
  ];

  /* ----------------------------------------------------------
     Sample Data for All 3 Tabs (Scam > 75, Suspicious 35-65, Genuine < 30)
     ---------------------------------------------------------- */
  const SAMPLES = {
    job: {
      scam: {
        text:
          'Dear candidate hurry! Congratulations, direct selection with NO INTERVIEW for Infosys Work From Home Data Entry & Back Office role (fresher welcome, no experience high salary). Earn ₹85,000 per month + daily payout! Limited seats, urgent hiring — offer expires today. 100% job guarantee. Pay ₹2,500 refundable registration fee and training fee via GPay / PhonePe / Paytm UPI to our personal number +91 98765 00112. Send Aadhaar card, PAN card, bank details, and OTP immediately before interview. Contact on WhatsApp only.',
        company: 'Infosys Technologies',
        email: 'infosys.hr.careers@gmail.com',
        salary: '85000',
        phone: '+91 98765 00112',
      },
      suspicious: {
        text:
          'Urgent hiring! Limited seats open for Operations Associate at BrightStar Solutions. Flexible timing and quick discussion before joining. Please reach out on WhatsApp only at +91 90123 45678 to lock your slot today before seats close.',
        company: 'BrightStar Solutions',
        email: 'brightstar.jobs@gmail.com',
        salary: '48000',
        phone: '+91 90123 45678',
      },
      genuine: {
        text:
          'Role: Junior Software Developer (Fresher — 2025/2026 Batch)\nLocation: Chennai, Tamil Nadu (On-site / Hybrid)\n\nResponsibilities:\n- Build responsive web modules with HTML, CSS, and JavaScript\n- Collaborate with product engineers on bug fixes and code reviews\n- Write basic SQL queries and unit checks\n\nSkills Required:\n- Good fundamentals in JavaScript, OOP, SQL, and Git\n- Clear problem-solving and communication skills\n\nSelection Process:\n1. Online Aptitude Test\n2. Technical Round (Live coding & CS basics)\n3. HR Round\n\nApply only on our official website and careers page at zoho.com/careers or check verified updates on LinkedIn.',
        company: 'Zoho Corporation',
        email: 'careers@zoho.com',
        salary: '32000',
        phone: '+91 44 6744 7070',
      },
    },
    offer: {
      scam: {
        text:
          'PROVISIONAL OFFER LETTER — Dear candidate hurry! Congratulations, you are confirmed with direct selection and NO INTERVIEW for Graduate Trainee (100% job guarantee). Offer expires today! To activate your employee ID and laptop kit, please pay a refundable joining fee and security deposit of ₹4,500 via UPI / GPay / PhonePe to our personal number. Also reply with your Aadhaar, PAN, bank details, and verification OTP today on WhatsApp only. Contact: tcs.hr.jobs@gmail.com',
        company: 'TCS (Tata Consultancy Services)',
        salary: '90000',
        fee: '4500',
      },
      suspicious: {
        text:
          'Offer Confirmation — Apex Global Services. You are offered the role of Client Coordinator. Please note that offer expires today and seats are limited. You may be asked to buy laptop from company partner with a refundable amount later during onboarding. Reach us on WhatsApp only for next updates.',
        company: 'Apex Global Services',
        salary: '46000',
        fee: '0',
      },
      genuine: {
        text:
          'Official Offer of Employment — Zoho Corporation\nPosition: Junior Software Engineer (Fresher)\nLocation: Chennai, Tamil Nadu\n\nFollowing your successful completion of the aptitude test, technical round, and HR round, we are pleased to extend this offer.\n\nRole & Responsibilities:\n- Develop and maintain web application features using JavaScript and SQL\n- Participate in sprint planning and peer reviews\n\nSkills: HTML, CSS, JavaScript, Databases\nMonthly Compensation: ₹35,000 per month\n\nZero fees are charged for recruitment, onboarding, or laptops. Verify this offer anytime through our official website, LinkedIn page, or careers page at zoho.com/careers, or email hr@zoho.com.',
        company: 'Zoho Corporation',
        salary: '35000',
        fee: '0',
      },
    },
    email: {
      scam: {
        email: 'wipro.hr.careers@gmail.com',
        company: 'Wipro',
        snippet:
          'Dear candidate hurry! Direct selection without interview — urgent hiring, pay today ₹3,000 registration fee via GPay / PhonePe UPI to personal number and share Aadhaar, PAN & OTP before interview. WhatsApp only!',
      },
      suspicious: {
        email: 'brightstar.careers@gmail.com',
        company: 'BrightStar Solutions',
        snippet:
          'Urgent hiring — limited seats left! Please message us on WhatsApp only to confirm your slot today.',
      },
      genuine: {
        email: 'careers@zoho.com',
        company: 'Zoho Corporation',
        snippet:
          'Invitation for Technical Round & HR Round — Junior Software Developer role (Location: Chennai). Responsibilities include web app development with skills in JS and SQL. Realistic fresher salary ₹32,000/month. Verify on our official website and LinkedIn careers page.',
      },
    },
  };

  /* ----------------------------------------------------------
     Application State
     ---------------------------------------------------------- */
  let currentLang = loadStorage(STORAGE_KEYS.lang, 'en');
  let currentTheme = loadStorage(STORAGE_KEYS.theme, 'dark');
  let activeTab = 'job';
  let activeFilter = 'All';
  let latestReport = null;
  let scoreAnimFrame = null;

  /* ----------------------------------------------------------
     DOM Helpers
     ---------------------------------------------------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      try {
        return JSON.parse(raw);
      } catch {
        return raw;
      }
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  function showAlert(selector, message, type = 'error') {
    const el = $(selector);
    if (!el) return;
    el.classList.remove('hidden', 'success');
    if (type === 'success') el.classList.add('success');
    const textSpan = el.querySelector('span');
    if (textSpan) {
      textSpan.textContent = message;
    } else {
      el.textContent = message;
    }
  }

  function hideAlert(selector) {
    const el = $(selector);
    if (el) el.classList.add('hidden');
  }

  function formatDateToday() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatShortDateTime(date = new Date()) {
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatINR(num) {
    const n = Number(num);
    if (!n || Number.isNaN(n)) return 'None';
    return '₹' + n.toLocaleString('en-IN');
  }

  /* ----------------------------------------------------------
     Theme & Language Toggles
     ---------------------------------------------------------- */
  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    saveStorage(STORAGE_KEYS.theme, currentTheme);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ta' ? 'ta' : 'en';
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      // Preserve child SVG/dot icons when translating buttons/badges
      const preservedIcons = Array.from(el.querySelectorAll('svg, .badge-dot'));
      if (preservedIcons.length > 0) {
        el.innerHTML = '';
        preservedIcons.forEach((icon) => el.appendChild(icon));
        el.appendChild(document.createTextNode(' ' + dict[key]));
      } else {
        el.textContent = dict[key];
      }
    });

    const langLabel = $('#langLabel');
    if (langLabel) langLabel.textContent = dict.lang_btn;

    saveStorage(STORAGE_KEYS.lang, currentLang);
  }

  /* ----------------------------------------------------------
     Hero Stats Counter Update
     ---------------------------------------------------------- */
  function updateHeroStats() {
    const userReports = getUserReports();
    const extraChecks = Number(loadStorage(STORAGE_KEYS.checksCount, 0)) || 0;
    const checkedEl = $('#statJobsChecked');
    const reportedEl = $('#statScamsReported');
    if (checkedEl) checkedEl.textContent = (12500 + extraChecks).toLocaleString('en-IN') + '+';
    if (reportedEl) reportedEl.textContent = (3200 + userReports.length).toLocaleString('en-IN') + '+';
  }

  /* ----------------------------------------------------------
     Detection Engine (ALL 13 Red Flags + 5 Positive Signals)
     ---------------------------------------------------------- */
  function extractSalaryFromText(text) {
    if (!text) return 0;
    const lower = text.toLowerCase();

    // Check lakh notation (e.g., "1.2 lakh per month")
    const lakhMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac)s?\s*(?:per\s*month|\/\s*month|p\.?\s*m\.?|monthly)/i);
    if (lakhMatch) {
      return Math.round(parseFloat(lakhMatch[1]) * 100000);
    }

    // Check rupee/numeric monthly salary patterns
    const patterns = [
      /(?:₹|rs\.?|inr)\s*([\d,]{4,7})/gi,
      /([\d,]{4,7})\s*(?:per\s*month|\/\s*month|p\.?\s*m\.?|monthly|per\s*mo)/gi,
    ];
    let maxFound = 0;
    for (const pat of patterns) {
      let m;
      while ((m = pat.exec(lower)) !== null) {
        const val = parseInt(m[1].replace(/,/g, ''), 10);
        // Ignore small registration fees (< 10000) when looking for monthly salary
        if (val >= 10000 && val <= 1000000 && val > maxFound) {
          maxFound = val;
        }
      }
    }
    return maxFound;
  }

  function extractEmailFromText(text) {
    if (!text) return '';
    const m = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return m ? m[0].toLowerCase() : '';
  }

  function extractCompanyCoreTokens(companyName) {
    const stopWords = new Set([
      'pvt', 'ltd', 'private', 'limited', 'inc', 'corp', 'corporation',
      'solutions', 'services', 'technologies', 'technology', 'tech',
      'india', 'global', 'group', 'company', 'systems', 'enterprises',
      'the', 'and', 'of',
    ]);
    return String(companyName || '')
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 3 && !stopWords.has(t));
  }

  function isBigCompany(companyName, combinedText) {
    const haystack = `${companyName || ''} ${combinedText || ''}`.toLowerCase();
    return BIG_COMPANIES.some((brand) => {
      const escaped = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(haystack);
    });
  }

  function analyzeSubmission({ mode, text, company, email, salary, fee, phone }) {
    const combined = [text, company, email, phone].filter(Boolean).join('\n');
    const lower = combined.toLowerCase();

    const effectiveEmail = (email || extractEmailFromText(text) || '').trim().toLowerCase();
    const numericSalaryInput = Number(salary) || 0;
    const numericSalaryText = extractSalaryFromText(text);
    const effectiveSalary = numericSalaryInput || numericSalaryText;
    const numericFee = Number(fee) || 0;

    const emailParts = effectiveEmail.includes('@') ? effectiveEmail.split('@') : ['', ''];
    const emailLocal = emailParts[0] || '';
    const emailDomain = emailParts[1] || '';
    const isFreeEmail = emailDomain && FREE_EMAIL_DOMAINS.includes(emailDomain);
    const companyTokens = extractCompanyCoreTokens(company);
    const normCompany = normalizeText(company);
    const normDomainBase = normalizeText(emailDomain.split('.')[0] || '');

    const redFlags = [];
    const positiveSignals = [];

    const addFlag = (points, icon, title, desc) => {
      redFlags.push({ points, icon, title, desc });
    };
    const addPositive = (points, icon, title, desc) => {
      positiveSignals.push({ points, icon, title, desc });
    };

    /* ================= RED FLAGS (13 RULES) ================= */

    // 1. +35 Registration / joining / security deposit / training / processing fee
    const feeRegex =
      /(registration\s*fee|joining\s*fee|security\s*deposit|training\s*fee|processing\s*fee|onboarding\s*fee|id\s*card\s*fee|slot\s*booking\s*fee|documentation\s*fee|form\s*fee|verification\s*fee)/i;
    if (numericFee > 0 || feeRegex.test(lower)) {
      addFlag(
        35,
        '💸',
        'Upfront Fee / Deposit Demanded',
        numericFee > 0
          ? `A joining fee of ${formatINR(numericFee)} was requested. Genuine employers never charge money to hire candidates.`
          : 'Mentions a registration, joining, training, processing, or security fee. Legitimate companies never ask candidates to pay.'
      );
    }

    // 2. +35 Pay via UPI / GPay / PhonePe / Paytm to personal number
    const paymentAppRegex = /(upi|gpay|google\s*pay|phonepe|phone\s*pe|paytm|bhim)/i;
    const payContextRegex = /(pay|send|transfer|deposit|fee|personal\s*(?:number|no|account|upi|id)|qr\s*code|\b\d{10}@[a-z]{2,})/i;
    if (paymentAppRegex.test(lower) && payContextRegex.test(lower)) {
      addFlag(
        35,
        '📲',
        'Personal UPI / GPay / PhonePe / Paytm Payment',
        'Asks to pay or transfer money through UPI, GPay, PhonePe, or Paytm — a hallmark of Indian job scams.'
      );
    }

    // 3. +30 Asking OTP / bank details / Aadhaar / PAN before interview
    const sensitiveDataRegex =
      /(otp|one\s*time\s*password|bank\s*details|bank\s*account|ifsc|cvv|aadhaar|aadhar|pan\s*card|\bpan\b(?:\s*(?:no|number|details|copy|photo))?|debit\s*card|credit\s*card)/i;
    const earlyContextRegex =
      /(before\s*interview|without\s*interview|immediately|send|share|reply\s*with|submit|attach|provide|kyc|verification)/i;
    if (sensitiveDataRegex.test(lower) && earlyContextRegex.test(lower)) {
      addFlag(
        30,
        '🔐',
        'Sensitive Info (OTP / Aadhaar / PAN / Bank) Requested Early',
        'Asks for OTP, bank details, Aadhaar, or PAN before a proper verified interview and onboarding.'
      );
    }

    // 4. +25 Direct selection / no interview / selected without interview
    const noInterviewRegex =
      /(direct\s*selection|direct\s*joining|no\s*interview|without\s*(?:any\s*)?interview|selected\s*without\s*interview|spot\s*selection|confirmed\s*without\s*interview)/i;
    if (noInterviewRegex.test(lower)) {
      addFlag(
        25,
        '🚫',
        'Direct Selection / No Interview Claim',
        'Real employers evaluate candidates through interviews or assessments — never instant selection with zero screening.'
      );
    }

    // 5. +20 WhatsApp only / Telegram only contact
    const messagingOnlyRegex =
      /(whatsapp\s*only|only\s*(?:on\s*)?whatsapp|telegram\s*only|only\s*(?:on\s*)?telegram|contact\s*(?:on|via)?\s*(?:whatsapp|telegram)\s*only|dm\s*on\s*telegram|join\s*(?:our\s*)?telegram\s*(?:group|channel))/i;
    if (messagingOnlyRegex.test(lower)) {
      addFlag(
        20,
        '💬',
        'WhatsApp / Telegram Only Contact',
        'Scammers avoid official company emails and push conversations solely to WhatsApp or Telegram to stay untraceable.'
      );
    }

    // 6. +20 Urgent hiring / limited seats / offer expires today / pay today
    const urgencyRegex =
      /(urgent\s*hiring|limited\s*seats?|only\s*(?:few|\d+)\s*(?:seats?|slots?|openings?)\s*left|offer\s*expires?\s*today|expires?\s*(?:today|tonight|soon)|pay\s*today|confirm\s*(?:your\s*)?slot\s*today|apply\s*within\s*\d+\s*hours?|last\s*chance\s*today)/i;
    if (urgencyRegex.test(lower)) {
      addFlag(
        20,
        '⏳',
        'High-Pressure Urgency Tactics',
        'Uses "urgent hiring", "limited seats", "offer expires today", or "pay today" to stop you from verifying the offer.'
      );
    }

    // 7. +20 Like videos / review task / rating task / prepaid task
    const taskScamRegex =
      /(like\s*(?:youtube\s*)?videos?|youtube\s*like|review\s*task|rating\s*task|prepaid\s*task|hotel\s*rating|google\s*(?:map\s*)?review|subscribe\s*(?:and|&)\s*earn|part[-\s]*time\s*task\s*job|telegram\s*task)/i;
    if (taskScamRegex.test(lower)) {
      addFlag(
        20,
        '👍',
        'Like / Review / Prepaid Task Scam Pattern',
        'Task-based jobs paying for likes, reviews, or prepaid ratings are well-known financial traps.'
      );
    }

    // 8. +15 Unrealistic salary for fresher / data entry / part-time / no experience
    const entryLevelRegex =
      /(fresher|freshers|data\s*entry|part[-\s]*time|typing\s*job|copy\s*paste|student|entry[-\s]*level|beginner)/i;
    const noExpRegex = /(no\s*experience|zero\s*experience|without\s*experience|no\s*skills?\s*required)/i;
    if (
      (effectiveSalary > 60000 && entryLevelRegex.test(lower)) ||
      (effectiveSalary > 100000 && noExpRegex.test(lower))
    ) {
      addFlag(
        15,
        '💰',
        'Unrealistic Salary for Fresher / Entry-Level Role',
        `Advertises ${formatINR(effectiveSalary)}/month for a fresher, data entry, part-time, or no-experience role — unusually high for Indian market standards.`
      );
    }

    // 9. +15 Recruiter email is free provider but company is a big company
    const bigCompanyDetected = isBigCompany(company, text);
    if (isFreeEmail && bigCompanyDetected) {
      addFlag(
        15,
        '🎭',
        'Free Email Used for a Major Company',
        `Uses personal domain "@${emailDomain}" while claiming to represent a well-known brand. Major companies strictly use official domains.`
      );
    }

    // 10. +15 Email contains company name + hr/careers/jobs but domain is free email
    const hrKeywordRegex = /(hr|careers?|jobs?|recruit|hiring|talent|placement|onboarding)/i;
    const emailMatchesCompanyName =
      companyTokens.some((tok) => emailLocal.includes(tok)) ||
      (normCompany.length >= 3 && normalizeText(emailLocal).includes(normCompany.slice(0, 5))) ||
      BIG_COMPANIES.some((b) => {
        const cleanB = normalizeText(b);
        return cleanB.length >= 3 && normalizeText(emailLocal).includes(cleanB);
      });
    if (isFreeEmail && hrKeywordRegex.test(emailLocal) && emailMatchesCompanyName) {
      addFlag(
        15,
        '📧',
        'Spoofed HR / Careers Address on Free Domain',
        `The address "${effectiveEmail}" combines a company name with HR/careers keywords on "@${emailDomain}" to look official.`
      );
    }

    // 11. +10 Work from home + earn daily / earn 3000 per day
    const wfhRegex = /(work\s*from\s*home|\bwfh\b|home\s*based|from\s*mobile|from\s*home)/i;
    const earnDailyRegex = /(earn\s*daily|daily\s*(?:payout|income|payment|earning)|earn\s*(?:₹|rs\.?|inr)?\s*\d{3,5}\s*(?:per|\/|a)\s*day|\d{3,5}\s*(?:per|\/)\s*day\s*(?:earning|income)?)/i;
    if (wfhRegex.test(lower) && earnDailyRegex.test(lower)) {
      addFlag(
        10,
        '🏠',
        'Work-From-Home "Earn Daily" Bait',
        'Promises daily payouts or thousands per day from home — commonly used to lure students into task or fee scams.'
      );
    }

    // 12. +10 Buy laptop / equipment from company / refundable amount
    const equipRegex =
      /(buy\s*(?:a\s*)?(?:laptop|equipment|kit|system|headset)|purchase\s*(?:laptop|equipment)|laptop\s*(?:deposit|fee|charge)|refundable\s*(?:amount|deposit|fee|security)|company\s*(?:vendor|store)\s*laptop)/i;
    if (equipRegex.test(lower)) {
      addFlag(
        10,
        '💻',
        'Laptop / Equipment Purchase or Refundable Deposit',
        'Suggests paying a refundable amount or buying a laptop/equipment via the recruiter. Real companies supply devices for free.'
      );
    }

    // 13. +10 Poor / scammy phrases
    const poorPhrasesRegex =
      /(dear\s*candidate\s*hurry|100%\s*job\s*guarantee|guaranteed\s*(?:job|placement)|no\s*experience\s*high\s*salary|hurry\s*up|easy\s*money|earn\s*from\s*mobile|congratulations\s*you\s*are\s*selected)/i;
    if (poorPhrasesRegex.test(lower)) {
      addFlag(
        10,
        '⚠️',
        'Generic / Scammy Recruitment Phrasing',
        'Contains high-risk boilerplate like "dear candidate hurry", "100% job guarantee", or "no experience high salary".'
      );
    }

    /* ================= POSITIVE SIGNALS (5 RULES) ================= */

    // 1. -15 Official company domain email matching company name
    const hasOfficialMatchingDomain =
      Boolean(emailDomain) &&
      !isFreeEmail &&
      ((companyTokens.length > 0 && companyTokens.some((tok) => normDomainBase.includes(tok))) ||
        (normCompany.length >= 3 && normDomainBase.includes(normCompany.slice(0, 4))));
    if (hasOfficialMatchingDomain) {
      addPositive(
        15,
        '✅',
        'Official Company Email Domain',
        `Recruiter email "@${emailDomain}" matches the company name and does not use a free personal provider.`
      );
    }

    // 2. -10 Interview process mentioned (ensure not negated like "no interview")
    const interviewProcessRegex =
      /(hr\s*round|technical\s*round|aptitude\s*test|coding\s*(?:test|round)|managerial\s*round|panel\s*interview|video\s*interview|interview\s*rounds?|selection\s*process)/i;
    if (interviewProcessRegex.test(lower)) {
      addPositive(
        10,
        '🧑‍💼',
        'Structured Interview Process Mentioned',
        'Describes legitimate hiring stages such as HR round, technical round, or aptitude test.'
      );
    }

    // 3. -10 Official website / LinkedIn / careers page mentioned
    const officialSiteRegex =
      /(official\s*website|careers?\s*page|linkedin|company\s*website|apply\s*(?:on|via)\s*(?:our\s*)?careers?|[a-z0-9-]+\.(?:com|in|co\.in|org)\/careers?)/i;
    if (officialSiteRegex.test(lower)) {
      addPositive(
        10,
        '🌐',
        'Official Website / LinkedIn / Careers Page',
        'References verifiable channels like the official company website, LinkedIn, or careers portal.'
      );
    }

    // 4. -10 Clear job role, responsibilities, skills, and location mentioned
    const hasRole = /(role|position|designation|developer|engineer|analyst|executive|associate|intern|designer|trainee)/i.test(lower);
    const hasResponsibilities = /(responsibilities|duties|what you will do|day-to-day|collaborate|maintain|develop)/i.test(lower);
    const hasSkills = /(skills?|requirements?|qualifications?|fundamentals?|experience in|knowledge of|proficient)/i.test(lower);
    const hasLocation = /(location|chennai|bengaluru|bangalore|hyderabad|mumbai|pune|delhi|noida|gurgaon|gurugram|coimbatore|kolkata|kochi|tamil nadu|karnataka|maharashtra|on-site|onsite|hybrid)/i.test(lower);
    if (hasRole && hasResponsibilities && hasSkills && hasLocation) {
      addPositive(
        10,
        '📋',
        'Clear Role, Responsibilities, Skills & Location',
        'Provides concrete job details including role title, duties, required skills, and office location.'
      );
    }

    // 5. -5 Realistic salary between ₹12,000 and ₹45,000 for fresher
    const hasFresherContext = /(fresher|freshers|junior|trainee|entry[-\s]*level|intern|graduate|2025|2026)/i.test(lower);
    if (effectiveSalary >= 12000 && effectiveSalary <= 45000 && hasFresherContext && !earnDailyRegex.test(lower)) {
      addPositive(
        5,
        '💼',
        'Realistic Fresher Salary Range',
        `Listed compensation of ${formatINR(effectiveSalary)}/month fits realistic fresher packages (₹12,000–₹45,000/month) in India.`
      );
    }

    /* ================= SCORE CALCULATION ================= */
    const redTotal = redFlags.reduce((sum, f) => sum + f.points, 0);
    const positiveTotal = positiveSignals.reduce((sum, p) => sum + p.points, 0);
    const rawScore = redTotal - positiveTotal;
    const score = Math.max(0, Math.min(100, rawScore));

    let verdict = 'Likely Safe';
    let level = 'safe';
    let headline = 'Low Scam Risk Detected';
    let desc =
      'No major scam patterns were found in the details you provided. Still verify the opening on the official company website before sharing documents.';
    let nextSteps = [
      'Confirm the job ID and recruiter identity on the company’s official careers page or LinkedIn.',
      'Attend scheduled HR and technical interviews normally.',
      'Only submit Aadhaar/PAN or bank details through an official onboarding portal after signing a verified offer.',
      'Stay alert: if anyone later asks for money or OTPs, stop immediately.',
    ];

    if (score >= 66) {
      verdict = 'High Risk Scam';
      level = 'danger';
      headline = 'Strong Scam Signals — Do Not Pay!';
      desc =
        'This message matches multiple high-risk Indian job scam patterns. Do NOT transfer money, do NOT pay via UPI, and do NOT share Aadhaar, PAN, bank details, or OTPs.';
      nextSteps = [
        'Stop replying immediately and block the sender on WhatsApp, Telegram, or email.',
        'Never send any registration fee, laptop deposit, or refundable charge via GPay, PhonePe, or Paytm.',
        'Report the scammer below in our Scam Database to protect other students and freshers.',
        'If you already paid money, call India’s Cybercrime Helpline 1930 immediately or file at cybercrime.gov.in.',
      ];
    } else if (score >= 31) {
      verdict = 'Suspicious';
      level = 'suspicious';
      headline = 'Proceed With Caution — Verify First';
      desc =
        'Several warning signs were spotted. Do not commit money or sensitive ID proofs until you independently verify the recruiter and company.';
      nextSteps = [
        'Ask the recruiter to send full job details from an official @company.com email address.',
        'Search the company name + "scam" or "fake HR" on Google, Reddit, and JobShield’s Scam Database.',
        'Check the recruiter’s LinkedIn profile and confirm whether the role exists on the official careers site.',
        'Refuse any request for upfront fees, refundable deposits, OTPs, or personal bank information.',
      ];
    }

    return {
      score,
      rawScore,
      redTotal,
      positiveTotal,
      verdict,
      level,
      headline,
      desc,
      redFlags,
      positiveSignals,
      nextSteps,
      mode,
      company: company.trim() || 'Unknown Company',
      email: effectiveEmail || 'Not provided',
      salary: effectiveSalary,
      timestamp: formatShortDateTime(),
    };
  }

  /* ----------------------------------------------------------
     Render Result Panel with Animated Circular Gauge
     ---------------------------------------------------------- */
  function animateNumber(el, target, duration = 850) {
    if (scoreAnimFrame) cancelAnimationFrame(scoreAnimFrame);
    const startTime = performance.now();
    const startVal = 0;

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = String(current);
      if (progress < 1) {
        scoreAnimFrame = requestAnimationFrame(tick);
      }
    }
    scoreAnimFrame = requestAnimationFrame(tick);
  }

  function renderResult(report) {
    latestReport = report;
    const panel = $('#resultPanel');
    panel.classList.remove('hidden', 'level-safe', 'level-suspicious', 'level-danger');
    panel.classList.add(`level-${report.level}`);

    const colorMap = {
      safe: 'var(--green)',
      suspicious: 'var(--yellow)',
      danger: 'var(--red)',
    };
    const strokeColor = colorMap[report.level];

    // Circular gauge (r = 74 => circumference ≈ 465)
    const circumference = 2 * Math.PI * 74;
    const offset = circumference - (report.score / 100) * circumference;
    const gauge = $('#gaugeCircle');
    gauge.style.stroke = strokeColor;
    gauge.style.strokeDasharray = String(circumference);
    // Reset then animate on next frame
    gauge.style.strokeDashoffset = String(circumference);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        gauge.style.strokeDashoffset = String(offset);
      });
    });

    const scoreEl = $('#scoreNumber');
    scoreEl.style.color = strokeColor;
    animateNumber(scoreEl, report.score);

    const bar = $('#scoreProgressBar');
    bar.style.backgroundColor = strokeColor;
    bar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = `${report.score}%`;
      });
    });

    const badge = $('#verdictBadge');
    badge.className = `verdict-badge ${report.level}`;
    badge.textContent = report.verdict;

    $('#verdictHeadline').textContent = report.headline;
    $('#verdictDesc').textContent = report.desc;

    const modeLabel =
      report.mode === 'job' ? 'Job Post' : report.mode === 'offer' ? 'Offer Letter' : 'Recruiter Email';
    $('#resultMeta').innerHTML = `
      <span class="meta-chip">Type: ${escapeHtml(modeLabel)}</span>
      <span class="meta-chip">Company: ${escapeHtml(report.company)}</span>
      <span class="meta-chip">Raw: +${report.redTotal} / -${report.positiveTotal}</span>
      <span class="meta-chip">${escapeHtml(report.timestamp)}</span>
    `;

    // Red flags list
    $('#redFlagCount').textContent = String(report.redFlags.length);
    const redList = $('#redFlagsList');
    if (report.redFlags.length === 0) {
      redList.innerHTML = `<li class="signal-empty">No major red flags found</li>`;
    } else {
      redList.innerHTML = report.redFlags
        .map(
          (f) => `
          <li class="signal-item">
            <span class="signal-icon" aria-hidden="true">${f.icon}</span>
            <div class="signal-body">
              <div class="signal-title-row">
                <span class="signal-title">${escapeHtml(f.title)}</span>
                <span class="signal-pts neg">+${f.points}</span>
              </div>
              <p class="signal-desc">${escapeHtml(f.desc)}</p>
            </div>
          </li>`
        )
        .join('');
    }

    // Positive signals list
    $('#positiveCount').textContent = String(report.positiveSignals.length);
    const posList = $('#positiveList');
    if (report.positiveSignals.length === 0) {
      posList.innerHTML = `<li class="signal-empty">No strong trust signals verified yet.</li>`;
    } else {
      posList.innerHTML = report.positiveSignals
        .map(
          (p) => `
          <li class="signal-item">
            <span class="signal-icon" aria-hidden="true">${p.icon}</span>
            <div class="signal-body">
              <div class="signal-title-row">
                <span class="signal-title">${escapeHtml(p.title)}</span>
                <span class="signal-pts pos">-${p.points}</span>
              </div>
              <p class="signal-desc">${escapeHtml(p.desc)}</p>
            </div>
          </li>`
        )
        .join('');
    }

    // Next steps
    $('#nextStepsList').innerHTML = report.nextSteps
      .map(
        (step, idx) => `
        <li>
          <span class="step-bullet">${idx + 1}.</span>
          <span>${escapeHtml(step)}</span>
        </li>`
      )
      .join('');

    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildPlainTextReport(report) {
    const modeLabel =
      report.mode === 'job' ? 'Job Post' : report.mode === 'offer' ? 'Offer Letter' : 'Recruiter Email';
    const flagsText =
      report.redFlags.length > 0
        ? report.redFlags.map((f) => `  - [+${f.points}] ${f.title}: ${f.desc}`).join('\n')
        : '  - No major red flags found';
    const posText =
      report.positiveSignals.length > 0
        ? report.positiveSignals.map((p) => `  - [-${p.points}] ${p.title}: ${p.desc}`).join('\n')
        : '  - None detected';
    const stepsText = report.nextSteps.map((s, i) => `  ${i + 1}. ${s}`).join('\n');

    return [
      '=== JobShield AI Risk Report ===',
      `Checked On : ${report.timestamp}`,
      `Input Type : ${modeLabel}`,
      `Company    : ${report.company}`,
      `Email      : ${report.email}`,
      `Risk Score : ${report.score} / 100`,
      `Verdict    : ${report.verdict}`,
      '',
      'Red Flags Found:',
      flagsText,
      '',
      'Positive Signals:',
      posText,
      '',
      'What To Do Next:',
      stepsText,
      '',
      'Disclaimer: JobShield AI is a guidance tool and does not guarantee a job is genuine. Always verify on the official company website.',
    ].join('\n');
  }

  /* ----------------------------------------------------------
     Check History (localStorage — Last 5)
     ---------------------------------------------------------- */
  function getHistory() {
    const data = loadStorage(STORAGE_KEYS.history, []);
    return Array.isArray(data) ? data : [];
  }

  function addHistoryEntry(report) {
    const list = getHistory();
    list.unshift({
      date: report.timestamp,
      company: report.company,
      mode: report.mode === 'job' ? 'Job Post' : report.mode === 'offer' ? 'Offer Letter' : 'Email',
      score: report.score,
      verdict: report.verdict,
      level: report.level,
    });
    const trimmed = list.slice(0, 5);
    saveStorage(STORAGE_KEYS.history, trimmed);
    renderHistory();
  }

  function renderHistory() {
    const container = $('#historyList');
    const items = getHistory();
    if (!container) return;

    if (items.length === 0) {
      container.innerHTML = `<p class="empty-state" data-i18n="history_empty">${escapeHtml(I18N[currentLang].history_empty)}</p>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const scoreColor =
          item.level === 'danger' ? 'var(--red)' : item.level === 'suspicious' ? 'var(--yellow)' : 'var(--green)';
        return `
          <div class="history-row">
            <div class="history-company">${escapeHtml(item.company)}</div>
            <div class="history-type">${escapeHtml(item.mode)}</div>
            <div class="history-date">${escapeHtml(item.date)}</div>
            <div class="history-score" style="color:${scoreColor}">${item.score}/100</div>
            <span class="mini-badge ${escapeHtml(item.level)}">${escapeHtml(item.verdict)}</span>
          </div>`;
      })
      .join('');
  }

  /* ----------------------------------------------------------
     Scam Database & Report Form
     ---------------------------------------------------------- */
  function getUserReports() {
    const data = loadStorage(STORAGE_KEYS.reports, []);
    return Array.isArray(data) ? data : [];
  }

  function getAllScamReports() {
    return [...getUserReports(), ...DEFAULT_SCAM_DB];
  }

  function renderScamDatabase() {
    const grid = $('#scamDatabaseGrid');
    const emptyState = $('#scamEmptyState');
    const query = ($('#scamSearchInput')?.value || '').trim().toLowerCase();

    const filtered = getAllScamReports().filter((item) => {
      const matchesFilter = activeFilter === 'All' || item.type === activeFilter;
      if (!matchesFilter) return false;
      if (!query) return true;
      const haystack = `${item.company} ${item.phone} ${item.email} ${item.type} ${item.desc} ${item.amount}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered
      .map((item) => {
        const riskClass =
          item.risk === 'Critical' ? 'risk-critical' : item.risk === 'High' ? 'risk-high' : 'risk-medium';
        return `
          <article class="scam-card">
            <div class="scam-card-top">
              <div class="scam-company">
                ${escapeHtml(item.company)}
                ${item.isUserReport ? '<span class="new-tag">New Report</span>' : ''}
              </div>
              <span class="risk-badge ${riskClass}">${escapeHtml(item.risk)} Risk</span>
            </div>
            <span class="scam-type-pill">${escapeHtml(item.type)}</span>
            <p class="scam-desc">${escapeHtml(item.desc)}</p>
            <div class="scam-meta-grid">
              <div>
                <span class="scam-meta-label">Phone Pattern</span>
                <span class="scam-meta-value">${escapeHtml(item.phone || 'Not provided')}</span>
              </div>
              <div>
                <span class="scam-meta-label">Amount Asked</span>
                <span class="scam-meta-value scam-amount">${escapeHtml(item.amount || 'Not specified')}</span>
              </div>
              <div>
                <span class="scam-meta-label">Reported On</span>
                <span class="scam-meta-value">${escapeHtml(item.date)}</span>
              </div>
              <div>
                <span class="scam-meta-label">Email</span>
                <span class="scam-meta-value">${escapeHtml(item.email || 'Not provided')}</span>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  /* ----------------------------------------------------------
     Tabs, Samples & Character Counts
     ---------------------------------------------------------- */
  function updateCharCount(inputEl, counterEl) {
    if (!inputEl || !counterEl) return;
    const len = inputEl.value.length;
    counterEl.textContent = `${len} ${len === 1 ? 'char' : 'chars'}`;
  }

  function refreshAllCharCounts() {
    updateCharCount($('#jobDescription'), $('#jobCharCount'));
    updateCharCount($('#offerText'), $('#offerCharCount'));
    updateCharCount($('#recruiterEmailInput'), $('#emailCharCount'));
    updateCharCount($('#emailSnippet'), $('#emailSnippetCharCount'));
  }

  function switchTab(tabName) {
    activeTab = tabName;
    hideAlert('#checkerAlert');

    $$('.tab-btn').forEach((btn) => {
      const isSelected = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    $$('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
  }

  function fillSample(level) {
    hideAlert('#checkerAlert');
    const data = SAMPLES[activeTab]?.[level];
    if (!data) return;

    if (activeTab === 'job') {
      $('#jobDescription').value = data.text;
      $('#jobCompany').value = data.company;
      $('#jobEmail').value = data.email;
      $('#jobSalary').value = data.salary;
      $('#jobPhone').value = data.phone;
    } else if (activeTab === 'offer') {
      $('#offerText').value = data.text;
      $('#offerCompany').value = data.company;
      $('#offerSalary').value = data.salary;
      $('#offerFee').value = data.fee;
    } else if (activeTab === 'email') {
      $('#recruiterEmailInput').value = data.email;
      $('#emailCompany').value = data.company;
      $('#emailSnippet').value = data.snippet;
    }

    refreshAllCharCounts();
    const labelMap = { scam: 'Scam Job', suspicious: 'Suspicious Job', genuine: 'Genuine Job' };
    showToast(`Loaded "${labelMap[level]}" sample — click Analyze to inspect.`);
  }

  function clearTabFields(tabName) {
    hideAlert('#checkerAlert');
    if (tabName === 'job') {
      $('#jobDescription').value = '';
      $('#jobCompany').value = '';
      $('#jobEmail').value = '';
      $('#jobSalary').value = '';
      $('#jobPhone').value = '';
    } else if (tabName === 'offer') {
      $('#offerText').value = '';
      $('#offerCompany').value = '';
      $('#offerSalary').value = '';
      $('#offerFee').value = '';
    } else if (tabName === 'email') {
      $('#recruiterEmailInput').value = '';
      $('#emailCompany').value = '';
      $('#emailSnippet').value = '';
    }
    refreshAllCharCounts();
  }

  function handleAnalyze(mode) {
    hideAlert('#checkerAlert');
    let payload = null;

    if (mode === 'job') {
      const text = $('#jobDescription').value.trim();
      if (!text) {
        showAlert('#checkerAlert', 'Please paste a job description or WhatsApp message before analyzing.');
        $('#jobDescription').focus();
        return;
      }
      payload = {
        mode: 'job',
        text,
        company: $('#jobCompany').value.trim(),
        email: $('#jobEmail').value.trim(),
        salary: $('#jobSalary').value.trim(),
        fee: '0',
        phone: $('#jobPhone').value.trim(),
      };
    } else if (mode === 'offer') {
      const text = $('#offerText').value.trim();
      if (!text) {
        showAlert('#checkerAlert', 'Please paste the offer letter text before analyzing.');
        $('#offerText').focus();
        return;
      }
      payload = {
        mode: 'offer',
        text,
        company: $('#offerCompany').value.trim(),
        email: '',
        salary: $('#offerSalary').value.trim(),
        fee: $('#offerFee').value.trim(),
        phone: '',
      };
    } else if (mode === 'email') {
      const email = $('#recruiterEmailInput').value.trim();
      if (!email) {
        showAlert('#checkerAlert', 'Please enter a recruiter email address before analyzing.');
        $('#recruiterEmailInput').focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert('#checkerAlert', 'Please enter a valid email address (e.g., hr@company.com).');
        $('#recruiterEmailInput').focus();
        return;
      }
      payload = {
        mode: 'email',
        text: $('#emailSnippet').value.trim(),
        company: $('#emailCompany').value.trim(),
        email,
        salary: '0',
        fee: '0',
        phone: '',
      };
    }

    const report = analyzeSubmission(payload);
    renderResult(report);
    addHistoryEntry(report);

    const prevCount = Number(loadStorage(STORAGE_KEYS.checksCount, 0)) || 0;
    saveStorage(STORAGE_KEYS.checksCount, prevCount + 1);
    updateHeroStats();
  }

  /* ----------------------------------------------------------
     Clipboard Fallback for Copy Report
     ---------------------------------------------------------- */
  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  /* ----------------------------------------------------------
     Safety Checklist Persistence
     ---------------------------------------------------------- */
  function initSafetyChecklist() {
    const checkboxes = $$('.safety-checkbox');
    const saved = loadStorage(STORAGE_KEYS.tips, []);

    function updateProgress() {
      const total = checkboxes.length;
      const done = checkboxes.filter((cb) => cb.checked).length;
      $('#tipsProgressCount').textContent = `${done} / ${total} Completed`;
      $('#tipsProgressFill').style.width = `${Math.round((done / total) * 100)}%`;
      const state = checkboxes.map((cb) => cb.checked);
      saveStorage(STORAGE_KEYS.tips, state);
    }

    checkboxes.forEach((cb, i) => {
      if (Array.isArray(saved) && saved[i]) {
        cb.checked = true;
        cb.closest('.check-item')?.classList.add('checked');
      }
      cb.addEventListener('change', () => {
        cb.closest('.check-item')?.classList.toggle('checked', cb.checked);
        updateProgress();
      });
    });

    updateProgress();
  }

  /* ----------------------------------------------------------
     FAQ Accordion
     ---------------------------------------------------------- */
  function initFaqAccordion() {
    const items = $$('.faq-item');
    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close all siblings
        items.forEach((other) => {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-answer').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* ----------------------------------------------------------
     Bind All Event Listeners
     ---------------------------------------------------------- */
  function init() {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    updateHeroStats();
    renderHistory();
    renderScamDatabase();
    initSafetyChecklist();
    initFaqAccordion();
    refreshAllCharCounts();

    // Theme & Language toggles
    $('#themeToggle')?.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
    $('#langToggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ta' : 'en');
    });

    // Mobile Menu
    const mobileBtn = $('#mobileMenuBtn');
    const navLinks = $('#navLinks');
    mobileBtn?.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.classList.toggle('open', isOpen);
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    $$('#navLinks a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn?.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Checker tabs
    $$('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Sample buttons
    $$('.sample-btn').forEach((btn) => {
      btn.addEventListener('click', () => fillSample(btn.dataset.sample));
    });

    // Analyze buttons
    $$('[data-analyze]').forEach((btn) => {
      btn.addEventListener('click', () => handleAnalyze(btn.dataset.analyze));
    });

    // Clear buttons
    $$('[data-clear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearTabFields(btn.dataset.clear);
        showToast('Fields cleared.');
      });
    });

    // Live character counts
    $('#jobDescription')?.addEventListener('input', refreshAllCharCounts);
    $('#offerText')?.addEventListener('input', refreshAllCharCounts);
    $('#recruiterEmailInput')?.addEventListener('input', refreshAllCharCounts);
    $('#emailSnippet')?.addEventListener('input', refreshAllCharCounts);

    // Result panel action buttons
    $('#copyReportBtn')?.addEventListener('click', async () => {
      if (!latestReport) return;
      try {
        await copyTextSafe(buildPlainTextReport(latestReport));
        showToast('Report copied to clipboard!');
      } catch {
        showToast('Could not copy automatically. Try Download (.txt).');
      }
    });

    $('#shareWhatsappBtn')?.addEventListener('click', () => {
      if (!latestReport) return;
      const summary =
        `🛡️ *JobShield AI Risk Report*\n` +
        `Company: ${latestReport.company}\n` +
        `Risk Score: *${latestReport.score}/100* (${latestReport.verdict})\n` +
        `Red Flags: ${latestReport.redFlags.length}\n` +
        `Stay safe — never pay upfront fees or share OTP/Aadhaar/PAN before verifying a job!`;
      const waUrl = `https://wa.me/?text=${encodeURIComponent(summary)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    $('#downloadReportBtn')?.addEventListener('click', () => {
      if (!latestReport) return;
      const content = buildPlainTextReport(latestReport);
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (latestReport.company || 'job').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
      a.href = url;
      a.download = `jobshield-report-${safeName}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      showToast('Report downloaded as .txt file.');
    });

    $('#checkAnotherBtn')?.addEventListener('click', () => {
      clearTabFields(activeTab);
      $('#resultPanel')?.classList.add('hidden');
      $('#checker')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (activeTab === 'job') $('#jobDescription')?.focus();
      if (activeTab === 'offer') $('#offerText')?.focus();
      if (activeTab === 'email') $('#recruiterEmailInput')?.focus();
    });

    // Clear history
    $('#clearHistoryBtn')?.addEventListener('click', () => {
      if (getHistory().length === 0) {
        showToast('History is already empty.');
        return;
      }
      saveStorage(STORAGE_KEYS.history, []);
      renderHistory();
      showToast('Check history cleared.');
    });

    // Scam database search & filters
    $('#scamSearchInput')?.addEventListener('input', renderScamDatabase);
    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        $$('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderScamDatabase();
      });
    });

    // Report a Scam form
    const reportForm = $('#reportForm');
    reportForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      hideAlert('#reportAlert');

      const company = $('#reportCompany').value.trim();
      const phone = $('#reportPhone').value.trim();
      const email = $('#reportEmail').value.trim();
      const type = $('#reportType').value.trim();
      const amountRaw = $('#reportAmount').value.trim();
      const desc = $('#reportDesc').value.trim();

      if (!company) {
        showAlert('#reportAlert', 'Please enter the Company or HR Name.');
        $('#reportCompany').focus();
        return;
      }
      if (!type) {
        showAlert('#reportAlert', 'Please select a Scam Type from the dropdown.');
        $('#reportType').focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert('#reportAlert', 'Please enter a valid recruiter email address or leave it blank.');
        $('#reportEmail').focus();
        return;
      }
      if (desc.length < 12) {
        showAlert('#reportAlert', 'Please describe the scam in at least a short sentence.');
        $('#reportDesc').focus();
        return;
      }

      const amountNum = Number(amountRaw) || 0;
      const newEntry = {
        id: 'user-' + Date.now(),
        company,
        phone: phone || 'Not provided',
        email: email || 'Not provided',
        type,
        amount: amountNum > 0 ? formatINR(amountNum) : 'Not specified',
        date: formatDateToday(),
        risk: amountNum >= 2000 || type === 'Fake Offer' || type === 'Upfront Fee' ? 'Critical' : 'High',
        desc,
        isUserReport: true,
      };

      const existing = getUserReports();
      existing.unshift(newEntry);
      saveStorage(STORAGE_KEYS.reports, existing);

      // Reset filters to show the newly submitted card at the very top
      activeFilter = 'All';
      $('#scamSearchInput').value = '';
      $$('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'All'));

      renderScamDatabase();
      updateHeroStats();
      reportForm.reset();

      showAlert(
        '#reportAlert',
        'Thank you! Your scam report has been saved and added to the top of the Scam Database.',
        'success'
      );
      showToast('Scam report added to Scam Database!');
    });

    reportForm?.addEventListener('reset', () => {
      hideAlert('#reportAlert');
    });

    // Active nav highlight on scroll
    const sectionIds = ['checker', 'database', 'report', 'how-it-works', 'safety-tips'];
    const navAnchors = $$('#navLinks a');
    window.addEventListener(
      'scroll',
      () => {
        const scrollPos = window.scrollY + 120;
        let currentId = '';
        for (const id of sectionIds) {
          const sec = document.getElementById(id);
          if (sec && sec.offsetTop <= scrollPos) {
            currentId = id;
          }
        }
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }

  document.addEventListener('DOMContentLoaded', init);
})();
