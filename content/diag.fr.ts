// Page produit GenZ Diag (/diag), en français. Rien d'inventé : ce que fait le code de genz-diag (lot 0, déc. 2026).
// Pas de prix tant que la grille n'est pas validée : badge « En route » et liste d'attente.

import { BRAIN_LEGAL_URL } from '@/lib/brain'
import { LANDING_LANGUAGES } from './landing.types'
import type { ProductPageContent } from './product.types'

const WAITLIST = '#liste-attente'

export const diagFr: ProductPageContent = {
  lang: 'fr',
  dir: 'ltr',
  path: '/diag',
  key: 'diag',
  status: 'soon',
  meta: {
    title: 'GenZ Diag — Sache si ta pub peut être rentable, avant de la payer.',
    description:
      "Diagnostic media buying pour l'e-commerce en paiement à la livraison : un questionnaire, deux agents IA qui se contredisent, un media buyer qui relit. Marge, taux de livraison, CPA maximal : calculés, pas devinés.",
    siteName: 'GenZ Diag',
    locale: 'fr_FR',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    homeLink: "GenZ Diag, retour à l'accueil genz-apps.com",
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageNav: 'Langue',
  },
  languages: LANDING_LANGUAGES.filter((item) => item.lang === 'fr'),
  nav: {
    brand: 'GenZ Diag',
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
    eyebrow: 'Diagnostic media buying · suite GenZ',
    titleLead: 'Sache si ta pub peut être rentable.',
    titleAccent: 'Avant de la payer.',
    subtitle:
      "Tu vends en paiement à la livraison et tu veux lancer ou relancer la publicité ? GenZ Diag lit ton activité : prix, coût, confirmation, livraison, retours. Deux agents IA écrivent un diagnostic puis le contredisent ; un media buyer relit et tranche. Tu repars avec un plan P0 / P1 / P2 et le CPA à ne pas dépasser.",
    primaryCta: { label: 'Me prévenir à l’ouverture', href: WAITLIST },
    secondaryCta: { label: 'Voir comment ça marche', href: '#comment' },
    reassurance: "Aucun chiffre inventé : ce qui manque est listé comme manquant, pas rempli au hasard.",
    checks: ['Économie unitaire calculée', 'Diagnostic puis contre-analyse', 'Relu par un media buyer', 'Rapport PDF'],
  },
  forWho: {
    id: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour ceux qui vendent à la livraison et dépensent en pub.',
    text: "Le marché algérien vend en paiement à la livraison : la métrique qui compte, c'est la commande livrée, pas le clic. GenZ Diag part de là.",
    profilesLabel: 'Profils',
    profiles: [
      {
        title: 'E-commerçants qui débutent',
        text: 'Tu vends déjà par messages privés et tu veux une page de vente, une publicité mesurée et une confirmation qui tient. Le diagnostic te dit par quoi commencer, dans l’ordre.',
      },
      {
        title: 'E-commerçants qui veulent scaler',
        text: 'Tu as des commandes par jour et tu veux en faire plus sans casser ta marge. Le diagnostic calcule ton CPA maximal admissible et pointe ce qui fuit : confirmation, retours, livraison.',
      },
      {
        title: 'Media buyers et agences',
        text: "Tu reçois des prospects et chaque diagnostic te coûte des heures. L'outil prépare le dossier, les deux agents font le premier travail, tu relis, tu corriges par le chat, tu exportes le PDF.",
      },
    ],
  },
  how: {
    id: 'comment',
    eyebrow: 'Comment ça marche',
    title: 'Un questionnaire. Deux agents. Un humain qui tranche.',
    intro: 'Le prospect répond, les agents travaillent, le media buyer relit : le diagnostic arrive sous 48 heures.',
    steps: [
      {
        title: 'Tu réponds au questionnaire',
        text: 'Produits, prix et coûts, commandes par jour, confirmation, livraison, retours, publicité, objectifs. Les questions s’adaptent à ton niveau : débutant, intermédiaire ou avancé.',
        who: 'toi · 15 minutes',
      },
      {
        title: 'Deux agents écrivent, puis se contredisent',
        text: "Le premier agent classe ton activité, calcule l'économie unitaire (marge, commandes réellement livrées, CPA maximal) et écrit le diagnostic et le plan P0 / P1 / P2. Le second cherche les hypothèses déguisées en faits, les risques, les questions à poser.",
        who: 'les agents · quelques minutes',
      },
      {
        title: 'Un media buyer relit et valide',
        text: 'Il corrige par le chat (une question ajoutée, un risque, un point de critique), planifie la restitution et exporte la fiche PDF. Rien ne part sans sa relecture.',
        who: 'le media buyer · sous 48 h',
      },
    ],
  },
  state: {
    id: 'etat',
    eyebrow: 'Où on en est',
    title: 'L’outil tourne. L’ouverture publique arrive.',
    intro: "GenZ Diag est développé et vérifié de bout en bout ; il n'est pas encore en ligne pour le public. Laisse ton e-mail : tu seras prévenu à l'ouverture, avec les tarifs.",
    columnsLabel: 'Ce qui est fait et ce qui arrive',
    columns: [
      {
        status: 'available',
        items: [
          { label: 'Questionnaire de diagnostic adapté au niveau', detail: '(7 étapes, lien unique par client)' },
          { label: 'Économie unitaire calculée en code', detail: '(marge, livraison réelle, CPA maximal)' },
          { label: 'Deux agents IA : diagnostic puis contre-analyse' },
          { label: 'Espace media buyer : chat qui édite le rapport, planner, tâches, message WhatsApp prêt' },
          { label: 'Fiche de diagnostic en PDF' },
        ],
      },
      {
        status: 'soon',
        season: 'hiver 2026',
        items: [
          { label: 'Ouverture sur diag.genz-apps.com' },
          { label: 'Tarifs', detail: '(forfait par dossier, abonnement media buyer ; grille à valider)' },
          { label: 'Compte GenZ unique', detail: '(le même que Genz-brain)' },
          { label: 'Un rapport validé devient une note et un projet dans ton cerveau Genz-brain' },
        ],
      },
    ],
  },
  waitlist: {
    id: 'liste-attente',
    title: "Être prévenu à l'ouverture de GenZ Diag",
    text: 'Un e-mail à l’ouverture, avec les tarifs. Rien d’autre.',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'toi@exemple.com',
    planLabel: 'Je suis',
    defaultPlan: 'diag',
    submit: 'Me prévenir',
    success: "C'est noté. Tu seras prévenu.",
    errorPrefix: "Impossible pour l'instant : ",
    errors: {
      badEmail: 'adresse e-mail invalide',
      tooMany: 'trop de demandes, réessaie plus tard',
      network: 'serveur injoignable',
    },
  },
  plans: [{ id: 'diag', name: 'E-commerçant ou media buyer · GenZ Diag' }],
  finalCta: {
    id: 'diagnostique',
    word: 'Mesure.',
    text: 'Avant le premier dinar de publicité, sache ce que ton activité peut payer par commande. Sois prévenu dès l’ouverture.',
    primary: { label: 'Me prévenir', href: WAITLIST },
    secondary: { label: 'Voir les trois produits de la suite', href: '/#produits' },
  },
  footer: {
    tagline: 'GenZ Diag · un produit Genz-apps, Algérie',
    navLabel: 'Liens du pied de page',
    links: [
      { label: 'Mentions légales et confidentialité', href: BRAIN_LEGAL_URL, external: true },
      { label: 'Genz-brain', href: '/' },
      { label: 'GenZ Connect', href: '/connect' },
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
