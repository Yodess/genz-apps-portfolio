// Textes de la landing Genz-brain (page d'accueil genz-apps.com), en français.
// Source validée : genz brain/marketing/landing-textes.md (lot 0, 11 octobre 2026).
// Même forme pour l'anglais (landing.en.ts) et l'arabe (landing.ar.ts) : type LandingContent.

import { BRAIN_LEGAL_URL, BRAIN_LOGIN_URL } from '@/lib/brain'
import { LANDING_IMAGES, LANDING_LANGUAGES, type LandingContent } from './landing.types'

export const landingFr: LandingContent = {
  lang: 'fr',
  dir: 'ltr',
  path: '/',
  meta: {
    title: "Genz-brain — Ton cerveau d'entreprise. Et celui de tes clients.",
    description:
      'Vidéos, documents, idées : Genz-brain transcrit, écrit des notes factuelles reliées à tes projets, et tes agents travaillent dessus. Un cerveau par projet, un cerveau par client.',
    siteName: 'Genz-brain',
    locale: 'fr_FR',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    homeLink: "Genz-brain, retour en haut de l'accueil",
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageNav: 'Langue',
  },
  languages: LANDING_LANGUAGES,
  nav: {
    brand: 'Genz-brain',
    links: [
      { label: 'Comment ça marche', href: '#comment' },
      { label: 'Pour qui', href: '#pour-qui' },
      { label: 'Produits', href: '#produits' },
      { label: 'Tarifs', href: '#tarifs' },
      { label: 'Blog', href: '/blog' },
    ],
    cta: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
  },
  hero: {
    id: 'accueil',
    eyebrow: 'Second cerveau · agents · un cerveau par client',
    titleLead: "Ton cerveau d'entreprise.",
    titleAccent: 'Et celui de tes clients.',
    subtitle:
      'Vidéos, documents, idées : Genz-brain transcrit, écrit des notes factuelles reliées à tes projets, et tes agents travaillent dessus. Un cerveau par projet, un cerveau par client.',
    primaryCta: { label: 'Ouvrir mon cerveau · gratuit', href: BRAIN_LOGIN_URL },
    secondaryCta: { label: 'Voir comment ça marche', href: '#comment' },
    reassurance:
      'Sans carte bancaire. Connexion par e-mail. Tes notes sont des fichiers Markdown, à toi.',
    checks: [
      'Aucune installation',
      'Français, anglais, arabe',
      'Tes données restent à toi',
      'Sur PC et téléphone',
    ],
  },
  manifesto: {
    id: 'manifeste',
    lineOne: 'Tout le monde veut orchestrer.',
    lineTwo: "Personne n'a le temps d'organiser.",
    paragraph:
      "Tu regardes des heures de vidéos, tu lis des docs, tu promets des automatisations à tes clients. Et tout finit dans des onglets ouverts, des captures d'écran et des notes que tu ne relis jamais. Genz-brain prend ce que tu consommes et le range là où ça sert : dans tes projets.",
  },
  badges: {
    available: 'Disponible',
    soon: 'En route',
  },
  howItWorks: {
    id: 'comment',
    eyebrow: 'Comment ça marche',
    title: "Tu captures. L'Analyste écrit. Tes projets et tes agents font le reste.",
    intro:
      'Trois temps. Le premier te prend dix secondes, le deuxième ne te prend rien, le troisième est celui qui compte.',
    steps: [
      {
        title: 'Capture en un geste',
        text: "Un lien YouTube, TikTok, Instagram ou X, un fichier audio ou vidéo, un PDF, un article, deux lignes d'idée dictées. Depuis le PC, ou en partageant depuis le téléphone.",
        who: 'toi · 10 secondes',
        windowTitle: 'Capture · Genz-brain',
        image: {
          ...LANDING_IMAGES.capture,
          alt: 'Formulaire de capture de Genz-brain : un champ « Lien ou idée » pour coller un lien ou écrire une idée, avec un bouton de dictée, le projet à relier, une remarque facultative, le bouton Capturer et une zone pour déposer un fichier vidéo, audio, PDF ou Word.',
        },
      },
      {
        title: "L'Analyste écrit la note",
        text: 'Les points clés : ce que dit le contenu, avec les chiffres et les noms, sans avis. Puis « Ce que tu peux faire » : des idées classées, dont celles qui servent tes projets, citées par leur nom.',
        who: "l'agent · quelques secondes",
        windowTitle: 'Note · Genz-brain',
        image: {
          ...LANDING_IMAGES.note,
          alt: "Note écrite par Genz-brain à partir d'une conférence TED de Julian Treasure : titre « Les sept péchés et les piliers de la parole », liste des points clés, puis la rubrique « Ce que tu peux faire » avec des idées reliées au projet Genz-brain.",
        },
      },
      {
        title: 'Tu décides, tes agents suivent',
        text: "Une idée te plaît ? Tu crées le projet et tu écris sa vision : les notes suivantes s'y relient d'elles-mêmes. Tes agents passent après l'Analyste, avec tes instructions, sur les projets que tu leur confies.",
        who: 'toi · quand tu veux',
        windowTitle: 'Cerveau · Genz-brain',
        image: {
          ...LANDING_IMAGES.brain,
          alt: 'Vue Cerveau de Genz-brain : un graphe avec la vision au centre, le projet Genz-brain relié à ses notes, et les agents Analyste, Critique et Radar, prêts, en haut.',
        },
      },
    ],
  },
  pillarCapture: {
    id: 'capture',
    eyebrow: 'Pilier 1',
    status: 'available',
    title: 'Pas un résumé de plus : ce que dit le contenu, puis ce que tu peux en faire.',
    text: 'Une conférence de dix minutes devient, en quelques secondes, des points clés vérifiables et des idées classées pour tes projets. Le transcript reste replié, à portée de main. Tu ne réécoutes jamais deux fois.',
    cards: [
      { title: 'Vidéo et réseaux', text: 'YouTube, TikTok, Instagram, X : colle le lien', status: 'available' },
      { title: 'Fichiers', text: 'audio, vidéo, PDF, article', status: 'available' },
      { title: 'Dictée', text: "deux lignes d'idée depuis le téléphone", status: 'available' },
    ],
    note: {
      label: "Extrait d'une note réelle écrite par Genz-brain à partir d'une conférence TED",
      windowTitle: 'Note · Genz-brain',
      meta: 'TED · 9:58 · note en 14 s',
      chips: ['projet Genz-brain', 'prise de parole', 'voix'],
      title: 'Les sept péchés et les piliers de la parole',
      keysHeading: 'Points clés',
      keys: [
        "La voix humaine est l'instrument le plus puissant, capable de déclencher une guerre ou de dire « I love you », mais beaucoup de personnes ne sont pas écoutées lorsqu'elles parlent.",
        "Le premier des sept péchés de la parole est le commérage, c'est-à-dire parler en mal d'une personne absente, ce qui finit souvent par se retourner contre le bavard.",
        'Les quatre piliers pour parler efficacement forment le mot « HAIL » : honnêteté, authenticité, intégrité et amour.',
      ],
      ideasHeading: 'Ce que tu peux faire',
      ideas: [
        {
          text: "Intégrer les quatre piliers HAIL comme critères d'évaluation des réponses générées par les agents IA de Genz-brain",
          link: '→ projet Genz-brain · améliore la clarté et la confiance des interactions IA-humain',
        },
        {
          text: "Ajouter une section d'exercices d'échauffement vocal dans la capture, pour préparer les utilisateurs avant d'enregistrer leurs notes audio",
          link: '→ projet Genz-brain · augmente la qualité des transcriptions',
        },
      ],
    },
  },
  pillarAgents: {
    id: 'agents',
    eyebrow: 'Pilier 2',
    title: 'Un agent système, et les tiens.',
    text: "L'Analyste écrit chaque note. Ensuite, tes agents passent dans l'ordre que tu choisis, chacun avec un nom, des instructions en langage naturel, un moment, une portée et une sortie. Pas de code, pas de réglage caché.",
    cards: [
      {
        name: 'Analyste',
        role: 'system',
        kind: 'système',
        status: 'available',
        text: 'Lit chaque vidéo, enregistrement, document, article ou idée ; écrit les points clés, puis ce que tu peux en faire, relié à tes projets.',
      },
      {
        name: 'Critique',
        role: 'example',
        kind: 'exemple',
        status: 'available',
        text: "« Dis en trois phrases ce qui manque pour que l'idée soit actionnable : un chiffre absent, une étape floue, une contradiction avec une autre note. »",
        quote: true,
      },
      {
        name: 'Bilan du matin',
        role: 'example',
        kind: 'exemple',
        status: 'available',
        text: "« Relis les notes de la semaine à la lumière de mon projet et écris ce que je devrais faire aujourd'hui, en cinq lignes, avec les notes citées. »",
        quote: true,
      },
      {
        name: 'Connecteurs',
        role: 'connector',
        status: 'soon',
        text: 'Gmail, WhatsApp, Google Sheets, ton CRM : tes agents liront et écriront dans les outils de tes clients.',
      },
    ],
    footnote:
      'Tu écris tes agents en une minute, tu les lances quand tu veux, tu lis leur journal, tu les réordonnes ou tu les coupes.',
  },
  forOrchestrators: {
    id: 'pour-qui',
    eyebrow: 'Pour qui',
    title: "Pour ceux qui vendent de l'organisation aux autres.",
    text: "Freelances, consultants, petites agences : tu proposes un ERP, une automatisation, un tableau de bord ? Genz-brain te sert d'abord pour tes projets, puis pour chacun de tes clients, avec un cerveau par client.",
    phone: {
      ...LANDING_IMAGES.brainMobile,
      alt: 'La vue Cerveau de Genz-brain sur téléphone : recherche dans les notes, bouton Capturer, et le graphe des projets, des notes et des agents.',
    },
    timelineLabel: 'Ce qui est disponible et ce qui arrive',
    timeline: [
      {
        status: 'available',
        items: [
          { label: 'Capture et notes' },
          { label: 'Projets reliés' },
          { label: 'Agents à toi' },
          { label: 'Formulaires et pages publiques', detail: '(réponses en note, analyse par agent)' },
        ],
      },
      {
        status: 'soon',
        season: 'hiver 2026',
        items: [
          { label: 'Connecteurs', detail: '(lecture et écriture dans les outils du client)' },
          { label: "Workflows d'agents enchaînés" },
        ],
      },
      {
        status: 'soon',
        season: '2027',
        items: [
          { label: 'Landing pages de vente' },
          { label: 'Bases de données' },
          { label: 'Fonctions de gestion', detail: '(commandes, suivi, tableaux de bord)' },
        ],
      },
    ],
    profilesLabel: 'Profils',
    profiles: [
      {
        title: 'Fondateurs',
        text: 'Tu regardes des heures de contenu sur la vente, le produit, le financement. Ici, chaque vidéo devient des points clés vérifiables et des idées classées pour ta startup, sans que tu la réécoutes.',
      },
      {
        title: 'Étudiants et autodidactes',
        text: 'Cours, conférences, PDF : chaque contenu devient une note factuelle reliée à ce que tu apprends, dans ta langue, même si la vidéo est dans une autre.',
      },
      {
        title: 'Créateurs et indépendants',
        text: 'Tes idées dictées, ta veille, tes propres enregistrements : tout finit au même endroit, exportable, et tes agents en tirent des brouillons, des questions, des bilans.',
      },
    ],
  },
  suite: {
    id: 'produits',
    eyebrow: 'La suite GenZ',
    title: 'Trois produits, une même maison.',
    intro:
      "Genz-brain garde ce que tu apprends et fait travailler tes agents dessus. GenZ Connect fait recommander tes produits par des promoteurs et calcule leurs commissions. GenZ Diag diagnostique une activité e-commerce avant de dépenser en publicité. Chacun tient seul ; les ponts entre eux arrivent.",
    productsLabel: 'Les produits de la suite',
    products: [
      {
        key: 'brain',
        name: 'Genz-brain',
        tagline: 'Second cerveau',
        status: 'available',
        text: "Vidéos, documents, idées : des notes factuelles reliées à tes projets, et des agents qui travaillent dessus. Un cerveau par projet, un cerveau par client.",
        points: ['Capture et notes', 'Projets et agents', 'Formulaires et pages publiques'],
        cta: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
      },
      {
        key: 'connect',
        name: 'GenZ Connect',
        tagline: 'Affiliation',
        status: 'soon',
        text: "Un lien par promoteur, les clics et les ventes attribués, les commissions calculées et récapitulées. Shopify, WooCommerce, ou n'importe quel site par API.",
        points: ['Liens traqués et attribution', 'Commission en pourcentage ou montant fixe', 'Relevés par promoteur'],
        cta: { label: 'Découvrir GenZ Connect', href: '/connect' },
      },
      {
        key: 'diag',
        name: 'GenZ Diag',
        tagline: 'Diagnostic media buying',
        status: 'soon',
        text: "Un questionnaire, deux agents IA qui se contredisent, puis un media buyer qui relit : le diagnostic d'un e-commerce en paiement à la livraison, avant le premier dinar de publicité.",
        points: ['Économie unitaire calculée, pas devinée', 'Diagnostic puis contre-analyse', 'Rapport relu par un humain, en PDF'],
        cta: { label: 'Découvrir GenZ Diag', href: '/diag' },
      },
    ],
  },
  pricing: {
    id: 'tarifs',
    eyebrow: 'Tarifs',
    title: 'Commence gratuitement. Les abonnements ouvrent bientôt.',
    intro:
      "L'offre Découverte est ouverte dès maintenant. Les abonnements ouvriront quand l'encaissement sera en place : laisse ton e-mail pour être prévenu et garder le tarif de lancement.",
    soonLabel: 'Bientôt',
    plans: [
      {
        id: 'decouverte',
        name: 'Découverte',
        price: '0',
        status: 'available',
        features: ['10 captures par mois', '1 projet', "7 jours d'historique des agents", 'Cerveau téléchargeable en Markdown'],
        cta: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
      },
      {
        id: 'starter',
        name: 'Starter',
        price: '6 $',
        period: '/ mois',
        status: 'soon',
        features: ['60 captures par mois (≈ 120 min)', '3 projets', 'Export Markdown'],
        cta: { label: 'Me prévenir', href: '#liste-attente' },
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '12 $',
        period: '/ mois',
        status: 'soon',
        featured: true,
        features: ['300 captures par mois (≈ 600 min)', 'Projets et agents illimités', 'Clés personnelles facultatives', 'Priorité'],
        cta: { label: 'Me prévenir', href: '#liste-attente' },
      },
      {
        id: 'incubateur',
        name: 'Incubateur',
        price: '29 $',
        period: '/ mois',
        status: 'soon',
        features: ['Pro + 3 membres', '5 cerveaux (un par client)', 'Agents Scénariste et Directeur', '30 min de visio par mois'],
        cta: { label: 'Me prévenir', href: '#liste-attente' },
      },
    ],
    mentions: [
      'Annuel = 2 mois offerts',
      'Résiliation à tout moment',
      'Clés Groq, Supadata ou Claude personnelles toujours acceptées, elles lèvent les quotas',
    ],
  },
  waitlist: {
    id: 'liste-attente',
    title: "Être prévenu à l'ouverture des abonnements",
    text: 'Tarif de lancement garanti pour les inscrits.',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'toi@exemple.com',
    planLabel: 'Offre',
    defaultPlan: 'pro',
    submit: 'Me prévenir',
    success: "C'est noté. Tu seras prévenu.",
    errorPrefix: "Impossible pour l'instant : ",
    errors: {
      badEmail: 'adresse e-mail invalide',
      tooMany: 'trop de demandes, réessaie plus tard',
      network: 'serveur injoignable',
    },
  },
  faq: {
    id: 'faq',
    title: 'Confidentialité et questions',
    privacy: [
      {
        title: 'Tes fichiers, à toi',
        text: 'Ton cerveau est un dossier de fichiers Markdown, isolé des autres clients. Un bouton dans Paramètres le télécharge en entier (.zip), lisible dans Obsidian.',
      },
      {
        title: "Rien n'est vendu",
        text: 'Tes contenus servent à tes notes et à tes agents. Pas à entraîner un modèle, pas à des tiers.',
      },
      {
        title: 'Ta clé si tu veux',
        text: 'Tu peux brancher ta propre clé Claude : les analyses passent alors par ton compte, sans limite ici.',
      },
    ],
    questions: [
      {
        question: 'Et les vidéos YouTube, TikTok, Instagram ?',
        answer:
          'Tu colles le lien, c\'est tout : le transcript est récupéré par un service spécialisé, sans télécharger la vidéo. Sans sous-titres, il est généré. Vidéo privée ou sans piste audio : dépose le fichier, la note se fait pareil.',
      },
      {
        question: 'Quelles langues ?',
        answer:
          'Interface et notes en français, anglais ou arabe. Les contenus peuvent être dans n\'importe quelle langue, dialecte compris : la note est écrite dans la tienne.',
      },
      {
        question: "Quel modèle d'IA ?",
        answer:
          'Un moteur ouvert et rapide pour écrire la note, Whisper pour les fichiers et la dictée. Tu peux brancher ta propre clé Claude pour des analyses illimitées à ton coût.',
      },
      {
        question: 'Combien de temps prend une capture ?',
        answer:
          'Une idée ou un lien sous-titré : moins d\'une minute. Un fichier audio de 30 minutes : deux à trois minutes, transcription comprise.',
      },
      {
        question: "Et si la note dit n'importe quoi ?",
        answer:
          "Les points clés sont contrôlés par le code : une conclusion ou un avis glissé parmi les faits est renvoyé à l'Analyste, puis retiré s'il insiste. Une note douteuse est marquée et se réanalyse en un clic.",
      },
      {
        question: "Comment payer depuis l'Algérie ?",
        answer:
          "Bientôt par CIB et Edahabia (Chargily) en dinars, et par carte internationale ailleurs. En attendant, l'offre Découverte est gratuite et un virement manuel active une offre payante sur demande.",
      },
      {
        question: 'Je gère des clients : chacun a son cerveau ?',
        answer:
          "Oui, c'est le principe de l'offre Incubateur : un cerveau par client, isolé, exportable, avec tes agents dessus.",
      },
    ],
  },
  finalCta: {
    id: 'ouvre-ton-cerveau',
    word: 'Ouvre ton cerveau.',
    text: "Gratuit, sans carte, en deux minutes. Tes notes t'appartiennent dès la première.",
    primary: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
    secondary: { label: 'Me prévenir des abonnements', href: '#liste-attente' },
  },
  footer: {
    tagline: 'Genz-brain · un produit Genz-apps, Algérie',
    navLabel: 'Liens du pied de page',
    links: [
      { label: 'Mentions légales et confidentialité', href: BRAIN_LEGAL_URL, external: true },
      { label: 'Blog', href: '/blog' },
      { label: 'Instagram @genz.imp.act', href: 'https://www.instagram.com/genz.imp.act', external: true },
      { label: 'Services sur mesure', href: '/services' },
    ],
    consentReset: 'Pixels : modifier mon choix',
  },
  consent: {
    label: 'Consentement aux pixels publicitaires',
    text: "Avec ton accord, des pixels publicitaires (Meta, TikTok) mesurent nos campagnes. Rien n'est chargé si tu refuses.",
    more: { label: 'En savoir plus', href: `${BRAIN_LEGAL_URL}#confidentialite` },
    accept: 'Accepter',
    refuse: 'Refuser',
  },
  stickyCta: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
}
