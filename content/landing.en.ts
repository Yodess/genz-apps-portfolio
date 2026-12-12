// Genz landing texts, in English (simple English, written with Arabic-speaking readers in mind).
// Translated from landing.fr.ts: one brand, Genz, and three tools under one account (Brain, Connect, Media).

import { BRAIN_LEGAL_URL, BRAIN_LOGIN_URL } from '@/lib/brain'
import { SUITE_STATUS } from '@/lib/suite'
import { LANDING_IMAGES, LANDING_LANGUAGES, type LandingContent } from './landing.types'

// The app detects the language; ?lang=en makes it explicit (campaign parameters are added in the browser).
const LOGIN_URL = `${BRAIN_LOGIN_URL}?lang=en`

export const landingEn: LandingContent = {
  lang: 'en',
  dir: 'ltr',
  path: '/en',
  meta: {
    title: 'Genz · Brain, Connect, Media: learn, recommend, sell',
    description:
      "One account, three tools. Brain keeps what you learn. Connect counts every sale you bring and its commission. Media is the media buyer's workshop.",
    siteName: 'Genz',
    locale: 'en_US',
  },
  a11y: {
    skipToContent: 'Skip to content',
    homeLink: 'Genz, back to the top of the page',
    mainNav: 'Main navigation',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    languageNav: 'Language',
  },
  languages: LANDING_LANGUAGES,
  nav: {
    brand: 'Genz',
    links: [
      { label: 'Brain', href: '#brain' },
      { label: 'Connect', href: '#connect' },
      { label: 'Media', href: '#media' },
      { label: 'Get started', href: '#commencer' },
      { label: 'Blog', href: '/blog' },
    ],
    cta: { label: 'Sign in', href: LOGIN_URL },
  },
  hero: {
    id: 'accueil',
    eyebrow: 'One account · Brain · Connect · Media',
    titleLead: 'Learn, recommend, sell.',
    titleAccent: 'One account.',
    subtitle:
      "Genz brings three tools together. Brain keeps what you learn and links it to your projects. Connect gives you your own link and counts every sale you bring, with its commission. Media is the media buyer's workshop.",
    primaryCta: { label: 'Sign in · free', href: LOGIN_URL },
    secondaryCta: { label: 'See the three tools', href: '#concept' },
    reassurance: 'No bank card, no password: your email is enough. No stake, no entry fee.',
    checks: ['Nothing to install', 'One account, several roles', 'Your data stays yours', 'No money to stake'],
  },
  manifesto: {
    id: 'manifeste',
    lineOne: 'Everyone recommends.',
    lineTwo: 'Almost no one gets paid for it.',
    paragraph:
      'You send a link to a friend, you show a product in a story, you recommend a shop. The sale happens, and nothing comes back to you, because nobody counted. Genz counts: what you learn, what you help sell, what you are owed.',
  },
  badges: {
    available: 'Available',
    soon: 'Coming',
  },
  suite: {
    id: 'concept',
    eyebrow: 'The idea',
    title: 'Three tools, one account.',
    intro:
      'You sign in once, with your email. You turn on the roles that fit you: project owner, promoter, seller, media buyer. Each role opens its tool, and everything stays in the same account.',
    productsLabel: 'The three Genz tools',
    products: [
      {
        key: 'brain',
        name: 'Brain',
        tagline: 'Second brain',
        status: 'available',
        text: 'Videos, documents, ideas: factual notes linked to your projects, and agents that work on them.',
        points: ['To learn and to keep', 'Capture in one move', 'One brain per project'],
        cta: { label: 'See Brain', href: '#brain' },
      },
      {
        key: 'connect',
        name: 'Connect',
        tagline: 'Affiliate',
        status: SUITE_STATUS,
        text: 'You recommend a product with your own link. Every click, every sale and every commission is counted, with its state.',
        points: ['To recommend and get paid', 'A profile that sellers can find', 'Commissions followed one by one'],
        cta: { label: 'See Connect', href: '#connect' },
      },
      {
        key: 'media',
        name: 'Media',
        tagline: 'Media buying',
        status: SUITE_STATUS,
        text: 'The workshop of the person who sells with ads: one file per client, a questionnaire, a diagnosis before spending.',
        points: ['To manage your clients', 'Diagnosis by two agents, reviewed by you', 'Paid on commission if you want'],
        cta: { label: 'See Media', href: '#media' },
      },
    ],
  },
  modules: [
    {
      id: 'brain',
      key: 'brain',
      eyebrow: 'Brain',
      status: 'available',
      title: 'What you watch and read becomes notes linked to your projects.',
      text: 'Paste a link, drop a file, dictate an idea. The Analyst writes the key points, with no opinion, then what you can do with them for your projects. Your agents come next, with your instructions.',
      cta: { label: 'Open my brain', href: LOGIN_URL },
      flow: {
        label: 'The path of a capture',
        items: [
          { label: 'Capture', detail: 'a link, a file, a dictated idea', tone: 'neutral' },
          { label: 'Note', detail: 'the key points, checkable, no opinion', tone: 'neutral' },
          { label: 'Project', detail: 'ideas linked to what you are building', tone: 'neutral' },
          { label: 'Agents', detail: 'they review, criticise, summarise', tone: 'gain' },
        ],
        note: 'Your notes are Markdown files. They are yours, and you can download all of them.',
      },
      cardsLabel: 'What Brain does',
      cards: [
        { title: 'Video and social', text: 'YouTube, TikTok, Instagram, X: you paste the link, the note gets written.', status: 'available' },
        { title: 'Files and dictation', text: 'Audio, video, PDF, article, or two lines of an idea dictated from your phone.', status: 'available' },
        { title: 'Your own agents', text: 'A name, instructions in plain language, a moment. No code, no hidden setting.', status: 'available' },
      ],
      frame: {
        windowTitle: 'Brain · Genz',
        image: {
          ...LANDING_IMAGES.brain,
          alt: 'The Brain view of Genz: a graph with the vision in the centre, a project linked to its notes, and the Analyst, Critic and Radar agents, ready, at the top.',
        },
      },
    },
    {
      id: 'connect',
      key: 'connect',
      eyebrow: 'Connect',
      status: SUITE_STATUS,
      title: 'Every sale you bring is counted. So is every sale that slips away.',
      text: 'You fill in your profile, you choose a programme, you get your own link. After that nothing stays vague: every click, every order, every commission has a state, and a reason when it is cancelled. You pay nothing to take part: you can only lose what you have not earned yet.',
      cta: { label: 'Create my profile', href: LOGIN_URL },
      flow: {
        label: 'The path of a commission',
        items: [
          { label: 'Click', detail: 'someone opens your link', tone: 'neutral' },
          { label: 'Order', detail: 'the sale is credited to you', tone: 'neutral' },
          { label: 'Pending', detail: 'the seller has not validated it yet', tone: 'neutral' },
          { label: 'Validated', detail: 'the commission is owed to you', tone: 'gain' },
          { label: 'Paid', detail: 'the seller has paid you', tone: 'gain' },
          { label: 'Cancelled', detail: 'order refused or returned, with the reason', tone: 'loss' },
        ],
        note: 'Here, losing means one precise thing: a commission that does not reach the end. You see which one, and why.',
      },
      cardsLabel: 'What Connect does',
      cards: [
        {
          title: 'Your profile in the directory',
          text: 'A short pitch, your specialities, your area. Sellers who open a programme search the directory and invite you.',
          status: SUITE_STATUS,
        },
        {
          title: 'The programme catalogue',
          text: 'Each programme shows its commission before you join: a percentage or a fixed amount per sale.',
          status: SUITE_STATUS,
        },
        {
          title: 'Your link, your numbers',
          text: 'Clicks, sales, commissions pending, validated, paid. The numbers are the ones that were measured, never an estimate.',
          status: SUITE_STATUS,
        },
        {
          title: 'Who pays whom',
          text: 'The seller pays you directly, then marks the commission as paid. Genz never holds your money: it keeps the count, visible to both sides.',
          status: SUITE_STATUS,
        },
        {
          title: 'Do you have a product to sell?',
          text: 'Create your programme, set the commission, plug in Shopify, WooCommerce or your own site. You only owe a commission on a sale you have validated.',
          status: SUITE_STATUS,
        },
        {
          title: 'What slipped away',
          text: 'From the click to the paid commission, the exact place where it stops: orders not validated, parcels refused, returns. Measured on your own sales, so you know what to change.',
          status: SUITE_STATUS,
        },
      ],
    },
    {
      id: 'media',
      key: 'media',
      eyebrow: 'Media',
      status: SUITE_STATUS,
      title: "The media buyer's workshop: understand a shop before spending on ads.",
      text: "One file per client. Your client answers a questionnaire from your public link, two AI agents write a diagnosis and its counter-analysis, then you review, correct and present. The numbers come from the client's answers, not from a market average.",
      cta: { label: 'Open my workshop', href: LOGIN_URL },
      flow: {
        label: 'The path of a client file',
        items: [
          { label: 'Questionnaire', detail: 'your client answers online', tone: 'neutral' },
          { label: 'Diagnosis', detail: 'a first agent analyses the business', tone: 'neutral' },
          { label: 'Counter-analysis', detail: 'a second agent looks for the weak points', tone: 'neutral' },
          { label: 'Review', detail: 'you correct and validate', tone: 'neutral' },
          { label: 'Presentation', detail: 'the report you present', tone: 'gain' },
        ],
        note: 'Paid on commission? Your files link to your Connect programmes: you see what each client brings you.',
      },
      cardsLabel: 'What Media does',
      cards: [
        { title: 'Client files', text: 'Each client has a file: their answers, their diagnosis, your exchanges.', status: SUITE_STATUS },
        { title: 'Planner and tasks', text: 'Your meetings and what is left to do, client by client.', status: SUITE_STATUS },
        { title: 'Memory', text: 'The diagnoses you validated stay available, so you never start from zero.', status: SUITE_STATUS },
      ],
    },
  ],
  start: {
    id: 'commencer',
    eyebrow: 'Get started',
    status: SUITE_STATUS,
    title: 'Three moves, and you are in.',
    intro: 'No long form, no password to remember.',
    steps: [
      { title: 'You sign in', text: 'Your email, a sign-in link, and your account is open.', who: 'one minute' },
      {
        title: 'You choose your roles',
        text: 'Project owner and promoter are active right away. Seller and media buyer are validated by hand.',
        who: 'you can add more later',
      },
      {
        title: 'You fill in your profile',
        text: 'A short pitch, your specialities, your area: this is what sellers see in the Connect directory.',
        who: 'you can change it any time',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: 'Straight questions',
    privacy: [
      {
        title: 'Your files are yours',
        text: 'Your brain is a folder of Markdown files, isolated from other accounts. A button in Settings downloads all of it (.zip), readable in Obsidian.',
      },
      {
        title: 'Nothing is sold',
        text: 'Your content is used for your notes and your agents. Not to train a model, not for third parties.',
      },
      {
        title: 'No stake',
        text: 'You never pay to take part in a programme. No bet, no prize draw, no paid level: a commission is the price of a sale you brought.',
      },
    ],
    questions: [
      {
        question: 'What exactly is Genz?',
        answer:
          'One application and one account, with three tools. Brain to learn and keep. Connect to recommend products and follow your commissions. Media for the work of the media buyer.',
      },
      {
        question: 'I have nothing to sell. What do I do on Connect?',
        answer:
          'You turn on the promoter role and fill in your profile. When a seller opens a programme, they find you in the directory and invite you. You can also ask to join a programme from the catalogue.',
      },
      {
        question: 'Can I lose money?',
        answer:
          'You stake nothing and you pay nothing to take part. What you can lose is an expected commission: an order that is refused or returned cancels it, and Connect shows you which one and why. If you run ads at your own cost, that budget stays your risk.',
      },
      {
        question: 'Who pays me, and when?',
        answer:
          'The seller. They validate the sale, pay you directly, then mark the commission as paid. Genz does not hold your money: it keeps the count, which you and the seller both see.',
      },
      {
        question: 'What if the seller does not pay?',
        answer:
          'Genz does not pay in their place. You see what is validated and not yet paid, you can report the programme, and a seller who does not pay their promoters can be suspended.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'Signing in, using the Discovery plan of Brain and being a promoter on Connect cost nothing. Prices for paid plans will be shown when online payment is in place.',
      },
      {
        question: 'How do I declare my commissions?',
        answer:
          'In Algeria, the auto-entrepreneur status covers digital marketing. The exact tax treatment of a commission depends on your situation: check it with an accountant before your first payments.',
      },
      {
        question: 'Which languages?',
        answer: 'Brain: interface and notes in French, English or Arabic. Connect and Media: in French for now.',
      },
    ],
  },
  finalCta: {
    id: 'a-toi-de-jouer',
    word: 'Your move.',
    text: 'Free, no card, no stake. Your email is enough.',
    primary: { label: 'Sign in', href: LOGIN_URL },
    secondary: { label: 'See the three tools again', href: '#concept' },
  },
  footer: {
    tagline: 'Genz · Brain, Connect, Media · a Genz-apps product, Algeria',
    navLabel: 'Footer links',
    links: [
      { label: 'Legal notice and privacy', href: BRAIN_LEGAL_URL, external: true },
      { label: 'Blog', href: '/blog' },
      { label: 'Instagram @genz.imp.act', href: 'https://www.instagram.com/genz.imp.act', external: true },
      { label: 'Custom services', href: '/services' },
    ],
    consentReset: 'Pixels: change my choice',
  },
  consent: {
    label: 'Consent to advertising pixels',
    text: 'With your consent, advertising pixels (Meta, TikTok) measure our campaigns. Nothing is loaded if you decline.',
    more: { label: 'Learn more', href: `${BRAIN_LEGAL_URL}#confidentialite` },
    accept: 'Accept',
    refuse: 'Decline',
  },
  stickyCta: { label: 'Sign in', href: LOGIN_URL },
}
