// Genz-brain landing texts, in English (simple English, written with Arabic-speaking readers in mind).
// Translated from landing.fr.ts; terms aligned with the app (Analyst, Critic, Morning review).

import { BRAIN_LEGAL_URL, BRAIN_LOGIN_URL } from '@/lib/brain'
import { LANDING_IMAGES, LANDING_LANGUAGES, type LandingContent } from './landing.types'

// The app detects the language; ?lang=en makes it explicit (campaign parameters are added in the browser).
const LOGIN_URL = `${BRAIN_LOGIN_URL}?lang=en`

export const landingEn: LandingContent = {
  lang: 'en',
  dir: 'ltr',
  path: '/en',
  meta: {
    title: "Genz-brain — Your business brain. And your clients' too.",
    description:
      'Videos, documents, ideas: Genz-brain transcribes them, writes factual notes linked to your projects, and your agents work on them. One brain per project, one brain per client.',
    siteName: 'Genz-brain',
    locale: 'en_US',
  },
  a11y: {
    skipToContent: 'Skip to content',
    homeLink: 'Genz-brain, back to the top of the page',
    mainNav: 'Main navigation',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    languageNav: 'Language',
  },
  languages: LANDING_LANGUAGES,
  nav: {
    brand: 'Genz-brain',
    links: [
      { label: 'How it works', href: '#comment' },
      { label: 'Who it is for', href: '#pour-qui' },
      { label: 'Products', href: '#produits' },
      { label: 'Pricing', href: '#tarifs' },
      { label: 'Blog', href: '/blog' },
    ],
    cta: { label: 'Open my brain', href: LOGIN_URL },
  },
  hero: {
    id: 'accueil',
    eyebrow: 'Second brain · agents · one brain per client',
    titleLead: 'Your business brain.',
    titleAccent: "And your clients' too.",
    subtitle:
      'Videos, documents, ideas: Genz-brain transcribes them, writes factual notes linked to your projects, and your agents work on them. One brain per project, one brain per client.',
    primaryCta: { label: 'Open my brain · free', href: LOGIN_URL },
    secondaryCta: { label: 'See how it works', href: '#comment' },
    reassurance: 'No credit card. Sign in by e-mail. Your notes are Markdown files, and they are yours.',
    checks: ['Nothing to install', 'French, English, Arabic', 'Your data stays yours', 'On PC and phone'],
  },
  manifesto: {
    id: 'manifeste',
    lineOne: 'Everyone wants to orchestrate.',
    lineTwo: 'Nobody has time to organize.',
    paragraph:
      'You watch hours of videos, you read docs, you promise automations to your clients. And it all ends up in open tabs, screenshots and notes you never read again. Genz-brain takes what you consume and puts it where it is useful: in your projects.',
  },
  badges: {
    available: 'Available',
    soon: 'On the way',
  },
  howItWorks: {
    id: 'comment',
    eyebrow: 'How it works',
    title: 'You capture. The Analyst writes. Your projects and your agents do the rest.',
    intro: 'Three steps. The first takes you ten seconds, the second takes you nothing, the third is the one that counts.',
    steps: [
      {
        title: 'Capture in one move',
        text: 'A YouTube, TikTok, Instagram or X link, an audio or video file, a PDF, an article, two lines of an idea, dictated. From your PC, or by sharing from your phone.',
        who: 'you · 10 seconds',
        windowTitle: 'Capture · Genz-brain',
        image: {
          ...LANDING_IMAGES.capture,
          alt: 'Genz-brain capture form: a “Link or idea” field to paste a link or write an idea, with a dictation button, the project to link to, an optional remark, the Capture button and an area to drop a video, audio, PDF or Word file.',
        },
      },
      {
        title: 'The Analyst writes the note',
        text: 'The key points: what the content says, with the numbers and the names, no opinion. Then “What you can do”: ranked ideas, including the ones that serve your projects, named.',
        who: 'the agent · a few seconds',
        windowTitle: 'Note · Genz-brain',
        image: {
          ...LANDING_IMAGES.note,
          alt: 'Note written by Genz-brain from a TED talk by Julian Treasure: the title “The seven sins and the pillars of speech”, a list of key points, then the “What you can do” section with ideas linked to the Genz-brain project.',
        },
      },
      {
        title: 'You decide, your agents follow',
        text: 'Like an idea? Create the project and write its vision: the next notes link to it by themselves. Your agents run after the Analyst, with your instructions, on the projects you give them.',
        who: 'you · whenever you want',
        windowTitle: 'Brain · Genz-brain',
        image: {
          ...LANDING_IMAGES.brain,
          alt: 'The Brain view of Genz-brain: a graph with the vision in the centre, the Genz-brain project linked to its notes, and the Analyst, Critic and Radar agents, ready, at the top.',
        },
      },
    ],
  },
  pillarCapture: {
    id: 'capture',
    eyebrow: 'Pillar 1',
    status: 'available',
    title: 'Not another summary: what the content says, then what you can do with it.',
    text: 'A ten-minute talk becomes, in a few seconds, checkable key points and ranked ideas for your projects. The transcript stays folded, within reach. You never listen twice.',
    cards: [
      { title: 'Video and social media', text: 'YouTube, TikTok, Instagram, X: paste the link', status: 'available' },
      { title: 'Files', text: 'audio, video, PDF, article', status: 'available' },
      { title: 'Dictation', text: 'two lines of an idea from your phone', status: 'available' },
    ],
    note: {
      label: 'Excerpt from a real note written by Genz-brain from a TED talk',
      windowTitle: 'Note · Genz-brain',
      meta: 'TED · 9:58 · note in 14 s',
      chips: ['project Genz-brain', 'public speaking', 'voice'],
      title: 'The seven sins and the pillars of speech',
      keysHeading: 'Key points',
      keys: [
        'The human voice is the most powerful instrument, able to start a war or say “I love you”, yet many people are not listened to when they speak.',
        'The first of the seven sins of speaking is gossip, speaking ill of someone who is absent, which often comes back on the gossiper.',
        'The four pillars of effective speaking spell the word “HAIL”: honesty, authenticity, integrity and love.',
      ],
      ideasHeading: 'What you can do',
      ideas: [
        {
          text: "Use the four HAIL pillars as criteria to evaluate the answers generated by Genz-brain's AI agents",
          link: '→ project Genz-brain · improves clarity and trust in human-AI interactions',
        },
        {
          text: 'Add a vocal warm-up section to the capture page, to prepare users before they record audio notes',
          link: '→ project Genz-brain · raises transcript quality',
        },
      ],
    },
  },
  pillarAgents: {
    id: 'agents',
    eyebrow: 'Pillar 2',
    title: 'One system agent, and yours.',
    text: 'The Analyst writes every note. Then your agents run in the order you choose, each with a name, plain-language instructions, a moment, a scope and an output. No code, no hidden setting.',
    cards: [
      {
        name: 'Analyst',
        role: 'system',
        kind: 'system',
        status: 'available',
        text: 'Reads each video, recording, document, article or idea; writes the key points, then what you can do with them, linked to your projects.',
      },
      {
        name: 'Critic',
        role: 'example',
        kind: 'example',
        status: 'available',
        text: '“In three sentences, say what is missing for the idea to be actionable: an absent number, a vague step, a contradiction with another note.”',
        quote: true,
      },
      {
        name: 'Morning review',
        role: 'example',
        kind: 'example',
        status: 'available',
        text: "“Reread this week's notes in light of my project and write what I should do today, in five lines, citing the notes.”",
        quote: true,
      },
      {
        name: 'Connectors',
        role: 'connector',
        status: 'soon',
        text: "Gmail, WhatsApp, Google Sheets, your CRM: your agents will read and write in your clients' tools.",
      },
    ],
    footnote: 'You write your agents in a minute, run them when you want, read their log, reorder them or switch them off.',
  },
  forOrchestrators: {
    id: 'pour-qui',
    eyebrow: 'Who it is for',
    title: 'For those who sell organization to others.',
    text: 'Freelancers, consultants, small agencies: you offer an ERP, an automation, a dashboard? Genz-brain serves you first for your own projects, then for each of your clients, with one brain per client.',
    phone: {
      ...LANDING_IMAGES.brainMobile,
      alt: 'The Brain view of Genz-brain on a phone: search in the notes, the Capture button, and the graph of projects, notes and agents.',
    },
    timelineLabel: 'What is available and what is coming',
    timeline: [
      {
        status: 'available',
        items: [
          { label: 'Capture and notes' },
          { label: 'Linked projects' },
          { label: 'Agents of your own' },
          { label: 'Forms and public pages', detail: '(answers as notes, analysis by an agent)' },
        ],
      },
      {
        status: 'soon',
        season: 'winter 2026',
        items: [
          { label: 'Connectors', detail: "(read and write in the client's tools)" },
          { label: 'Chained agent workflows' },
        ],
      },
      {
        status: 'soon',
        season: '2027',
        items: [
          { label: 'Sales landing pages' },
          { label: 'Databases' },
          { label: 'Management features', detail: '(orders, tracking, dashboards)' },
        ],
      },
    ],
    profilesLabel: 'Profiles',
    profiles: [
      {
        title: 'Founders',
        text: 'You watch hours of content on sales, product, funding. Here, each video becomes checkable key points and ranked ideas for your startup, without watching it again.',
      },
      {
        title: 'Students and self-learners',
        text: 'Lectures, talks, PDFs: each one becomes a factual note tied to what you are learning, in your language, even if the video is in another.',
      },
      {
        title: 'Creators and freelancers',
        text: 'Your dictated ideas, your reading, your own recordings: everything ends up in one place, exportable, and your agents turn it into drafts, questions, reviews.',
      },
    ],
  },
  suite: {
    id: 'produits',
    eyebrow: 'The GenZ suite',
    title: 'Three products, one house.',
    intro:
      'Genz-brain keeps what you learn and puts your agents to work on it. GenZ Connect gets your products recommended by promoters and works out their commissions. GenZ Diag diagnoses an e-commerce business before it spends on ads. Each stands on its own; the bridges between them are on their way.',
    productsLabel: 'Products of the suite',
    products: [
      {
        key: 'brain',
        name: 'Genz-brain',
        tagline: 'Second brain',
        status: 'available',
        text: 'Videos, documents, ideas: factual notes linked to your projects, and agents working on them. One brain per project, one brain per client.',
        points: ['Capture and notes', 'Projects and agents', 'Public forms and pages'],
        cta: { label: 'Open my brain', href: BRAIN_LOGIN_URL },
      },
      {
        key: 'connect',
        name: 'GenZ Connect',
        tagline: 'Affiliate marketing',
        status: 'soon',
        text: 'One link per promoter, clicks and sales attributed, commissions worked out and summarised. Shopify, WooCommerce, or any site through the API.',
        points: ['Tracked links and attribution', 'Commission as a percentage or a fixed amount', 'Statements per promoter'],
        cta: { label: 'Discover GenZ Connect (in French)', href: '/connect' },
      },
      {
        key: 'diag',
        name: 'GenZ Diag',
        tagline: 'Media buying diagnosis',
        status: 'soon',
        text: 'A questionnaire, two AI agents that contradict each other, then a media buyer who reviews: the diagnosis of a cash-on-delivery e-commerce business, before the first dinar of advertising.',
        points: ['Unit economics computed, not guessed', 'Diagnosis, then counter-analysis', 'Report reviewed by a human, as a PDF'],
        cta: { label: 'Discover GenZ Diag (in French)', href: '/diag' },
      },
    ],
  },
  pricing: {
    id: 'tarifs',
    eyebrow: 'Pricing',
    title: 'Start for free. Subscriptions open soon.',
    intro:
      'The Discovery plan is open now. Subscriptions will open once payment is in place: leave your e-mail to be notified and keep the launch price.',
    soonLabel: 'Soon',
    plans: [
      {
        id: 'decouverte',
        name: 'Discovery',
        price: '0',
        status: 'available',
        features: ['10 captures per month', '1 project', '7 days of agent history', 'Brain downloadable as Markdown'],
        cta: { label: 'Open my brain', href: LOGIN_URL },
      },
      {
        id: 'starter',
        name: 'Starter',
        price: '$6',
        period: '/ month',
        status: 'soon',
        features: ['60 captures per month (≈ 120 min)', '3 projects', 'Markdown export'],
        cta: { label: 'Notify me', href: '#liste-attente' },
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '$12',
        period: '/ month',
        status: 'soon',
        featured: true,
        features: ['300 captures per month (≈ 600 min)', 'Unlimited projects and agents', 'Personal keys optional', 'Priority'],
        cta: { label: 'Notify me', href: '#liste-attente' },
      },
      {
        id: 'incubateur',
        name: 'Incubator',
        price: '$29',
        period: '/ month',
        status: 'soon',
        features: ['Pro + 3 members', '5 brains (one per client)', 'Scriptwriter and Director agents', '30 min of video call per month'],
        cta: { label: 'Notify me', href: '#liste-attente' },
      },
    ],
    mentions: [
      'Yearly = 2 months free',
      'Cancel anytime',
      'Personal Groq, Supadata or Claude keys always accepted; they lift the quotas',
    ],
  },
  waitlist: {
    id: 'liste-attente',
    title: 'Be notified when subscriptions open',
    text: 'Launch price guaranteed for those on the list.',
    emailLabel: 'E-mail address',
    emailPlaceholder: 'you@example.com',
    planLabel: 'Plan',
    defaultPlan: 'pro',
    submit: 'Notify me',
    success: 'Noted. You will be notified.',
    errorPrefix: 'Not possible right now: ',
    errors: {
      badEmail: 'invalid e-mail address',
      tooMany: 'too many requests, try again later',
      network: 'server unreachable',
    },
  },
  faq: {
    id: 'faq',
    title: 'Privacy and questions',
    privacy: [
      {
        title: 'Your files, yours',
        text: 'Your brain is a folder of Markdown files, isolated from other clients. A button in Settings downloads all of it (.zip), readable in Obsidian.',
      },
      {
        title: 'Nothing is sold',
        text: 'Your content serves your notes and your agents. Not to train a model, not third parties.',
      },
      {
        title: 'Your key if you want',
        text: 'You can plug in your own Claude key: analyses then go through your account, with no limit here.',
      },
    ],
    questions: [
      {
        question: 'What about YouTube, TikTok, Instagram videos?',
        answer:
          "You paste the link, that's it: the transcript is fetched by a specialised service, without downloading the video. No captions? It is generated. Private video or no audio track: drop the file, the note is made the same way.",
      },
      {
        question: 'Which languages?',
        answer:
          'Interface and notes in French, English or Arabic. Content can be in any language, dialects included: the note is written in yours.',
      },
      {
        question: 'Which AI model?',
        answer:
          'An open, fast engine writes the note; Whisper handles files and dictation. You can plug in your own Claude key for unlimited analyses at your cost.',
      },
      {
        question: 'How long does a capture take?',
        answer: 'An idea or a captioned link: under a minute. A 30-minute audio file: two to three minutes, transcription included.',
      },
      {
        question: 'What if the note gets it wrong?',
        answer:
          'Key points are checked by code: a conclusion or an opinion slipped among the facts is sent back to the Analyst, then removed if it insists. A doubtful note is flagged and reanalysed in one click.',
      },
      {
        question: 'How do I pay from Algeria?',
        answer:
          'Soon by CIB and Edahabia (Chargily) in dinars, and by international card elsewhere. Until then, the Discovery plan is free and a manual bank transfer activates a paid plan on request.',
      },
      {
        question: 'I manage clients: does each one get a brain?',
        answer: 'Yes, that is the idea of the Incubator plan: one brain per client, isolated, exportable, with your agents on it.',
      },
    ],
  },
  finalCta: {
    id: 'ouvre-ton-cerveau',
    word: 'Open your brain.',
    text: 'Free, no card, in two minutes. Your notes are yours from the very first one.',
    primary: { label: 'Open my brain', href: LOGIN_URL },
    secondary: { label: 'Notify me about subscriptions', href: '#liste-attente' },
  },
  footer: {
    tagline: 'Genz-brain · a Genz-apps product, Algeria',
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
  stickyCta: { label: 'Open my brain', href: LOGIN_URL },
}
