// Page produit GenZ Connect (/connect), en français. Rien d'inventé : ce que fait le code de genz-connect (v1, déc. 2026).
// Pas de prix tant que la grille n'est pas validée : badge « En route » et liste d'attente.

import { BRAIN_LEGAL_URL } from '@/lib/brain'
import { LANDING_LANGUAGES } from './landing.types'
import type { ProductPageContent } from './product.types'

const WAITLIST = '#liste-attente'

export const connectFr: ProductPageContent = {
  lang: 'fr',
  dir: 'ltr',
  path: '/connect',
  key: 'connect',
  status: 'soon',
  meta: {
    title: 'GenZ Connect — Des promoteurs qui recommandent, des vendeurs qui récompensent.',
    description:
      "Plateforme d'affiliation de la suite GenZ : un lien par promoteur, les clics et les ventes attribués, les commissions calculées. Shopify, WooCommerce ou n'importe quel site par API.",
    siteName: 'GenZ Connect',
    locale: 'fr_FR',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    homeLink: "GenZ Connect, retour à l'accueil genz-apps.com",
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageNav: 'Langue',
  },
  languages: LANDING_LANGUAGES.filter((item) => item.lang === 'fr'),
  nav: {
    brand: 'GenZ Connect',
    links: [
      { label: 'Pour qui', href: '#pour-qui' },
      { label: 'Comment ça marche', href: '#comment' },
      { label: 'Où on en est', href: '#etat' },
      { label: 'La suite GenZ', href: '/#produits' },
    ],
    cta: { label: 'Me prévenir', href: WAITLIST },
  },
  badges: {
    available: 'Disponible',
    soon: 'En route',
  },
  hero: {
    id: 'accueil',
    eyebrow: 'Affiliation · suite GenZ',
    titleLead: 'Des promoteurs qui recommandent.',
    titleAccent: 'Des vendeurs qui récompensent.',
    subtitle:
      "Tu vends en ligne ? GenZ Connect donne à chaque promoteur un lien à lui, attribue les clics et les ventes, calcule les commissions et tient les relevés. Tu règles tes promoteurs comme tu veux : la plateforme compte, elle ne touche pas à l'argent.",
    primaryCta: { label: 'Me prévenir à l’ouverture', href: WAITLIST },
    secondaryCta: { label: 'Voir comment ça marche', href: '#comment' },
    reassurance: "Hébergé sur nos serveurs. Tes données et celles de tes promoteurs restent chez toi, exportables.",
    checks: ['Commission en pourcentage ou montant fixe', 'Shopify, WooCommerce, ou ton site par API', 'Relevés par promoteur', 'Français'],
  },
  forWho: {
    id: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour ceux qui vendent, et ceux qui font vendre.',
    text: "Deux comptes, deux tableaux de bord : le vendeur crée ses programmes et suit ce que chaque lien rapporte ; le promoteur voit ses clics, ses ventes et ce qui lui est dû.",
    profilesLabel: 'Profils',
    profiles: [
      {
        title: 'Vendeurs e-commerce',
        text: "Tu as une boutique Shopify, WooCommerce ou un site à toi. Tu fixes la commission par programme, tu invites des promoteurs, tu vois ce qu'ils rapportent et tu les règles d'après le relevé.",
      },
      {
        title: 'Promoteurs et créateurs',
        text: 'Tu recommandes des produits à ton audience. Un lien par programme, des clics comptés, des ventes attribuées, un relevé clair de ce qui t’est dû.',
      },
      {
        title: 'Équipes et agences',
        text: "Tu gères plusieurs vendeurs ou plusieurs promoteurs. Un compte par personne, les programmes séparés, les chiffres de chacun sans mélange.",
      },
    ],
  },
  how: {
    id: 'comment',
    eyebrow: 'Comment ça marche',
    title: 'Un programme, des liens, des ventes attribuées.',
    intro: 'Trois temps. Le vendeur en fait un, le promoteur un autre, la plateforme fait le troisième.',
    steps: [
      {
        title: 'Le vendeur crée un programme',
        text: "Un nom, une commission (pourcentage ou montant fixe), une devise. Puis il branche sa boutique : connecteur Shopify ou WooCommerce, ou l'API et les webhooks pour n'importe quel site.",
        who: 'le vendeur · 10 minutes',
      },
      {
        title: 'Le promoteur partage son lien',
        text: 'Chaque promoteur reçoit un lien traqué par programme. Il le met dans ses vidéos, ses posts, ses messages. Chaque clic est compté, sans cookie tiers.',
        who: 'le promoteur · 1 minute',
      },
      {
        title: 'Les ventes sont attribuées',
        text: "Quand une commande arrive, GenZ Connect la rattache au promoteur qui a amené le client, calcule la commission et l'ajoute au relevé. Le vendeur règle d'après le relevé, comme il veut.",
        who: 'la plateforme · en continu',
      },
    ],
  },
  state: {
    id: 'etat',
    eyebrow: 'Où on en est',
    title: 'Le code existe. L’ouverture publique arrive.',
    intro: "GenZ Connect est développé et testé ; il n'est pas encore ouvert aux inscriptions. Laisse ton e-mail : tu seras prévenu à l'ouverture, avec les tarifs.",
    columnsLabel: 'Ce qui est fait et ce qui arrive',
    columns: [
      {
        status: 'available',
        items: [
          { label: 'Comptes promoteur et vendeur', detail: '(inscription, connexion, espace personnel)' },
          { label: "Programmes d'affiliation", detail: '(commission en pourcentage ou montant fixe)' },
          { label: 'Liens traqués et attribution des ventes' },
          { label: 'Connecteurs Shopify et WooCommerce, API et webhooks' },
          { label: 'Tableaux de bord et relevés' },
        ],
      },
      {
        status: 'soon',
        season: 'hiver 2026',
        items: [
          { label: 'Ouverture des inscriptions sur connect.genz-apps.com' },
          { label: 'Tarifs', detail: '(frais de service clairs, résiliation libre)' },
          { label: 'Compte GenZ unique', detail: '(le même que Genz-brain)' },
          { label: 'Point hebdomadaire des conversions dans ton cerveau Genz-brain' },
        ],
      },
    ],
  },
  waitlist: {
    id: 'liste-attente',
    title: "Être prévenu à l'ouverture de GenZ Connect",
    text: 'Un e-mail à l’ouverture, avec les tarifs. Rien d’autre.',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'toi@exemple.com',
    planLabel: 'Je suis',
    defaultPlan: 'connect',
    submit: 'Me prévenir',
    success: "C'est noté. Tu seras prévenu.",
    errorPrefix: "Impossible pour l'instant : ",
    errors: {
      badEmail: 'adresse e-mail invalide',
      tooMany: 'trop de demandes, réessaie plus tard',
      network: 'serveur injoignable',
    },
  },
  plans: [{ id: 'connect', name: 'Vendeur ou promoteur · GenZ Connect' }],
  finalCta: {
    id: 'faire-vendre',
    word: 'Recommande.',
    text: 'Un lien par promoteur, des ventes attribuées, des commissions justes. Sois prévenu dès l’ouverture.',
    primary: { label: 'Me prévenir', href: WAITLIST },
    secondary: { label: 'Voir les trois produits de la suite', href: '/#produits' },
  },
  footer: {
    tagline: 'GenZ Connect · un produit Genz-apps, Algérie',
    navLabel: 'Liens du pied de page',
    links: [
      { label: 'Mentions légales et confidentialité', href: BRAIN_LEGAL_URL, external: true },
      { label: 'Genz-brain', href: '/' },
      { label: 'GenZ Diag', href: '/diag' },
      { label: 'Blog', href: '/blog' },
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
  stickyCta: { label: 'Me prévenir', href: WAITLIST },
}
