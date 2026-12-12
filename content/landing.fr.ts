// Textes de la landing Genz (page d'accueil genz-apps.com), en français.
// Une marque, Genz, et trois outils sous un seul compte : Brain, Connect, Media.
// Source : étude de marché de décembre 2026 (GenZ/marketing/etudes/reports). Rien d'inventé : aucun chiffre,
// aucun prix, et « En route » pour tout ce qui n'est pas encore en ligne (voir lib/suite.ts).
// Même forme pour l'anglais (landing.en.ts) et l'arabe (landing.ar.ts) : type LandingContent.

import { BRAIN_LEGAL_URL, BRAIN_LOGIN_URL } from '@/lib/brain'
import { SUITE_STATUS } from '@/lib/suite'
import { LANDING_IMAGES, LANDING_LANGUAGES, type LandingContent } from './landing.types'

export const landingFr: LandingContent = {
  lang: 'fr',
  dir: 'ltr',
  path: '/',
  meta: {
    title: 'Genz · Brain, Connect, Media : apprends, recommande, fais vendre',
    description:
      "Un seul compte, trois outils. Brain garde ce que tu apprends. Connect compte chaque vente que tu apportes et sa commission. Media est l'atelier du media buyer.",
    siteName: 'Genz',
    locale: 'fr_FR',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    homeLink: "Genz, retour en haut de l'accueil",
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageNav: 'Langue',
  },
  languages: LANDING_LANGUAGES,
  nav: {
    brand: 'Genz',
    links: [
      { label: 'Brain', href: '#brain' },
      { label: 'Connect', href: '#connect' },
      { label: 'Media', href: '#media' },
      { label: 'Commencer', href: '#commencer' },
      { label: 'Blog', href: '/blog' },
    ],
    cta: { label: 'Se connecter', href: BRAIN_LOGIN_URL },
  },
  hero: {
    id: 'accueil',
    eyebrow: 'Un compte · Brain · Connect · Media',
    titleLead: 'Apprends, recommande, fais vendre.',
    titleAccent: 'Un seul compte.',
    subtitle:
      "Genz réunit trois outils. Brain garde ce que tu apprends et le relie à tes projets. Connect te donne un lien à toi et compte chaque vente que tu apportes, avec sa commission. Media est l'atelier du media buyer.",
    primaryCta: { label: 'Se connecter · gratuit', href: BRAIN_LOGIN_URL },
    secondaryCta: { label: 'Voir les trois outils', href: '#concept' },
    reassurance: "Sans carte bancaire, sans mot de passe : ton e-mail suffit. Aucune mise, aucun frais d'entrée.",
    checks: ['Aucune installation', 'Un compte, plusieurs rôles', 'Tes données restent à toi', "Aucune mise d'argent"],
  },
  manifesto: {
    id: 'manifeste',
    lineOne: 'Tout le monde recommande.',
    lineTwo: "Presque personne n'est payé pour.",
    paragraph:
      "Tu envoies un lien à un ami, tu montres un produit en story, tu conseilles une boutique. La vente se fait, et rien ne te revient, parce que personne n'a compté. Genz compte : ce que tu apprends, ce que tu fais vendre, ce qui t'est dû.",
  },
  badges: {
    available: 'Disponible',
    soon: 'En route',
  },
  suite: {
    id: 'concept',
    eyebrow: 'Le concept',
    title: 'Trois outils, un seul compte.',
    intro:
      "Tu te connectes une fois, avec ton e-mail. Tu actives les rôles qui te ressemblent : porteur de projet, promoteur, vendeur, media buyer. Chaque rôle ouvre son outil, et tout reste dans le même compte.",
    productsLabel: 'Les trois outils de Genz',
    products: [
      {
        key: 'brain',
        name: 'Brain',
        tagline: 'Second cerveau',
        status: 'available',
        text: 'Vidéos, documents, idées : des notes factuelles reliées à tes projets, et des agents qui travaillent dessus.',
        points: ['Pour apprendre et garder', 'Capture en un geste', 'Un cerveau par projet'],
        cta: { label: 'Voir Brain', href: '#brain' },
      },
      {
        key: 'connect',
        name: 'Connect',
        tagline: 'Affiliation',
        status: SUITE_STATUS,
        text: 'Tu recommandes un produit avec un lien à toi. Chaque clic, chaque vente et chaque commission sont comptés, avec leur état.',
        points: ['Pour recommander et être payé', 'Une fiche que les vendeurs trouvent', 'Des commissions suivies une par une'],
        cta: { label: 'Voir Connect', href: '#connect' },
      },
      {
        key: 'media',
        name: 'Media',
        tagline: 'Media buying',
        status: SUITE_STATUS,
        text: "L'atelier de celui qui fait vendre par la publicité : un dossier par client, un questionnaire, un diagnostic avant de dépenser.",
        points: ['Pour gérer ses clients', 'Diagnostic par deux agents, relu par toi', 'Payé à la commission si tu veux'],
        cta: { label: 'Voir Media', href: '#media' },
      },
    ],
  },
  modules: [
    {
      id: 'brain',
      key: 'brain',
      eyebrow: 'Brain',
      status: 'available',
      title: 'Ce que tu regardes et lis devient des notes reliées à tes projets.',
      text: "Colle un lien, dépose un fichier, dicte une idée. L'Analyste écrit les points clés, sans avis, puis ce que tu peux en faire pour tes projets. Tes agents passent ensuite, avec tes instructions.",
      cta: { label: 'Ouvrir mon cerveau', href: BRAIN_LOGIN_URL },
      flow: {
        label: "Le parcours d'une capture",
        items: [
          { label: 'Capture', detail: 'un lien, un fichier, une idée dictée', tone: 'neutral' },
          { label: 'Note', detail: 'les points clés, vérifiables, sans avis', tone: 'neutral' },
          { label: 'Projet', detail: 'les idées reliées à ce que tu construis', tone: 'neutral' },
          { label: 'Agents', detail: 'ils relisent, critiquent, résument', tone: 'gain' },
        ],
        note: 'Tes notes sont des fichiers Markdown, à toi, téléchargeables en entier.',
      },
      cardsLabel: 'Ce que fait Brain',
      cards: [
        { title: 'Vidéo et réseaux', text: 'YouTube, TikTok, Instagram, X : tu colles le lien, la note se fait.', status: 'available' },
        { title: 'Fichiers et dictée', text: "Audio, vidéo, PDF, article, ou deux lignes d'idée dictées depuis le téléphone.", status: 'available' },
        { title: 'Agents à toi', text: 'Un nom, des instructions en langage naturel, un moment. Pas de code, pas de réglage caché.', status: 'available' },
      ],
      frame: {
        windowTitle: 'Cerveau · Genz',
        image: {
          ...LANDING_IMAGES.brain,
          alt: 'Vue Cerveau de Genz : un graphe avec la vision au centre, un projet relié à ses notes, et les agents Analyste, Critique et Radar, prêts, en haut.',
        },
      },
    },
    {
      id: 'connect',
      key: 'connect',
      eyebrow: 'Connect',
      status: SUITE_STATUS,
      title: "Chaque vente que tu apportes est comptée. Celles qui t'échappent aussi.",
      text: "Tu remplis ta fiche, tu choisis un programme, tu reçois un lien à toi. Ensuite rien ne reste dans le flou : chaque clic, chaque commande, chaque commission a un état, et une raison quand elle est annulée. Tu ne paies rien pour participer : tu ne peux perdre que ce que tu n'as pas encore gagné.",
      cta: { label: 'Créer ma fiche', href: BRAIN_LOGIN_URL },
      flow: {
        label: "Le parcours d'une commission",
        items: [
          { label: 'Clic', detail: "quelqu'un ouvre ton lien", tone: 'neutral' },
          { label: 'Commande', detail: "la vente t'est attribuée", tone: 'neutral' },
          { label: 'En attente', detail: "le vendeur n'a pas encore validé", tone: 'neutral' },
          { label: 'Validée', detail: "la commission t'est due", tone: 'gain' },
          { label: 'Payée', detail: "le vendeur te l'a réglée", tone: 'gain' },
          { label: 'Annulée', detail: 'commande refusée ou retournée, avec la raison', tone: 'loss' },
        ],
        note: "Ici, perdre veut dire une chose précise : une commission qui n'arrive pas au bout. Tu vois laquelle, et pourquoi.",
      },
      cardsLabel: 'Ce que fait Connect',
      cards: [
        {
          title: "Ta fiche dans l'annuaire",
          text: "Une accroche, tes spécialités, ta zone. Les vendeurs qui ouvrent un programme cherchent dans l'annuaire et t'invitent.",
          status: SUITE_STATUS,
        },
        {
          title: 'Le catalogue des programmes',
          text: 'Chaque programme affiche sa commission avant que tu le rejoignes : un pourcentage ou un montant fixe par vente.',
          status: SUITE_STATUS,
        },
        {
          title: 'Ton lien, tes chiffres',
          text: 'Clics, ventes, commissions en attente, validées, payées. Les chiffres sont ceux qui ont été mesurés, jamais une estimation.',
          status: SUITE_STATUS,
        },
        {
          title: 'Qui paie qui',
          text: "Le vendeur te règle directement, puis marque la commission comme payée. Genz ne garde jamais ton argent : il tient le compte, visible des deux côtés.",
          status: SUITE_STATUS,
        },
        {
          title: 'Tu as un produit à vendre ?',
          text: 'Crée ton programme, fixe la commission, branche Shopify, WooCommerce ou ton site. Tu ne dois une commission que sur une vente que tu as validée.',
          status: SUITE_STATUS,
        },
        {
          title: "Ce qui t'a échappé",
          text: "Du clic à la commission payée, l'endroit exact où ça s'arrête : commandes non validées, colis refusés, retours. Mesuré sur tes propres ventes, pour savoir quoi changer.",
          status: SUITE_STATUS,
        },
      ],
    },
    {
      id: 'media',
      key: 'media',
      eyebrow: 'Media',
      status: SUITE_STATUS,
      title: "L'atelier du media buyer : comprendre une boutique avant de dépenser en publicité.",
      text: "Un dossier par client. Ton client répond à un questionnaire depuis ton lien public, deux agents IA écrivent un diagnostic et sa contre-analyse, puis tu relis, tu corriges et tu restitues. Les chiffres viennent des réponses du client, pas d'une moyenne du marché.",
      cta: { label: 'Ouvrir mon atelier', href: BRAIN_LOGIN_URL },
      flow: {
        label: "Le parcours d'un dossier",
        items: [
          { label: 'Questionnaire', detail: 'ton client répond en ligne', tone: 'neutral' },
          { label: 'Diagnostic', detail: "un premier agent analyse l'activité", tone: 'neutral' },
          { label: 'Contre-analyse', detail: 'un second agent cherche les failles', tone: 'neutral' },
          { label: 'Relecture', detail: 'tu corriges et tu valides', tone: 'neutral' },
          { label: 'Restitution', detail: 'le rapport que tu présentes', tone: 'gain' },
        ],
        note: 'Tu es payé à la commission ? Tes dossiers se relient à tes programmes Connect : tu vois ce que chaque client te rapporte.',
      },
      cardsLabel: 'Ce que fait Media',
      cards: [
        { title: 'Dossiers clients', text: 'Chaque client a son dossier : ses réponses, son diagnostic, vos échanges.', status: SUITE_STATUS },
        { title: 'Planner et tâches', text: 'Tes rendez-vous et ce qui reste à faire, client par client.', status: SUITE_STATUS },
        { title: 'Mémoire', text: 'Les diagnostics que tu as validés restent consultables, pour ne pas repartir de zéro.', status: SUITE_STATUS },
      ],
    },
  ],
  start: {
    id: 'commencer',
    eyebrow: 'Commencer',
    status: SUITE_STATUS,
    title: 'Trois gestes, et tu es dedans.',
    intro: 'Pas de long formulaire, pas de mot de passe à retenir.',
    steps: [
      {
        title: 'Tu te connectes',
        text: 'Ton e-mail, un lien de connexion, et ton compte est ouvert.',
        who: 'une minute',
      },
      {
        title: 'Tu choisis tes rôles',
        text: "Porteur de projet et promoteur s'activent tout de suite. Vendeur et media buyer sont validés à la main.",
        who: 'tu peux en ajouter plus tard',
      },
      {
        title: 'Tu remplis ta fiche',
        text: "Une accroche, tes spécialités, ta zone : c'est ce que voient les vendeurs dans l'annuaire de Connect.",
        who: 'modifiable à tout moment',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: 'Questions franches',
    privacy: [
      {
        title: 'Tes fichiers, à toi',
        text: 'Ton cerveau est un dossier de fichiers Markdown, isolé des autres comptes. Un bouton dans Paramètres le télécharge en entier (.zip), lisible dans Obsidian.',
      },
      {
        title: "Rien n'est vendu",
        text: 'Tes contenus servent à tes notes et à tes agents. Pas à entraîner un modèle, pas à des tiers.',
      },
      {
        title: 'Aucune mise',
        text: "Tu ne paies jamais pour participer à un programme. Pas de pari, pas de tirage au sort, pas de palier payant : une commission est le prix d'une vente que tu as apportée.",
      },
    ],
    questions: [
      {
        question: "C'est quoi exactement, Genz ?",
        answer:
          'Une seule application et un seul compte, avec trois outils. Brain pour apprendre et garder. Connect pour recommander des produits et suivre tes commissions. Media pour le travail du media buyer.',
      },
      {
        question: "Je n'ai rien à vendre. Qu'est-ce que je fais sur Connect ?",
        answer:
          "Tu actives le rôle promoteur et tu remplis ta fiche. Quand un vendeur ouvre un programme, il te trouve dans l'annuaire et t'invite. Tu peux aussi demander à rejoindre un programme du catalogue.",
      },
      {
        question: "Est-ce que je peux perdre de l'argent ?",
        answer:
          "Tu ne mises rien et tu ne paies rien pour participer. Ce que tu peux perdre, c'est une commission attendue : une commande refusée ou retournée l'annule, et Connect te montre laquelle et pourquoi. Si tu fais de la publicité à tes frais, ce budget reste ton risque.",
      },
      {
        question: 'Qui me paie, et quand ?',
        answer:
          'Le vendeur. Il valide la vente, te règle directement, puis marque la commission comme payée. Genz ne détient pas ton argent : il tient le compte, que toi et le vendeur voyez tous les deux.',
      },
      {
        question: 'Et si le vendeur ne paie pas ?',
        answer:
          "Genz ne paie pas à sa place. Tu vois ce qui est validé et pas encore payé, tu peux signaler le programme, et un vendeur qui ne règle pas ses promoteurs peut être suspendu.",
      },
      {
        question: 'Combien ça coûte ?',
        answer:
          "Se connecter, utiliser l'offre Découverte de Brain et être promoteur sur Connect ne coûte rien. Les tarifs des offres payantes seront affichés quand le paiement en ligne sera en place.",
      },
      {
        question: 'Mes commissions, je les déclare comment ?',
        answer:
          "En Algérie, le statut d'auto-entrepreneur couvre le marketing numérique. Le traitement fiscal exact d'une commission dépend de ta situation : vois-le avec un comptable avant tes premiers encaissements.",
      },
      {
        question: 'Quelles langues ?',
        answer:
          "Brain : interface et notes en français, anglais ou arabe. Connect et Media : en français pour l'instant.",
      },
    ],
  },
  finalCta: {
    id: 'a-toi-de-jouer',
    word: 'À toi de jouer.',
    text: 'Gratuit, sans carte, sans mise. Ton e-mail suffit.',
    primary: { label: 'Se connecter', href: BRAIN_LOGIN_URL },
    secondary: { label: 'Revoir les trois outils', href: '#concept' },
  },
  footer: {
    tagline: 'Genz · Brain, Connect, Media · un produit Genz-apps, Algérie',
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
  stickyCta: { label: 'Se connecter', href: BRAIN_LOGIN_URL },
}
