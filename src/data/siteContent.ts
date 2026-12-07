import type { SiteContent } from '../types/siteContent';

/**
 * ============================================================================
 * الملف المركزي لإدارة كل محتوى ونصوص وصور الموقع (Dreams Academy FC)
 * ----------------------------------------------------------------------------
 * من هنا فقط تقدر تغيّر:
 * 1. الاسم والشعار واللوجو والألوان (general)
 * 2. نصوص الصفحة الرئيسية والأرقام الإحصائية (homepage)
 * 3. شريط العبارات التحفيزية المتحرك (motivationalQuotes)
 * 4. قسم عن الأكاديمية والرؤية والرسالة والأهداف (about)
 * 5. عناوين القوائم وكل الأقسام والفوتر (sections)
 * 6. المدربون (coaches)
 * 7. اللاعبون (players)
 * 8. صور الفريق الجماعية (teamPhotos)
 * 9. معرض الأنشطة والمباريات (activitiesGallery)
 * 10. البرامج التدريبية (trainingPrograms)
 * 11. الإنجازات والبطولات (achievements)
 * 12. آراء أولياء الأمور - لقطات شاشة (parentsReviews)
 * 13. أرقام التواصل والواتساب والخريطة والسوشيال ميديا (contact)
 *
 * ملاحظة مهمة للصور:
 * - كل الصور موجودة جوه مجلد public/images/
 * - عند كتابة مسار أي صورة هنا، يبدأ بـ /images/ مباشرة (بدون كلمة public)
 *   مثال: '/images/players/player-1.jpeg'
 * ============================================================================
 */

export const siteContent: SiteContent = {
  // ==========================================================================
  // 1. الإعدادات والهوية العامة واللوجو والألوان
  // ==========================================================================
  general: {
academyName: {
  ar: 'Dreams Academy لكرة القدم',
  en: 'Dreams Academy Football Club',
},
    shortName: {
      ar: 'Dreams Academy',
      en: 'Dreams Academy',
    },
    clubSubtitleEn: 'FOOTBALL CLUB',
    establishedYear: '2023',
    logoUrl: '/images/logo/academy-logo.png',
    slogan: {
      ar: 'نبني أجيال المستقبل.',
      en: 'BUILDING THE FUTURE GENERATION.',
    },
    siteDescription: {
      ar: 'مؤسسة رياضية متخصصة في إعداد وتطوير لاعبي كرة القدم وفق أسس علمية وتربوية حديثة منذ عام 2023.',
      en: 'A dedicated football academy developing skilled, disciplined players through structured technical, physical, and tactical training since 2023.',
    },
    brandColors: {
      primaryGreen: '#39A949',
      secondaryNavy: '#152840',
      steelAccent: '#A2B8C7',
    },
  },

  // ==========================================================================
  // 2. الصفحة الرئيسية (Hero) والإحصائيات (Stats)
  // ==========================================================================
  homepage: {
    heroLogoUrl: '/images/logo/academy-logo.png',
    headline: {
      ar: 'نبني أجيال المستقبل.',
      en: 'BUILDING THE FUTURE GENERATION.',
    },
    supportingStatement: {
      ar: 'مش مجرد مكان للتدريب، هنا بنصنع أبطال المستقبل.',
      en: 'NOT JUST A LOCATION. A PLACE WHERE FUTURE CHAMPIONS ARE BUILT.',
    },
    supportingDescription: {
      ar: 'بيئة تدريبية متكاملة لاكتشاف وتطوير المواهب الكروية فنياً وبدنياً وذهنياً تحت إشراف جهاز فني متخصص.',
      en: 'An integrated training environment building technical mastery, tactical awareness, and athletic discipline under dedicated coaching.',
    },
    primaryCta: {
      ar: 'انضم الآن',
      en: 'Join Now',
    },
    secondaryCta: {
      ar: 'اكتشف الأكاديمية',
      en: 'Discover Our Academy',
    },
    stats: [
      {
        id: 'stat-exp',
        value: 3,
        prefix: '',
        suffix: '',
        label: { ar: 'سنوات من الخبرة', en: 'YEARS OF EXPERIENCE' },
      },
      {
        id: 'stat-players',
        value: 250,
        prefix: '+',
        suffix: '',
        label: { ar: 'لاعب في صفوف الأكاديمية', en: 'ACTIVE ACADEMY PLAYERS' },
      },
      {
        id: 'stat-coaches',
        value: 5,
        prefix: '',
        suffix: '',
        label: { ar: 'مدربين وأعضاء جهاز فني', en: 'COACHING STAFF MEMBERS' },
      },
      {
        id: 'stat-achievements',
        value: 15,
        prefix: '+',
        suffix: '',
        label: { ar: 'مشاركة وإنجاز رياضي', en: 'TOURNAMENTS & MILESTONES' },
      },
    ],
  },

  // ==========================================================================
  // 3. شريط العبارات التحفيزية المتكرر بين الأقسام
  // ==========================================================================
  motivationalQuotes: [
    {
      id: 'q-1',
      text: {
        ar: 'كل بطل كان يومًا لاعبًا يحلم بالوصول.',
        en: 'Every champion was once a beginner.',
      },
    },
    {
      id: 'q-2',
      text: {
        ar: 'الموهبة تبدأ الطريق، والانضباط يصنع الفرق.',
        en: 'Talent starts the journey. Discipline makes the difference.',
      },
    },
    {
      id: 'q-3',
      text: {
        ar: 'احلم كبيرًا، تدرب بقوة، ولا تستسلم.',
        en: 'Dream big. Train harder. Never give up.',
      },
    },
    {
      id: 'q-4',
      text: {
        ar: 'الأبطال لا يُصنعون بالصدفة.',
        en: 'Great players are built through hard work.',
      },
    },
  ],

  // ==========================================================================
  // 4. قسم عن الأكاديمية (About Us)
  // ==========================================================================
  about: {
    eyebrow: {
      ar: 'هوية الأكاديمية',
      en: 'Club Identity',
    },
    heading: {
      ar: 'عن أكاديمية دريمز',
      en: 'About Dreams Academy',
    },
    intro: {
      ar: 'تأسست أكاديمية دريمز لكرة القدم عام 2023 لتقديم تدريب كروي منظم يرتقي بمهارات اللاعبين البدنية والفنية. نركز على الاستمرارية والانضباط داخل الملعب وخارجه في بيئة رياضية آمنة.',
      en: 'Founded in 2023, Dreams Academy provides structured football training focused on technical fundamentals and athletic discipline. We nurture young talent inside a safe, motivating team environment.',
    },
    teamPhotoUrl: '/images/about/about-academy-team.jpeg',
    visionTitle: { ar: 'رؤيتنا', en: 'Our Vision' },
    visionText: {
      ar: 'أن نكون نموذجاً رائداً في تأهيل المواهب الكروية وإعداد لاعبين جاهزين للمستويات التنافسية الأعلى.',
      en: 'To serve as a leading academy preparing football talent for higher competitive club pathways.',
    },
    missionTitle: { ar: 'رسالتنا', en: 'Our Mission' },
    missionText: {
      ar: 'تقديم منهج تدريبي متوازن يجمع بين المهارة الفردية، الفهم التكتيكي، والقيم الرياضية السليمة.',
      en: 'Delivering balanced training that unites individual skill, tactical understanding, and sportsmanship.',
    },
    goalsTitle: { ar: 'أهدافنا', en: 'Our Goals' },
    goalsText: {
      ar: 'بناء أساس مهاري قوي ورفع الكفاءة البدنية وغرس روح العمل الجماعي عبر مباريات تطبيقية منتظمة.',
      en: 'Building solid technical foundations, athletic readiness, and teamwork through regular match play.',
    },
    visibility: {
      showIntro: true,
      showTeamPhoto: true,
      showVision: true,
      showMission: true,
      showGoals: true,
    },
  },

  // ==========================================================================
  // 5. نصوص القائمة العلوية وعناوين جميع الأقسام والفوتر
  // ==========================================================================
  sections: {
    navigation: {
      home: { ar: 'الرئيسية', en: 'Home' },
      about: { ar: 'عن الأكاديمية', en: 'About' },
      coaches: { ar: 'الجهاز الفني', en: 'Coaches' },
      players: { ar: 'اللاعبون', en: 'Players' },
      gallery: { ar: 'المعرض', en: 'Gallery' },
      reviews: { ar: 'آراء أولياء الأمور', en: 'Reviews' },
      contact: { ar: 'تواصل معنا', en: 'Contact' },
      joinCta: { ar: 'انضم الآن', en: 'Join Now' },
    },
    coaches: {
      eyebrow: { ar: 'الجهاز الفني', en: 'Coaching Staff' },
      title: { ar: 'مدربو الأكاديمية', en: 'Academy Coaches' },
      description: {
        ar: 'الطاقم الفني والإداري المشرف على التدريب وتطوير مهارات اللاعبين.',
        en: 'Dedicated coaches and coordinators leading pitch training and player development.',
      },
    },
    players: {
      eyebrow: { ar: 'اللاعبون', en: 'Players' },
      title: { ar: 'نجوم ولاعبو الأكاديمية', en: 'Academy Players' },
      description: {
        ar: 'ملفات فردية للاعبين توضح الفئة العمرية والمركز داخل الملعب.',
        en: 'Individual player profiles displaying age group, playing position, and squad number.',
      },
    },
    teamPhotos: {
      eyebrow: { ar: 'الصور الجماعية', en: 'Full Team' },
      title: { ar: 'صور الفريق الكامل', en: 'Full Team Photographs' },
      description: {
        ar: 'لقطات جماعية رسمية تجمع لاعبي الأكاديمية والجهاز الفني في الملعب.',
        en: 'Official group photographs featuring the entire academy squad and coaching staff.',
      },
    },
    gallery: {
      eyebrow: { ar: 'معرض الأكاديمية', en: 'Academy Gallery' },
      title: { ar: 'تصفح الصور حسب التصنيف', en: 'Browse Visual Archive' },
    },
    programs: {
      eyebrow: { ar: 'البرامج التدريبية', en: 'Training Programs' },
      title: { ar: 'نظام التدريب في الأكاديمية', en: 'Academy Training Curriculum' },
      description: {
        ar: 'برامج تدريبية منظمة تجمع بين التطوير المهاري والجاهزية البدنية واللعب الجماعي.',
        en: 'Structured football sessions uniting ball mastery, physical conditioning, and match play.',
      },
      registerLinkText: { ar: 'سجّل في هذا البرنامج', en: 'Register for this program' },
    },
    achievements: {
      eyebrow: { ar: 'الإنجازات والمحطات', en: 'Achievements' },
      title: { ar: 'محطات وإنجازات الأكاديمية', en: 'Club Milestones & Achievements' },
      description: {
        ar: 'توثيق أبرز البطولات والمشاركات الرياضية منذ تأسيس الأكاديمية.',
        en: 'Documented milestones, tournament appearances, and academy honors.',
      },
    },
    reviews: {
      eyebrow: { ar: 'تقييمات حقيقية موثقة', en: 'Verified Parent Screenshots' },
      title: { ar: 'آراء أولياء الأمور', en: "PARENTS' REVIEWS" },
      description: {
        ar: 'لقطات شاشة حقيقية لرسائل وتعليقات أولياء الأمور حول تجربة أبنائهم في الأكاديمية.',
        en: 'Authentic screenshots of parent messages and feedback about their children’s experience.',
      },
    },
    registration: {
      eyebrow: { ar: 'انضم إلى الأكاديمية', en: 'Join Our Academy' },
      title: { ar: 'استمارة تسجيل لاعب جديد', en: 'Player Registration Form' },
      description: {
        ar: 'أدخل بيانات اللاعب ليتم تجهيز طلب الانضمام وإرساله مباشرة عبر واتساب لتحديد موعد التقييم الميداني.',
        en: 'Fill in the player details below to prepare and send your registration request directly via WhatsApp.',
      },
      step1: {
        ar: 'تُجهَّز رسالة الطلب وتُفتح محادثة واتساب الرسمية للأكاديمية تلقائياً.',
        en: 'Your formatted request opens directly in the official academy WhatsApp chat.',
      },
      step2: {
        ar: 'يتم تنسيق موعد الحصة التقييمية مع الجهاز الفني.',
        en: 'Our staff coordinates your field assessment session.',
      },
      submitButtonText: {
        ar: 'إرسال طلب التسجيل عبر واتساب',
        en: 'Submit Registration via WhatsApp',
      },
    },
    contact: {
      eyebrow: { ar: 'الموقع والتواصل', en: 'Location & Contact' },
      title: {
        ar: 'تواصل معنا أو تفضل بزيارة ملعب التدريب',
        en: 'Get in Touch or Visit Our Training Ground',
      },
      mapCardTitle: {
        ar: 'عنوان ووصف موقع الملعب',
        en: 'Training Ground Location & Overview',
      },
    },
    footer: {
      quickLinksTitle: { ar: 'روابط سريعة', en: 'Quick Links' },
      contactTitle: { ar: 'معلومات التواصل', en: 'Contact Information' },
      copyrightNote: { ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
    },
  },

  // ==========================================================================
  // 6. الجهاز الفني والمدربون (Coaches)
  // ==========================================================================

coaches: [
  {
    id: 'coach-1',
    name: { ar: 'أحمد حسن', en: 'Ahmed Hassan' },
    role: { ar: 'رئيس الأكاديمية', en: 'Academy President' },
    responsibilities: {
      ar: 'قيادة الأكاديمية والإشراف على رؤيتها وتطوير منظومتها الإدارية والفنية، والعمل على توفير بيئة تدريبية متميزة تساعد اللاعبين على التطور وصناعة جيل واعد.',
      en: 'Leading the academy and overseeing its vision, administrative and technical development, while creating an outstanding training environment that supports player growth.',
    },
    bio: {
      ar: 'رئيس أكاديمية دريمز لكرة القدم والمسؤول عن قيادة وتطوير منظومة الأكاديمية.',
      en: 'President of Dreams Academy Football Club, responsible for leading and developing the academy.',
    },
    imageUrl: '/images/coaches/coach-1.jpeg',
  },
  {
    id: 'coach-2',
    name: { ar: 'حازم مانجا', en: 'Hazem Manga' },
    role: { ar: 'المدير الفني للأكاديمية', en: 'Academy Technical Director', },
    responsibilities: {
      ar: 'الإشراف على العملية التدريبية ومتابعة أداء اللاعبين وتطوير مهاراتهم الفنية والبدنية، والعمل على تنفيذ الخطط التدريبية ورفع مستوى جميع المجموعات.',
      en: 'Overseeing the training process, monitoring player performance, developing technical and physical skills, and maintaining high training standards across all groups.',
    },
    bio: {
      ar: 'المدرب العام بأكاديمية دريمز لكرة القدم والمسؤول عن متابعة وتطوير المنظومة التدريبية.',
      en: 'Head Coach at Dreams Academy, responsible for supervising and developing the academy training program.',
    },
    imageUrl: '/images/coaches/coach-2.jpeg',
  },
  {
    id: 'coach-3',
    name: { ar: 'كابتن نغم', en: 'Captain Nagham' },
    role: { ar: 'مسؤولة المجموعة الكبيرة', en: 'Senior Squad Supervisor' },
    responsibilities: {
      ar: 'الإشراف على المجموعة الكبيرة ومتابعة انتظام اللاعبين ومستواهم، والتنسيق مع الجهاز الفني لضمان سير التدريبات وتحقيق أفضل تطور ممكن للاعبين.',
      en: 'Supervising the senior squad, monitoring player attendance and development, and coordinating with the coaching staff to ensure effective training sessions.',
    },
    bio: {
      ar: 'مسؤولة المجموعة الكبيرة بأكاديمية دريمز لكرة القدم.',
      en: 'Senior Squad Supervisor at Dreams Academy Football Club.',
    },
    imageUrl: '/images/coaches/coach-3.jpeg',
  },
  {
    id: 'coach-4',
    name: { ar: 'كابتن فاطمة', en: 'Captain Fatma' },
    role: { ar: 'مسؤولة مجموعة الكيدز', en: 'Kids Squad Supervisor' },
    responsibilities: {
      ar: 'الإشراف على مجموعة الكيدز ومتابعة اللاعبين الصغار، والمساعدة في تنمية مهاراتهم الأساسية وتعليمهم مبادئ كرة القدم في بيئة تدريبية إيجابية.',
      en: 'Supervising the kids squad and helping young players develop their fundamental football skills in a positive and supportive training environment.',
    },
    bio: {
      ar: 'مسؤولة مجموعة الكيدز بأكاديمية دريمز لكرة القدم.',
      en: 'Kids Squad Supervisor at Dreams Academy Football Club.',
    },
    imageUrl: '/images/coaches/coach-4.jpeg',
  },
  {
    id: 'coach-5',
    name: { ar: 'كابتن نور', en: 'Captain Nour' },
    role: { ar: 'المديرة الإدارية للأكاديمية', en: 'Academy Administrative Manager' },
    responsibilities: {
      ar: 'الإشراف على الشؤون الإدارية وتنظيم العمل اليومي بالأكاديمية، ومتابعة التواصل والتنسيق مع اللاعبين وأولياء الأمور لضمان سير العمل بكفاءة.',
      en: 'Managing the academy administrative operations, organizing daily activities, and coordinating communication with players and parents to ensure smooth operations.',
    },
    bio: {
      ar: 'المديرة الإدارية لأكاديمية دريمز لكرة القدم والمسؤولة عن تنظيم ومتابعة الشؤون الإدارية.',
      en: 'Administrative Manager at Dreams Academy Football Club, responsible for organizing and overseeing academy operations.',
    },
    imageUrl: '/images/coaches/coach-5.jpeg',
  },
],


  // ==========================================================================
  // 7. اللاعبون (Players)
  // ==========================================================================
  
players: [
  {
    id: 'player-1',
    name: { ar: 'أحمد علي', en: 'Ahmed Ali' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/ahmed ali.jpeg',
  },
  {
    id: 'player-2',
    name: { ar: 'أحمد عصام', en: 'Ahmed Essam' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/ahmed essam.jpeg',
  },
  {
    id: 'player-3',
    name: { ar: 'أسر', en: 'Aser' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/aser.jpeg',
  },
  {
    id: 'player-4',
    name: { ar: 'فارس', en: 'Fares' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/fares.jpeg',
  },
  {
    id: 'player-5',
    name: { ar: 'كركر', en: 'Karkr' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/karkr.jpeg',
  },
  {
    id: 'player-6',
    name: { ar: 'محمود', en: 'Mahmoud' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/mahmoud.jpeg',
  },
  {
    id: 'player-7',
    name: { ar: 'ميدو', en: 'Mido' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/mido.jpeg',
  },
  {
    id: 'player-8',
    name: { ar: 'محمد عصام', en: 'Mohamed Essam' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/mohamed essam.jpeg',
  },
  {
    id: 'player-9',
    name: { ar: 'عبيدة', en: 'Obaida' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/obaida.jpeg',
  },
  {
    id: 'player-10',
    name: { ar: 'ريل', en: 'Reel' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/reel.jpeg',
  },
  {
    id: 'player-11',
    name: { ar: 'سالم', en: 'Salem' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/salem.jpeg',
  },
  {
    id: 'player-12',
    name: { ar: 'سليم', en: 'Selim' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/selim.jpeg',
  },
  {
    id: 'player-13',
    name: { ar: 'سولي', en: 'Soly' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/soly.jpeg',
  },
  {
    id: 'player-14',
    name: { ar: 'ياسين', en: 'Yassin' },
    ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
    jerseyNumber: '',
    imageUrl: '/images/players/yassin.jpeg',
  },
],


  // ==========================================================================
  // 8. الصور الجماعية للفريق (Full Team Photographs)
  // ==========================================================================
  teamPhotos: [
    {
      id: 'team-1',
      caption: {
        ar: 'الصورة الجماعية الكاملة لفريق أكاديمية دريمز والجهاز الفني',
        en: 'Full Dreams Academy Squad with Coaching Staff',
      },
      aspect: 'wide',
      imageUrl: '/images/teams/team-full-squad.jpeg',
    },
    {
      id: 'team-2',
      caption: {
        ar: 'تشكيلة لاعبي الأكاديمية بالزي الرسمي على أرض الملعب',
        en: 'Academy Players Official Pitch Lineup',
      },
      aspect: 'standard',
      imageUrl: '/images/teams/team-pitch-lineup.jpeg',
    },
    {
      id: 'team-3',
      caption: {
        ar: 'الجهاز الفني والإداري للأكاديمية في الملعب الرسمي',
        en: 'Coaching & Administrative Staff Group Portrait',
      },
      aspect: 'standard',
      imageUrl: '/images/teams/team-coaching-staff.jpeg',
    },
  ],

  // ==========================================================================
  // 9. معرض ملعب الأكاديمية والمباريات (Gallery)
  // الصور بتتحط في: public/images/gallery/
  // ==========================================================================
  activitiesGallery: [
  {
    id: 'act-1',
    title: {
      ar: 'تدريبات الميدان الجماعية',
      en: 'Group Field Training Session',
    },
    caption: {
      ar: 'تجمع اللاعبين والمدربين قبل انطلاق الوحدة التدريبية المسائية.',
      en: 'Players and coaches gathering before the evening training session.',
    },
    category: 'training',
    featured: true,
    imageUrl: '/images/gallery/training-group.jpeg',
  },
  {
    id: 'act-2',
    title: {
      ar: 'تجهيز الفريق للمباريات',
      en: 'Matchday Squad Preparation',
    },
    caption: {
      ar: 'لقطة جماعية للاعبي الأكاديمية جاهزين لخوض اللقاءات الودية.',
      en: 'Academy squad lined up ahead of friendly match competition.',
    },
    category: 'matches',
    featured: false,
    imageUrl: '/images/gallery/match-preparation.jpeg',
  },
  {
    id: 'act-3',
    title: {
      ar: 'تدريبات الأكاديمية',
      en: 'Academy Training',
    },
    caption: {
      ar: 'جانب من تدريبات لاعبي الأكاديمية.',
      en: 'A glimpse of the academy players training.',
    },
    category: 'training',
    featured: false,
    imageUrl: '/images/gallery/1.jpeg',
  },
  {
    id: 'act-4',
    title: {
      ar: 'تطوير مهارات اللاعبين',
      en: 'Players Skills Development',
    },
    caption: {
      ar: 'لقطات من تدريبات تطوير مهارات اللاعبين.',
      en: 'Moments from the players skills development sessions.',
    },
    category: 'training',
    featured: false,
    imageUrl: '/images/gallery/2.jpeg',
  },
  {
    id: 'act-5',
    title: {
      ar: 'أجواء التدريب',
      en: 'Training Moments',
    },
    caption: {
      ar: 'لحظات مميزة من يوم تدريبي داخل الأكاديمية.',
      en: 'Special moments from a training day at the academy.',
    },
    category: 'training',
    featured: false,
    imageUrl: '/images/gallery/3.jpeg',
  },
  // ---- صور ملعب الأكاديمية الجديدة (5 صور) ----
  {
    id: 'act-6',
    title: {
      ar: 'ملعب الأكاديمية',
      en: 'Academy Pitch',
    },
    caption: {
      ar: 'لقطة من ملعب تدريب الأكاديمية.',
      en: 'A view of the academy training pitch.',
    },
    category: 'events',
    featured: false,
    imageUrl: '/images/gallery/pitch-1.jpeg',
  },
  {
    id: 'act-7',
    title: {
      ar: 'ملعب الأكاديمية',
      en: 'Academy Pitch',
    },
    caption: {
      ar: 'لقطة من ملعب تدريب الأكاديمية.',
      en: 'A view of the academy training pitch.',
    },
    category: 'events',
    featured: false,
    imageUrl: '/images/gallery/pitch-2.jpeg',
  },
  {
    id: 'act-8',
    title: {
      ar: 'ملعب الأكاديمية',
      en: 'Academy Pitch',
    },
    caption: {
      ar: 'لقطة من ملعب تدريب الأكاديمية.',
      en: 'A view of the academy training pitch.',
    },
    category: 'events',
    featured: false,
    imageUrl: '/images/gallery/pitch-3.jpeg',
  },
  {
    id: 'act-9',
    title: {
      ar: 'ملعب الأكاديمية',
      en: 'Academy Pitch',
    },
    caption: {
      ar: 'لقطة من ملعب تدريب الأكاديمية.',
      en: 'A view of the academy training pitch.',
    },
    category: 'events',
    featured: false,
    imageUrl: '/images/gallery/pitch-4.jpeg',
  },
  {
    id: 'act-10',
    title: {
      ar: 'ملعب الأكاديمية',
      en: 'Academy Pitch',
    },
    caption: {
      ar: 'لقطة من ملعب تدريب الأكاديمية.',
      en: 'A view of the academy training pitch.',
    },
    category: 'events',
    featured: false,
    imageUrl: '/images/gallery/pitch-5.jpeg',
  },
  // ---- الجوائز (4 صور) ----
  {
    id: 'act-11',
    title: {
      ar: 'درع دوري أبطال عريف',
      en: 'Arif Champions League Shield',
    },
    caption: {
      ar: 'درع من دوري أبطال عريف.',
      en: 'A shield from the Arif Champions League.',
    },
    category: 'celebrations',
    featured: false,
    imageUrl: '/images/gallery/award-1.jpeg',
  },
  {
    id: 'act-12',
    title: {
      ar: 'درع دوري أبطال عريف',
      en: 'Arif Champions League Shield',
    },
    caption: {
      ar: 'درع من دوري أبطال عريف.',
      en: 'A shield from the Arif Champions League.',
    },
    category: 'celebrations',
    featured: false,
    imageUrl: '/images/gallery/award-2.jpeg',
  },
  {
    id: 'act-13',
    title: {
      ar: 'كأس دوري أبطال عريف',
      en: 'Arif Champions League Cup',
    },
    caption: {
      ar: 'كأس من دوري أبطال عريف.',
      en: 'A cup from the Arif Champions League.',
    },
    category: 'celebrations',
    featured: false,
    imageUrl: '/images/gallery/award-3.jpeg',
  },
  {
    id: 'act-14',
    title: {
      ar: 'كأس دوري العلمين',
      en: 'El Alamein League Cup',
    },
    caption: {
      ar: 'كأس من دوري العلمين.',
      en: 'A cup from the El Alamein League.',
    },
    category: 'celebrations',
    featured: false,
    imageUrl: '/images/gallery/award-4.jpeg',
  },
],

  // ==========================================================================
  // 10. البرامج التدريبية (Training Programs)
  // ==========================================================================
  trainingPrograms: [
    {
      id: 'prog-unified',
      name: {
        ar: 'المنظومة التدريبية الشاملة',
        en: 'Unified Academy Training System',
      },
      ageGroup: {
        ar: 'جميع المراحل السنية',
        en: 'All Age Groups',
      },
      schedule: {
        ar: 'حصص أسبوعية منتظمة ومباريات تطبيقية',
        en: 'Regular Weekly Sessions & Match Play',
      },
      description: {
        ar: 'برنامج تدريبي موحد يدمج المهارة الأساسية، الوعي التكتيكي، اللياقة البدنية، والانضباط الجماعي داخل مجموعات متجانسة على أرض الملعب.',
        en: 'A unified curriculum combining technical ball mastery, tactical awareness, physical conditioning, and team discipline in balanced pitch groups.',
      },
      imageUrl: '/images/programs/unified-program.jpeg',
    },
  ],

  // ==========================================================================
  // 11. الإنجازات والمحطات (Achievements)
  // ==========================================================================

achievements: [
  {
    id: 'ach-1',
    year: '2014',
    title: {
      ar: 'المركز الأول – دوري سوبر ستار',
      en: '1st Place – Super Star League',
    },
    description: {
      ar: 'إنجاز مميز لأكاديمية دريمز بتحقيق المركز الأول في دوري سوبر ستار، ليكون خطوة مهمة في مسيرة التميز والمنافسة الرياضية.',
      en: 'A remarkable achievement for Dreams Academy, securing first place in the Super Star League and marking an important milestone in its competitive journey.',
    },
  },
  {
    id: 'ach-2',
    year: '2014',
    title: {
      ar: 'المركز الأول – دوري عريف',
      en: '1st Place – Arif League',
    },
    description: {
      ar: 'تتويج مستحق بالمركز الأول في دوري عريف، يعكس جهود اللاعبين وروح الفريق والعمل المستمر داخل الأكاديمية.',
      en: 'A well-deserved first-place finish in Arif League, reflecting the players’ dedication, teamwork, and continuous development.',
    },
  },
  {
    id: 'ach-3',
    year: '2014/2015',
    title: {
      ar: 'المركز الثالث – بطولة العلمين',
      en: '3rd Place – El Alamein Championship',
    },
    description: {
      ar: 'تحقيق المركز الثالث في بطولة العلمين، بمشاركة منافسات من داخل مصر وخارجها، في تجربة رياضية مميزة أكسبت اللاعبين خبرات تنافسية مهمة.',
      en: 'Achieving third place in the El Alamein Championship, featuring participation from teams inside and outside Egypt, providing players with valuable competitive experience.',
    },
  },
],


  // ==========================================================================
  // 12. آراء أولياء الأمور - لقطات شاشة (Parents' Reviews)
  // مثال للإضافة:
  // {
  //   id: 'rev-1',
  //   imageUrl: '/images/reviews/review-1.jpeg',
  //   caption: { ar: 'رسالة ولي أمر اللاعب أحمد', en: 'Message from Ahmed’s parent' },
  // }
  // ==========================================================================

parentsReviews: [
  {
    id: 'rev-1',
    imageUrl: '/images/reviews/1.jpeg',
    caption: {
      ar: 'رأي ولي أمر من أولياء أمور الأكاديمية',
      en: 'Feedback from a Dreams Academy parent',
    },
  },
  {
    id: 'rev-2',
    imageUrl: '/images/reviews/2.jpeg',
    caption: {
      ar: 'رسالة شكر وتقدير للأكاديمية',
      en: 'A message of appreciation for the academy',
    },
  },
  {
    id: 'rev-3',
    imageUrl: '/images/reviews/3.jpeg',
    caption: {
      ar: 'تجربة أحد أولياء الأمور مع الأكاديمية',
      en: "A parent's experience with the academy",
    },
  },
  {
    id: 'rev-4',
    imageUrl: '/images/reviews/4.jpeg',
    caption: {
      ar: 'رأي أحد أولياء الأمور في مستوى التدريب',
      en: "A parent's feedback on the training quality",
    },
  },
  {
    id: 'rev-5',
    imageUrl: '/images/reviews/5.jpeg',
    caption: {
      ar: 'رسالة تقدير من ولي أمر أحد اللاعبين',
      en: "A parent's message of appreciation",
    },
  },
  {
    id: 'rev-6',
    imageUrl: '/images/reviews/6.jpeg',
    caption: {
      ar: 'من آراء أولياء أمور لاعبي دريمز',
      en: 'Feedback from Dreams Academy parents',
    },
  },
    {
    id: 'rev-7',
    imageUrl: '/images/reviews/7.jpeg',
    caption: {
      ar: 'من آراء أولياء أمور لاعبي دريمز',
      en: 'Feedback from Dreams Academy parents',
    },
  },
    {
    id: 'rev-8',
    imageUrl: '/images/reviews/8.jpeg',
    caption: {
      ar: 'من آراء أولياء أمور لاعبي دريمز',
      en: 'Feedback from Dreams Academy parents',
    },
  },
    {
    id: 'rev-9',
    imageUrl: '/images/reviews/9.jpeg',
    caption: {
      ar: 'من آراء أولياء أمور لاعبي دريمز',
      en: 'Feedback from Dreams Academy parents',
    },
  },
    {
    id: 'rev-10',
    imageUrl: '/images/reviews/10.jpeg',
    caption: {
      ar: 'من آراء أولياء أمور لاعبي دريمز',
      en: 'Feedback from Dreams Academy parents',
    },
  },
],


  // ==========================================================================
  // 13. بيانات التواصل والموقع والخريطة والسوشيال ميديا (Contact & Social)
  // ==========================================================================

contact: {
  whatsappNumber: '201278194274',
  phoneNumbers: ['+201278194274'],

  address: {
    ar: 'ملعب الدولي، شارع مصطفى كامل، أمام 45، محافظة الإسكندرية، مصر',
    en: 'Al Dawly Stadium, Mostafa Kamel Street, In Front of 45, Alexandria, Egypt',
  },

  locationDescription: {
    ar: 'موقع تدريبات أكاديمية دريمز لكرة القدم بملعب الدولي، شارع مصطفى كامل، أمام 45، محافظة الإسكندرية.',
    en: 'Dreams Academy Football Club training location at Al Dawly Stadium, Mostafa Kamel Street, in front of 45, Alexandria, Egypt.',
  },

  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=31.255783,30.017193&z=16&output=embed',

  googleMapsDirectionsUrl:
    'https://maps.google.com/?q=31.255783,30.017193',

  socialLinks: {
    facebook: 'https://www.facebook.com/profile.php?id=61556806379997',
  },
},

};
