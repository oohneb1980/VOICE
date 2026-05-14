// ============================================================================
// V.O.I.C.E. PORTAL — SEED DATA
// Volunteer Ownership, Impact, & Community Engagement
// ============================================================================

const SEED_USERS = [
  // Administrator
  { id: 'u-admin-01', name: 'Aisyah Rahman', email: 'aisyah.rahman@voice.gov.sg', role: 'Administrator', avatar: 'AR', languages: ['English', 'Malay'], joinedAt: '2023-01-15' },

  // WOG / Agency users
  { id: 'u-wog-01', name: 'Daniel Tan', email: 'daniel.tan@moh.gov.sg', role: 'WOG', agency: 'Ministry of Health', avatar: 'DT', joinedAt: '2023-03-08' },
  { id: 'u-wog-02', name: 'Priya Sundaram', email: 'priya.s@lta.gov.sg', role: 'WOG', agency: 'Land Transport Authority', avatar: 'PS', joinedAt: '2023-05-12' },
  { id: 'u-wog-03', name: 'Wei Ming Lee', email: 'wm.lee@hdb.gov.sg', role: 'WOG', agency: 'Housing & Development Board', avatar: 'WL', joinedAt: '2023-07-22' },
  { id: 'u-wog-04', name: 'Nadia Binte Hassan', email: 'nadia.h@nea.gov.sg', role: 'WOG', agency: 'National Environment Agency', avatar: 'NH', joinedAt: '2024-01-04' },

  // TD users
  { id: 'u-td-01', name: 'Joseph Lim', email: 'joseph.lim@td.gov.sg', role: 'TD', avatar: 'JL', joinedAt: '2023-02-01' },
  { id: 'u-td-02', name: 'Meera Krishnan', email: 'meera.k@td.gov.sg', role: 'TD', avatar: 'MK', joinedAt: '2023-04-18' },

  // Citizen Translators
  { id: 'u-ct-01', name: 'Lim Hui Min', email: 'huimin@gmail.com', role: 'CT', avatar: 'LH', languages: ['English', 'Chinese'], joinedAt: '2023-06-10', bio: 'Retired teacher. Love languages and serving the community.' },
  { id: 'u-ct-02', name: 'Rajesh Kumar', email: 'rajesh.k@gmail.com', role: 'CT', avatar: 'RK', languages: ['English', 'Tamil'], joinedAt: '2023-08-15', bio: 'Tamil literature enthusiast. Freelance translator.' },
  { id: 'u-ct-03', name: 'Siti Aminah', email: 'siti.aminah@gmail.com', role: 'CT', avatar: 'SA', languages: ['English', 'Malay'], joinedAt: '2023-09-22', bio: 'Community volunteer at the local mosque.' },
  { id: 'u-ct-04', name: 'Chen Wei Jie', email: 'weijie.chen@gmail.com', role: 'CT', avatar: 'CW', languages: ['English', 'Chinese'], joinedAt: '2024-01-08', bio: 'Software engineer who grew up speaking Mandarin at home.' },
  { id: 'u-ct-05', name: 'Kavitha Selvam', email: 'kavitha.s@gmail.com', role: 'CT', avatar: 'KS', languages: ['English', 'Tamil'], joinedAt: '2024-02-14', bio: 'Tamil teacher. Passionate about preserving the language.' },
  { id: 'u-ct-06', name: 'Faridah Yusof', email: 'faridah.y@gmail.com', role: 'CT', avatar: 'FY', languages: ['English', 'Malay'], joinedAt: '2024-03-20', bio: 'Journalist with a Bahasa Melayu literature background.' },
  { id: 'u-ct-07', name: 'Tan Mei Ling', email: 'meiling@gmail.com', role: 'CT', avatar: 'TM', languages: ['English', 'Chinese'], joinedAt: '2024-05-02', bio: 'University student majoring in Chinese studies.' },
  { id: 'u-ct-08', name: 'Arun Pillai', email: 'arun.pillai@gmail.com', role: 'CT', avatar: 'AP', languages: ['English', 'Tamil'], joinedAt: '2024-06-15', bio: 'Retired civil servant. Active community contributor.' },
];

// ============================================================================
// BADGES
// ============================================================================
const BADGE_CATALOG = [
  { id: 'b-first-step', name: 'First Step', icon: '🌱', description: 'Completed your first translation review', tier: 'bronze' },
  { id: 'b-rising', name: 'Rising Voice', icon: '⭐', description: 'Completed 5 translation reviews', tier: 'bronze' },
  { id: 'b-dedicated', name: 'Dedicated Translator', icon: '🎖️', description: 'Completed 15 translation reviews', tier: 'silver' },
  { id: 'b-veteran', name: 'Community Veteran', icon: '🏅', description: 'Completed 30 translation reviews', tier: 'gold' },
  { id: 'b-polyglot', name: 'Quiz Master', icon: '🧠', description: 'Scored 100% on a daily quiz', tier: 'silver' },
  { id: 'b-streak', name: 'On a Streak', icon: '🔥', description: '7-day quiz streak', tier: 'silver' },
  { id: 'b-quality', name: 'Quality Voice', icon: '💎', description: 'Average rating contribution above 4.5', tier: 'gold' },
  { id: 'b-explorer', name: 'Language Explorer', icon: '🌏', description: 'Contributed across all three languages', tier: 'gold' },
];

// ============================================================================
// TRANSLATION TASKS (with realistic Singapore government content)
// ============================================================================
const SEED_TASKS = [
  {
    id: 't-001',
    title: 'Dengue Prevention Public Notice — Chinese Translation',
    shortDescription: 'Help review the Mandarin translation of a public health notice on dengue prevention measures for residential estates.',
    sourceLanguage: 'English',
    targetLanguage: 'Chinese',
    category: 'Public Health',
    agency: 'Ministry of Health',
    agencyLogo: 'MOH',
    publishDate: '2026-03-15',
    endDate: '2026-04-20',
    estimatedWordCount: 185,
    outreachCount: 24000,
    postedBy: 'u-wog-01',
    status: 'expired',
    sourceText: `Dengue Prevention Notice\n\nDear Residents,\n\nWith the recent rise in dengue cases in our neighbourhood, the National Environment Agency urges all residents to take immediate action to prevent mosquito breeding at home.\n\nPlease practise the Mozzie Wipeout — check, turn over, and remove stagnant water from flower pot plates, gully traps, and household containers at least once a week. Mosquito repellent should be applied regularly, especially on young children and the elderly.\n\nIf you experience symptoms such as sudden fever, severe headache, joint pain, or rashes, please consult a doctor immediately. Early detection saves lives. Together, we can keep our community safe from dengue.\n\nFor more information, visit www.nea.gov.sg or call the NEA hotline.`,
    translatedText: `骨痛热症预防通告\n\n亲爱的居民：\n\n鉴于近期本区骨痛热症病例上升，国家环境局呼吁所有居民立即采取行动，防止家中蚊虫滋生。\n\n请实行"灭蚊行动"——每星期至少检查一次，翻转并清除花盆底盘、地漏和家中容器内的积水。请定期使用防蚊液，尤其是幼童和年长者。\n\n如出现突发高烧、剧烈头痛、关节疼痛或皮疹等症状，请立即就医。及早发现可以挽救生命。让我们携手保护社区免受骨痛热症威胁。\n\n欲了解更多详情，请浏览 www.nea.gov.sg 或致电国家环境局热线。`,
  },
  {
    id: 't-002',
    title: 'MRT Service Update — Malay Translation',
    shortDescription: 'Review the Bahasa Melayu translation of an LTA notice about temporary MRT service changes on weekends.',
    sourceLanguage: 'English',
    targetLanguage: 'Malay',
    category: 'Transport',
    agency: 'Land Transport Authority',
    agencyLogo: 'LTA',
    publishDate: '2026-02-20',
    endDate: '2026-03-25',
    estimatedWordCount: 142,
    outreachCount: 89000,
    postedBy: 'u-wog-02',
    status: 'expired',
    sourceText: `MRT Weekend Service Update\n\nDear commuters,\n\nFrom 1 to 30 April 2026, the East-West Line will experience early closure at 11pm on Fridays and Saturdays to facilitate essential signalling system upgrades. The last train from each end terminal will depart at 10.30pm.\n\nFree bridging bus services will be provided between affected stations during the closure hours. Please plan your journey ahead and check the MyTransport SG app for real-time updates.\n\nWe apologise for any inconvenience caused and thank you for your patience as we work to improve your travel experience.`,
    translatedText: `Kemas Kini Perkhidmatan MRT Hujung Minggu\n\nKepada para penumpang,\n\nMulai 1 hingga 30 April 2026, Laluan Timur-Barat akan ditutup lebih awal pada pukul 11 malam pada hari Jumaat dan Sabtu bagi membolehkan kerja-kerja naik taraf sistem isyarat yang penting dijalankan. Kereta api terakhir dari setiap stesen hujung akan berlepas pada pukul 10.30 malam.\n\nPerkhidmatan bas jambatan percuma akan disediakan di antara stesen-stesen yang terjejas semasa waktu penutupan. Sila rancang perjalanan anda lebih awal dan semak aplikasi MyTransport SG untuk maklumat terkini.\n\nKami memohon maaf atas sebarang kesulitan dan menghargai kesabaran anda sementara kami berusaha menambah baik pengalaman perjalanan anda.`,
  },
  {
    id: 't-003',
    title: 'HDB Renovation Guidelines — Tamil Translation',
    shortDescription: 'Help review the Tamil translation of HDB renovation permit guidelines for new homeowners.',
    sourceLanguage: 'English',
    targetLanguage: 'Tamil',
    category: 'Housing',
    agency: 'Housing & Development Board',
    agencyLogo: 'HDB',
    publishDate: '2026-01-10',
    endDate: '2026-02-28',
    estimatedWordCount: 198,
    outreachCount: 12500,
    postedBy: 'u-wog-03',
    status: 'expired',
    sourceText: `HDB Renovation Guidelines\n\nDear Homeowner,\n\nCongratulations on your new HDB flat! Before starting any renovation work, please ensure that your contractor is on the HDB Directory of Renovation Contractors. All structural works, including hacking of walls and installation of new windows, require prior approval from HDB.\n\nRenovation hours are restricted to 9am to 5pm on weekdays and Saturdays. No noisy renovation works are allowed on Sundays and public holidays. Please inform your neighbours before commencing work as a courtesy.\n\nThe maximum renovation period for a new flat is three months. Any extensions must be requested through the My HDBPage portal. Failure to comply may result in penalties.\n\nFor enquiries, please contact the HDB Branch Office.`,
    translatedText: `வீட்டுவசதி வளர்ச்சி வாரியம் புதுப்பித்தல் வழிகாட்டுதல்கள்\n\nஅன்புள்ள வீட்டு உரிமையாளரே,\n\nஉங்கள் புதிய வீட்டுவசதி வளர்ச்சி வாரியம் (HDB) குடியிருப்புக்கு வாழ்த்துகள்! எந்தவொரு புதுப்பித்தல் வேலைகளையும் தொடங்குவதற்கு முன், உங்கள் ஒப்பந்தக்காரர் HDB புதுப்பித்தல் ஒப்பந்தக்காரர் அடைவில் இருப்பதை உறுதிசெய்யுங்கள். சுவர்களை உடைத்தல் மற்றும் புதிய ஜன்னல்களை நிறுவுதல் உட்பட அனைத்து கட்டமைப்பு வேலைகளுக்கும் HDB-விடம் முன்கூட்டியே ஒப்புதல் தேவை.\n\nபுதுப்பித்தல் நேரம் வார நாட்கள் மற்றும் சனிக்கிழமைகளில் காலை 9 மணி முதல் மாலை 5 மணி வரை வரம்புக்கு உட்பட்டது. ஞாயிற்றுக்கிழமைகள் மற்றும் பொது விடுமுறை நாட்களில் சத்தமான புதுப்பித்தல் வேலைகள் அனுமதிக்கப்படாது. வேலையைத் தொடங்குவதற்கு முன் உங்கள் அண்டை வீட்டாருக்கு தெரிவிப்பது மரியாதையாகும்.\n\nஒரு புதிய குடியிருப்புக்கான அதிகபட்ச புதுப்பித்தல் காலம் மூன்று மாதங்கள் ஆகும். எந்தவொரு நீட்டிப்பும் My HDBPage போர்டல் வழியாக கோரப்பட வேண்டும். இணங்கத் தவறினால் அபராதம் விதிக்கப்படலாம்.\n\nவிசாரணைகளுக்கு, HDB கிளை அலுவலகத்தைத் தொடர்பு கொள்ளவும்.`,
  },
  {
    id: 't-004',
    title: 'Recycling Awareness Campaign — Chinese Translation',
    shortDescription: 'Review the Mandarin translation for NEA\'s "Recycle Right" community campaign materials.',
    sourceLanguage: 'English',
    targetLanguage: 'Chinese',
    category: 'Environment',
    agency: 'National Environment Agency',
    agencyLogo: 'NEA',
    publishDate: '2026-04-05',
    endDate: '2026-06-15',
    estimatedWordCount: 156,
    outreachCount: 36000,
    postedBy: 'u-wog-04',
    status: 'open',
    sourceText: `Recycle Right, Singapore!\n\nDid you know that nearly 40% of items placed in blue recycling bins are contaminated and end up in the incinerator? Let's recycle smarter together.\n\nThe three golden rules: rinse food and beverage containers before recycling, never bag your recyclables in plastic bags, and remember that soft plastics, styrofoam, and tissues do not belong in the blue bin.\n\nDownload the myENV app to find your nearest recycling point and learn what can and cannot be recycled. Every small action counts towards a cleaner, greener Singapore.\n\nJoin our community recycling drives held every first Saturday of the month. Together, we can build a zero-waste nation.`,
    translatedText: `正确回收，新加坡！\n\n您知道吗？放入蓝色回收箱的物品中，将近40%因受污染而最终被送往焚化炉。让我们一起聪明地回收。\n\n三大黄金法则：回收前先冲洗食品和饮料容器；切勿将回收物装入塑料袋；切记软塑料、泡沫塑料和纸巾不属于蓝色回收箱。\n\n下载 myENV 应用程序，查找最近的回收点，了解哪些物品可以回收，哪些不能。每一个小小的行动，都将助力打造更清洁、更绿色的新加坡。\n\n加入我们每月第一个星期六举办的社区回收活动。携手共建零废弃国家。`,
  },
  {
    id: 't-005',
    title: 'Healthier SG Enrolment Notice — Malay Translation',
    shortDescription: 'Review the Bahasa Melayu translation of the MOH Healthier SG enrolment notice for residents.',
    sourceLanguage: 'English',
    targetLanguage: 'Malay',
    category: 'Public Health',
    agency: 'Ministry of Health',
    agencyLogo: 'MOH',
    publishDate: '2026-03-22',
    endDate: '2026-05-30',
    estimatedWordCount: 167,
    outreachCount: 42000,
    postedBy: 'u-wog-01',
    status: 'open',
    sourceText: `Healthier SG — Enrol Today\n\nDear Resident,\n\nHealthier SG is a national programme that empowers you to take charge of your health through a long-term relationship with a family doctor. Enrolment is free for all Singapore residents aged 18 and above.\n\nBy enrolling, you gain access to personalised health plans, fully subsidised nationally recommended screenings and vaccinations, and ongoing support from your chosen GP. Your doctor will work with you to create a plan tailored to your goals — whether managing chronic conditions, improving fitness, or staying well.\n\nTo enrol, log in to the HealthHub app with your Singpass and select a participating clinic near you. Your health journey starts with a single step. Take it today.\n\nFor enquiries, please visit www.healthiersg.gov.sg.`,
    translatedText: `Healthier SG — Daftar Hari Ini\n\nKepada Penduduk yang Dihormati,\n\nHealthier SG adalah program kebangsaan yang memperkasakan anda untuk menjaga kesihatan diri melalui hubungan jangka panjang dengan seorang doktor keluarga. Pendaftaran adalah percuma untuk semua penduduk Singapura berusia 18 tahun ke atas.\n\nDengan mendaftar, anda mendapat akses kepada pelan kesihatan peribadi, saringan dan vaksinasi yang disyorkan secara kebangsaan dengan subsidi penuh, dan sokongan berterusan daripada doktor pilihan anda. Doktor anda akan bekerjasama dengan anda untuk membentuk pelan yang sesuai dengan matlamat anda — sama ada menguruskan penyakit kronik, meningkatkan kecergasan, atau kekal sihat.\n\nUntuk mendaftar, log masuk ke aplikasi HealthHub menggunakan Singpass anda dan pilih klinik peserta yang berdekatan. Perjalanan kesihatan anda bermula dengan satu langkah. Ambil langkah itu hari ini.\n\nUntuk pertanyaan, sila layari www.healthiersg.gov.sg.`,
  },
  {
    id: 't-006',
    title: 'Workplace Safety Reminder — Tamil Translation',
    shortDescription: 'Review the Tamil translation of a workplace safety advisory for construction workers.',
    sourceLanguage: 'English',
    targetLanguage: 'Tamil',
    category: 'Workplace Safety',
    agency: 'Ministry of Manpower',
    agencyLogo: 'MOM',
    publishDate: '2026-04-12',
    endDate: '2026-06-30',
    estimatedWordCount: 134,
    outreachCount: 18000,
    postedBy: 'u-wog-02',
    status: 'open',
    sourceText: `Workplace Safety First\n\nTo all construction workers and supervisors,\n\nYour safety is our priority. Always wear your full personal protective equipment before entering a worksite — helmet, safety boots, gloves, and high-visibility vest are mandatory.\n\nReport any unsafe conditions to your supervisor immediately. Do not operate machinery you have not been trained on. Take regular breaks to stay alert, especially during hot weather.\n\nIf you witness an accident, call the emergency number and notify your safety officer. Every worker deserves to return home safely at the end of each day. Look out for one another — safety is everyone's responsibility.`,
    translatedText: `பணியிட பாதுகாப்பு முதலில்\n\nஅனைத்து கட்டுமான தொழிலாளர்கள் மற்றும் மேற்பார்வையாளர்களுக்கு,\n\nஉங்கள் பாதுகாப்பே எங்கள் முதன்மை. பணியிடத்தில் நுழைவதற்கு முன் எப்போதும் உங்கள் முழு தனிநபர் பாதுகாப்பு உபகரணங்களை அணியவும் — தலைக்கவசம், பாதுகாப்பு காலணிகள், கையுறைகள் மற்றும் அதிக-தெரிவுநிலை சீருடை கட்டாயமாகும்.\n\nஎந்தவொரு பாதுகாப்பற்ற நிலைமைகளையும் உடனடியாக உங்கள் மேற்பார்வையாளரிடம் தெரிவிக்கவும். நீங்கள் பயிற்சி பெறாத இயந்திரங்களை இயக்க வேண்டாம். விழிப்புடன் இருக்க தொடர்ந்து இடைவெளி எடுத்துக் கொள்ளுங்கள், குறிப்பாக வெப்பமான வானிலையில்.\n\nநீங்கள் ஒரு விபத்தைக் கண்டால், அவசரகால எண்ணை அழைத்து உங்கள் பாதுகாப்பு அதிகாரிக்குத் தெரிவிக்கவும். ஒவ்வொரு தொழிலாளியும் ஒவ்வொரு நாள் முடிவிலும் பாதுகாப்பாக வீடு திரும்ப தகுதியானவர். ஒருவரையொருவர் கவனித்துக் கொள்ளுங்கள் — பாதுகாப்பு என்பது அனைவரின் பொறுப்பு.`,
  },
  {
    id: 't-007',
    title: 'Community Centre Programme Brochure — Chinese',
    shortDescription: 'Review the Chinese translation of People\'s Association programme brochure for senior citizens.',
    sourceLanguage: 'English',
    targetLanguage: 'Chinese',
    category: 'Community',
    agency: 'People\'s Association',
    agencyLogo: 'PA',
    publishDate: '2026-04-18',
    endDate: '2026-07-10',
    estimatedWordCount: 178,
    outreachCount: 28000,
    postedBy: 'u-wog-03',
    status: 'open',
    sourceText: `Community Programmes for Active Seniors\n\nStay active, stay connected! Our community centres offer a wide range of activities designed especially for seniors aged 60 and above.\n\nJoin our morning tai chi sessions held every Tuesday and Thursday at 7am. Our cooking workshops feature both traditional and modern recipes, perfect for sharing with grandchildren. Computer literacy classes help you stay connected with loved ones through video calls and social media.\n\nMembership is free for seniors with Pioneer Generation or Merdeka Generation cards. Activities are held in English, Mandarin, Malay, and Tamil to ensure everyone can participate comfortably.\n\nVisit your nearest community centre or call the PA hotline to register. New friendships, healthier living, and meaningful experiences await you.`,
    translatedText: `乐龄人士社区活动\n\n保持活力，保持联系！我们的民众俱乐部为60岁以上的乐龄人士提供丰富多彩的活动。\n\n每星期二和星期四早上7点，欢迎参加我们的晨间太极班。我们的烹饪工作坊涵盖传统与现代菜肴，非常适合与孙儿一同分享。电脑课程让您透过视讯通话和社交媒体，与亲人保持联系。\n\n持有建国一代或立国一代卡的乐龄人士可免费成为会员。活动以英语、华语、马来语和淡米尔语进行，确保人人都能舒适参与。\n\n欢迎前往就近的民众俱乐部或致电人民协会热线报名。新友谊、健康生活和精彩体验，正等待着您。`,
  },
  {
    id: 't-008',
    title: 'CDC Voucher Scheme Notice — Tamil',
    shortDescription: 'Review the Tamil translation of the latest CDC voucher distribution notice for households.',
    sourceLanguage: 'English',
    targetLanguage: 'Tamil',
    category: 'Community',
    agency: 'Community Development Council',
    agencyLogo: 'CDC',
    publishDate: '2026-04-25',
    endDate: '2026-07-25',
    estimatedWordCount: 152,
    outreachCount: 65000,
    postedBy: 'u-wog-04',
    status: 'open',
    sourceText: `CDC Vouchers — Support for Every Household\n\nDear Singaporean Households,\n\nThe Community Development Council is pleased to announce a new round of CDC Vouchers worth $300 per household, available for redemption from 1 May 2026 to 31 December 2026.\n\nYour vouchers can be used at participating heartland merchants, hawkers, and supermarkets near your home. Simply log in to cdcvouchers.gov.sg with your Singpass to claim your vouchers and view the list of participating stores.\n\nThe scheme aims to support our local businesses while easing the cost of living for residents. Please ensure your contact details are updated to receive notifications about future schemes.\n\nFor assistance, visit your nearest Community Club or call the CDC helpline.`,
    translatedText: `CDC வவுச்சர்கள் — ஒவ்வொரு குடும்பத்திற்கும் ஆதரவு\n\nஅன்புள்ள சிங்கப்பூர் குடும்பங்களுக்கு,\n\nசமூக மேம்பாட்டு கவுன்சில் ஒவ்வொரு குடும்பத்திற்கும் $300 மதிப்புள்ள புதிய CDC வவுச்சர்களை அறிவிப்பதில் மகிழ்ச்சி அடைகிறது. இவை 2026 மே 1 முதல் 2026 டிசம்பர் 31 வரை பயன்படுத்தப்படலாம்.\n\nஉங்கள் வவுச்சர்களை உங்கள் வீட்டிற்கு அருகிலுள்ள பங்கேற்கும் அக்கம்பக்க வியாபாரிகள், சில்லறை விற்பனையாளர்கள் மற்றும் பல்பொருள் அங்காடிகளில் பயன்படுத்தலாம். உங்கள் வவுச்சர்களைப் பெறவும், பங்கேற்கும் கடைகளின் பட்டியலைப் பார்வையிடவும் cdcvouchers.gov.sg இல் உங்கள் Singpass ஐப் பயன்படுத்தி உள்நுழையவும்.\n\nஇந்த திட்டம் உள்ளூர் வணிகங்களை ஆதரிக்கும் அதே வேளையில் குடியிருப்பாளர்களின் வாழ்க்கைச் செலவைக் குறைக்க இலக்கு கொண்டுள்ளது. எதிர்கால திட்டங்கள் பற்றிய அறிவிப்புகளைப் பெற உங்கள் தொடர்பு விவரங்கள் புதுப்பிக்கப்பட்டுள்ளதை உறுதிசெய்யுங்கள்.\n\nஉதவிக்கு, அருகிலுள்ள சமூக மன்றத்தைப் பார்வையிடவும் அல்லது CDC உதவி இலக்கத்தை அழைக்கவும்.`,
  },
  {
    id: 't-009',
    title: 'School Holiday Camp Information — Malay',
    shortDescription: 'Review the Bahasa Melayu translation of MOE school holiday programme information.',
    sourceLanguage: 'English',
    targetLanguage: 'Malay',
    category: 'Education',
    agency: 'Ministry of Education',
    agencyLogo: 'MOE',
    publishDate: '2026-05-01',
    endDate: '2026-06-20',
    estimatedWordCount: 145,
    outreachCount: 22000,
    postedBy: 'u-wog-01',
    status: 'open',
    sourceText: `June Holiday Enrichment Camps\n\nDear Parents,\n\nMOE is pleased to offer a variety of holiday enrichment camps for primary school students this June. Programmes include science exploration, creative writing, sports clinics, and cultural workshops featuring our four official languages.\n\nCamps run from 3 to 21 June 2026, with both half-day and full-day options. Subsidies are available for households with Comcare assistance and Edusave eligibility. Each camp accommodates up to 25 students to ensure personalised attention.\n\nRegistration opens on 10 May via the Parents Gateway app. Spaces are limited and allocated on a first-come-first-served basis. Encourage your child to learn, play, and make new friends this holiday season.`,
    translatedText: `Kem Pengayaan Cuti Sekolah Bulan Jun\n\nKepada Ibu Bapa yang Dihormati,\n\nKementerian Pendidikan (MOE) dengan sukacita menawarkan pelbagai kem pengayaan cuti untuk pelajar sekolah rendah pada bulan Jun ini. Program-program ini termasuk penerokaan sains, penulisan kreatif, bengkel sukan, dan bengkel budaya yang menampilkan empat bahasa rasmi kita.\n\nKem akan berlangsung dari 3 hingga 21 Jun 2026, dengan pilihan separuh hari dan sehari penuh. Subsidi disediakan untuk isi rumah dengan bantuan Comcare dan kelayakan Edusave. Setiap kem menampung sehingga 25 pelajar untuk memastikan perhatian peribadi.\n\nPendaftaran dibuka pada 10 Mei melalui aplikasi Parents Gateway. Tempat adalah terhad dan diperuntukkan secara mula-mula datang, mula-mula dilayan. Galakkan anak anda untuk belajar, bermain, dan menjalin persahabatan baharu pada musim cuti ini.`,
  },
  {
    id: 't-010',
    title: 'Water Conservation Tips — Chinese',
    shortDescription: 'Review the Mandarin translation of PUB\'s water conservation tips for households.',
    sourceLanguage: 'English',
    targetLanguage: 'Chinese',
    category: 'Environment',
    agency: 'PUB, Singapore\'s National Water Agency',
    agencyLogo: 'PUB',
    publishDate: '2026-02-15',
    endDate: '2026-04-01',
    estimatedWordCount: 121,
    outreachCount: 31000,
    postedBy: 'u-wog-04',
    status: 'expired',
    sourceText: `Save Every Drop\n\nSingapore relies on four taps for our water supply, and every drop counts. Here are simple ways your household can save water every day.\n\nTake shorter showers — aim for five minutes or less. Turn off the tap while brushing your teeth or shaving. Use a half-flush whenever possible. Fix leaks promptly, as a single dripping tap can waste over 20 litres of water a day.\n\nReuse rinse water for cleaning floors or watering plants. Choose water-efficient appliances marked with the WELS label.\n\nEvery action matters. Together, let us build a water-resilient Singapore.`,
    translatedText: `珍惜每一滴水\n\n新加坡依靠四大水喉供应用水，每一滴水都弥足珍贵。以下是您家庭日常节水的简易方法。\n\n缩短淋浴时间——目标是五分钟或更短。刷牙或刮胡子时关闭水龙头。尽可能使用半冲水按钮。及时修复漏水，因为一个滴水的水龙头一天可能浪费超过20公升的水。\n\n将清洗水重新用于擦地板或浇花。选择标有"用水效益标签"（WELS）的节水电器。\n\n每一个行动都意义重大。让我们携手共建有水韧性的新加坡。`,
  },
];

// ============================================================================
// Generate ~25 feedback submissions per expired task
// ============================================================================
function generateFeedback() {
  const ctIds = SEED_USERS.filter(u => u.role === 'CT').map(u => u.id);
  const allFeedback = [];

  const accuracyComments = {
    Chinese: [
      'Translation is mostly accurate, but "Mozzie Wipeout" could be rendered more vividly. The technical terms are correctly translated.',
      'I noticed "gully traps" was translated as 地漏 — this is technically correct but in residential contexts 阴沟 might be more familiar.',
      'Accurate overall. The medical terms like 骨痛热症 are the standard rendering used in Singaporean Chinese.',
      'Strong accuracy. The numbers and contact information are preserved correctly.',
      'The translation captures all key facts. One minor point: "flower pot plates" might be clearer as 花盆托盘.',
      'Accurate. The phrase 灭蚊行动 is widely understood and matches government usage.',
      'Good rendering of public health terminology. Maintains factual fidelity throughout.',
      'Numbers and dates are correctly converted. Technical terms align with NEA conventions.',
    ],
    Malay: [
      'The translation is accurate. "Bridging bus services" rendered as "bas jambatan" might be unfamiliar — "bas penghubung" could be clearer.',
      'Accurate overall. Technical transport terms are appropriately handled.',
      'The numbers, dates, and station references are correctly preserved.',
      'I think "essential signalling system upgrades" could be more naturally rendered, but the meaning is preserved.',
      'Accurate translation. Maintains the formal register suitable for government notices.',
      'The translation conveys all the key information faithfully.',
      'Good accuracy. The phrase "kerja-kerja naik taraf" reads naturally.',
    ],
    Tamil: [
      'Translation is accurate. Technical housing terms are well-handled.',
      'The numbers and timing details are preserved correctly. Good attention to detail.',
      'I notice "structural works" is rendered as கட்டமைப்பு வேலைகள் — this is accurate and widely understood.',
      'Accurate overall. The phrase regarding renovation hours could be slightly more natural.',
      'Solid accuracy. The regulatory tone is maintained without losing clarity.',
      'Good handling of bureaucratic terms. Maintains semantic equivalence with source.',
      'The portal name "My HDBPage" is correctly preserved as is, which is appropriate.',
    ],
  };

  const fluencyComments = {
    Chinese: [
      'Reads smoothly. The sentence flow feels natural to a Chinese-speaking reader.',
      'Some sentences feel slightly direct from English structure. Could be more idiomatic.',
      'Fluency is good overall. The opening 亲爱的居民 sets a warm tone.',
      'Natural and clear. A Chinese-speaking elderly resident would understand this easily.',
      'The closing line flows naturally and is encouraging.',
      'Generally fluent. One sentence in paragraph two feels slightly awkward.',
      'Reads well. The use of 携手 in the final sentence is a nice touch.',
    ],
    Malay: [
      'Reads naturally for a Malay reader. The formal register is appropriate.',
      'Fluency is good. The structure follows natural Malay sentence patterns.',
      'Some long sentences could be broken up for easier reading.',
      'Natural and clear. The "Kami memohon maaf" closing is courteous and appropriate.',
      'Reads smoothly. Suitable register for official communications.',
      'Generally fluent. Minor improvements possible in the second paragraph.',
    ],
    Tamil: [
      'The Tamil flows naturally. Good sentence construction throughout.',
      'Reads well for a Tamil-speaking resident. The formal tone is appropriate.',
      'Some sentences are quite long — readers may benefit from shorter constructions.',
      'Fluent translation. The opening greeting is warm and appropriate.',
      'Good fluency. Tamil grammatical structures are well-applied.',
      'Reads smoothly. The closing line is friendly and inviting.',
    ],
  };

  const toneComments = {
    Chinese: [
      'Tone is appropriately formal yet caring — fits a public health notice well.',
      'The translation maintains the urgency of the source without being alarmist.',
      'Good register. Conveys authority while remaining accessible to ordinary residents.',
      'Tone is community-oriented, which fits the intent of mobilising residents.',
      'The phrasing 携手 (work hand-in-hand) is a nice touch that adds warmth.',
      'Appropriately respectful and clear. The right tone for a government notice.',
      'Tone matches the source well. Authoritative but not stern.',
    ],
    Malay: [
      'Tone is formal and respectful — fits LTA\'s communication style.',
      'Good register for a public service announcement. Polite throughout.',
      'The apologetic closing feels genuine and culturally appropriate.',
      'Tone conveys authority and empathy at the same time.',
      'Appropriate for the audience. Maintains the courteous Singapore civil service tone.',
    ],
    Tamil: [
      'Tone is appropriately formal — suits an HDB advisory.',
      'Good balance of authority and helpfulness. Encourages compliance.',
      'The phrasing is respectful, especially when addressing the homeowner.',
      'Tone fits the regulatory nature of the content while remaining approachable.',
      'Maintains the professional register expected of government communications.',
    ],
  };

  // We'll create feedback for ALL tasks (expired more comments, open fewer)
  SEED_TASKS.forEach(task => {
    const isExpired = task.status === 'expired';
    const numFeedback = isExpired ? 22 + Math.floor(Math.random() * 7) : 4 + Math.floor(Math.random() * 5);
    const lang = task.targetLanguage;
    const accBank = accuracyComments[lang] || accuracyComments.Chinese;
    const fluBank = fluencyComments[lang] || fluencyComments.Chinese;
    const tonBank = toneComments[lang] || toneComments.Chinese;

    // Pick CT users who speak the target language
    const eligibleCTs = SEED_USERS.filter(u => u.role === 'CT' && u.languages && u.languages.includes(lang));
    const ctPool = eligibleCTs.length ? eligibleCTs : SEED_USERS.filter(u => u.role === 'CT');

    for (let i = 0; i < numFeedback; i++) {
      const ct = ctPool[i % ctPool.length];
      // Average ratings hover between 3.8 and 4.6, with realistic variance
      const accRating = Math.max(3, Math.min(5, Math.round((3.8 + Math.random() * 1.4) * 2) / 2));
      const fluRating = Math.max(3, Math.min(5, Math.round((3.8 + Math.random() * 1.4) * 2) / 2));
      const tonRating = Math.max(3, Math.min(5, Math.round((3.8 + Math.random() * 1.4) * 2) / 2));

      const daysOffset = Math.floor(Math.random() * 30) + 1;
      const submittedDate = new Date(task.publishDate);
      submittedDate.setDate(submittedDate.getDate() + daysOffset);

      allFeedback.push({
        id: `fb-${task.id}-${i}`,
        taskId: task.id,
        ctId: ct.id,
        ctName: ct.name,
        accuracyRating: accRating,
        accuracyComment: accBank[Math.floor(Math.random() * accBank.length)],
        fluencyRating: fluRating,
        fluencyComment: fluBank[Math.floor(Math.random() * fluBank.length)],
        toneRating: tonRating,
        toneComment: tonBank[Math.floor(Math.random() * tonBank.length)],
        submittedAt: submittedDate.toISOString().slice(0, 10),
        editedText: task.translatedText, // CT may have made minor edits
      });
    }
  });

  return allFeedback;
}

const SEED_FEEDBACK = generateFeedback();

// ============================================================================
// USER BADGES (based on contributions)
// ============================================================================
function computeBadgesForUser(userId) {
  const userFeedback = SEED_FEEDBACK.filter(f => f.ctId === userId);
  const completedCount = userFeedback.length;
  const languages = new Set();
  SEED_TASKS.forEach(t => {
    if (userFeedback.some(f => f.taskId === t.id)) languages.add(t.targetLanguage);
  });
  const avgRating = userFeedback.length
    ? userFeedback.reduce((s, f) => s + (f.accuracyRating + f.fluencyRating + f.toneRating) / 3, 0) / userFeedback.length
    : 0;

  const badges = [];
  if (completedCount >= 1) badges.push('b-first-step');
  if (completedCount >= 5) badges.push('b-rising');
  if (completedCount >= 15) badges.push('b-dedicated');
  if (completedCount >= 30) badges.push('b-veteran');
  if (avgRating >= 4.5 && completedCount >= 5) badges.push('b-quality');
  if (languages.size >= 3) badges.push('b-explorer');
  // Quiz badges seeded for a few users
  if (['u-ct-01', 'u-ct-04', 'u-ct-05'].includes(userId)) badges.push('b-polyglot');
  if (['u-ct-02', 'u-ct-03'].includes(userId)) badges.push('b-streak');

  return badges;
}

// ============================================================================
// QUIZ QUESTIONS
// ============================================================================
const SEED_QUIZ = {
  Chinese: [
    { id: 'q-zh-1', english: 'Good morning', options: ['早上好', '晚上好', '再见', '谢谢'], correct: 0 },
    { id: 'q-zh-2', english: 'Thank you', options: ['对不起', '谢谢', '请', '你好'], correct: 1 },
    { id: 'q-zh-3', english: 'Community centre', options: ['学校', '医院', '民众俱乐部', '银行'], correct: 2 },
    { id: 'q-zh-4', english: 'Public transport', options: ['公共交通', '私家车', '步行', '飞机'], correct: 0 },
    { id: 'q-zh-5', english: 'Health screening', options: ['购物', '健康检查', '运动', '休息'], correct: 1 },
    { id: 'q-zh-6', english: 'Renovation permit', options: ['驾驶执照', '工作许可', '装修准证', '签证'], correct: 2 },
    { id: 'q-zh-7', english: 'Senior citizens', options: ['儿童', '青年', '中年', '乐龄人士'], correct: 3 },
    { id: 'q-zh-8', english: 'Recycling bin', options: ['垃圾桶', '回收箱', '储物柜', '邮箱'], correct: 1 },
    { id: 'q-zh-9', english: 'Save water', options: ['节约用水', '浪费时间', '保护森林', '清洁能源'], correct: 0 },
    { id: 'q-zh-10', english: 'Emergency hotline', options: ['客服热线', '紧急热线', '订票热线', '咨询热线'], correct: 1 },
    { id: 'q-zh-11', english: 'Family doctor', options: ['专家医生', '兽医', '家庭医生', '牙医'], correct: 2 },
    { id: 'q-zh-12', english: 'Government notice', options: ['政府通告', '广告海报', '私人信件', '商业宣传'], correct: 0 },
  ],
  Malay: [
    { id: 'q-ml-1', english: 'Good morning', options: ['Selamat tinggal', 'Selamat pagi', 'Selamat malam', 'Terima kasih'], correct: 1 },
    { id: 'q-ml-2', english: 'Thank you', options: ['Maaf', 'Terima kasih', 'Sama-sama', 'Selamat'], correct: 1 },
    { id: 'q-ml-3', english: 'Community centre', options: ['Pusat membeli-belah', 'Pusat komuniti', 'Hospital', 'Sekolah'], correct: 1 },
    { id: 'q-ml-4', english: 'Public transport', options: ['Pengangkutan awam', 'Kereta peribadi', 'Berjalan kaki', 'Basikal'], correct: 0 },
    { id: 'q-ml-5', english: 'Health screening', options: ['Sukan', 'Saringan kesihatan', 'Membaca', 'Memasak'], correct: 1 },
    { id: 'q-ml-6', english: 'Renovation permit', options: ['Lesen memandu', 'Permit kerja', 'Permit pengubahsuaian', 'Visa pelancongan'], correct: 2 },
    { id: 'q-ml-7', english: 'Senior citizens', options: ['Kanak-kanak', 'Belia', 'Dewasa', 'Warga emas'], correct: 3 },
    { id: 'q-ml-8', english: 'Recycling bin', options: ['Tong sampah biasa', 'Tong kitar semula', 'Peti surat', 'Almari'], correct: 1 },
    { id: 'q-ml-9', english: 'Save water', options: ['Jimat air', 'Buang masa', 'Lindungi hutan', 'Tenaga bersih'], correct: 0 },
    { id: 'q-ml-10', english: 'Emergency hotline', options: ['Talian pelanggan', 'Talian kecemasan', 'Talian tempahan', 'Talian pertanyaan'], correct: 1 },
    { id: 'q-ml-11', english: 'Family doctor', options: ['Doktor pakar', 'Doktor haiwan', 'Doktor keluarga', 'Doktor gigi'], correct: 2 },
    { id: 'q-ml-12', english: 'Government notice', options: ['Notis kerajaan', 'Iklan komersial', 'Surat peribadi', 'Risalah promosi'], correct: 0 },
  ],
  Tamil: [
    { id: 'q-ta-1', english: 'Good morning', options: ['காலை வணக்கம்', 'மாலை வணக்கம்', 'விடைபெறுகிறேன்', 'நன்றி'], correct: 0 },
    { id: 'q-ta-2', english: 'Thank you', options: ['மன்னிக்கவும்', 'நன்றி', 'வரவேற்கிறேன்', 'வணக்கம்'], correct: 1 },
    { id: 'q-ta-3', english: 'Community centre', options: ['பள்ளி', 'மருத்துவமனை', 'சமூக மன்றம்', 'வங்கி'], correct: 2 },
    { id: 'q-ta-4', english: 'Public transport', options: ['பொது போக்குவரத்து', 'தனியார் கார்', 'நடைபயணம்', 'விமானம்'], correct: 0 },
    { id: 'q-ta-5', english: 'Health screening', options: ['வணிகம்', 'சுகாதார பரிசோதனை', 'விளையாட்டு', 'ஓய்வு'], correct: 1 },
    { id: 'q-ta-6', english: 'Renovation permit', options: ['ஓட்டுநர் உரிமம்', 'வேலை அனுமதி', 'புதுப்பித்தல் அனுமதி', 'விசா'], correct: 2 },
    { id: 'q-ta-7', english: 'Senior citizens', options: ['குழந்தைகள்', 'இளைஞர்கள்', 'நடுத்தர வயதினர்', 'மூத்த குடிமக்கள்'], correct: 3 },
    { id: 'q-ta-8', english: 'Recycling bin', options: ['குப்பைத் தொட்டி', 'மறுசுழற்சித் தொட்டி', 'அலமாரி', 'அஞ்சல் பெட்டி'], correct: 1 },
    { id: 'q-ta-9', english: 'Save water', options: ['நீரைச் சேமி', 'நேரத்தை வீணாக்கு', 'காடுகளைப் பாதுகாக்க', 'சுத்தமான ஆற்றல்'], correct: 0 },
    { id: 'q-ta-10', english: 'Emergency hotline', options: ['வாடிக்கையாளர் சேவை', 'அவசர உதவி இலக்கம்', 'முன்பதிவு இலக்கம்', 'விசாரணை இலக்கம்'], correct: 1 },
    { id: 'q-ta-11', english: 'Family doctor', options: ['நிபுணர் மருத்துவர்', 'கால்நடை மருத்துவர்', 'குடும்ப மருத்துவர்', 'பல் மருத்துவர்'], correct: 2 },
    { id: 'q-ta-12', english: 'Government notice', options: ['அரசாங்க அறிவிப்பு', 'விளம்பர சுவரொட்டி', 'தனிப்பட்ட கடிதம்', 'வணிக விளம்பரம்'], correct: 0 },
  ],
};

// ============================================================================
// QUIZ HISTORY (for the current CT user when logged in)
// ============================================================================
const SEED_QUIZ_HISTORY = [
  { date: '2026-05-13', language: 'Chinese', correct: 9, total: 10 },
  { date: '2026-05-12', language: 'Tamil', correct: 7, total: 10 },
  { date: '2026-05-11', language: 'Malay', correct: 8, total: 10 },
  { date: '2026-05-10', language: 'Chinese', correct: 10, total: 10 },
  { date: '2026-05-09', language: 'Tamil', correct: 6, total: 10 },
  { date: '2026-05-08', language: 'Chinese', correct: 9, total: 10 },
  { date: '2026-05-07', language: 'Malay', correct: 7, total: 10 },
];

// ============================================================================
// DASHBOARD METRICS (quarterly)
// ============================================================================
const DASHBOARD_METRICS = {
  'Q2-2026': {
    activeUsers: 412, totalUsers: 1284, tasksPosted: 38, contributionsReceived: 1240, newSignups: 187,
    taskCompletionRate: 91, avgTurnaroundDays: 6.2, repeatContributorRate: 73, feedbackByLanguage: { Chinese: 520, Malay: 380, Tamil: 340 },
    activeCTsByLanguage: { Chinese: 168, Malay: 124, Tamil: 120 },
    badgeDistribution: { 'First Step': 412, 'Rising Voice': 268, 'Dedicated Translator': 142, 'Community Veteran': 38, 'Quality Voice': 71, 'Quiz Master': 89, 'On a Streak': 56, 'Language Explorer': 24 },
  },
  'Q1-2026': {
    activeUsers: 358, totalUsers: 1097, tasksPosted: 31, contributionsReceived: 1056, newSignups: 142,
    taskCompletionRate: 87, avgTurnaroundDays: 7.1, repeatContributorRate: 68, feedbackByLanguage: { Chinese: 442, Malay: 318, Tamil: 296 },
    activeCTsByLanguage: { Chinese: 148, Malay: 108, Tamil: 102 },
    badgeDistribution: { 'First Step': 358, 'Rising Voice': 224, 'Dedicated Translator': 118, 'Community Veteran': 31, 'Quality Voice': 58, 'Quiz Master': 71, 'On a Streak': 42, 'Language Explorer': 19 },
  },
  'Q4-2025': {
    activeUsers: 312, totalUsers: 955, tasksPosted: 28, contributionsReceived: 904, newSignups: 124,
    taskCompletionRate: 84, avgTurnaroundDays: 7.8, repeatContributorRate: 64, feedbackByLanguage: { Chinese: 378, Malay: 274, Tamil: 252 },
    activeCTsByLanguage: { Chinese: 130, Malay: 96, Tamil: 86 },
    badgeDistribution: { 'First Step': 312, 'Rising Voice': 192, 'Dedicated Translator': 96, 'Community Veteran': 24, 'Quality Voice': 47, 'Quiz Master': 58, 'On a Streak': 34, 'Language Explorer': 15 },
  },
  'Q3-2025': {
    activeUsers: 278, totalUsers: 831, tasksPosted: 24, contributionsReceived: 768, newSignups: 108,
    taskCompletionRate: 82, avgTurnaroundDays: 8.4, repeatContributorRate: 61, feedbackByLanguage: { Chinese: 320, Malay: 232, Tamil: 216 },
    activeCTsByLanguage: { Chinese: 116, Malay: 84, Tamil: 78 },
    badgeDistribution: { 'First Step': 278, 'Rising Voice': 168, 'Dedicated Translator': 78, 'Community Veteran': 18, 'Quality Voice': 38, 'Quiz Master': 47, 'On a Streak': 26, 'Language Explorer': 11 },
  },
};

const QUARTERS = ['Q2-2026', 'Q1-2026', 'Q4-2025', 'Q3-2025'];
