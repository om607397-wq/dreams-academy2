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
      ar: 'أكاديمية دريمز لكرة القدم',
      en: 'Dreams Academy Football Club',
    },
    shortName: {
      ar: 'أكاديمية دريمز',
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
        ar: 'تُجهَّز رسالة الطلب وتُفتح محادثة واتساب الرسمية للأكاديمية تلقائياً.',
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
      name: { ar: '[الاسم الكامل — المدرب 1]', en: '[Full Name — Coach 1]' },
      role: { ar: 'المدير الفني / مدرب بالأكاديمية', en: 'Technical Director / Coach' },
      responsibilities: {
        ar: 'الإشراف على الوحدات التدريبية الميدانية وتطوير المهارات الفردية والجماعية.',
        en: 'Supervising field training sessions and player tactical development.',
      },
      bio: {
        ar: 'عضو الجهاز الفني بأكاديمية دريمز لكرة القدم.',
        en: 'Member of the Dreams Academy coaching staff.',
      },
      imageUrl: '/images/coaches/coach-1.jpeg',
    },
    {
      id: 'coach-2',
      name: { ar: '[الاسم الكامل — المدرب 2]', en: '[Full Name — Coach 2]' },
      role: { ar: 'مدرب بالأكاديمية', en: 'Academy Coach' },
      responsibilities: {
        ar: 'قيادة التدريبات الفنية والتكتيكية ومتابعة الأداء البدني للاعبين.',
        en: 'Leading technical drills and monitoring physical conditioning.',
      },
      bio: {
        ar: 'عضو الجهاز الفني بأكاديمية دريمز لكرة القدم.',
        en: 'Member of the Dreams Academy coaching staff.',
      },
      imageUrl: '/images/coaches/coach-2.jpeg',
    },
    {
      id: 'coach-3',
      name: { ar: '[الاسم الكامل — المدربة 3]', en: '[Full Name — Coach 3]' },
      role: { ar: 'مدربة وإدارية بالأكاديمية', en: 'Coach & Coordinator' },
      responsibilities: {
        ar: 'الإشراف على التدريبات الميدانية وتنظيم المجموعات ومتابعة اللاعبين.',
        en: 'Overseeing pitch sessions, group coordination, and player attendance.',
      },
      bio: {
        ar: 'عضو الجهاز الفني والإداري بأكاديمية دريمز.',
        en: 'Member of the Dreams Academy coaching and administrative team.',
      },
      imageUrl: '/images/coaches/coach-3.jpeg',
    },
    {
      id: 'coach-4',
      name: { ar: '[الاسم الكامل — المدربة 4]', en: '[Full Name — Coach 4]' },
      role: { ar: 'مدربة بالأكاديمية', en: 'Academy Coach' },
      responsibilities: {
        ar: 'تنفيذ الحصص الأساسية وتنمية التوافق الحركي والروح الرياضية.',
        en: 'Delivering foundational skill drills and promoting team spirit.',
      },
      bio: {
        ar: 'عضو الجهاز الفني بأكاديمية دريمز لكرة القدم.',
        en: 'Member of the Dreams Academy coaching staff.',
      },
      imageUrl: '/images/coaches/coach-4.jpeg',
    },
    {
      id: 'coach-5',
      name: { ar: '[الاسم الكامل — المدربة 5]', en: '[Full Name — Coach 5]' },
      role: { ar: 'مدربة وإدارية بالأكاديمية', en: 'Coach & Operations' },
      responsibilities: {
        ar: 'متابعة التجهيزات التدريبية وتنسيق الأنشطة والمباريات الودية.',
        en: 'Managing training logistics and coordinating academy match events.',
      },
      bio: {
        ar: 'عضو الجهاز الفني والإداري بأكاديمية دريمز.',
        en: 'Member of the Dreams Academy coaching and operations team.',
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
      name: { ar: '[اسم اللاعب — 1]', en: '[Player Name — 1]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '',
      imageUrl: '/images/players/player-1.jpeg',
    },
    {
      id: 'player-2',
      name: { ar: '[اسم اللاعب — قميص 7]', en: '[Player Name — #7]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '7',
      imageUrl: '/images/players/player-2-jersey-7.jpeg',
    },
    {
      id: 'player-3',
      name: { ar: '[اسم اللاعب — قميص 10]', en: '[Player Name — #10]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '10',
      imageUrl: '/images/players/player-3-jersey-10.jpeg',
    },
    {
      id: 'player-4',
      name: { ar: '[اسم اللاعب — قميص 12]', en: '[Player Name — #12]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '12',
      imageUrl: '/images/players/player-4-jersey-12.jpeg',
    },
    {
      id: 'player-5',
      name: { ar: '[اسم اللاعب — قميص 2]', en: '[Player Name — #2]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '2',
      imageUrl: '/images/players/player-5-jersey-2.jpeg',
    },
    {
      id: 'player-6',
      name: { ar: '[اسم اللاعب — قميص 5]', en: '[Player Name — #5]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '5',
      imageUrl: '/images/players/player-6-jersey-5.jpeg',
    },
    {
      id: 'player-7',
      name: { ar: '[اسم اللاعب — قميص 15]', en: '[Player Name — #15]' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: '[المركز]', en: '[Position]' },
      jerseyNumber: '15',
      imageUrl: '/images/players/player-7-jersey-15.jpeg',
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
  // 9. معرض الأنشطة والمباريات والاحتفالات (Gallery)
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
      year: '2023',
      title: {
        ar: 'تأسيس الأكاديمية وانطلاق المنهج التدريبي',
        en: 'Academy Founding & Training Standard',
      },
      description: {
        ar: 'بداية مسيرة أكاديمية دريمز في إعداد المواهب الكروية وفق أسس تربوية وفنية منظمة.',
        en: 'Launch of Dreams Academy dedicated to structured youth football development.',
      },
    },
    {
      id: 'ach-2',
      year: '—',
      title: {
        ar: '[إنجاز أو بطولة قابلة للتعديل]',
        en: '[Editable Tournament or Milestone]',
      },
      description: {
        ar: 'يمكنك تعديل هذا السجل أو إضافة البطولات والشهادات الحقيقية من ملف المحتوى.',
        en: 'Edit or add verified club tournaments and milestones in src/data/siteContent.ts.',
      },
    },
    {
      id: 'ach-3',
      year: '—',
      title: {
        ar: '[مشاركة رياضية قابلة للتعديل]',
        en: '[Editable Participation Milestone]',
      },
      description: {
        ar: 'مساحة مخصصة لتوثيق المشاركات الرسمية والودية وتخريج اللاعبين للأندية.',
        en: 'Dedicated slot for documenting official competitions and player club graduations.',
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
  parentsReviews: [],

  // ==========================================================================
  // 13. بيانات التواصل والموقع والخريطة والسوشيال ميديا (Contact & Social)
  // ==========================================================================
  contact: {
    whatsappNumber: '201000000000',
    phoneNumbers: ['+20 100 000 0000', '+20 111 000 0000'],
    email: 'info@dreams-academy.example',
    address: {
      ar: '[أدخل عنوان ملعب التدريب الكامل — المدينة / الحي / اسم المجمع الرياضي]',
      en: '[Enter Training Ground Address — City / District / Sports Complex]',
    },
    locationDescription: {
      ar: 'تقام التدريبات في ملعب مجهز بالنجيل الصناعي وإضاءة ليلية كاملة ومناطق انتظار مخصصة لأولياء الأمور.',
      en: 'Training takes place on a floodlit artificial-turf pitch with dedicated parent viewing areas.',
    },
    workingHours: {
      ar: 'يومياً من 4:00 عصراً حتى 10:00 مساءً',
      en: 'Daily from 4:00 PM to 10:00 PM',
    },
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Cairo%20Stadium&t=&z=13&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=Cairo+Stadium',
    socialLinks: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
  },
};
