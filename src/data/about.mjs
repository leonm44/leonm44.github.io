// Content of the About page (/about and /fr/about). Edit this file only; the
// page renders whatever is filled in and skips empty fields.
// The page and its footer link stay hidden until `published` is true, so a
// half-filled draft is never put online by accident.
// Text fields come in English (en) and French (fr). An empty French field
// falls back to the English text.

export const ABOUT = {
  published: false,

  firstName: 'Léon', // first name only

  // One or two short paragraphs, in your own words: who you are, what you study or do.
  bio: {
    en: [
      "I'm a high-school student in France, in seconde (the first year of lycée).",
      'Leon Market Compass is my personal project to learn how financial markets work, by building a real tool and checking every number myself.',
    ],
    fr: [
      'Je suis lycéen en France, en classe de seconde.',
      "Leon Market Compass est mon projet personnel pour comprendre comment fonctionnent les marchés financiers, en construisant un vrai outil et en vérifiant moi-même chaque chiffre.",
    ],
  },

  // Where the interest in markets comes from (one or two sentences).
  why: {
    en: 'It started with curiosity. I wanted to discover the world of financial markets: what makes prices move, how an index like the MSCI World is built, and what a candlestick chart actually tells you. Building this site turned out to be the best way to find out.',
    fr: "Tout est parti de la curiosité. Je voulais découvrir le monde des marchés financiers : ce qui fait bouger les cours, comment est construit un indice comme le MSCI World, et ce que raconte vraiment un graphique en chandeliers. Construire ce site s'est révélé la meilleure façon de le découvrir.",
  },

  // What you are looking for, e.g. 'An internship in market analysis from June 2027.'
  lookingFor: { en: '', fr: '' },

  // Your own skills, e.g. ['Excel', 'Python', 'Technical analysis', 'English (fluent)'].
  skills: { en: [], fr: [] },

  links: {
    linkedin: '', // full URL
    cv: '', // file name of a PDF placed in /public, e.g. 'cv.pdf'
    github: 'https://github.com/leonm44',
  },
};

// What this project demonstrates: facts about the site itself, true whoever writes the bio.
export const PROJECT_SKILLS = {
  en: [
    'Daily data pipeline: official Euronext prices fetched, validated and published automatically (GitHub Actions)',
    'Technical indicators coded from scratch (SMA, EMA, RSI, MACD, volatility, drawdown, correlation) and unit-tested against reference values',
    'Figures checked by hand against the exchange data; bugs found and fixed (rounding, performance windows)',
    'Static website built with Astro, SVG charts without any charting library, no cookies or tracking',
    'Fully bilingual site (English and French), including the automatic market commentary',
  ],
  fr: [
    'Chaîne de données quotidienne : cours officiels Euronext récupérés, vérifiés et publiés automatiquement (GitHub Actions)',
    'Indicateurs techniques codés de zéro (moyennes mobiles, RSI, MACD, volatilité, perte maximale, corrélation) et testés contre des valeurs de référence',
    'Chiffres vérifiés à la main avec les données de la bourse ; bugs trouvés et corrigés (arrondis, périodes de performance)',
    "Site statique construit avec Astro, graphiques SVG sans bibliothèque de graphiques, sans cookies ni pistage",
    'Site entièrement bilingue (anglais et français), y compris les commentaires de marché automatiques',
  ],
};
