# دليل تعديل وإدارة موقع أكاديمية دريمز (خطوة بخطوة)

أهلاً بك! الدليل ده مكتوب ببساطة وبالعامية المصرية علشان تقدر تغيّر **أي كلمة أو صورة أو لون أو رقم تواصل** في موقع **أكاديمية دريمز لكرة القدم (Dreams Academy FC)** بنفسك، من غير ما تحتاج خبرة برمجية أو سيرفر أو قاعدة بيانات.

الموقع الآن **موقع ثابت بالكامل (Static Website)**؛ يعني بتعدّل الملفات على جهازك، تعمل Build، وترفع مجلد واحد (`dist`) على Netlify في ثواني.

---

## أ. هيكل المشروع (إيه أهم المجلدات والملفات؟)

أهم الملفات والمجلدات اللي هتتعامل معاها هي:

```text
dreams-academy/
├── public/
│   ├── _redirects              <- ملف مهم علشان الروابط تشتغل على Netlify
│   └── images/                 <- هنا بتتحط كل صور الموقع منظمة في مجلدات:
│       ├── logo/               <- اللوجو الرئيسي (academy-logo.png)
│       ├── about/              <- صورة قسم "عن الأكاديمية"
│       ├── coaches/            <- صور المدربين
│       ├── players/            <- صور اللاعبين
│       ├── teams/              <- صور الفريق الجماعية
│       ├── gallery/            <- صور معرض الأنشطة والمباريات والاحتفالات
│       ├── programs/           <- صور البرامج التدريبية
│       ├── achievements/       <- صور الإنجازات (لو احتجت تضيف صور ليها)
│       ├── reviews/            <- لقطات شاشة آراء أولياء الأمور
│       └── general/            <- أي صور عامة إضافية
│
├── src/
│   ├── data/
│   │   └── siteContent.ts      <- ★ أهم ملف في المشروع! فيه كل النصوص وروابط الصور
│   ├── components/             <- مكونات شكل الموقع (مش هتحتاج تعدّلها غالباً)
│   └── index.css               <- ملف الألوان الأساسية والخطوط والخلفيات
│
├── index.html                  <- عنوان الموقع في جوجل والمتصفح + أيقونة التبويب (Favicon)
├── netlify.toml                <- إعدادات النشر الجاهزة لـ Netlify
├── package.json                <- أوامر تشغيل وبناء الموقع
└── dist/                       <- المجلد النهائي اللي بيطلع بعد البناء وبترفعه على Netlify
```

> **القاعدة الذهبية:**
> - **عايز تضيف أو تغيّر صورة؟** → حطها في المجلد المناسب جوه `public/images/`.
> - **عايز تغيّر كلام أو أرقام أو تربط صورة؟** → افتح ملف `src/data/siteContent.ts`.

---

## ب. تعديل النصوص (بالعربي والإنجليزي)

كل نصوص الموقع موجودة جوه ملف **`src/data/siteContent.ts`**.
هتلاقي كل نص مكتوب جوه قوسين بالشكل ده:

```ts
{
  ar: 'النص بالعربي هنا',
  en: 'English text here',
}
```

### مثال عملي لتعديل نص:
افتح `src/data/siteContent.ts` ودور على العنوان الرئيسي في `homepage`:

```ts
    headline: {
      ar: 'نبني أجيال المستقبل.',
      en: 'BUILDING THE FUTURE GENERATION.',
    },
```

لو عايز تغيره لـ "نصنع أبطال كرة القدم":

```ts
    headline: {
      ar: 'نصنع أبطال كرة القدم.',
      en: 'BUILDING FOOTBALL CHAMPIONS.',
    },
```

### 3 قواعد مهمة جداً وأنت بتعدّل الكلام:
1. **اكتب الكلام جوه علامات التنصيص `'...'`** وما تمسحش علامات التنصيص.
2. **ما تمسحش الفاصلة `,`** اللي في نهاية السطر.
3. لو كتبت جوه النص الإنجليزي حرف أبوستروف زي `Player's`، استخدم علامات تنصيص مزدوجة `"..."` بدل الفردية `'...'` عشان الكود ما يتلخبطش:
   ```ts
   en: "Player's Full Name",
   ```

---

## ج. إدارة الصور (إضافة، استبدال، حذف، وربط)

### 1. فين تحط الصور الجديدة؟
حط كل صورة في المجلد المناسب لها جوه `public/images/`:
- لوجو الأكاديمية → `public/images/logo/`
- صورة مدرب → `public/images/coaches/`
- صورة لاعب → `public/images/players/`
- صورة فريق جماعية → `public/images/teams/`
- صورة تدريب أو مباراة أو احتفال → `public/images/gallery/`
- صورة برنامج تدريبي → `public/images/programs/`
- صورة لقسم عن الأكاديمية → `public/images/about/`
- لقطة شاشة رأي ولي أمر → `public/images/reviews/`

### 2. قواعد تسمية ملفات الصور (مهم جداً!)
- سمِّي الصور **بالإنجليزي فقط** وبأحرف صغيرة وأرقام وشرطة `-`.
- **تجنّب المسافات** والأسماء العربي في أسماء الملفات.
- **أمثلة ممتازة:** `player-ahmed-10.jpg` ، `coach-kareem.jpeg` ، `team-2026.png`
- **أمثلة غلط (ممكن تكسر الصورة):** `صورة اللاعب.jpg` ، `my photo (1).jpg`
- الصيغ المدعومة والممتازة: `.jpg` أو `.jpeg` أو `.png` أو `.webp`.

### 3. إزاي تستبدل صورة موجودة؟
عندك طريقتين:
- **الطريقة السهلة (من غير تعديل كود):** لو عايز تغيّر صورة المدرب الأول مثلاً، احذف `public/images/coaches/coach-1.jpeg` وحط الصورة الجديدة مكانها بنفس الاسم والامتداد بالضبط (`coach-1.jpeg`).
- **الطريقة التانية:** حط الصورة الجديدة باسم جديد مثلاً `public/images/coaches/coach-ali.jpg` وبعدها عدّل السطر بتاعها في `src/data/siteContent.ts` لـ:
  ```ts
  imageUrl: '/images/coaches/coach-ali.jpg',
  ```

### 4. إزاي تحذف صورة نهائياً؟
1. الأول: احذف الكتلة الخاصة بالصورة (أو غيّر مسارها) من ملف `src/data/siteContent.ts`.
2. التاني: امسح ملف الصورة نفسه من مجلد `public/images/...`.

### 5. إزاي تربط الصورة بالمكان الصح من غير ما تتكسر؟
**القاعدة:** لما تكتب مسار الصورة في `src/data/siteContent.ts`، **ابدأ دايماً بـ `/images/` وما تكتبش كلمة `public`**.
- الملف على جهازك: `public/images/players/player-2-jersey-7.jpeg`
- المسار جوه الكود: `'/images/players/player-2-jersey-7.jpeg'` ✅
- غلط تكتب: `'public/images/players/...'` ❌

### 6. لو عايز تغيّر اللوجو وأيقونة المتصفح (Favicon)
1. حط اللوجو الجديد في `public/images/logo/academy-logo.png` (أو باسم جديد).
2. لو غيرت الاسم، عدّل المسار في 3 أماكن:
   - في `src/data/siteContent.ts` جوه `general.logoUrl`
   - في `src/data/siteContent.ts` جوه `homepage.heroLogoUrl`
   - في ملف `index.html` عند سطر `<link rel="icon" ... href="/images/logo/academy-logo.png" />`

---

## د. شرح تعديل كل قسم في الموقع (بأمثلة حقيقية)

كل الأمثلة دي من ملف **`src/data/siteContent.ts`** مباشرة:

### 1. الصفحة الرئيسية والهوية (`general` و `homepage`)
- تغيير اسم الأكاديمية والشعار والأرقام الإحصائية:
```ts
  general: {
    academyName: {
      ar: 'أكاديمية دريمز لكرة القدم',
      en: 'Dreams Academy Football Club',
    },
    shortName: {
      ar: 'أكاديمية دريمز',
      en: 'Dreams Academy',
    },
    establishedYear: '2023',
    logoUrl: '/images/logo/academy-logo.png',
    ...
  },
```
- تعديل الأرقام الإحصائية (`stats`): غيّر رقم `value` والنص في `label`:
```ts
      {
        id: 'stat-players',
        value: 250,
        prefix: '+',
        suffix: '',
        label: { ar: 'لاعب في صفوف الأكاديمية', en: 'ACTIVE ACADEMY PLAYERS' },
      },
```

### 2. قسم عن الأكاديمية (`about`)
تقدر تعدل المقدمة، الصورة الكبيرة، الرؤية، الرسالة، والأهداف، وكمان تقدر تخفي أي جزء منهم بإنك تخلي `true` تبقى `false` جوه `visibility`:
```ts
  about: {
    eyebrow: { ar: 'هوية الأكاديمية', en: 'Club Identity' },
    heading: { ar: 'عن أكاديمية دريمز', en: 'About Dreams Academy' },
    intro: { ar: '...', en: '...' },
    teamPhotoUrl: '/images/about/about-academy-team.jpeg',
    ...
    visibility: {
      showIntro: true,
      showTeamPhoto: true,
      showVision: true,
      showMission: true,
      showGoals: true,
    },
  },
```

### 3. المدربون (`coaches`)
كل مدرب له كتلة بيانات كاملة، عدّل اسمه ودوره ومسؤولياته وصورته:
```ts
    {
      id: 'coach-1',
      name: { ar: 'كابتن أحمد محمد', en: 'Coach Ahmed Mohamed' },
      role: { ar: 'المدير الفني للأكاديمية', en: 'Technical Director' },
      responsibilities: {
        ar: 'الإشراف على الوحدات التدريبية الميدانية وتطوير المهارات الفردية.',
        en: 'Supervising field training sessions and tactical development.',
      },
      bio: {
        ar: 'مدرب معتمد بخبرة في تدريب قطاعات الناشئين.',
        en: 'Certified youth football coach.',
      },
      imageUrl: '/images/coaches/coach-1.jpeg',
    },
```

### 4. اللاعبون (`players`)
لتعديل اسم لاعب أو مركزه أو رقم قميصه أو صورته:
```ts
    {
      id: 'player-2',
      name: { ar: 'يوسف كريم', en: 'Youssef Karim' },
      ageGroup: { ar: 'مواليد 2015', en: 'U-11 Squad' },
      position: { ar: 'جناح أيمن', en: 'Right Winger' },
      jerseyNumber: '7',
      imageUrl: '/images/players/player-2-jersey-7.jpeg',
    },
```
*(لو اللاعب بدون رقم قميص، سيبها فاضية كده `jerseyNumber: ''`)*.

### 5. صور الفريق الجماعية (`teamPhotos`)
تقدر تحدد نسبة عرض الصورة من `aspect` (`'wide'` عريضة، `'standard'` عادية، `'tall'` طولية):
```ts
    {
      id: 'team-1',
      caption: {
        ar: 'الصورة الجماعية الكاملة لفريق أكاديمية دريمز والجهاز الفني',
        en: 'Full Dreams Academy Squad with Coaching Staff',
      },
      aspect: 'wide',
      imageUrl: '/images/teams/team-full-squad.jpeg',
    },
```

### 6. معرض الأنشطة والصور (`activitiesGallery`)
كل صورة لها تصنيف (`category`) لازم يكون واحد من 5 اختيارات بالضبط:
`'training'` (تدريبات) | `'matches'` (مباريات) | `'tournaments'` (بطولات) | `'events'` (فعاليات) | `'celebrations'` (احتفالات).
```ts
    {
      id: 'act-1',
      title: { ar: 'تدريبات الميدان الجماعية', en: 'Group Field Training Session' },
      caption: {
        ar: 'تجمع اللاعبين والمدربين قبل انطلاق الوحدة التدريبية المسائية.',
        en: 'Players and coaches gathering before the evening training session.',
      },
      category: 'training',
      featured: true,
      imageUrl: '/images/gallery/training-group.jpeg',
    },
```

### 7. البرامج التدريبية (`trainingPrograms`)
```ts
    {
      id: 'prog-unified',
      name: { ar: 'المنظومة التدريبية الشاملة', en: 'Unified Academy Training System' },
      ageGroup: { ar: 'جميع المراحل السنية', en: 'All Age Groups' },
      schedule: { ar: 'حصص أسبوعية منتظمة ومباريات تطبيقية', en: 'Regular Weekly Sessions & Match Play' },
      description: { ar: 'وصف البرنامج...', en: 'Program description...' },
      imageUrl: '/images/programs/unified-program.jpeg',
    },
```

### 8. الإنجازات (`achievements`)
```ts
    {
      id: 'ach-1',
      year: '2023',
      title: { ar: 'تأسيس الأكاديمية وانطلاق المنهج التدريبي', en: 'Academy Founding & Training Standard' },
      description: { ar: 'وصف الإنجاز...', en: 'Milestone description...' },
    },
```

### 9. آراء أولياء الأمور — لقطات الشاشة (`parentsReviews`)
حط لقطات الشاشة الحقيقية جوه `public/images/reviews/` وأضفها جوه مصفوفة `parentsReviews`:
```ts
  parentsReviews: [
    {
      id: 'rev-1',
      imageUrl: '/images/reviews/review-1.jpeg',
      caption: {
        ar: 'رسالة ولي أمر الكابتن سيف بعد أول شهر تدريب',
        en: 'Feedback from Seif’s parent after the first month',
      },
    },
  ],
```

### 10. بيانات التواصل والواتساب والخريطة والسوشيال ميديا (`contact`)
```ts
  contact: {
    whatsappNumber: '201000000000', // رقم الواتساب بصيغة دولية بدون + (أرقام فقط)
    phoneNumbers: ['+20 100 000 0000', '+20 111 000 0000'],
    email: 'info@dreams-academy.example',
    address: {
      ar: 'شارع الاستاد الرياضي - مدينة نصر - القاهرة',
      en: 'Sports Stadium St, Nasr City, Cairo',
    },
    locationDescription: {
      ar: 'وصف مكان الملعب وأقرب علامة مميزة يظهر فوق الخريطة مباشرة...',
      en: 'Training pitch directions and landmark notes shown above the map...',
    },
    workingHours: {
      ar: 'يومياً من 4:00 عصراً حتى 10:00 مساءً',
      en: 'Daily from 4:00 PM to 10:00 PM',
    },
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=...',
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=...',
    socialLinks: {
      facebook: 'https://facebook.com/your-page',
      instagram: 'https://instagram.com/your-page',
      tiktok: 'https://tiktok.com/@your-page',
    },
  },
```

> **مهم للواتساب:** أي رسالة تسجيل لاعب جديد من الاستمارة بتتبعت أوتوماتيك للرقم المكتوب في `whatsappNumber`.

---

## هـ. إزاي تضيف عنصر جديد؟ (أمثلة جاهزة للنسخ واللصق)

الطريقة دايماً واحدة:
1. لو فيه صورة، حطها في مجلدها جوه `public/images/`.
2. افتح `src/data/siteContent.ts`، روح للمصفوفة المناسبة، انسخ آخر كتلة `{ ... },` وحطها تحتها، وغيّر الـ `id` (لازم يكون رقم فريد غير مكرر) والبيانات.

### مثال 1: إضافة لاعب جديد
حط صورته في `public/images/players/player-8.jpeg` وزوّد الكتلة دي جوه `players: [ ... ]`:
```ts
    {
      id: 'player-8',
      name: { ar: 'عمر خالد', en: 'Omar Khaled' },
      ageGroup: { ar: 'أكاديمية دريمز', en: 'Dreams Academy' },
      position: { ar: 'مهاجم', en: 'Striker' },
      jerseyNumber: '9',
      imageUrl: '/images/players/player-8.jpeg',
    },
```

### مثال 2: إضافة مدرب جديد
حط صورته في `public/images/coaches/coach-6.jpeg` وزوّد الكتلة دي جوه `coaches: [ ... ]`:
```ts
    {
      id: 'coach-6',
      name: { ar: 'كابتن كريم حسن', en: 'Coach Kareem Hassan' },
      role: { ar: 'مدرب حراس مرمى', en: 'Goalkeeper Coach' },
      responsibilities: {
        ar: 'تأهيل وتدريب حراس المرمى فنياً وبدنياً.',
        en: 'Technical and physical training for goalkeepers.',
      },
      bio: {
        ar: 'عضو الجهاز الفني بأكاديمية دريمز.',
        en: 'Member of Dreams Academy coaching staff.',
      },
      imageUrl: '/images/coaches/coach-6.jpeg',
    },
```

### مثال 3: إضافة صورة للمعرض (`activitiesGallery`)
حط الصورة في `public/images/gallery/trophy-day.jpeg` وأضفها جوه `activitiesGallery: [ ... ]`:
```ts
    {
      id: 'act-3',
      title: { ar: 'تكريم نجوم الشهر', en: 'Monthly Player Awards' },
      caption: {
        ar: 'لقطة من احتفال الأكاديمية بتكريم اللاعبين الملتزمين.',
        en: 'Celebrating dedicated academy players.',
      },
      category: 'celebrations',
      featured: false,
      imageUrl: '/images/gallery/trophy-day.jpeg',
    },
```

### مثال 4: إضافة برنامج تدريبي (`trainingPrograms`)
```ts
    {
      id: 'prog-2',
      name: { ar: 'برنامج الإعداد البدني والمهاري', en: 'Speed & Ball Mastery Program' },
      ageGroup: { ar: 'من 10 إلى 15 سنة', en: 'Ages 10–15' },
      schedule: { ar: 'السبت والاثنين والأربعاء', en: 'Sat, Mon & Wed' },
      description: {
        ar: 'تدريبات مركزة على السرعة والرشاقة والتحكم بالكرة تحت الضغط.',
        en: 'Focused drills on agility, speed, and close ball control under pressure.',
      },
      imageUrl: '/images/programs/unified-program.jpeg',
    },
```

### مثال 5: إضافة إنجاز جديد (`achievements`)
```ts
    {
      id: 'ach-4',
      year: '2025',
      title: { ar: 'المركز الأول في دورة الناشئين الودية', en: '1st Place — Youth Friendly Cup' },
      description: {
        ar: 'فوز فريق الأكاديمية بالبطولة الودية بمشاركة 8 أكاديميات.',
        en: 'Academy squad won the 8-team youth invitational tournament.',
      },
    },
```

---

## و. إزاي تحذف عنصر من غير ما تبوظ الموقع؟

1. افتح `src/data/siteContent.ts`.
2. حدد الكتلة من أول القوس `{` لحد القوس المقابل `},` وامسحها بالكامل.
3. تأكد إن باقي العناصر لسه جوه الأقواس المربعة `[` ... `]`.
4. لو مسحت **كل** العناصر في قسم (مثلاً `parentsReviews`), سيب الأقواس المربعة فاضية كده:
   ```ts
   parentsReviews: [],
   ```
   ما تمسحش السطر نفسه (`parentsReviews:`), امسح اللي جوه الأقواس بس!

---

## ز. تغيير الألوان والخطوط والتصميم

### 1. تغيير ألوان الهوية الرئيسية (الأخضر والكحلي)
افتح **`src/data/siteContent.ts`** وعدّل أكواد الألوان في `general.brandColors`:
```ts
    brandColors: {
      primaryGreen: '#39A949',   // اللون الأخضر الرئيسي للأزرار والعناوين
      secondaryNavy: '#152840',  // اللون الكحلي الأساسي
      steelAccent: '#A2B8C7',    // اللون الرمادي المزرق المساعد
    },
```
وكمان عشان يكون التغيير متطابق قبل تحميل الصفحة، افتح **`src/index.css`** وعدّل نفس الألوان في `:root`:
```css
  :root {
    --academy-green: #39A949;
    --academy-green-dark: #2D8A3B;
    --academy-navy: #152840;
    --academy-navy-deep: #0A1624;
    --academy-steel: #A2B8C7;
  }
```

### 2. تغيير الخطوط (Fonts)
- الخطوط الحالية هي `Cairo` للعناوين و `IBM Plex Sans Arabic` للنصوص.
- لتغيير الخط: عدّل رابط Google Fonts في **`index.html`**، وبعدها اكتب اسم الخط الجديد في **`src/index.css`** عند `html` و `h1, h2, h3, h4, .font-display`.

### 3. تغيير الخلفيات وشكل الأزرار
- لون الخلفية العام للوضع الفاتح والداكن موجود في **`index.html`** (وسم `<body>`) وفي **`src/components/PublicSite.tsx`** (`bg-white dark:bg-[#0A1624]`).
- الأزرار الرئيسية واخدة اللون `bg-[var(--academy-green)]`؛ يعني بمجرد ما تغيّر `--academy-green` كل أزرار الموقع هتتغيّر أوتوماتيك!

---

## ح. تشغيل الموقع ومعاينته على جهازك محلياً

تأكد الأول إن برنامج **Node.js** متثبّت على جهازك (يفضل نسخة 20 أو 22).

1. افتح الترمينال (Terminal أو CMD) جوه مجلد المشروع.
2. ثبت المكتبات (تُعمل أول مرة فقط):
   ```bash
   npm install
   ```
3. شغّل الموقع للمعاينة الفورية:
   ```bash
   npm run dev
   ```
4. افتح المتصفح على الرابط:
   `http://localhost:3000`
   أي تعديل تحفظه في `src/data/siteContent.ts` هيظهر فوراً في المتصفح!

---

## ط. نشر الموقع مجاناً على Netlify (والـ التحديثات بعدين)

بما إن الموقع بقى Static بالكامل، تقدر تنشره على **Netlify مجاناً تماماً** بطريقتين:

### المرحلة 1: تجهيز ملفات الموقع النهائية (`dist`)
في الترمينال جوه مجلد المشروع، شغّل أمر البناء:
```bash
npm run build
```
الأمر ده هيعمل مجلد جديد اسمه **`dist`** جوه المشروع. المجلد ده فيه الموقع جاهز بالكامل مع كل الصور والنصوص.

---

### الطريقة الأولى: الرفع السريع بالسحب والإفلات (Netlify Drop) — الأسهل
1. ادخل على موقع: **https://app.netlify.com/drop** (سجل دخول بحساب مجاني).
2. اسحب مجلد **`dist`** بالكامل من جهازك وارميه جوه المربع في الصفحة.
3. خلال 10 ثواني Netlify هيديك رابط موقعك المباشر (مثلاً `https://dreams-academy.netlify.app`) وتقدر تغير اسمه من `Site configuration → Change site name`.

#### إزاي تحدّث الموقع لاحقاً بعد أي تعديل؟
1. عدّل كلامك أو صورك على جهازك.
2. شغّل `npm run build` من تاني علشان يتحدث مجلد `dist`.
3. افتح موقعك في Netlify → ادخل على تبويب **Deploys** → اسحب مجلد **`dist`** الجديد وارميه في مربع التحديث (`Drag and drop your site output folder here`).

---

### الطريقة الثانية: الربط مع GitHub (تحديث تلقائي)
1. ارفع المشروع على حسابك في GitHub.
2. من لوحة Netlify اختار **Add new site → Import an existing project → GitHub**.
3. اختار المستودع بتاعك — وبفضل وجود ملف **`netlify.toml`**، Netlify هيظبط الإعدادات تلقائياً على:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. اضغط **Deploy site**. بعد كده أي تعديل ترفعه على GitHub هيحدّث الموقع أوتوماتيك!

---

## ي. حل المشاكل الشائعة (Troubleshooting)

1. **الصورة مش ظاهرة في الموقع (بيظهر مكانها أيقونة الكاميرا):**
   - اتأكد إن الصورة موجودة فعلاً جوه `public/images/...`.
   - اتأكد إن المسار في `siteContent.ts` مكتوب بنفس الحروف الكبيرة والصغيرة ونفس الامتداد (`.jpg` غير `.jpeg` غير `.png`)!
   - اتأكد إنك كتبت `/images/...` مش `public/images/...`.

2. **عدّلت الكلام أو الصور على جهازي بس التعديل مش ظاهر على Netlify:**
   - افتكر إنك بعد ما تعدل الملفات لازم تشغّل **`npm run build`** الأول عشان يتحدث مجلد `dist`، وبعدين ترفع مجلد `dist` الجديد على Netlify!

3. **ظهر خطأ أحمر أثناء `npm run build` أو في المتصفح:**
   - بنسبة 99% بيكون نسيت علامة تنصيص `'` أو قوس `}` أو فاصلة `,` وأنت بتعدل `src/data/siteContent.ts`.
   - راجع آخر سطر عدّلته وتأكد إن كل نص جوه `'...'` وكل عنصر مقفول بـ `},`.
   - تقدر تتأكد بسرعة من سلامة الملف بتشغيل الأمر ده قبل البناء:
     ```bash
     npm run lint
     ```

4. **قسم كامل اختفى أو طلع خطأ بعد مسح عناصر:**
   - اتأكد إنك سبت اسم القسم والأقواس الفاضية زي `achievements: [],` أو `parentsReviews: [],` وما مسحتش المفتاح نفسه.

5. **خريطة جوجل مش ظاهرة في قسم التواصل:**
   - اتأكد إن رابط `googleMapsEmbedUrl` هو رابط **التضمين (Embed)** اللي بيبدأ بـ `https://www.google.com/maps/embed?...` أو `https://maps.google.com/maps?...output=embed` (مش رابط المشاركة المختصر `maps.app.goo.gl`).
