// نصوص صفحة Genz الرئيسية بالعربية. مترجمة من landing.fr.ts:
// علامة واحدة، Genz، وثلاث أدوات بحساب واحد (Brain، Connect، Media).

import { BRAIN_LEGAL_URL, BRAIN_LOGIN_URL } from '@/lib/brain'
import { SUITE_STATUS } from '@/lib/suite'
import { LANDING_IMAGES, LANDING_LANGUAGES, type LandingContent } from './landing.types'

const LOGIN_URL = `${BRAIN_LOGIN_URL}?lang=ar`

export const landingAr: LandingContent = {
  lang: 'ar',
  dir: 'rtl',
  path: '/ar',
  meta: {
    title: 'Genz · Brain، Connect، Media: تعلّم، أوصِ، وبِع',
    description:
      'حساب واحد، ثلاث أدوات. Brain يحفظ ما تتعلمه. Connect يحسب كل بيع تجلبه وعمولته. Media ورشة الميديا باير.',
    siteName: 'Genz',
    locale: 'ar_AR',
  },
  a11y: {
    skipToContent: 'انتقل إلى المحتوى',
    homeLink: 'Genz، العودة إلى أعلى الصفحة',
    mainNav: 'التنقل الرئيسي',
    openMenu: 'افتح القائمة',
    closeMenu: 'أغلق القائمة',
    languageNav: 'اللغة',
  },
  languages: LANDING_LANGUAGES,
  nav: {
    brand: 'Genz',
    links: [
      { label: 'Brain', href: '#brain' },
      { label: 'Connect', href: '#connect' },
      { label: 'Media', href: '#media' },
      { label: 'ابدأ', href: '#commencer' },
      { label: 'المدونة', href: '/blog' },
    ],
    cta: { label: 'دخول', href: LOGIN_URL },
  },
  hero: {
    id: 'accueil',
    eyebrow: 'حساب واحد · Brain · Connect · Media',
    titleLead: 'تعلّم، أوصِ، وبِع.',
    titleAccent: 'بحساب واحد.',
    subtitle:
      'Genz يجمع ثلاث أدوات. Brain يحفظ ما تتعلمه ويربطه بمشاريعك. Connect يعطيك رابطًا خاصًا بك ويحسب كل بيع تجلبه مع عمولته. Media ورشة الميديا باير.',
    primaryCta: { label: 'دخول · مجانًا', href: LOGIN_URL },
    secondaryCta: { label: 'شاهد الأدوات الثلاث', href: '#concept' },
    reassurance: 'بلا بطاقة بنكية ولا كلمة سر: بريدك الإلكتروني يكفي. لا رهان ولا رسوم دخول.',
    checks: ['لا تثبيت', 'حساب واحد، أدوار عدة', 'بياناتك تبقى لك', 'لا مال تراهن به'],
  },
  manifesto: {
    id: 'manifeste',
    lineOne: 'الجميع يوصي.',
    lineTwo: 'وقلّما يُدفع لأحد مقابل ذلك.',
    paragraph:
      'ترسل رابطًا إلى صديق، تعرض منتجًا في ستوري، تنصح بمتجر. يتم البيع ولا يعود إليك شيء، لأن أحدًا لم يحسب. Genz يحسب: ما تتعلمه، ما تساعد على بيعه، وما هو مستحق لك.',
  },
  badges: {
    available: 'متاح',
    soon: 'في الطريق',
  },
  suite: {
    id: 'concept',
    eyebrow: 'الفكرة',
    title: 'ثلاث أدوات، حساب واحد.',
    intro:
      'تدخل مرة واحدة ببريدك الإلكتروني. تفعّل الأدوار التي تناسبك: صاحب مشروع، مسوّق، بائع، ميديا باير. كل دور يفتح أداته، وكل شيء يبقى في الحساب نفسه.',
    productsLabel: 'أدوات Genz الثلاث',
    products: [
      {
        key: 'brain',
        name: 'Brain',
        tagline: 'دماغ ثانٍ',
        status: 'available',
        text: 'فيديوهات، مستندات، أفكار: ملاحظات واقعية مرتبطة بمشاريعك، ووكلاء يعملون عليها.',
        points: ['لتتعلم وتحتفظ', 'التقاط بحركة واحدة', 'دماغ لكل مشروع'],
        cta: { label: 'شاهد Brain', href: '#brain' },
      },
      {
        key: 'connect',
        name: 'Connect',
        tagline: 'التسويق بالعمولة',
        status: SUITE_STATUS,
        text: 'توصي بمنتج عبر رابط خاص بك. كل نقرة وكل بيع وكل عمولة تُحسب، مع حالتها.',
        points: ['لتوصي ويُدفع لك', 'بطاقة يجدها البائعون', 'عمولات تُتابع واحدة واحدة'],
        cta: { label: 'شاهد Connect', href: '#connect' },
      },
      {
        key: 'media',
        name: 'Media',
        tagline: 'ميديا باينغ',
        status: SUITE_STATUS,
        text: 'ورشة من يبيع بالإعلانات: ملف لكل عميل، استبيان، وتشخيص قبل الإنفاق.',
        points: ['لتدير عملاءك', 'تشخيص من وكيلين، تراجعه أنت', 'بالعمولة إن شئت'],
        cta: { label: 'شاهد Media', href: '#media' },
      },
    ],
  },
  modules: [
    {
      id: 'brain',
      key: 'brain',
      eyebrow: 'Brain',
      status: 'available',
      title: 'ما تشاهده وتقرؤه يصير ملاحظات مرتبطة بمشاريعك.',
      text: 'الصق رابطًا، ضع ملفًا، أملِ فكرة. المحلل يكتب النقاط الأساسية بلا رأي، ثم ما يمكنك فعله بها لمشاريعك. بعدها يمر وكلاؤك بتعليماتك.',
      cta: { label: 'افتح دماغي', href: LOGIN_URL },
      flow: {
        label: 'مسار الالتقاط',
        items: [
          { label: 'التقاط', detail: 'رابط، ملف، أو فكرة تمليها', tone: 'neutral' },
          { label: 'ملاحظة', detail: 'النقاط الأساسية، قابلة للتحقق، بلا رأي', tone: 'neutral' },
          { label: 'مشروع', detail: 'الأفكار مرتبطة بما تبنيه', tone: 'neutral' },
          { label: 'وكلاء', detail: 'يراجعون وينتقدون ويلخّصون', tone: 'gain' },
        ],
        note: 'ملاحظاتك ملفات Markdown، ملك لك، وتنزّلها كاملة متى شئت.',
      },
      cardsLabel: 'ما يفعله Brain',
      cards: [
        { title: 'الفيديو والشبكات', text: 'يوتيوب، تيك توك، إنستغرام، X: تلصق الرابط فتُكتب الملاحظة.', status: 'available' },
        { title: 'الملفات والإملاء', text: 'صوت، فيديو، PDF، مقال، أو سطران من فكرة تمليهما من الهاتف.', status: 'available' },
        { title: 'وكلاء خاصون بك', text: 'اسم، تعليمات بلغة عادية، وموعد. بلا برمجة ولا إعداد مخفي.', status: 'available' },
      ],
      frame: {
        windowTitle: 'الدماغ · Genz',
        image: {
          ...LANDING_IMAGES.brain,
          alt: 'واجهة الدماغ في Genz: مخطط تتوسطه الرؤية، ومشروع مرتبط بملاحظاته، والوكلاء المحلل والناقد والرادار جاهزون في الأعلى.',
        },
      },
    },
    {
      id: 'connect',
      key: 'connect',
      eyebrow: 'Connect',
      status: SUITE_STATUS,
      title: 'كل بيع تجلبه يُحسب. وكل بيع يفلت منك يُحسب أيضًا.',
      text: 'تملأ بطاقتك، تختار برنامجًا، وتحصل على رابط خاص بك. بعدها لا شيء يبقى غامضًا: لكل نقرة وكل طلبية وكل عمولة حالة، وسبب إن أُلغيت. لا تدفع شيئًا لتشارك: لا تخسر إلا ما لم تكسبه بعد.',
      cta: { label: 'أنشئ بطاقتي', href: LOGIN_URL },
      flow: {
        label: 'مسار العمولة',
        items: [
          { label: 'نقرة', detail: 'أحدهم يفتح رابطك', tone: 'neutral' },
          { label: 'طلبية', detail: 'البيع يُنسب إليك', tone: 'neutral' },
          { label: 'قيد الانتظار', detail: 'البائع لم يؤكدها بعد', tone: 'neutral' },
          { label: 'مؤكدة', detail: 'العمولة مستحقة لك', tone: 'gain' },
          { label: 'مدفوعة', detail: 'البائع دفعها لك', tone: 'gain' },
          { label: 'ملغاة', detail: 'طلبية مرفوضة أو مرتجعة، مع السبب', tone: 'loss' },
        ],
        note: 'الخسارة هنا لها معنى واحد دقيق: عمولة لم تصل إلى نهايتها. ترى أيّها، ولماذا.',
      },
      cardsLabel: 'ما يفعله Connect',
      cards: [
        {
          title: 'بطاقتك في الدليل',
          text: 'جملة تعريف، تخصصاتك، منطقتك. البائعون الذين يفتحون برنامجًا يبحثون في الدليل ويدعونك.',
          status: SUITE_STATUS,
        },
        {
          title: 'قائمة البرامج',
          text: 'كل برنامج يعرض عمولته قبل أن تنضم إليه: نسبة مئوية أو مبلغ ثابت عن كل بيع.',
          status: SUITE_STATUS,
        },
        {
          title: 'رابطك وأرقامك',
          text: 'نقرات، مبيعات، عمولات قيد الانتظار ومؤكدة ومدفوعة. الأرقام هي ما قيس فعلًا، لا تقدير.',
          status: SUITE_STATUS,
        },
        {
          title: 'من يدفع لمن',
          text: 'البائع يدفع لك مباشرة ثم يعلّم العمولة مدفوعة. Genz لا يحتفظ بمالك أبدًا: يمسك الحساب، ظاهرًا للطرفين.',
          status: SUITE_STATUS,
        },
        {
          title: 'عندك منتج تبيعه؟',
          text: 'أنشئ برنامجك، حدّد العمولة، واربط Shopify أو WooCommerce أو موقعك. لا تستحق عليك عمولة إلا عن بيع أكّدته.',
          status: SUITE_STATUS,
        },
        {
          title: 'ما أفلت منك',
          text: 'من النقرة إلى العمولة المدفوعة، المكان الدقيق الذي يتوقف فيه المسار: طلبيات لم تؤكَّد، طرود مرفوضة، مرتجعات. يُقاس على مبيعاتك أنت، لتعرف ما تغيّره.',
          status: SUITE_STATUS,
        },
      ],
    },
    {
      id: 'media',
      key: 'media',
      eyebrow: 'Media',
      status: SUITE_STATUS,
      title: 'ورشة الميديا باير: افهم المتجر قبل الإنفاق على الإعلانات.',
      text: 'ملف لكل عميل. عميلك يجيب عن استبيان عبر رابطك العام، ووكيلان بالذكاء الاصطناعي يكتبان تشخيصًا وتحليلًا مضادًا له، ثم تراجع وتصحّح وتعرض. الأرقام تأتي من إجابات العميل، لا من متوسط السوق.',
      cta: { label: 'افتح ورشتي', href: LOGIN_URL },
      flow: {
        label: 'مسار الملف',
        items: [
          { label: 'استبيان', detail: 'عميلك يجيب على الإنترنت', tone: 'neutral' },
          { label: 'تشخيص', detail: 'وكيل أول يحلل النشاط', tone: 'neutral' },
          { label: 'تحليل مضاد', detail: 'وكيل ثانٍ يبحث عن الثغرات', tone: 'neutral' },
          { label: 'مراجعة', detail: 'تصحّح وتعتمد', tone: 'neutral' },
          { label: 'عرض', detail: 'التقرير الذي تقدّمه', tone: 'gain' },
        ],
        note: 'تعمل بالعمولة؟ ملفاتك ترتبط ببرامجك في Connect: ترى ما يجلبه لك كل عميل.',
      },
      cardsLabel: 'ما يفعله Media',
      cards: [
        { title: 'ملفات العملاء', text: 'لكل عميل ملفه: إجاباته، تشخيصه، ومراسلاتكما.', status: SUITE_STATUS },
        { title: 'المواعيد والمهام', text: 'مواعيدك وما بقي عليك فعله، عميلًا عميلًا.', status: SUITE_STATUS },
        { title: 'الذاكرة', text: 'التشخيصات التي اعتمدتها تبقى في متناولك، فلا تبدأ من الصفر.', status: SUITE_STATUS },
      ],
    },
  ],
  start: {
    id: 'commencer',
    eyebrow: 'ابدأ',
    status: SUITE_STATUS,
    title: 'ثلاث حركات، وأنت في الداخل.',
    intro: 'لا استمارة طويلة، ولا كلمة سر تحفظها.',
    steps: [
      { title: 'تدخل', text: 'بريدك الإلكتروني، رابط دخول، وحسابك مفتوح.', who: 'دقيقة واحدة' },
      {
        title: 'تختار أدوارك',
        text: 'صاحب مشروع ومسوّق يُفعَّلان فورًا. بائع وميديا باير يُعتمدان يدويًا.',
        who: 'تضيف غيرها لاحقًا',
      },
      {
        title: 'تملأ بطاقتك',
        text: 'جملة تعريف، تخصصاتك، منطقتك: هذا ما يراه البائعون في دليل Connect.',
        who: 'تعدّلها متى شئت',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: 'أسئلة صريحة',
    privacy: [
      {
        title: 'ملفاتك لك',
        text: 'دماغك مجلد ملفات Markdown، معزول عن الحسابات الأخرى. زر في الإعدادات ينزّله كاملًا (.zip)، ويُقرأ في Obsidian.',
      },
      {
        title: 'لا شيء يُباع',
        text: 'محتواك يخدم ملاحظاتك ووكلاءك. لا لتدريب نموذج، ولا لأطراف ثالثة.',
      },
      {
        title: 'لا رهان',
        text: 'لا تدفع أبدًا لتشارك في برنامج. لا مراهنة، لا قرعة، لا مستوى مدفوع: العمولة ثمن بيع جلبته.',
      },
    ],
    questions: [
      {
        question: 'ما هو Genz بالضبط؟',
        answer:
          'تطبيق واحد وحساب واحد، بثلاث أدوات. Brain لتتعلم وتحتفظ. Connect لتوصي بالمنتجات وتتابع عمولاتك. Media لعمل الميديا باير.',
      },
      {
        question: 'ليس عندي ما أبيعه. ماذا أفعل في Connect؟',
        answer:
          'تفعّل دور المسوّق وتملأ بطاقتك. حين يفتح بائع برنامجًا يجدك في الدليل ويدعوك. ويمكنك أيضًا أن تطلب الانضمام إلى برنامج من القائمة.',
      },
      {
        question: 'هل يمكن أن أخسر مالًا؟',
        answer:
          'لا تراهن بشيء ولا تدفع شيئًا لتشارك. ما قد تخسره هو عمولة منتظرة: الطلبية المرفوضة أو المرتجعة تلغيها، وConnect يريك أيّها ولماذا. وإن أعلنت على نفقتك، فتلك الميزانية تبقى على مسؤوليتك.',
      },
      {
        question: 'من يدفع لي، ومتى؟',
        answer:
          'البائع. يؤكد البيع، يدفع لك مباشرة، ثم يعلّم العمولة مدفوعة. Genz لا يحتفظ بمالك: يمسك الحساب الذي تراه أنت والبائع معًا.',
      },
      {
        question: 'وإن لم يدفع البائع؟',
        answer:
          'Genz لا يدفع مكانه. ترى ما هو مؤكد ولم يُدفع بعد، ويمكنك التبليغ عن البرنامج، والبائع الذي لا يدفع لمسوّقيه قد يُوقَف حسابه.',
      },
      {
        question: 'كم يكلّف؟',
        answer:
          'الدخول، واستعمال عرض الاكتشاف في Brain، والعمل مسوّقًا في Connect: كلها مجانية. أسعار العروض المدفوعة ستُعرض حين يصير الدفع الإلكتروني جاهزًا.',
      },
      {
        question: 'كيف أصرّح بعمولاتي؟',
        answer:
          'في الجزائر، صفة المقاول الذاتي تشمل التسويق الرقمي. المعاملة الجبائية الدقيقة للعمولة تتوقف على وضعك: راجعها مع محاسب قبل أول تحصيل.',
      },
      {
        question: 'ما اللغات؟',
        answer: 'Brain: الواجهة والملاحظات بالفرنسية أو الإنجليزية أو العربية. Connect وMedia: بالفرنسية حاليًا.',
      },
    ],
  },
  finalCta: {
    id: 'a-toi-de-jouer',
    word: 'الدور عليك.',
    text: 'مجانًا، بلا بطاقة، بلا رهان. بريدك الإلكتروني يكفي.',
    primary: { label: 'دخول', href: LOGIN_URL },
    secondary: { label: 'راجع الأدوات الثلاث', href: '#concept' },
  },
  footer: {
    tagline: 'Genz · Brain، Connect، Media · منتج من Genz-apps، الجزائر',
    navLabel: 'روابط تذييل الصفحة',
    links: [
      { label: 'الإشعار القانوني والخصوصية', href: BRAIN_LEGAL_URL, external: true },
      { label: 'المدونة', href: '/blog' },
      { label: 'إنستغرام @genz.imp.act', href: 'https://www.instagram.com/genz.imp.act', external: true },
      { label: 'خدمات حسب الطلب', href: '/services' },
    ],
    consentReset: 'البكسلات: تغيير اختياري',
  },
  consent: {
    label: 'الموافقة على البكسلات الإعلانية',
    text: 'بموافقتك، تقيس بكسلات إعلانية (Meta وTikTok) حملاتنا. لا يُحمَّل شيء إن رفضت.',
    more: { label: 'اعرف المزيد', href: `${BRAIN_LEGAL_URL}#confidentialite` },
    accept: 'أقبل',
    refuse: 'أرفض',
  },
  stickyCta: { label: 'دخول', href: LOGIN_URL },
}
