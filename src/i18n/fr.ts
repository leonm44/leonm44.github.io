// Dictionnaire français. Mêmes clés que en.ts (vérifié par le type `Dict`).
// Les textes sont écrits avec des espaces ordinaires : withFrenchTypography
// pose les espaces insécables avant : ; ! ? % et dans les « guillemets ».

import type { Dict } from './en';
import { withFrenchTypography } from './typography.mjs';

const fr: Dict = {
  // Mise en page
  'banner.sample.html':
    'Version de démonstration avec des cours <strong>simulés</strong>. Le site en ligne est reconstruit chaque jour de bourse avec les vraies données de marché.',
  'nav.label': 'Navigation principale',
  'nav.home': 'Tableau de bord',
  'nav.core': 'Cœur',
  'nav.satellite': 'Satellites',
  'nav.candlesticks': 'Lire les bougies',
  'nav.methodology': 'Méthodologie',
  'nav.watchlist': 'Ma sélection',
  'lang.label': 'Langue',
  'og.imageAlt': 'Leon Market Compass : comprendre les marchés, une bougie à la fois. Six ETF, mis à jour chaque jour de bourse.',
  'theme.toLight': 'Passer en mode clair',
  'theme.toDark': 'Passer en mode sombre',
  'brand.label': "Leon Market Compass, page d'accueil",
  'footer.disclaimer.html':
    "<strong>Ceci n'est pas un conseil en investissement.</strong> Leon Market Compass est un projet personnel, pédagogique et non commercial. Il présente uniquement des cours passés et des indicateurs calculés mécaniquement. Rien sur ce site ne constitue une recommandation, une offre ou une sollicitation d'achat ou de vente d'un instrument financier. Investir comporte un risque de perte en capital ; les performances passées ne préjugent pas des performances futures.",
  'footer.data': (source, lastSession) =>
    `Données : ${source}${lastSession ? ` · dernière séance le ${lastSession}` : ''}. Les noms d'indices et de produits sont des marques de leurs propriétaires ; ce site n'est ni affilié à ces sociétés, ni approuvé par elles.`,
  'footer.legal': 'Mentions légales et avertissement',
  'footer.about': (firstName) => (firstName ? `À propos de ${firstName}` : 'À propos'),
  'footer.bug': 'Signaler un bug',
  'footer.noTracking': 'Ni cookies, ni pistage',

  // Vocabulaire de marché
  trend: {
    Uptrend: 'Tendance haussière',
    Downtrend: 'Tendance baissière',
    Mixed: 'Tendance indécise',
    'n/a': 'n.d.',
  },
  rsiZone: {
    Overbought: 'Surachat',
    Oversold: 'Survente',
    Neutral: 'Neutre',
    'n/a': 'n.d.',
  },
  'perf.d1': '1 j',
  'perf.m1': '1 mois',
  'perf.ytd': '1er janv.',
  'perf.y1': '1 an',

  // Ma sélection
  'watch.title': 'Ma sélection',
  'watch.description': "Choisissez jusqu'à trois ETF parmi 24 et ne suivez que ceux-là. Sans compte : votre sélection tient dans un petit code dans l'adresse de la page.",
  'watch.eyebrow': 'Votre propre sélection',
  'watch.lead': (n, max) =>
    `Choisissez jusqu'à ${max} ETF parmi ${n} : les 6 suivis en détail sur ce site, plus 18 autres (régions, secteurs, obligations, immobilier, matières premières). Sans compte et sans rien enregistrer : votre sélection est un petit code dans l'adresse de la page, à mettre en favori ou à partager.`,
  'watch.codeLabel': 'Votre code',
  'watch.copyLink': 'Copier le lien',
  'watch.copied': 'Lien copié',
  'watch.enterLabel': 'Ouvrir un code',
  'watch.enterPlaceholder': 'CW8-PUST-GOLD',
  'watch.open': 'Ouvrir',
  'watch.empty': (max) => `Aucun ETF choisi pour l'instant : cochez-en jusqu'à ${max} dans la liste ci-dessous.`,
  'watch.chooseTitle': (max) => `Choisissez jusqu'à ${max} ETF`,
  'watch.chooseHint': (max) => `Cochez une case pour ajouter un ETF, décochez-la pour le retirer. ${max} au maximum, pour que la page reste lisible.`,
  'watch.groupTitle': {
    core: 'Cœur',
    satellite: 'Satellites',
    region: 'Pays et régions',
    theme: 'Secteurs et thèmes',
    asset: "Autres classes d'actifs",
  },
  'watch.group': { core: 'cœur', satellite: 'satellite', region: 'région', theme: 'thème', asset: "classe d'actifs" },
  'watch.sparkLabel': 'Évolution du cours sur trois mois',
  'watch.asOf': (date) => `Clôture du ${date}`,
  'watch.details': 'Analyse complète →',
  'watch.unavailable': "Indisponible aujourd'hui : le cours n'a pas pu être téléchargé.",
  'watch.note': (ok, total) =>
    `Tous des ETF Amundi cotés en euros sur Euronext Paris. Mêmes données que le reste du site (Euronext, Yahoo Finance en secours), mises à jour chaque soir de bourse ; ${ok} des ${total} ETF supplémentaires disponibles aujourd'hui. Ce n'est pas un conseil en investissement : cette liste donne des exemples, pas des recommandations.`,

  // Accueil
  'home.description':
    'Un tableau de bord quotidien de six ETF cotés en euros, avec des graphiques en chandeliers, des indicateurs techniques et des explications simples.',
  'home.eyebrow': 'Six ETF · une boussole · mis à jour chaque jour de bourse',
  'home.title.html': 'Comprendre les marchés,<br /><span class="gradient-text">une bougie à la fois.</span>',
  'home.lead':
    "Leon Market Compass suit trois ETF « cœur » et trois « satellites » cotés en euros sur Euronext Paris. Chaque soir, une petite chaîne de traitement télécharge les cours du jour, calcule les indicateurs classiques et reconstruit ce site.",
  'home.cta.core': 'Explorer la poche cœur',
  'home.cta.candles': 'Lire une bougie',
  'home.kpi.lastSession': 'Dernière séance',
  'home.kpi.uptrends': 'En tendance haussière',
  'home.kpi.best': 'Meilleur sur 1 an',
  'home.fullCharts': 'Tous les graphiques →',
  'home.table.eyebrow': 'Côte à côte',
  'home.table.title': "Tout l'univers d'un coup d'œil",
  'home.table.head': ['ETF', 'Cours', '1 mois', '1er janv.', '1 an', 'Volatilité', 'Perte max. 1 an', 'RSI', 'Tendance'],
  'home.table.note.html': (methodology) =>
    `Volatilité : écart-type annualisé des rendements quotidiens sur les 3 derniers mois. Perte max. : plus forte baisse d'un sommet à un creux sur les 12 derniers mois. « 1er janv. » : performance depuis le début de l'année. Définitions dans la <a href="${methodology}">Méthodologie</a>.`,
  'home.why.eyebrow': 'Pourquoi cœur et satellites ?',
  'home.why.title': 'Une façon simple de construire un portefeuille',
  'home.why.body':
    "L'essentiel de l'argent est placé dans quelques fonds indiciels larges et peu coûteux (le cœur). Des positions plus petites (les satellites) ajoutent des régions ou des actifs qui se comportent différemment : les pays émergents, ou l'or. Le but n'est pas de battre le marché chaque année, mais de savoir exactement ce que l'on possède, et pourquoi.",
  'home.etf.eyebrow': "L'ETF en une phrase",
  'home.etf.title': "Un panier qui s'achète comme une seule action",
  'home.etf.body':
    "Un ETF (Exchange-Traded Fund, aussi appelé « tracker ») détient ou reproduit tout un indice : un seul achat vous donne des centaines d'entreprises. Il s'échange en bourse toute la journée, à faible coût. L'or est ici un ETC, un cousin adossé à des lingots physiques.",

  'home.brief.eyebrow': 'Le point marché',
  'home.brief.title': (date) => `Ce qui a bougé le ${date}`,
  'home.brief.up': (name, v) => `Meilleure performance de la séance : ${name}, ${v}.`,
  'home.brief.down': (name, v) => `Plus forte baisse de la séance : ${name}, ${v}.`,
  'home.brief.flat': "Séance calme : aucun des six n'a bougé de plus de 0,5 %.",
  'home.brief.week': (best, bv, worst, wv) =>
    `Sur les cinq dernières séances, ${best} mène (${bv}) et ${worst} est à la traîne (${wv}).`,
  'home.brief.high': (name) => `${name} est à moins de 1 % de son plus haut sur un an.`,
  'home.brief.low': (name) => `${name} est à moins de 1 % de son plus bas sur un an.`,
  'home.brief.golden': (name, n) =>
    `${name} : croisement en or ${n === 0 ? "aujourd'hui" : `il y a ${n} séance${n > 1 ? 's' : ''}`}, sa moyenne à 50 jours est passée au-dessus de celle à 200 jours.`,
  'home.brief.death': (name, n) =>
    `${name} : croisement de la mort ${n === 0 ? "aujourd'hui" : `il y a ${n} séance${n > 1 ? 's' : ''}`}, sa moyenne à 50 jours est passée sous celle à 200 jours.`,
  'home.brief.overbought': (name, r) => `${name} : RSI à ${r}, en zone de surachat (hausse rapide).`,
  'home.brief.oversold': (name, r) => `${name} : RSI à ${r}, en zone de survente (baisse marquée).`,
  'home.brief.note': "Écrit automatiquement à partir des données du site, selon des règles fixes. Ce n'est pas un conseil en investissement.",
  'home.analysis.eyebrow': 'Notre analyse',
  'home.analysis.title': 'Ce que disent les chiffres',
  'home.analysis.sleeves': (core, sat) =>
    `Sur un an, la poche cœur a rapporté ${core} en moyenne, les satellites ${sat}.`,
  'home.analysis.breadth': (n, total) =>
    n === total ? `Sur un mois, les ${total} sont en hausse.` : n === 0 ? `Sur un mois, les ${total} sont en baisse.` : `Sur un mois, ${n} sur ${total} sont en hausse.`,
  'home.analysis.calm': (calm, cv, wild, wv, x) =>
    `Le plus calme : ${calm} (volatilité ${cv}). Le plus agité : ${wild} (${wv}), soit ${x} fois plus.`,
  'home.analysis.ratio': (name, perf, vol) =>
    `Meilleur rendement pour le risque pris : ${name}, ${perf} sur un an pour une volatilité de ${vol}.`,
  'home.analysis.drawdown': (name, dd, gap) =>
    `Plus forte chute sur un an : ${name}, ${dd} d'un sommet à un creux ; il reste ${gap} sous son plus haut sur un an.`,
  'home.analysis.divergeDown': (name, y1) =>
    `${name} gagne ${y1} sur un an, mais son cours est repassé sous ses moyennes à 50 et 200 jours : la tendance récente s'est retournée à la baisse.`,
  'home.analysis.divergeUp': (name, y1) =>
    `${name} perd ${y1} sur un an, mais son cours est repassé au-dessus de ses moyennes à 50 et 200 jours : la tendance récente s'est retournée à la hausse.`,
  'home.analysis.note': "Calculé à partir des chiffres du site (volatilité sur 3 mois, autres chiffres sur 1 an). Ce n'est pas un conseil en investissement.",

  // Carte du monde (accueil)
  'map.label': 'Carte du monde des pays couverts par chaque ETF de la poche cœur',
  'map.eyebrow': "Où va l'argent ?",
  'map.choices': 'ETF de la poche cœur',
  'map.countries': (n) => `${n} pays`,
  'map.open': (name) => `Voir le graphique ${name} →`,
  'map.hint': 'Cliquez sur une région de la carte ou sur un nom ci-dessus.',

  // Carte ETF et fiche détaillée
  'spark.label': "Évolution du cours sur un an",
  'detail.lastClose': 'Dernière clôture',
  'detail.m1': '1 mois',
  'detail.m3': '3 mois',
  'detail.ytd': 'Depuis le 1er janvier',
  'detail.y1': '1 an',
  'detail.vol': 'Volatilité (3 mois, annualisée)',
  'detail.mdd': 'Perte maximale (1 an)',
  'detail.range': 'Plus bas – plus haut sur 52 semaines',
  'detail.index': (index) => `Indice : ${index}`,
  'detail.keyNumbers': 'Chiffres clés',
  'detail.perfBase': (m1, m3, y1) =>
    `Performances calculées depuis les clôtures du ${m1} (1 mois), du ${m3} (3 mois) et du ${y1} (1 an).`,
  'detail.reading': 'Ce que disent les indicateurs',
  'detail.lastCandle': 'Dernière bougie :',
  'detail.auto.html': (methodology, asOf) =>
    `Texte généré automatiquement selon les règles décrites dans la <a href="${methodology}">Méthodologie</a>. Données au ${asOf}.`,

  // Graphique en chandeliers
  'chart.label': (name, n) => `Graphique en chandeliers quotidiens de ${name}, ${n} dernières séances`,
  'chart.sma': (n) => `MM ${n}`,
  'chart.rsi': 'RSI (14)',
  'chart.macd': 'MACD (12, 26, 9)',
  'chart.readout': { o: 'Ouverture', h: 'Plus haut', l: 'Plus bas', c: 'Clôture', rsi: 'RSI', hist: 'Histogramme MACD' },
  'chart.caption':
    'En haut : bougies quotidiennes et moyennes mobiles simples (MM) sur 20, 50 et 200 séances. Au milieu : RSI, avec la zone entre 30 et 70 en couleur. En bas : ligne MACD (bleue), ligne de signal (orange) et histogramme = leur différence.',

  // Pages des poches
  'sleeve.jump': 'Sur cette page',
  'core.description':
    'MSCI World, S&P 500 et STOXX Europe 600 : graphiques en chandeliers quotidiens, moyennes mobiles, RSI et MACD.',
  'core.lead':
    "Trois grands indices actions qui, à eux trois, couvrent la plupart des entreprises cotées du monde, en valeur. C'est le genre de fonds qu'un investisseur de long terme conserve pendant des décennies.",
  'core.note.html':
    "<strong>Attention aux doublons.</strong> Les États-Unis pèsent environ les deux tiers du MSCI World (68 % fin septembre 2026, source : MSCI) : détenir à la fois le MSCI World et le S&amp;P 500 revient donc à miser deux fois sur les grandes entreprises américaines. Le STOXX Europe 600 rééquilibre vers l'Europe. Savoir ce qui se recoupe, c'est la première étape pour comprendre la vraie diversification.",
  'satellite.description':
    "Asie émergente, Amérique latine émergente et or physique : graphiques, indicateurs et rôle dans la diversification d'un portefeuille.",
  'satellite.lead':
    "Les satellites sont des positions plus petites, autour du cœur. Les pays émergents apportent du potentiel de croissance (et de la volatilité) ; l'or apporte un actif qui évolue souvent à sa façon quand les actions sont sous pression.",
  'satellite.corr.eyebrow': 'La diversification, en chiffres',
  'satellite.corr.title': 'À quel point ces six actifs évoluent-ils ensemble ?',
  'satellite.corr.lead': (sessions) =>
    `Corrélation des rendements quotidiens sur les ${sessions} dernières séances. 1 signifie que deux actifs évoluent exactement ensemble, 0 qu'il n'y a pas de lien linéaire, et une valeur négative qu'ils ont tendance à évoluer en sens inverse.`,
  'satellite.corr.gold.html': (value) => `Ici, or contre MSCI World : <b class="mono">${value}</b>.`,
  'satellite.corr.note.html': (methodology) =>
    `La corrélation n'est pas stable : elle a tendance à augmenter pendant les crises, justement quand on a le plus besoin de diversification. Formule dans la <a href="${methodology}">Méthodologie</a>.`,

  // Lire les bougies
  'candles.title': 'Lire les bougies',
  'candles.description':
    "Comment lire une bougie japonaise : ouverture, plus haut, plus bas, clôture, et six figures classiques expliquées simplement.",
  'candles.eyebrow': 'Les bougies japonaises',
  'candles.h1.html': 'Une bougie = une journée de <span class="gradient-text">bourse, en quatre prix.</span>',
  'candles.lead':
    "Les graphiques en chandeliers viennent des marchands de riz japonais du XVIIIe siècle. Ils résument quatre nombres en une seule forme : on voit d'un coup d'œil qui a gagné la journée, les acheteurs ou les vendeurs.",
  'candles.anatomy.label': "Anatomie d'une bougie haussière et d'une bougie baissière",
  'candles.anatomy': {
    high: 'Plus haut',
    low: 'Plus bas',
    open: 'Ouverture',
    close: 'Clôture',
    body: 'Corps',
    upperWick: 'mèche haute',
    lowerWick: 'mèche basse',
  },
  'candles.bullish': "Haussière : clôture au-dessus de l'ouverture",
  'candles.bearish': "Baissière : clôture sous l'ouverture",
  'candles.fourPrices': 'Les quatre prix',
  'candles.defs': [
    ['Ouverture', 'Le premier prix échangé de la journée.'],
    ['Clôture', 'Le dernier prix de la journée, celui que tout le monde cite.'],
    [
      'Plus haut / plus bas',
      'Les extrêmes atteints pendant la journée, dessinés par de fins traits appelés mèches (ou ombres).',
    ],
    [
      'Corps',
      "Le rectangle entre l'ouverture et la clôture. Vert (ou creux) quand le prix a monté pendant la journée, rouge quand il a baissé.",
    ],
  ],
  'candles.reading':
    "Un long corps signale une journée décidée. De longues mèches montrent que le prix est allé loin avant d'être repoussé : le signe d'un combat entre acheteurs et vendeurs. Sur ce site, une bougie correspond à une journée de bourse sur Euronext Paris (de 9 h 05 à 17 h 35 environ pour ces ETF).",
  'candles.patterns.eyebrow': 'Six figures classiques',
  'candles.patterns.title': 'Des formes à savoir reconnaître',
  'candles.patterns.lead': 'Les bougies pâles montrent le contexte ; la bougie vive est la figure elle-même.',
  'candles.glyph': (name) => `Illustration : ${name}`,
  'candles.what': 'À quoi elle ressemble.',
  'candles.means': 'Ce que cela peut signifier.',
  'candles.real.eyebrow': 'Données réelles',
  'candles.real.title': (name) => `Les 40 dernières séances du ${name}`,
  'candles.real.lead':
    "Passez le curseur sur le graphique pour lire l'ouverture, le plus haut, le plus bas et la clôture de chaque bougie. Essayez de repérer les longues mèches et les grands corps.",
  'candles.context.title': 'Le contexte compte plus que la forme',
  'candles.context.body':
    "Un marteau isolé, au milieu de nulle part, ne veut pas dire grand-chose. Les figures comptent davantage à la fin d'une tendance nette, près d'un ancien plus haut ou plus bas, et quand les volumes les confirment. Seules, elles prédisent mal la suite.",
  'candles.further.title': 'Pour aller plus loin',
  'candles.further.html': (methodology, core) =>
    `Les bougies montrent ce qui s'est passé ; des indicateurs comme les moyennes mobiles, le RSI et le MACD résument la tendance et la dynamique derrière elles. Découvrez comment ils sont calculés dans la <a href="${methodology}">Méthodologie</a>, ou observez-les en direct sur la page <a href="${core}">Cœur</a>.`,

  // Méthodologie
  'method.title': 'Méthodologie',
  'method.description':
    "D'où viennent les données, comment fonctionne la chaîne de traitement et les formules exactes derrière chaque indicateur du site.",
  'method.eyebrow': 'Méthodologie',
  'method.h1.html': 'Pas de boîte noire : <span class="gradient-text">chaque chiffre est expliqué.</span>',
  'method.lead':
    "Tout ce qui figure sur ce site est calculé par du code écrit pour lui : aucune bibliothèque de graphiques, aucun module d'indicateurs tout fait. Cette page décrit les données, la chaîne de traitement et chaque formule, pour que n'importe quel chiffre puisse être vérifié à la main.",
  'method.universe.title': "1. L'univers suivi",
  'method.universe.body':
    "Six produits, tous émis par Amundi, cotés sur Euronext Paris et en euros : ce qu'un particulier français peut réellement acheter. Tous sont capitalisants (les dividendes sont réinvestis), donc la performance du cours est proche du rendement total.",
  'method.universe.head': ['Produit', 'Mnémonique', 'ISIN', 'Indice', 'Réplication', 'Poche'],
  'method.universe.note':
    "Les caractéristiques des produits (ISIN, indice, cotation) doivent toujours être vérifiées dans les documents officiels de l'émetteur (DIC, fiche produit) sur amundietf.fr avant toute décision.",
  'method.pipeline.title': '2. La chaîne de données',
  'method.pipeline.steps': [
    ['Planification', "Une tâche GitHub Actions tourne chaque soir de semaine, après la clôture d'Euronext."],
    [
      'Téléchargement',
      "Deux ans de cours quotidiens (ouverture, plus haut, plus bas, clôture et volume) par produit, depuis l'historique officiel d'Euronext (Yahoo Finance en secours).",
    ],
    [
      'Vérification',
      "La devise doit être l'euro, les jours manquants sont écartés, les doublons supprimés, et toute variation quotidienne de plus de 25 % est rejetée comme donnée erronée.",
    ],
    [
      'Calcul',
      'Indicateurs, performances, risque, corrélations et commentaires automatiques (en anglais et en français), écrits dans un seul fichier JSON.',
    ],
    ['Construction et mise en ligne', 'Astro génère les pages statiques et les graphiques ; GitHub Pages les publie.'],
  ],
  'method.failsafe.html': (generated) =>
    `<strong>Sûr par conception.</strong> Si une série ne peut être récupérée auprès d'aucune des deux sources ou échoue à la vérification, la tâche s'arrête et la version précédente du site reste en ligne : des données anciennes sont affichées avec leur date, des données fausses ne sont jamais publiées. Dernier fichier de données généré le ${generated}.`,
  'method.download.title': 'Télécharger les données',
  'method.download.body':
    "Les cours quotidiens bruts derrière chaque chiffre du site, en fichiers CSV à ouvrir dans Excel, LibreOffice ou Google Sheets. Vérifiez vous-même n'importe quel nombre.",
  'method.download.all': 'Tous les cours de clôture (un fichier)',
  'method.download.note': (rows, from, to) =>
    `Fichiers par produit : date, ouverture, plus haut, plus bas, clôture, volume ; environ ${rows} séances du ${from} au ${to}. Source : Euronext. Mis à jour chaque jour de bourse, uniquement pour vérification et usage pédagogique non commercial.`,
  'method.formulas.title': '3. Indicateurs et formules',
  'method.notation.html':
    'Notation : <code>C<sub>t</sub></code> est la clôture de la séance <code>t</code>, <code>n</code> la période.',
  'method.sma.title': 'Moyenne mobile simple (MM 20, 50, 200)',
  'method.sma.formula.html': 'MM<sub>n</sub>(t) = (C<sub>t</sub> + C<sub>t-1</sub> + … + C<sub>t-n+1</sub>) / n',
  'method.sma.body':
    "La moyenne des clôtures des n dernières séances (en anglais SMA, simple moving average). Elle lisse le bruit quotidien ; la moyenne sur 200 séances est la ligne de tendance de long terme classique.",
  'method.ema.title': 'Moyenne mobile exponentielle (MME)',
  'method.ema.formula.html': 'MME(t) = α·C<sub>t</sub> + (1 − α)·MME(t−1), &nbsp;α = 2 / (n + 1)',
  'method.ema.body':
    "Elle donne plus de poids aux cours récents. Elle démarre à partir de la moyenne simple des n premières valeurs. Elle sert au calcul du MACD.",
  'method.rsi.title': 'RSI (14), Wilder 1978',
  'method.rsi.formula.html':
    'G = gain moyen, L = perte moyenne sur 14 séances<br />G(t) = (13·G(t−1) + gain<sub>t</sub>) / 14 &nbsp;(idem pour L)<br />RSI = 100 − 100 / (1 + G / L)',
  'method.rsi.body':
    "Entre 0 et 100. Au-dessus de 70 : surachat (une hausse rapide). En dessous de 30 : survente (une baisse rapide). Testé avec l'exemple chiffré publié par Wilder.",
  'method.macd.title': 'MACD (12, 26, 9), Appel',
  'method.macd.formula.html':
    'MACD = MME<sub>12</sub>(C) − MME<sub>26</sub>(C)<br />Signal = MME<sub>9</sub>(MACD)<br />Histogramme = MACD − Signal',
  'method.macd.body':
    "Mesure la dynamique (le « momentum »). Un histogramme positif signifie que la dynamique de court terme s'améliore par rapport à sa moyenne récente.",
  'method.vol.title': 'Volatilité (annualisée, 3 mois)',
  'method.vol.formula.html':
    'r<sub>t</sub> = ln(C<sub>t</sub> / C<sub>t−1</sub>), &nbsp;σ<sub>ann</sub> = écart-type(r sur 63 séances) × √252',
  'method.vol.body':
    "L'ampleur habituelle des variations du cours. 15 % signifie qu'une année « normale » (à un écart-type) varie d'environ ±15 %.",
  'method.mdd.title': 'Perte maximale et corrélation',
  'method.mdd.formula.html':
    'DD(t) = C<sub>t</sub> / max(C<sub>0..t</sub>) − 1, &nbsp;MDD = min DD<br />ρ(A,B) = cov(r<sub>A</sub>, r<sub>B</sub>) / (σ<sub>A</sub>·σ<sub>B</sub>)',
  'method.mdd.body':
    "Perte maximale (en anglais max drawdown) : la pire baisse d'un sommet à un creux sur 12 mois. Corrélation : coefficient de Pearson, calculé sur les rendements logarithmiques quotidiens alignés par date, sur 252 séances.",
  'method.windows.title': 'Périodes de performance',
  'method.windows.body':
    "Les performances 1 mois, 3 mois et 1 an comparent la dernière clôture à celle du même jour calendaire un, trois et douze mois plus tôt (ou de la dernière séance précédente si ce jour n'était pas un jour de bourse). La performance depuis le 1er janvier la compare à la dernière clôture de l'année précédente. Les dates de référence sont indiquées sous les chiffres clés de chaque ETF. Ce sont des performances de cours de fonds capitalisants, avant frais de courtage et impôts.",
  'method.rules.title': '4. Comment les commentaires automatiques sont rédigés',
  'method.rules.lead':
    "L'encadré « Ce que disent les indicateurs » de chaque ETF est produit par des règles fixes, ni par un humain ni par une IA, en français et en anglais :",
  'method.rules.head': ['Signal', 'Règle'],
  'method.rules.rows': [
    ['Tendance haussière', 'Clôture > MM 50 > MM 200'],
    ['Tendance baissière', 'Clôture < MM 50 < MM 200'],
    ['Tendance indécise', 'Tout autre ordre'],
    ['Golden cross / death cross (croisement haussier / baissier)', 'La MM 50 est passée au-dessus / en dessous de la MM 200 au cours des 20 dernières séances'],
    ['Surachat / survente', 'RSI ≥ 70 / RSI ≤ 30'],
    ['Dynamique en amélioration / perte de vitesse', 'Histogramme MACD > 0 / < 0'],
    [
      'Figure de bougie',
      "Avalement, doji (corps < 10 % de l'amplitude), marteau / étoile filante (mèche ≥ 2 × le corps), grande bougie (corps > 80 % de l'amplitude), vérifiée sur la dernière séance",
    ],
  ],
  'method.limits.title': '5. Limites',
  'method.limits': [
    "Les indicateurs techniques décrivent le passé. Seuls, ils n'ont aucune capacité prouvée à prédire les cours futurs.",
    "Le cours de bourse d'un ETF peut s'écarter légèrement de sa valeur liquidative (prime ou décote), surtout à l'ouverture.",
    "Des données quotidiennes issues d'une source gratuite peuvent contenir des erreurs ou des trous ; l'étape de vérification réduit ce risque sans le supprimer.",
    'Rien ici ne tient compte des frais, des impôts ni de la situation personnelle de chacun.',
  ],

  // À propos
  'about.title': (firstName) => (firstName ? `À propos de ${firstName}` : 'À propos'),
  'about.description': "Qui se cache derrière Leon Market Compass, pourquoi ce site existe et ce qu'il démontre.",
  'about.eyebrow': 'À propos',
  'about.hi.html': (firstName) => `Bonjour, moi c'est <span class="gradient-text">${firstName}</span>.`,
  'about.me': 'À propos de moi',
  'about.soonTitle': 'À propos',
  'about.soon': 'Cette page arrive bientôt.',
  'about.whyMarkets': 'Pourquoi les marchés',
  'about.whySite': 'Pourquoi ce site',
  'about.whySite.html': (methodology) =>
    `J'ai créé Leon Market Compass pour suivre chaque jour une répartition simple d'ETF, entre cœur et satellites, et pour apprendre en pratiquant. Rien ne sort d'une boîte noire : les cours sont téléchargés depuis Euronext chaque soir, et chaque indicateur est calculé par du code écrit pour le site et documenté sur la page <a href="${methodology}">Méthodologie</a>.`,
  'about.lookingFor': 'Ce que je recherche',
  'about.shows': 'Ce que montre ce projet',
  'about.otherSkills': 'Autres compétences',
  'about.contact': 'Me contacter',
  'about.cv': 'Télécharger mon CV (PDF)',

  // Mentions légales
  'legal.title': 'Mentions légales',
  'legal.description':
    'Mentions légales, avertissement financier, sources des données, marques et données personnelles de Leon Market Compass.',
};

export default withFrenchTypography(fr) as Dict;
