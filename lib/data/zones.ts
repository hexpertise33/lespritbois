// =========================================================================
// L'ESPRIT BOIS, pages de zone.
//
// Une page de zone n'existe que si l'entreprise a réellement travaillé dans
// le secteur. Chaque zone cite ses chantiers par leur commune, leur contrainte
// et leur durée réelles, les mêmes que /realisations, sans les réécrire à
// l'avantage de la page.
//
// ⚠️ Règle non négociable : ne jamais créer une zone « pour le mot-clé ». Une
// page sans chantier de la zone est une doorway page, que Google traite comme
// telle. Si vous voulez couvrir un secteur où nous n'avons pas encore posé,
// attendez le premier chantier.
//
// Bassin d'Arcachon : l'entreprise y a déjà rendez-vous et chantiers
// (confirmé le 15/10/2026) et y ouvre une agence en janvier 2027. Premier
// chantier du Bassin publié le 15/10/2026 : la surélévation du Pyla-sur-Mer
// (id 'pyla-sur-mer'). Les pages n'en citent pas d'autre tant qu'il n'est pas
// documenté.
// =========================================================================

import type { Avis } from '@/lib/data/avis';
import { AGENCE_LA_TESTE } from '@/lib/data/navigation';

/** Ouverture de la section accès des pages du Bassin. Une seule phrase pour les
 *  quatre pages : en janvier, c'est ici qu'on passe au passé composé. */
const ACCES_PREFIXE = `Nous intervenons déjà sur tout le Bassin, et nous y ouvrons une agence au ${AGENCE_LA_TESTE.rue}, à ${AGENCE_LA_TESTE.ville}, en ${AGENCE_LA_TESTE.ouverture}. `;

const ACCES_LIEN = {
  href: AGENCE_LA_TESTE.slug,
  texte: `Notre agence de ${AGENCE_LA_TESTE.ville}`,
};

export type Zone = {
  slug: string;
  /** Nom du secteur tel qu'un habitant le dit. */
  nom: string;
  /** Article et préposition qui précèdent `nom` dans une phrase : « sur le »
   *  Bassin d'Arcachon, « dans l' » Entre-deux-Mers, « en » Gironde. Sans lui,
   *  les titres générés par le gabarit seraient agrammaticaux. */
  article: string;
  /** Ouvrage traité, sur une page d'offre d'un secteur qui en compte plusieurs.
   *  Sert de dernier niveau du fil d'Ariane, sous la page mère : le secteur y est
   *  déjà nommé, le répéter donnerait « Bassin d'Arcachon / Bassin d'Arcachon ». */
  ouvrage?: string;
  /** Page mère du secteur, quand celui-ci a plusieurs pages d'offre. */
  parent?: { slug: string; nom: string };
  /** Pages d'offre du secteur : toutes depuis la page mère, les autres depuis
   *  une page d'offre. Chacune doit traiter une contrainte technique distincte,
   *  quatre pages qui redisent la même chose sont des doorway pages, quel que
   *  soit le soin mis à l'écriture. */
  offres?: {
    slug: string;
    titre: string;
    resume: string;
    /** Picto affiché quand la carte n'a pas de vignette. À prendre dans le
     *  sous-ensemble de police embarqué, sinon le nom s'affiche en clair. */
    icone?: string;
    /** Vignette de la carte. Sur une page mère, les offres sont la charge utile :
     *  deux lignes de texte ne suffisent pas, il faut des cartes qu'on voie. */
    src?: string;
    w?: number;
    h?: number;
    alt?: string;
  }[];
  /** Libellé du projet transmis à /api/contact par le formulaire de la page.
   *  C'est lui qui permet de distinguer un lead du Bassin d'un lead de la
   *  landing publicitaire dans la boîte mail. */
  projet: string;
  /** Communes citées, de la plus proche de l'atelier à la plus lointaine. */
  communes: string[];
  title: string;
  description: string;
  keywords: string;
  h1: string;
  chapo: string;
  cover: string;
  coverW: number;
  coverH: number;
  coverAlt: string;
  /** Ce qui distingue vraiment ce secteur, techniquement. Pas du remplissage
   *  géographique : la raison pour laquelle un chantier y est différent. */
  contexte: { titre: string; paragraphes: string[] };
  /** Variante du contexte en tuiles, pour les pages mères.
   *
   *  Une page mère s'oriente, elle ne se lit pas : son rôle est d'envoyer le
   *  visiteur sur la bonne page d'offre en quelques secondes. Quatre paragraphes
   *  d'affilée, soit environ 400 mots sans respiration, faisaient exactement
   *  l'inverse. Quand ce champ est renseigné, il remplace `contexte.paragraphes`
   *  à l'affichage ; le texte long reste sur les pages d'offre, qui sont faites
   *  pour la profondeur. */
  contexteTuiles?: {
    titre: string;
    texte: string;
    /** Nom d'icône Material Symbols. ⚠️ La police est sous-ensemblée à 64
     *  glyphes (voir app/globals.css) : un nom absent s'affiche en toutes
     *  lettres à l'écran. */
    icone: string;
  }[];
  /** Phrase de bascule sous les tuiles, qui justifie l'existence des pages filles. */
  contexteChute?: string;
  /** Les paragraphes de `contexte` rendus en blocs titrés, chacun suivi de ce
   *  que nous faisons de la contrainte. Un bloc par paragraphe, dans l'ordre :
   *  une page qui énumère des difficultés sans dire qu'elle sait les traiter
   *  inquiète le visiteur au lieu de le mettre en confiance. */
  contexteBlocs?: { icone: string; titre: string; reponse: string }[];
  /** Photos qui accompagnent les deux sections du haut de page. Sans elles,
   *  le visiteur traverse trois écrans de texte et de cartes avant de voir
   *  un seul ouvrage. Chaque zone donne les siennes : une page pergola ne
   *  peut pas illustrer sa méthode avec une ossature. */
  /** Fragment du `h1` mis en couleur. Sert à porter la promesse dans le
   *  titre lui-même plutôt que dans un encart posé à côté : c'est la seule
   *  ligne que tout le monde lit. Doit apparaître tel quel dans `h1`. */
  accent?: string;
  visuelApports?: { src: string; w: number; h: number; alt: string };
  visuelDeroule?: { src: string; w: number; h: number; alt: string };
  /** Ce que comprend l'ouvrage, poste par poste. Un visiteur qui compare des
   *  devis a besoin de savoir où s'arrête la prestation et quels choix lui
   *  restent : structure, isolation, finition extérieure, menuiseries. */
  composition?: {
    titre: string;
    chapo: string;
    elements: { icone: string; titre: string; texte: string }[];
  };
  /** Sujets servant à choisir les avis clients affichés sur la page. */
  avisSujets?: Avis['sujets'];
  /** Schéma technique illustrant l'argument central de la page, affiché juste
   *  après le contexte. Dessiné, pas photographié : sur un sujet comme la
   *  reprise de charge sous le sable, aucune photo ne montre ce qui compte,
   *  c'est sous la terrasse. Aucun concurrent du secteur n'en publie.
   *
   *  `legende` porte l'information, pas la décoration : elle doit se suffire à
   *  elle-même pour qui ne regarde que les images. */
  schema?: { src: string; w: number; h: number; alt: string; legende: string };
  /** Photos de chantier supplémentaires, en complément de la fiche chantier.
   *
   *  Ajouté le 24/08/2026 : le gabarit n'affichait que deux images de contenu,
   *  la photo de fond du héros et celle de la fiche chantier, sur des pages
   *  de plusieurs milliers de pixels. Pour un métier qui se vend à l'œil, c'est
   *  insuffisant.
   *
   *  ⚠️ La légende nomme toujours la commune réelle du chantier. Montrer une
   *  pergola de Montussan sur une page du Bassin est honnête tant que la page
   *  ne laisse pas croire qu'elle y a été posée. */
  galerie?: { src: string; w: number; h: number; alt: string; legende: string }[];
  /** Identifiants des chantiers de /realisations à mettre en avant. */
  chantiers: string[];
  /** Titre et introduction de la section chantiers. À renseigner quand la zone n'a pas
   *  encore de chantier à elle : le gabarit annonce sinon « nos N chantiers dans le
   *  secteur », ce qui serait faux. */
  chantiersTitre?: string;
  chantiersIntro?: string;
  /** Distance et temps depuis l'atelier des Billaux, vérifiés à la carte. */
  acces: string;
  /** Titre de la section accès. Par défaut « Depuis l'atelier des Billaux » ;
   *  le Bassin le remplace depuis l'annonce de l'agence de La Teste-de-Buch. */
  accesTitre?: string;
  /** Lien affiché sous le texte d'accès, vers une page d'agence. */
  accesLien?: { href: string; texte: string };
  /** Guides du blog à rattacher au secteur.
   *
   *  Search Console, 22/08/2026 : huit pages sont « détectées, actuellement non
   *  indexées », c'est-à-dire connues de Google mais jamais explorées, dont
   *  cinq articles et l'index /blog lui-même. Le maillage existant ne suffit
   *  pas : ces articles reçoivent déjà 5 à 9 liens. Une page neuve, que Google
   *  explore pour la première fois, ouvre un chemin d'exploration qui n'existait
   *  pas. C'est à cela que sert cette liste, pas à faire du volume de liens. */
  guides: { slug: string; titre: string; pourquoi: string }[];
  faq: { q: string; r: string }[];
};

export const ZONES: Zone[] = [
  {
    slug: 'pergola-carport-entre-deux-mers',
    nom: 'Entre-deux-Mers',
    article: "dans l'",
    projet: 'Pergola ou carport, Entre-deux-Mers',
    communes: [
      'Génissac',
      'Moulon',
      'Rauzan',
      'Saint-Pey-de-Castets',
      'Capian',
      'Créon',
      'Branne',
      'Targon',
    ],
    title: 'Pergola, carport et terrasse en Entre-deux-Mers',
    description:
      "Pergolas, carports et terrasses sur mesure en Entre-deux-Mers : cinq chantiers racontés à Génissac, Moulon, Rauzan, Saint-Pey-de-Castets et Capian.",
    keywords:
      'pergola Entre-deux-Mers, carport Entre-deux-Mers, terrasse bois Entre-deux-Mers, pergola Créon, carport Rauzan, terrasse Moulon, artisan bois Entre-deux-Mers',
    h1: 'Pergolas, carports et terrasses en Entre-deux-Mers',
    chapo:
      "Cinq de nos treize chantiers documentés sont en Entre-deux-Mers. C'est le secteur où nous posons le plus, et celui dont les terrains nous ont le plus appris.",
    /* Couverture changée le 24/08/2026. La précédente était une photo en
       portrait (825 × 1100) : dans un bandeau large, `object-cover` n'en gardait
       qu'une bande centrale, la façade, et le voile du héros achevait de la
       noircir. Celle-ci fait 1200 × 646, presque le format du bandeau, donc
       quasiment aucun recadrage. Elle montre en plus les vis de fondation au
       pied des poteaux, c'est-à-dire l'argument que défendent le texte et le
       schéma juste en dessous. */
    cover: '/images/source-adefrance/Carport-bois-Libourne-3.webp',
    coverW: 1200,
    coverH: 646,
    coverAlt:
      "Carport bois autoporté à couverture bac acier pour trois véhicules, posé sur terrain en pente à Capian, vis de fondation visibles au pied des poteaux",
    contexte: {
      titre: 'Ce que le relief de l’Entre-deux-Mers impose à un ouvrage',
      paragraphes: [
        "L'Entre-deux-Mers n'est pas une plaine. Entre Génissac et Rauzan, les parcelles sont en coteau, souvent orientées plein sud pour la vigne, et les maisons qui s'y sont installées ont hérité de cette exposition. C'est excellent en février et invivable en juillet, ce qui explique la proportion de pergolas dans ce que nous y posons.",
        "Le relief a une conséquence directe sur les fondations, et sur le budget. Sur un sol horizontal, on coule une dalle ou des plots et l'affaire est réglée ; en pente, une dalle suppose un terrassement, un décaissement et un soutènement, une bonne part de l'enveloppe dépensée avant d'avoir posé le premier poteau. À Capian, pour un carport bois de 6 × 9 mètres à trois véhicules, nous avons fondé sur des vis de fondation d'un mètre cinquante, vissées directement dans le sol : chaque pied se règle indépendamment en hauteur, ce qui rattrape la pente sans toucher au terrain. Pas de béton, pas d'évacuation de terre, pas de délai de séchage.",
        "Le sous-sol change avec l'altitude, et cela se sent à la fondation. Les plateaux reposent sur le calcaire à astéries, celui-là même qui a servi de pierre de construction dans toute la région : il porte très bien, mais il se creuse mal, et une réservation qu'on croyait faite à la tarière se termine parfois au brise-roche. Les vallons, eux, sont sur molasses, plus tendres, plus sensibles à l'eau. Nous sondons avant de chiffrer plutôt que de découvrir le jour de la pose.",
        "Enfin, ces communes viticoles comptent beaucoup d'églises et de bâtis anciens protégés. Une parcelle située dans le périmètre des abords d'un monument historique fait passer la demande d'urbanisme par l'avis de l'Architecte des Bâtiments de France : la teinte, la pente de toiture et parfois le matériau de couverture sont alors regardés. Cela ne bloque rien, mais cela change le calendrier. Nous vérifions ce point au relevé, avant de dessiner, plutôt qu'après un refus.",
      ],
    },
    schema: {
      src: '/images/schemas/fonder-en-coteau-dalle-ou-vis.svg',
      w: 960,
      h: 460,
      alt: "Comparaison en coupe entre une dalle sur terrain en pente, qui impose décaissement et mur de soutènement, et des vis de fondation réglées chacune à sa hauteur",
      legende:
        "Sur un coteau, le choix de fondation décide du budget avant qu'un seul poteau soit posé. À gauche, la dalle suppose de corriger le terrain : décaissement, soutènement, terre à évacuer. À droite, chaque vis se règle en hauteur et le terrain reste en place. C'est ce que nous avons fait à Capian.",
    },
    chantiers: ['saint-pey-de-castets', 'capian', 'moulon', 'genissac', 'rauzan'],
    guides: [
      {
        slug: 'pergola-bois-ou-bioclimatique',
        titre: 'Pergola bois ou bioclimatique : que choisir ?',
        pourquoi:
          "La question qui revient le plus sur un coteau plein sud, où l'ombre doit se régler et pas seulement se poser.",
      },
      {
        slug: 'carport-aluminium-ou-bois-comparatif',
        titre: 'Carport aluminium ou bois : le comparatif',
        pourquoi:
          'Le comparatif poste par poste, utile avant de dessiner une structure sur terrain en pente.',
      },
      {
        slug: 'pool-house-bois-guide',
        titre: 'Pool house bois : règles, usages et budget',
        pourquoi:
          "Emprise au sol et raccordements, les deux points qui décident du projet avant l'esthétique.",
      },
    ],
    acces:
      "L'atelier est aux Billaux, au confluent de l'Isle et de la Dordogne : nous sommes en Libournais, sur l'autre rive, à quelques minutes de l'entrée nord de l'Entre-deux-Mers. Génissac et Moulon sont à une quinzaine de minutes, Rauzan et Saint-Pey-de-Castets à une demi-heure, Capian plus au sud. Nous n'y sous-traitons rien : les équipes qui relèvent sont celles qui posent.",
    faq: [
      {
        q: 'Intervenez-vous à Créon, Targon ou Branne ?',
        r: "Oui. Nos chantiers documentés vont de Génissac à Capian, ce qui couvre du nord au sud l'essentiel de l'Entre-deux-Mers, et Branne se trouve sur cet axe. Le déplacement pour le relevé et le devis est gratuit, quelle que soit la commune du secteur.",
      },
      {
        q: 'Une pergola sur un terrain en pente coûte-t-elle plus cher ?',
        r: "Pas systématiquement, mais elle se fonde différemment. Ce qui coûte en pente, ce n'est pas la structure : c'est le terrassement qu'une dalle impose. À Capian, le carport a été fondé sur vis d'un mètre cinquante, chaque pied réglable en hauteur, la pente est rattrapée dans la fondation, sans décaissement ni soutènement, et le budget passe dans l'ouvrage plutôt que dans le sol.",
      },
      {
        q: 'Faut-il une autorisation pour une pergola en Entre-deux-Mers ?',
        r: "Cela dépend de la surface créée et du PLU de votre commune, pas du secteur. Les seuils nationaux et le détail de la démarche sont expliqués dans notre guide des autorisations d'urbanisme. En revanche, si votre parcelle est dans le périmètre des abords d'un monument historique, l'instruction passe par l'avis de l'Architecte des Bâtiments de France : nous le vérifions au relevé.",
      },
    ],
  },
  {
    slug: 'constructeur-ossature-bois-gironde',
    nom: 'Gironde',
    article: 'en',
    projet: 'Ossature bois, Gironde',
    communes: ['Génissac', 'Rauzan', 'Libourne', 'Les Billaux', 'Coutras', 'Castillon-la-Bataille'],
    title: 'Constructeur maison bois en Gironde : ossature et extension',
    description:
      "Constructeur de maisons bois et d'extensions à ossature bois en Gironde (33), près de Libourne : trois chantiers racontés, dont une maison de 150 m².",
    keywords:
      'constructeur maison bois Gironde, maison bois Gironde, maison ossature bois Gironde, ossature bois 33, constructeur ossature bois Gironde, extension ossature bois Gironde, maison ossature bois Gironde, extension bois Libourne, constructeur bois Gironde, surélévation bois Gironde',
    h1: 'Constructeur de maisons et d’extensions à ossature bois en Gironde',
    chapo:
      "Maison neuve ou extension, une ossature bois ne se juge pas sur un catalogue mais sur ses raccords. Voici trois chantiers (deux en Gironde, un juste de l'autre côté de la limite départementale) avec le point dur de chacun.",
    cover: '/images/ossature-bois-isolation-fibre-gironde.webp',
    coverW: 1200,
    coverH: 900,
    coverAlt:
      "Intérieur d'une ossature bois en cours de chantier en Gironde, murs isolés en fibre de bois et charpente apparente",
    contexte: {
      titre: 'Le point dur d’une extension, c’est toujours le raccord',
      paragraphes: [
        "Une extension à ossature bois neuve ne pose pas de difficulté en elle-même : elle est dessinée, taillée en atelier, montée en quelques jours. Ce qui fait ou défait le chantier, c'est la jonction avec l'existant, et en Gironde, l'existant est souvent en pierre, parfois ancien, rarement d'équerre.",
        "Le cas le plus démonstratif que nous ayons documenté est à Clérac, en Charente-Maritime, à la limite du département, où la Gironde, la Dordogne et la Charente se rejoignent. Il fallait y greffer une ossature neuve sur une grange en pierre équipée de contreforts métalliques scellés en façade. Le risque n'était pas esthétique : un joint mal traité entre deux systèmes constructifs produit un pont thermique sur toute la hauteur, avec la condensation qui va avec. Nous avons mené l'extension en isolation par l'extérieur, pour que l'enveloppe neuve se referme sur l'existant au lieu de s'y accoler.",
        "À Génissac, le client tenait à garder sa toiture. Elle avait bougé : les relevés ne donnaient pas les mêmes cotes d'un bout à l'autre du rampant. Poser une ossature sur des cotes théoriques aurait produit un décalage visible dès la première panne. Nous avons relevé point par point avant de dessiner, puis absorbé les écarts dans la structure plutôt que dans les finitions.",
        "À Rauzan, il ne s'agissait plus d'agrandir mais de construire : 150 m² de maison et garage, mêlant ossature bois et maçonnerie traditionnelle. Faire cohabiter deux modes constructifs suppose de caler très tôt les niveaux finis et les épaisseurs d'enveloppe. Ce qui n'est pas arbitré au dessin se rattrape en fin de chantier, et se rattrape mal.",
      ],
    },
    schema: {
      src: '/images/schemas/raccord-extension-ossature-sur-pierre.svg',
      w: 960,
      h: 460,
      alt: "Vue en plan comparant une extension simplement accolée à un mur en pierre, qui laisse un pont thermique sur toute la hauteur, et une extension en isolation par l'extérieur dont l'enveloppe se referme sur l'existant",
      legende:
        "Le raccord se joue en plan, pas en façade. Accolée, l'extension laisse une coupure verticale sur toute la hauteur du joint, et c'est là que la condensation s'installe. En isolation par l'extérieur, l'isolant passe devant les deux systèmes constructifs et la coupure disparaît. C'est la solution retenue à Clérac.",
    },
    galerie: [
      {
        src: '/images/blog/extension-ossature-bois-prix-m2/extension-ossature-bois-chantier-gironde.jpg',
        w: 1200,
        h: 900,
        alt: "Ossature bois en cours de levage contre une maison existante dont la toiture d'origine a été conservée, chantier de L'Esprit Bois à Génissac",
        legende:
          'Génissac : ossature en cours de levage, toiture d\'origine conservée. Les cotes du rampant ont été relevées point par point avant le dessin.',
      },
      {
        src: '/images/blog/extension-ossature-bois-prix-m2/extension-ossature-bois-baie-vitree-libourne.jpg',
        w: 1200,
        h: 900,
        alt: "Extension à ossature bois bardée, grande baie vitrée posée, terrasse en cours de ferraillage, chantier de L'Esprit Bois à Génissac",
        legende:
          'Génissac, plus tard : bardage et baie posés, terrasse en ferraillage. Les écarts du relevé ont été absorbés dans la structure, pas dans les finitions.',
      },
      {
        src: '/images/source-adefrance/mais-en-a-accueil.webp',
        w: 768,
        h: 512,
        alt: "Maison en A à ossature bois construite par L'Esprit Bois aux Billaux, près de Libourne",
        legende:
          "Les Billaux, à côté de l'atelier : une maison en A. Murs et toiture ne font qu'un, la charpente descend jusqu'au sol.",
      },
    ],
    chantiers: ['clerac', 'genissac', 'rauzan'],
    guides: [
      {
        slug: 'extension-ossature-bois-prix-m2',
        titre: 'Extension ossature bois : prix au m² et délais',
        pourquoi:
          "Ce que coûte réellement une extension en Gironde, ce qui fait varier le devis et les délais à prévoir.",
      },
      {
        slug: 'veranda-ou-extension-ossature-bois',
        titre: 'Véranda ou extension bois : que choisir ?',
        pourquoi:
          "L'arbitrage à faire avant de dessiner : usage réel, confort thermique, urbanisme et budget.",
      },
      {
        slug: 'bois-local-pin-maritime-douglas-gironde',
        titre: 'Bois local en Gironde : pin, douglas, châtaignier',
        pourquoi:
          'Ce que valent les essences de Nouvelle-Aquitaine en structure et en bardage.',
      },
      {
        slug: 'sol-argileux-gironde-etude-de-sol-extension',
        titre: "Sol argileux en Gironde : l'étude de sol avant de construire",
        pourquoi:
          "Quand l'étude géotechnique est obligatoire, qui la fait, et ce que la légèreté de l'ossature bois change ou ne change pas.",
      },
      {
        slug: 'termites-gironde-ouvrage-bois-prevention',
        titre: 'Termites en Gironde : protéger un ouvrage bois',
        pourquoi:
          'Tout le département est en zone de surveillance : la prévention se joue à la conception, pas au produit de traitement.',
      },
    ],
    acces:
      "Nous concevons et réalisons depuis l'atelier des Billaux, près de Libourne, et intervenons dans toute la Gironde. Sur les extensions et les constructions, nous livrons hors d'eau hors d'air ; le second œuvre revient aux artisans du client.",
    faq: [
      {
        q: 'Construisez-vous des maisons bois neuves, ou seulement des extensions ?',
        r: "Les deux. À Rauzan, nous avons conçu et construit un ensemble de 150 m², maison et garage, en ossature bois associée à une partie maçonnée, en un mois et demi de chantier. Aux Billaux, à côté de notre atelier, nous avons construit une maison en A à ossature bois. Génissac et Clérac montrent l'autre versant du métier : l'extension greffée sur une maison existante.",
      },
      {
        q: 'Une maison à ossature bois convient-elle aux sols argileux de Gironde ?',
        r: "Oui, et c'est même un atout : l'ossature bois est légère et sollicite moins le terrain, ce qui allège souvent les fondations. Elle ne dispense pas pour autant de l'étude de sol : si la parcelle est en zone d'exposition moyenne ou forte au retrait-gonflement des argiles, l'étude géotechnique est obligatoire, quel que soit le matériau. Elle est réalisée par un bureau d'études indépendant, et nous construisons avec ses prescriptions.",
      },
      {
        q: 'Et les termites, pour une construction bois en Gironde ?',
        r: "Toute la Gironde est concernée : l'arrêté préfectoral du 12 février 2001 en fait une zone de surveillance et de lutte contre les termites, sur l'ensemble du département. La protection se joue d'abord à la conception : rupture de capillarité entre le sol et le bois, garde au sol, sous-faces ventilées, aucun bois ni débris laissé au contact de la terre. Le traitement de préservation adapté à la classe d'emploi vient en complément, jamais à la place.",
      },
      {
        q: 'Livrez-vous hors d’eau hors d’air ou clé en main ?',
        r: "Hors d'eau hors d'air, c'est notre mission : fondations, ossature, charpente, couverture, bardage, menuiseries extérieures, isolation et étanchéité à l'air. Nous ne faisons pas de clé en main : le second œuvre (cloisons, électricité, plomberie, chauffage, revêtements) revient aux artisans de votre choix, ce qui vous laisse la main sur les finitions et sur leur budget.",
      },
      {
        q: 'Combien de temps dure une extension à ossature bois ?',
        r: "Trois semaines à Clérac, un mois à Génissac, un mois et demi à Rauzan pour une maison de 150 m². Ces durées sont celles du chantier, une fois la conception arrêtée et les autorisations obtenues.",
      },
      {
        q: 'Peut-on greffer une extension bois sur une maison en pierre ?',
        r: "Oui, c'est même le cas le plus courant en Gironde. La question n'est pas la compatibilité des matériaux mais la continuité de l'enveloppe : il faut traiter la jonction de manière à ne pas créer de pont thermique. À Clérac, c'est l'isolation par l'extérieur qui a réglé le point.",
      },
    ],
  },
  {
    slug: 'amenagement-exterieur-bordeaux-metropole',
    nom: 'métropole bordelaise',
    article: 'sur la',
    projet: 'Aménagement extérieur, métropole bordelaise',
    communes: ['Bordeaux', 'Cenon', 'Lormont', 'Floirac', 'Artigues-près-Bordeaux', 'Carbon-Blanc', 'Montussan'],
    title: 'Pergola et aménagement extérieur en métropole bordelaise',
    description:
      "Pergola, carport et terrasse sur mesure en métropole bordelaise : un chantier raconté à Montussan, aux portes de la métropole, et ce que la densité change.",
    keywords:
      'pergola Bordeaux, aménagement extérieur Bordeaux, carport Bordeaux métropole, terrasse bois Bordeaux, pergola Montussan, pergola rive droite Bordeaux',
    h1: 'Pergolas et aménagements extérieurs en métropole bordelaise',
    chapo:
      "Notre atelier est aux Billaux, à une quarantaine de minutes de Bordeaux par l'A89. Nous intervenons sur la métropole sans y avoir encore de chantier documenté, et nous préférons vous dire d'emblée ce que sa densité change à un ouvrage.",
    cover: '/images/source-adefrance/construction-pool-house-aluminium-libourne.webp',
    coverW: 768,
    coverH: 512,
    coverAlt:
      "Pergola aluminium isolée couvrant un espace bar avec plancha et plan de travail, réalisée à Montussan, aux portes de Bordeaux Métropole",
    contexte: {
      titre: 'Sur la métropole, la contrainte n’est pas le terrain, c’est l’accès et la limite',
      paragraphes: [
        "Autant le dire tout de suite : nos chantiers sont pour l'essentiel en Libournais et en Entre-deux-Mers, et nous n'avons pas de référence à l'intérieur de Bordeaux Métropole. Le plus proche est à Montussan, commune de la Communauté de communes Les Rives de la Laurence, aux portes de la métropole, à une vingtaine de minutes de Bordeaux par l'A89 et la rocade. Prétendre à une longue liste de références intra-muros serait faux, et vous le verriez au premier rendez-vous.",
        "Ce que nous savons, en revanche, c'est ce qui change quand on quitte la parcelle de campagne. À Montussan, la pergola devait entrer entre deux ouvrages existants, dans une cour fermée : une pose en tunnel, sans jeu de montage. La structure entre au millimètre ou elle n'entre pas. Toutes les cotes ont été relevées sur place et la pergola fabriquée d'après ce relevé, pas d'après un modèle standard rattrapé par des habillages. C'est exactement la situation d'un jardin de ville.",
        "La deuxième contrainte est la limite séparative. En tissu dense, un carport ou une pergola touche presque toujours une limite, ce qui met en jeu la vue sur le fonds voisin et, selon les cas, la hauteur admissible en limite. Sur les vingt-huit communes de Bordeaux Métropole, ces règles figurent au règlement de zone du PLU intercommunal et varient d'un secteur à l'autre ; en périphérie, chaque commune a le sien. Dans les deux cas, nous le lisons avant de dessiner, pas après.",
        "La troisième, c'est l'accès. Une charpente préparée en atelier arrive en éléments à assembler ; encore faut-il pouvoir les livrer. Rue étroite, portail de 90 cm, passage par la maison : cela se règle au relevé, en adaptant les longueurs de pièces, pas le jour de la pose.",
      ],
    },
    schema: {
      src: '/images/schemas/limite-separative-et-acces-en-ville.svg',
      w: 960,
      h: 460,
      alt: "À gauche, une parcelle urbaine vue en plan avec le recul imposé entre le carport et la limite séparative ; à droite, un portail de 90 cm qui impose d'adapter la longueur des pièces préparées en atelier",
      legende:
        "Les deux contraintes qui décident d'un ouvrage en ville, et qu'aucune ne se voit sur une photo. À gauche le règlement de zone, qui fixe le recul et la hauteur admissible en limite. À droite l'accès, qui fixe la longueur des pièces qu'on peut préparer en atelier.",
    },
    galerie: [
      {
        src: '/images/realisations/salon-sous-pergola-aluminium-libourne-8.webp',
        w: 825,
        h: 1100,
        alt: "Salon de jardin abrité sous une pergola aluminium à couverture translucide, store screen descendu sur le côté, réalisation de L'Esprit Bois à Saint-Pey-de-Castets",
        legende:
          'Saint-Pey-de-Castets : store screen descendu côté vis-à-vis. En jardin de ville, c\'est souvent lui qui règle la question du voisinage.',
      },
      {
        src: '/images/realisations/pergola-aluminium-toit-polycarbonate-libourne-4.webp',
        w: 825,
        h: 1100,
        alt: "Pergola aluminium anthracite à couverture polycarbonate adossée à une maison, terrasse bois sur plots visible en contrebas, réalisation de L'Esprit Bois à Saint-Pey-de-Castets",
        legende:
          'Saint-Pey-de-Castets : couverture polycarbonate, structure adossée. La même pose en cour fermée se prépare entièrement au relevé.',
      },
    ],
    chantiers: ['montussan'],
    guides: [
      {
        slug: 'garde-corps-terrasse-aluminium-ou-bois',
        titre: 'Garde-corps de terrasse : aluminium ou bois ?',
        pourquoi:
          'En ville, un garde-corps se pose souvent en limite ou en étage : la norme et l\'ancrage priment sur le style.',
      },
      {
        slug: 'cloture-aluminium-lames-occultantes-guide',
        titre: 'Clôture aluminium à lames occultantes',
        pourquoi:
          "Occultation et prise au vent : le couple qui décide de la hauteur tenable en tissu dense.",
      },
      {
        slug: 'autorisation-urbanisme-abri-carport-pergola-2026',
        titre: "Autorisations d'urbanisme : abri, carport, pergola",
        pourquoi:
          'Les seuils nationaux de déclaration préalable et de permis, à croiser avec le règlement de votre zone.',
      },
    ],
    acces:
      "Une quarantaine de minutes séparent l'atelier des Billaux du centre de Bordeaux par l'A89 puis la rocade. Le relevé et le devis sont gratuits sur la métropole comme ailleurs ; c'est au relevé que se décident l'accès, les longueurs de pièces et la faisabilité en limite.",
    faq: [
      {
        q: 'Vous déplacez-vous jusqu’à Bordeaux ?',
        r: "Oui. L'atelier est aux Billaux, à une quarantaine de minutes du centre de Bordeaux par l'A89. Notre chantier le plus proche est à Montussan, aux portes de la métropole sans y être, nous préférons le dire que le laisser croire. Le déplacement pour le relevé et le devis est gratuit, sur la métropole comme ailleurs.",
      },
      {
        q: 'Peut-on poser une pergola dans une cour fermée, sans recul ?',
        r: "Oui, à condition de fabriquer sur mesure. C'est ce que nous appelons une pose en tunnel : entre deux ouvrages existants, il n'y a pas de jeu de montage, donc pas de rattrapage possible. Toutes les cotes se relèvent sur place et la structure se fabrique d'après ce relevé. Un modèle standard rattrapé par des habillages se voit.",
      },
      {
        q: 'Quelles sont les règles en limite de propriété sur la métropole ?',
        r: "Elles figurent dans le règlement de la zone où se trouve votre parcelle, au PLU métropolitain, et varient d'un secteur à l'autre : hauteur admissible en limite, recul imposé, vues sur le fonds voisin. C'est la première chose que nous vérifions au relevé. Les seuils nationaux de déclaration préalable et de permis, eux, sont détaillés dans notre guide des autorisations d'urbanisme.",
      },
    ],
  },
  {
    slug: 'pergola-bassin-arcachon',
    nom: "Bassin d'Arcachon",
    article: 'sur le',
    ouvrage: 'Pergolas',
    parent: { slug: 'bassin-arcachon', nom: "Bassin d'Arcachon" },
    offres: [
      {
        slug: 'carport-bassin-arcachon',
        titre: 'Carports sur le Bassin',
        icone: 'garage_home',
        resume:
          "Une structure ouverte sur ses côtés : le vent passe dessous, et c'est l'ancrage qui décide, pas la section des poteaux.",
      },
      {
        slug: 'terrasse-bois-bassin-arcachon',
        titre: 'Terrasses bois sur le Bassin',
        icone: 'deck',
        resume:
          "Le sable ne porte pas : ce que ça change à la fondation, aux fixations et à la déclaration préalable.",
      },
      {
        slug: 'extension-ossature-bois-bassin-arcachon',
        titre: 'Extensions et maisons bois sur le Bassin',
        icone: 'home_work',
        resume:
          "Gagner une pièce, ouvrir sur le jardin ou construire la maison entière : conception, fabrication et pose par la même équipe.",
      },
    ],
    projet: "Pergola, Bassin d'Arcachon",
    communes: [
      'La Teste-de-Buch',
      'Arcachon',
      'Gujan-Mestras',
      'Le Teich',
      'Biganos',
      'Audenge',
      'Andernos-les-Bains',
      'Lège-Cap-Ferret',
    ],
    visuelApports: {
      src: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-1.webp',
      w: 1600,
      h: 900,
      alt: "Pergola aluminium posée sur une terrasse en bois, lames orientables et structure anthracite, réalisation de L'Esprit Bois près de Libourne",
    },
    visuelDeroule: {
      src: '/images/pergola-terrasse-bois-libourne-1.webp',
      w: 1200,
      h: 900,
      alt: "Pergola et terrasse bois attenantes à une maison, ouvrage réalisé par L'Esprit Bois en Gironde",
    },
    /* « bois » ajouté le 20/10/2026 : « pergola bois arcachon » est 16e et
       « pergola bois bassin arcachon » 27e (Search Console 90 j), alors que la
       page ne parlait que d'aluminium. */
    title: "Pergola bioclimatique ou bois à La Teste et sur le Bassin",
    description:
      "Pergola bioclimatique, aluminium ou bois sur le Bassin d'Arcachon : ce que le vent, les embruns et les sites classés changent à la structure et au dossier.",
    keywords:
      "pergola Bassin d'Arcachon, pergola La Teste-de-Buch, pergola bioclimatique Arcachon, pergola bois Arcachon, pergola Gujan-Mestras, pergola Cap-Ferret, store extérieur Bassin d'Arcachon",
    accent: 'sur mesure',
    h1: "Pergolas bioclimatiques et bois sur mesure sur le Bassin d'Arcachon",
    chapo:
      `Nous travaillons déjà sur le Bassin, rendez-vous, relevés et chantiers, et nous y ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. Voici ce que le terrain change à une pergola, et ce que nous en faisons.`,
    cover: '/images/realisations/pergola-aluminium-store-zip-libourne-2.webp',
    coverW: 1200,
    coverH: 900,
    coverAlt:
      "Pergola aluminium anthracite équipée d'un store screen à zip, guidage latéral visible, réalisée par L'Esprit Bois",
    contexte: {
      titre: 'Quatre contraintes que le Bassin ajoute à une pergola',
      paragraphes: [
        "La première est le vent. Une pergola bioclimatique n'est pas une toiture : c'est une surface qui prend au vent, et ses lames orientables encore davantage. Sur une façade exposée aux entrées maritimes, ce n'est pas la lame qui décide du dimensionnement, c'est l'ancrage, nombre de poteaux, section, type de massif. Nous ne donnerons pas ici de vitesse de référence : le zonage réglementaire se lit à la commune, et l'exposition réelle d'une parcelle abritée par la forêt n'a rien à voir avec celle d'une façade ouverte sur l'eau. C'est un calcul, pas un abaque, et il se fait après le relevé.",
        "La deuxième est l'air salin. Un profilé aluminium thermolaqué tient très bien dehors, mais en ambiance marine la question n'est plus la teinte, c'est la préparation de surface et l'alliage. Le label Qualicoat couvre le laquage ; Qualimarine, délivré par l'ADAL, ajoute un contrôle en amont sur l'alliage lui-même, teneurs en cuivre et en fer, et vise précisément les ambiances marines. Sur le Bassin, nous demandons la qualification du laqueur et nous faisons écrire la garantie du laquage sur le devis. Le détail est dans notre guide sur le choix des teintes RAL.",
        "La troisième est le dossier d'urbanisme, et c'est celle qu'on sous-estime. Le Bassin concentre les protections : la Ville d'Hiver d'Arcachon est un site classé depuis 1985, la dune du Pilat et la forêt communale de La Teste-de-Buch le sont également. Dans un périmètre protégé, l'exonération applicable sous 5 m² ne joue plus : la déclaration préalable est due dès le premier mètre carré, et le dossier passe par l'avis de l'Architecte des Bâtiments de France, ce qui porte l'instruction à deux mois. Une pergola commandée en mars pour l'été se prépare en janvier.",
        "La quatrième ne se voit pas au devis, elle se voit au bout de deux ans : l'évacuation de l'eau. Une pergola bioclimatique n'évacue pas par une gouttière apparente mais par ses propres poteaux, à travers des sections étroites. Sur le Bassin, ces sections reçoivent ce que la pinède envoie (aiguilles de pin, pollen au printemps) et ce que le vent porte depuis la plage. Une descente qui s'engorge ne fuit pas immédiatement : elle déborde en lame par un angle, toujours le même, et c'est la façade qui prend. Nous posons donc des accès de nettoyage plutôt que des sections fermées, et nous le disons au client : ici, ce point demande un coup d'œil deux fois par an. Un installateur qui promet zéro entretien sur une parcelle sous pinède ne l'a pas regardée.",
        "Rien de tout cela n'empêche quoi que ce soit. Mais un devis qui ignore ces quatre points est un devis qu'il faudra refaire.",
      ],
    },
    avisSujets: ['pergola', 'conception', 'permis'],
    contexteBlocs: [
      {
        icone: 'air',
        titre: 'Le vent, qui décide de la fixation avant la lame',
        reponse:
          "nous dimensionnons l'ancrage pour votre façade et son exposition réelle, relevée sur place. Ce n'est pas un supplément, c'est la condition pour que la structure tienne.",
      },
      {
        icone: 'palette',
        titre: "L'air salin, qui s'attaque au laquage avant la teinte",
        reponse:
          "nous choisissons la préparation de surface et l'alliage pour une ambiance marine, et nous vous disons lequel des deux labels couvre quoi. Vous savez ce que garantit la garantie.",
      },
      {
        icone: 'approval',
        titre: "L'urbanisme, et l'avis de l'Architecte des Bâtiments de France",
        reponse:
          "nous vérifions le périmètre de protection de votre parcelle avant de dessiner, puis nous montons et suivons le dossier. Nos clients nous écrivent que leur permis est passé dans les temps.",
      },
      {
        icone: 'water_drop',
        titre: "L'évacuation de l'eau, qui ne se voit qu'au bout de deux ans",
        reponse:
          "nous prévoyons les sections et l'accès aux descentes dès la conception, pour que l'entretien reste possible sans démonter la pergola.",
      },
    ],
    schema: {
      src: '/images/schemas/pergola-ancrage-au-vent.svg',
      w: 960,
      h: 460,
      alt: "Schéma d'une pergola bioclimatique sous le vent : les lames orientables créent un soulèvement, l'effort descend par les poteaux jusqu'aux massifs",
      legende:
        "Le vent ne s'arrête pas à la lame : il la traverse pour descendre dans les poteaux et finir dans les massifs. C'est pour cela qu'une tenue au vent ne se promet pas sur catalogue, elle se calcule après le relevé de la parcelle.",
    },
    galerie: [
      {
        src: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-3.webp',
        w: 825,
        h: 1100,
        alt: "Pergola aluminium anthracite avec store screen à zip déployé sur un côté, posée sur une terrasse bois, réalisation de L'Esprit Bois à Saint-Pey-de-Castets",
        legende:
          'Saint-Pey-de-Castets, le store à guidage par zip, celui qui reste tenu quand un store banne classique se rentre.',
      },
      {
        src: '/images/realisations/terrasse-bois-pergola-aluminium-libourne-7.webp',
        w: 825,
        h: 1100,
        alt: "Vue sous la couverture d'une pergola aluminium anthracite en enfilade au-dessus d'une terrasse bois, réalisation de L'Esprit Bois à Saint-Pey-de-Castets",
        legende:
          'Saint-Pey-de-Castets, vue sous couverture : c\'est la section des poteaux qui reprend l\'effort, pas la traverse.',
      },
      {
        src: '/images/source-adefrance/construction-pool-house-aluminium-libourne.webp',
        w: 768,
        h: 512,
        alt: "Pergola aluminium à couverture isolée abritant un espace bar avec plancha et plan de travail, réalisation de L'Esprit Bois à Montussan",
        legende:
          'Montussan, couverture en panneau isolé : sous une simple plaque, un espace plein sud devient un four.',
      },
      {
        src: '/images/pergola-bois-massif-terrasse.webp',
        w: 1100,
        h: 1100,
        alt: "Pergola en bois massif sur terrasse, réalisation de L'Esprit Bois à Arveyres",
        legende:
          "Arveyres, pergola bois massif : ce n'est pas le Bassin, mais c'est la même charpente, pieds de poteaux décollés du sol.",
      },
    ],
    chantiers: ['pyla-sur-mer', 'lacanau'],
    chantiersTitre: 'Nos chantiers sur le littoral',
    chantiersIntro:
      "Au Pyla-sur-Mer, nous avons ajouté un étage en ossature bois à une maison et refait la toiture-terrasse qui l'entoure, face au Bassin. À Lacanau, sur la côte océane, une terrasse sur sable pose la même question qu'une pergola : sur quoi fonder, et c'est ce que vous devriez demander à tout artisan qui vient chez vous.",
    guides: [
      {
        slug: 'choisir-teinte-ral-aluminium',
        titre: 'Teinte RAL aluminium : bien la choisir',
        pourquoi:
          "Contient le passage sur Qualicoat et Qualimarine : à lire avant de signer un devis en bord de mer.",
      },
      {
        slug: 'pergola-bioclimatique-aluminium-guide',
        titre: 'Pergola bioclimatique aluminium : le guide',
        pourquoi:
          'Lames orientables, évacuation de l’eau et motorisation, les postes qui décident du confort réel.',
      },
      {
        slug: 'protection-solaire-brise-soleil-orientable',
        titre: 'Brise-soleil orientable ou store extérieur ?',
        pourquoi:
          "Le store à guidage par zip tient au vent là où un store banne classique se rentre : distinction utile ici.",
      },
    ],
    acces:
      ACCES_PREFIXE + "Le relevé et le devis sont gratuits, déplacement compris. La fabrication reste à notre atelier des Billaux, près de Libourne : nous préparons un maximum en atelier pour réduire le nombre de journées sur place.",
    accesTitre: 'Sur le Bassin, et bientôt à La Teste-de-Buch',
    accesLien: ACCES_LIEN,
    faq: [
      {
        q: 'Intervenez-vous sur tout le Bassin ?',
        r: `Oui. Nous y faisons déjà rendez-vous, relevés et chantiers, à La Teste-de-Buch, Arcachon, Gujan-Mestras, Le Teich, Biganos, Audenge, Andernos-les-Bains et jusqu'au Cap-Ferret, et nous ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. Le relevé et le devis sont gratuits, déplacement compris : vous n'avez pas besoin d'attendre l'ouverture pour nous appeler.`,
      },
      {
        q: 'Une pergola tient-elle au vent du Bassin ?',
        r: "Oui, à condition qu'elle soit dimensionnée pour, et c'est l'ancrage qui décide, pas la lame. Le zonage réglementaire du vent se lit à la commune, et l'exposition réelle d'une parcelle abritée par la forêt n'a rien à voir avec celle d'une façade ouverte sur l'eau : nous relevons avant de dimensionner. Méfiez-vous d'un devis qui annonce une tenue au vent sans être venu voir la parcelle.",
      },
      {
        q: 'Faut-il une autorisation pour une pergola à Arcachon ou à La Teste ?',
        r: "Presque toujours, et plus tôt qu'ailleurs. Le Bassin concentre les sites classés, la Ville d'Hiver d'Arcachon depuis 1985, la dune du Pilat, la forêt communale de La Teste-de-Buch. Dans ces périmètres, l'exonération sous 5 m² ne s'applique pas : la déclaration préalable est due dès le premier mètre carré, avec avis de l'Architecte des Bâtiments de France et deux mois d'instruction. Nous vérifions la situation de votre parcelle au relevé.",
      },
      {
        q: 'Une pergola bioclimatique demande-t-elle de l’entretien ici ?',
        r: "Un peu plus qu'à l'intérieur des terres, et pas là où on l'attend. La structure en aluminium thermolaqué ne demande rien d'autre qu'un lavage. Ce qui demande de l'attention, c'est l'évacuation de l'eau : elle passe par les poteaux, en sections étroites, et sous pinède elle reçoit des aiguilles de pin et du pollen. Un coup d'œil deux fois par an suffit, à condition que la pergola ait été posée avec des accès de nettoyage. Demandez ce point avant de signer, il ne figure sur aucun devis.",
      },
      {
        q: 'Une pergola en bois tient-elle en bord de mer ?',
        r: "Oui, si on la conçoit pour. Nous la taillons en douglas, en mélèze ou en red cedar, et nous décollons systématiquement les pieds de poteaux du sol : c'est ce détail qui décide de sa durée de vie. Comme pour une terrasse, le sel ne s'attaque pas au bois mais à la visserie, d'où l'inox A4 en ambiance marine. Le bois grisera, c'est sa patine ; l'ancrage, lui, se dimensionne au vent exactement comme pour une pergola aluminium. Nous en avons posé une en bois massif à Arveyres.",
      },
      {
        q: 'L’aluminium résiste-t-il aux embruns ?',
        r: "Bien, s'il est préparé pour. Le thermolaquage seul ne dit rien de l'alliage : c'est la qualification du laqueur qui compte, Qualicoat pour le laquage et Qualimarine, délivré par l'ADAL, pour les ambiances marines, qui ajoute un contrôle sur les teneurs en cuivre et en fer. Demandez cette qualification et faites écrire la garantie du laquage sur le devis : elle varie beaucoup d'un fournisseur à l'autre.",
      },
    ],
  },

  // -----------------------------------------------------------------------
  // Terrasses bois, Bassin d'Arcachon.
  //
  // Deuxième page d'offre du secteur, ouverte le 24/08/2026 avant le carport.
  // Sa preuve photographiée est Lacanau, sur sable, en vis de fondation : la
  // page le dit et ne prétend pas que Lacanau soit le Bassin, où l'entreprise
  // travaille par ailleurs (chantiers non publiés à ce jour).
  // -----------------------------------------------------------------------
  {
    slug: 'terrasse-bois-bassin-arcachon',
    nom: "Bassin d'Arcachon",
    article: 'sur le',
    ouvrage: 'Terrasses bois',
    parent: { slug: 'bassin-arcachon', nom: "Bassin d'Arcachon" },
    offres: [
      {
        slug: 'carport-bassin-arcachon',
        titre: 'Carports sur le Bassin',
        icone: 'garage_home',
        resume:
          "Une structure ouverte sur ses côtés : le vent passe dessous, et c'est l'ancrage qui décide, pas la section des poteaux.",
      },
      {
        slug: 'pergola-bassin-arcachon',
        titre: 'Pergolas sur le Bassin',
        icone: 'blinds',
        resume:
          "Le vent, les embruns et l'avis de l'Architecte des Bâtiments de France : les trois points qu'un devis de pergola oublie ici.",
      },
      {
        slug: 'extension-ossature-bois-bassin-arcachon',
        titre: 'Extensions et maisons bois sur le Bassin',
        icone: 'home_work',
        resume:
          "Gagner une pièce, ouvrir sur le jardin ou construire la maison entière : conception, fabrication et pose par la même équipe.",
      },
    ],
    projet: "Terrasse bois, Bassin d'Arcachon",
    communes: [
      'La Teste-de-Buch',
      'Arcachon',
      'Gujan-Mestras',
      'Le Teich',
      'Biganos',
      'Audenge',
      'Andernos-les-Bains',
      'Lège-Cap-Ferret',
    ],
    visuelApports: {
      src: '/images/terrasse-bois-plots-gironde-2.webp',
      w: 1200,
      h: 900,
      alt: "Terrasse bois posée sur plots devant une maison, lames alignées et plinthe de rive fermée, réalisation de L'Esprit Bois en Gironde",
    },
    visuelDeroule: {
      src: '/images/pool-house-bois-terrasse-piscine-libourne.webp',
      w: 1200,
      h: 800,
      alt: "Terrasse bois bordant une piscine avec pool house, réalisation de L'Esprit Bois près de Libourne",
    },
    /* La demande est communale et non régionale : « terrasse bois la teste de
       buch » 64 impressions, « terrasse bois arcachon » 55, « terrasse bois
       gujan mestras » 11, quand le titre ne nommait aucune commune. Lège-Cap-Ferret
       et Audenge figurent désormais dans `communes` (Audenge ajoutée le
       20/10/2026, recherchée sur la page pergola). */
    title: "Terrasse bois La Teste, Arcachon, Gujan : le sable et le sel",
    description:
      "Terrasse bois à La Teste-de-Buch, Arcachon et Gujan-Mestras : pourquoi le sable ne porte pas, ce que le sel fait aux fixations, et quand déclarer.",
    keywords:
      "terrasse bois Bassin d'Arcachon, terrasse bois Arcachon, terrasse bois Gujan-Mestras, terrasse bois Cap-Ferret, terrasse La Teste-de-Buch, terrasse sur sable",
    accent: 'sur mesure',
    h1: "Terrasses bois sur mesure sur le Bassin d'Arcachon",
    chapo:
      `Sur le Bassin, une terrasse se joue sous le platelage : le sable porte inégalement, et c'est cette question de portance qui commande tout le reste. Nous y travaillons déjà, et nous y ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}.`,
    /* Couverture en paysage : le bandeau du héros est deux fois plus large que
       haut, une photo en portrait y perdrait la moitié de sa hauteur (voir
       `verifieCouvertures` en bas de ce fichier). Celle-ci montre la vis de
       fondation sous la rive et le sable tout autour, c'est-à-dire l'argument
       de la page. */
    cover: '/images/terrasse-bois-plots-gironde-2.webp',
    coverW: 1200,
    coverH: 900,
    coverAlt:
      "Terrasse bois posée sur sable devant une maison à bardage noir, vis de fondation visible sous la plinthe de rive, chantier de L'Esprit Bois à Lacanau",
    contexte: {
      titre: 'Quatre choses que le sable change à une terrasse',
      paragraphes: [
        "La première est la portance, et c'est de loin la plus coûteuse à ignorer. Le sable ne porte pas mal : il porte inégalement. Une terrasse posée sur des plots réglables simplement déposés en surface tient parfaitement le jour de la réception, puis descend là où le sable se tasse le plus, et pas ailleurs. Au bout de deux hivers, ce n'est plus un niveau qu'on rattrape, c'est une gîte. À Lacanau, nous sommes allés chercher un sol qui tient : la terrasse repose sur des vis de fondation, vissées jusqu'à trouver de la résistance. La pose est plus longue au départ et elle supprime le rattrapage annuel.",
        "La deuxième est que le sable ne reste pas dehors. Il s'installe sous le platelage, remonte entre les lames, et finit par former un matelas qui retient l'humidité contre la structure. La plinthe de rive posée à Lacanau referme l'ouvrage sur ses quatre côtés pour cette raison, pas pour l'esthétique, même si la ligne y gagne. Attention toutefois à ce qu'on referme : une sous-face de terrasse doit rester ventilée, sans quoi c'est elle qui pourrit, et pas les lames qu'on regarde. Fermer la rive sans étouffer la sous-face est un arbitrage de pose, pas un détail de finition.",
        "La troisième est le sel, et il ne s'attaque pas à ce qu'on croit. L'air salin n'attaque pas le bois : il attaque la visserie. Les fixations d'un platelage extérieur se font en inox, mais la nuance compte en bord de mer, l'inox A4, allié au molybdène, est celle qui est retenue en ambiance marine, là où l'A2 suffit à l'intérieur des terres. C'est un poste invisible sur un devis, quelques dizaines d'euros de différence, et c'est ce qui décide de l'aspect de la terrasse dans dix ans. Demandez la nuance, pas seulement le mot « inox ».",
        "La quatrième est l'urbanisme, et elle réserve une mauvaise surprise ici. Une terrasse de plain-pied, non couverte et non surélevée, ne crée pas d'emprise au sol : elle ne demande aucune formalité, quelle que soit sa surface. Sauf en périmètre protégé, et le Bassin en concentre, avec la Ville d'Hiver d'Arcachon classée depuis 1985, la dune du Pilat et la forêt communale de La Teste-de-Buch. L'article R. 421-11 du code de l'urbanisme y fait tomber cette dispense : ce qui est normalement exonéré de toute formalité repasse en déclaration préalable. Ajoutez qu'aucun texte ne fixe la hauteur à partir de laquelle une terrasse cesse d'être « de plain-pied » : c'est l'instruction communale qui apprécie, et elle apprécie sévèrement dans ces secteurs.",
        "Aucun de ces quatre points n'empêche de faire une belle terrasse sur le Bassin. Mais un devis qui n'en parle d'aucun est un devis qui n'est pas venu voir le terrain.",
      ],
    },
    avisSujets: ['terrasse', 'conception'],
    contexteBlocs: [
      {
        icone: 'layers',
        titre: 'La portance, la plus coûteuse à ignorer',
        reponse:
          "nous sondons le sable avant de chiffrer et nous fondons en conséquence, en vis ou en plots selon ce que le terrain dit. C'est le poste qu'un devis fait au téléphone ne peut pas deviner.",
      },
      {
        icone: 'air',
        titre: 'Le sable, qui ne reste pas dehors',
        reponse:
          "nous fermons la rive et nous gardons la sous-face ventilée, comme à Lacanau. La structure reste sèche, donc elle dure.",
      },
      {
        icone: 'precision_manufacturing',
        titre: "Le sel, qui s'attaque à la visserie et non au bois",
        reponse:
          "nous posons en inox de la nuance adaptée au bord de mer et nous l'écrivons sur le devis. Vous pouvez comparer poste à poste avec les autres devis que vous recevrez.",
      },
      {
        icone: 'approval',
        titre: "L'urbanisme, et la mauvaise surprise du littoral",
        reponse:
          "nous vérifions ce que votre parcelle impose réellement avant les travaux, plutôt que de vous laisser découvrir une formalité après coup.",
      },
    ],
    schema: {
      src: '/images/schemas/terrasse-plots-ou-vis-sur-sable.svg',
      w: 960,
      h: 460,
      alt: "Coupe comparant une terrasse sur plots posés en surface, qui prend une gîte quand le sable se tasse, et une terrasse sur vis de fondation vissées jusqu'à la couche porteuse",
      legende:
        "Ce qui décide de la tenue d'une terrasse sur sable est sous le platelage, donc invisible sur une photo. À gauche, chaque plot descend de sa propre hauteur : c'est le tassement différentiel qui déforme l'ouvrage, pas la charge. À droite, la charge est reprise sous le sable.",
    },
    galerie: [
      {
        src: '/images/terrasse-bois-plots-gironde-4.webp',
        w: 850,
        h: 1133,
        alt: "Terrasse bois posée à même le sable devant une maison à bardage noir, pins maritimes en arrière-plan, chantier de L'Esprit Bois à Lacanau",
        legende:
          'Lacanau, le sable vient jusqu\'à la rive du platelage, et la pinède commence derrière la maison.',
      },
      {
        src: '/images/terrasse-bois-plots-gironde-1.webp',
        w: 950,
        h: 1267,
        alt: "Terrasse bois posée sur sol sableux, plinthe de rive fermant la structure sur ses quatre côtés, chantier de L'Esprit Bois à Lacanau",
        legende:
          'Lacanau, la plinthe de rive referme l\'ouvrage sur ses quatre côtés, pour que le sable ne s\'installe pas sous le platelage.',
      },
      {
        src: '/images/terrasse-bois-pool-house-noir.webp',
        w: 736,
        h: 981,
        alt: 'Plage de piscine en bois clair longeant un bassin, pool house à bardage noir au fond, réalisation de L\'Esprit Bois à Moulon',
        legende:
          'Moulon, ce n\'est pas le littoral, mais c\'est le même travail de rive au millimètre le long du bassin.',
      },
    ],
    chantiers: ['pyla-sur-mer', 'lacanau'],
    chantiersTitre: 'Deux terrasses, deux supports',
    chantiersIntro:
      "Au Pyla-sur-Mer, une toiture-terrasse en dalles sur plots, posée sur une étanchéité autour d'une surélévation : ici, la terrasse sert de toit au niveau du dessous. À Lacanau, sur la côte océane et non sur le Bassin, une terrasse bois posée sur le sable et fondée sur vis. Deux supports, deux réponses différentes.",
    guides: [
      {
        slug: 'terrasse-bois-structure-plots-lambourdes',
        titre: 'Structure : plots, lambourdes et ventilation',
        pourquoi:
          "Ce qu'on ne voit plus une fois les lames posées, et c'est là que se joue la durée de vie sur sol sableux.",
      },
      {
        slug: 'quel-bois-pour-terrasse-exterieure',
        titre: 'Quel bois pour une terrasse extérieure ?',
        pourquoi:
          'Le guide essence par essence, à lire avant de trancher entre pin traité et bois naturellement durable.',
      },
      {
        slug: 'proteger-terrasse-bois-canicule-entretien-ete',
        titre: 'Protéger sa terrasse de la canicule',
        pourquoi:
          "Sur le Bassin, le platelage prend le plein soleil et le sel : l'entretien d'été n'y est pas optionnel.",
      },
    ],
    acces:
      ACCES_PREFIXE + "Le relevé et le devis sont gratuits, déplacement compris. Sur une terrasse, ce relevé sert d'abord à une chose : savoir sur quoi on va fonder. C'est la seule question qui coûte cher si on y répond après la pose.",
    accesTitre: 'Sur le Bassin, et bientôt à La Teste-de-Buch',
    accesLien: ACCES_LIEN,
    faq: [
      {
        q: 'Faut-il une autorisation pour une terrasse à Arcachon ou au Cap-Ferret ?',
        r: "Cela dépend d'abord de la terrasse. De plain-pied, non couverte et non surélevée, elle ne crée pas d'emprise au sol et ne demande aucune formalité, quelle que soit sa surface. Mais en site classé ou aux abords d'un monument historique (la Ville d'Hiver d'Arcachon, la dune du Pilat, la forêt communale de La Teste-de-Buch), l'article R. 421-11 du code de l'urbanisme fait tomber cette dispense et la déclaration préalable redevient due. Nous vérifions la situation de votre parcelle au relevé.",
      },
      {
        q: 'Plots réglables ou vis de fondation sur un terrain sableux ?',
        r: "Des vis de fondation, dans la très grande majorité des cas. Un plot réglable déposé en surface reprend la charge sur le sable tel qu'il est : il ne descend pas partout à la même vitesse, et c'est le tassement différentiel qui déforme la terrasse, pas la charge elle-même. Une vis se visse jusqu'à trouver de la résistance. C'est ce que nous avons fait à Lacanau, et c'est ce que nous proposerons sur le Bassin.",
      },
      {
        q: 'Quelle essence tient le mieux en bord de mer ?',
        r: "La question de l'essence arrive après celle de la mise en œuvre, et c'est souvent l'inverse qu'on entend. Le sel n'attaque pas le bois : il attaque les fixations, d'où l'inox A4 plutôt que l'A2. Ce qui use le platelage en bord de mer, c'est l'UV et l'alternance humide-sec. Un pin traité correctement posé et ventilé tiendra mieux qu'un bois exotique posé sur une sous-face qui ne respire pas. Notre guide par essence détaille les cas.",
      },
      {
        q: 'Une terrasse en bois exotique autour d’une piscine, sur le Bassin ?',
        r: "C'est le cas où un bois dense comme l'ipé se justifie : naturellement en classe 4 à 5, il ne grise pas comme un résineux, ne donne pas d'échardes pieds nus et tient au bord d'une eau chlorée. Nous avons posé une plage de piscine complète en ipé à Moulon, la lame de rive affleurant la margelle sur toute la longueur. Sur le Bassin, deux choses s'ajoutent : une fondation adaptée au sable et une visserie en inox A4. Nous construisons tout autour du bassin, pas le bassin lui-même.",
      },
      {
        q: 'Posez-vous des terrasses sur tout le Bassin ?',
        r: `Oui. Nous y faisons déjà rendez-vous, relevés et chantiers, à La Teste-de-Buch, Arcachon, Gujan-Mestras, Le Teich, Biganos, Audenge, Andernos-les-Bains et jusqu'au Cap-Ferret, et nous ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. Le relevé et le devis sont gratuits, déplacement compris. Sur le sable, c'est ce relevé qui décide de la fondation : nous le faisons avant de chiffrer, jamais après.`,
      },
    ],
  },

  // -----------------------------------------------------------------------
  // Extensions à ossature bois, Bassin d'Arcachon.
  //
  // Vague 2, ouverte le 26/08/2026. La condition posée le 24/08 est levée :
  // les deux pages neuves de la vague 1 étaient indexées en moins de 48 heures.
  // L'ossature passe avant le carport parce que Search Console montre que la
  // demande girondine qui rapporte est là (« maison en bois gironde »,
  // « ossature bois », « construction maison bois gironde »), et non sur les
  // pergolas ou les carports.
  // -----------------------------------------------------------------------
  {
    slug: 'extension-ossature-bois-bassin-arcachon',
    nom: "Bassin d'Arcachon",
    article: 'sur le',
    ouvrage: 'Extensions et maisons bois',
    parent: { slug: 'bassin-arcachon', nom: "Bassin d'Arcachon" },
    offres: [
      {
        slug: 'carport-bassin-arcachon',
        titre: 'Carports sur le Bassin',
        icone: 'garage_home',
        resume:
          "Une structure ouverte sur ses côtés : le vent passe dessous, et c'est l'ancrage qui décide, pas la section des poteaux.",
      },
      {
        slug: 'pergola-bassin-arcachon',
        titre: 'Pergolas sur le Bassin',
        icone: 'blinds',
        resume:
          "Le vent décide de l'ancrage, les embruns du laquage, l'Architecte des Bâtiments de France du calendrier.",
      },
      {
        slug: 'terrasse-bois-bassin-arcachon',
        titre: 'Terrasses bois sur le Bassin',
        icone: 'deck',
        resume:
          "Le sable ne porte pas, la sous-face doit rester ventilée, et la nuance d'inox décide de l'aspect dans dix ans.",
      },
    ],
    projet: "Extension ossature bois — Bassin d'Arcachon",
    communes: [
      'La Teste-de-Buch',
      'Arcachon',
      'Gujan-Mestras',
      'Le Teich',
      'Biganos',
      'Andernos-les-Bains',
      'Lège-Cap-Ferret',
    ],
    visuelApports: {
      src: '/images/chantiers/ossature-bois-bardage-douglas-debord-toiture-gironde.webp',
      w: 1100,
      h: 825,
      alt: "Construction à ossature bois en cours de bardage douglas, débord de toiture et charpente apparente, chantier de L'Esprit Bois en Gironde",
    },
    visuelDeroule: {
      src: '/images/chantiers/ossature-bois-chantier-bardage-en-cours-gironde.webp',
      w: 1100,
      h: 825,
      alt: "Chantier d'ossature bois sous ciel bleu, échelle appuyée contre la façade en cours de bardage, équipe de L'Esprit Bois en Gironde",
    },
    title: "Extension et maison ossature bois, Bassin d'Arcachon",
    description:
      "Extension et maison à ossature bois sur le Bassin d'Arcachon. Tout sur mesure : toit traditionnel ou toit plat, isolation fibre de bois. Devis sous 48 heures.",
    keywords:
      "extension ossature bois Bassin d'Arcachon, maison ossature bois Arcachon, maison ossature bois toit plat, extension bois sur mesure Gironde, constructeur bois Bassin d'Arcachon, agrandissement maison bois La Teste-de-Buch, surélévation bois Cap-Ferret",
    accent: 'sur mesure',
    h1: "Extensions et maisons à ossature bois, sur mesure, sur le Bassin d'Arcachon",
    chapo:
      "Gagner la pièce qui manque, ouvrir la maison sur le jardin, ou construire la maison entière. Tout est sur mesure, rien n'est sur catalogue. Nous dessinons, nous fabriquons à l'atelier et nous posons, du premier croquis à la réception.",
    cover: '/images/chantiers/extension-ossature-bois-bardage-douglas-maison-pierre-gironde.webp',
    coverW: 1400,
    coverH: 923,
    coverAlt:
      "Extension à ossature bois achevée, bardage douglas vertical et couverture en tuiles raccordée à une maison ancienne en pierre, terrasse en pierre devant, chantier de L'Esprit Bois en Gironde",
    composition: {
      titre: 'Une construction à ossature bois, entièrement à la carte',
      chapo:
        "Nous ne vendons pas de modèle sur catalogue. Tout est fait sur mesure : la structure est en bois, et chaque poste au-dessus se décide avec vous. Voici ce qui compose l'ouvrage, et sur quoi vous choisissez.",
      elements: [
        {
          icone: 'grid_goldenratio',
          titre: 'La structure, en ossature bois',
          texte:
            "Dessinée pour votre projet, taillée et assemblée à blanc à notre atelier des Billaux, puis levée chez vous. C'est notre métier d'origine, sur une extension comme sur une maison entière.",
        },
        {
          icone: 'roofing',
          titre: 'La toiture, traditionnelle ou toit plat',
          texte:
            "Charpente traditionnelle avec couverture en tuiles, ou toiture-terrasse à faible pente. Les deux se conçoivent sur la même ossature, et le choix se fait avec l'allure voulue et ce qu'autorise le plan local d'urbanisme.",
        },
        {
          icone: 'layers',
          titre: "L'isolation, en fibre de bois ou à votre choix",
          texte:
            "Nous posons de la fibre de bois, un isolant naturel, et nous mettons en œuvre tout autre isolant si vous en préférez un. Elle est posée en même temps que l'ossature, pas rapportée après coup : elle fait partie de l'ouvrage.",
        },
        {
          icone: 'house_siding',
          titre: 'La finition extérieure, à votre main',
          texte:
            "Bardage bois, bardage métal, fibro-ciment ou enduit. Les quatre se posent sur la même ossature : le choix se fait avec l'exposition de la façade et ce qu'autorise le plan local d'urbanisme.",
        },
        {
          icone: 'door_sliding',
          titre: 'Les menuiseries, posées par nous',
          texte:
            "Bois, PVC ou aluminium, selon le budget, la teinte voulue et l'exposition. Nous les posons nous-mêmes, ce qui évite le renvoi de responsabilité classique entre le charpentier et le menuisier.",
        },
        {
          icone: 'check_circle',
          titre: 'Jusqu\'où nous allons : hors d\'eau hors d\'air',
          texte:
            "Fondations, ossature, couverture, bardage, menuiseries extérieures, isolation et étanchéité à l'air. Le second œuvre revient aux artisans de votre choix : nous ne faisons pas de clé en main, et le devis dit exactement ce qu'il couvre.",
        },
      ],
    },
    contexte: {
      titre: "Ce que le littoral ajoute, et que nous vérifions pour vous",
      paragraphes: [
        "Le sol, d'abord, et il ne pose pas ici la même question qu'à une terrasse. Une extension pèse : elle descend des charges permanentes dans un sable qui porte inégalement, souvent avec une nappe proche. Le risque n'est pas que l'ouvrage s'effondre, il est qu'il ne bouge pas comme la maison à laquelle il s'accroche. Un différentiel de tassement de quelques millimètres entre l'existant, fondé il y a trente ans, et l'extension neuve suffit à fissurer le raccord. C'est pour cela que nous sondons avant de dessiner, et que nous refusons de chiffrer une extension sur le littoral sans être venus voir le terrain.",
        "La loi Littoral, ensuite, et c'est elle qui décide si le projet est possible avant même de parler de bois. La loi du 3 janvier 1986 s'applique aux communes riveraines du Bassin. Deux règles pèsent sur un agrandissement : hors des espaces déjà urbanisés, l'article L. 121-16 du code de l'urbanisme interdit les constructions dans une bande de cent mètres à compter de la limite haute du rivage, et le plan local d'urbanisme peut porter cette bande au-delà de cent mètres quand la sensibilité des milieux le justifie. S'y ajoute le principe de continuité avec l'urbanisation existante. Une parcelle constructible pour une maison ne l'est donc pas automatiquement pour tout agrandissement, et cela se vérifie parcelle par parcelle, pas à l'échelle de la commune.",
        "Le débroussaillement, enfin, et c'est le point que presque personne n'annonce avant la signature. En Gironde, l'obligation légale s'applique dans les bois, forêts et landes de plus d'un demi-hectare, ainsi que dans une bande de deux cents mètres autour d'eux, ce qui couvre l'essentiel des parcelles sous pinède du Bassin. Elle impose de débroussailler sur cinquante mètres de profondeur autour des constructions, et six mètres de part et d'autre des accès privés. La zone ne s'arrête pas à votre clôture : quand elle déborde chez le voisin, l'obligation reste la vôtre, et il faut lui demander l'accès par lettre recommandée. Depuis l'arrêté préfectoral du 17 octobre 2025, le manquement est sanctionné jusqu'à cinquante euros par mètre carré non débroussaillé, et l'assurance peut appliquer une franchise supplémentaire allant jusqu'à cinq mille euros après un sinistre.",
        "Le calendrier, pour finir. Une extension relève du permis de construire bien plus souvent qu'un abri, et dans les périmètres protégés du Bassin le dossier passe par l'avis de l'Architecte des Bâtiments de France, ce qui allonge l'instruction. Au-delà de cent cinquante mètres carrés de surface de plancher, le recours à un architecte devient obligatoire. Nous vérifions ces trois points au relevé, avant de dessiner.",
      ],
    },
    avisSujets: ['extension', 'ossature', 'permis', 'conception'],
    contexteBlocs: [
      {
        icone: 'layers',
        titre: 'Le sol, et le poids que vous allez lui ajouter',
        reponse:
          "nous sondons le terrain avant de dessiner, et nous fondons l'extension pour qu'elle bouge comme la maison, pas contre elle. Nous ne chiffrons jamais une extension sur le littoral sans être venus voir.",
      },
      {
        icone: 'map',
        titre: 'La loi Littoral, qui décide avant vous',
        reponse:
          "nous lisons le plan local d'urbanisme de votre commune et la situation exacte de votre parcelle au relevé. Vous savez si le projet est possible avant d'avoir dépensé un euro.",
      },
      {
        icone: 'fence',
        titre: "Le débroussaillement, l'obligation que personne n'annonce",
        reponse:
          "nous vous disons dès la visite ce que la règle impose sur votre parcelle, ce qui déborde chez le voisin, et comment le lui demander. Vous ne le découvrez pas après la signature.",
      },
      {
        icone: 'approval',
        titre: "Le calendrier, et l'avis de l'Architecte des Bâtiments de France",
        reponse:
          "nous montons le dossier et nous le suivons jusqu'à l'obtention. Nos clients nous écrivent que leur permis a été déposé dans les temps, y compris sur des délais serrés.",
      },
    ],
    schema: {
      src: '/images/schemas/debroussaillement-50-metres-extension.svg',
      w: 960,
      h: 460,
      alt: "Vue en plan d'une parcelle sous pinède : la zone de débroussaillement de 50 mètres autour de la maison déborde sur la parcelle voisine, avec une bande de 6 mètres le long de l'accès privé",
      legende:
        "C'est la règle la moins anticipée d'un projet sous pinède, et la seule qui vous oblige à parler à votre voisin. Le disque des cinquante mètres se compte depuis la construction, pas depuis la limite de propriété : la part qui tombe chez le voisin reste à votre charge, et son accès se demande par lettre recommandée.",
    },
    galerie: [
      {
        src: '/images/chantiers/ossature-bois-interieur-douglas-porte-vitree-gironde.webp',
        w: 1200,
        h: 900,
        alt: "Intérieur d'une construction à ossature bois entièrement habillée en douglas, charpente apparente et porte-fenêtre vitrée ouvrant sur le jardin, chantier de L'Esprit Bois en Gironde",
        legende:
          "Le bois reste visible à l'intérieur, mur et charpente compris. C'est un choix, pas une contrainte : la même ossature peut disparaître derrière une finition classique.",
      },
      {
        src: '/images/chantiers/ossature-bois-bardage-douglas-facade-tuiles-gironde.webp',
        w: 1200,
        h: 900,
        alt: "Façade en bardage douglas vertical d'une construction à ossature bois achevée, couverture en tuiles et zinguerie posée, chantier de L'Esprit Bois en Gironde",
        legende:
          'La même construction vue de dehors, bardage douglas vertical et couverture posés. Du sol au toit, tout est sorti de notre atelier.',
      },
      {
        src: '/images/chantiers/ossature-bois-charpente-apparente-pare-pluie-gironde.webp',
        w: 1200,
        h: 900,
        alt: "Charpente en bois apparente et parois doublées d'un pare-pluie avant la pose du bardage, construction à ossature bois de L'Esprit Bois en Gironde",
        legende:
          "Ce qu'il y a dessous, avant le bardage. Ce que vous ne verrez plus est ce qui décide de la durée de vie de l'ouvrage.",
      },
      {
        src: '/images/chantiers/ossature-bois-couverture-tuiles-posee-gironde.webp',
        w: 1200,
        h: 900,
        alt: "Couverture en tuiles posée sur une construction à ossature bois, vue depuis le faîtage, chantier de L'Esprit Bois en Gironde",
        legende:
          "La couverture aussi. Charpente, zinguerie et tuiles sont posées par la même équipe que l'ossature, sans coordination à faire de votre côté.",
      },
      {
        src: '/images/chantiers/ossature-bois-pignon-bardage-douglas-acheve-gironde.webp',
        w: 1200,
        h: 900,
        alt: "Pignon d'une construction à ossature bois achevée, bardage douglas vertical et débord de toiture, chantier de L'Esprit Bois en Gironde",
        legende:
          "Le pignon achevé. Le douglas est laissé brut : il grisera en quelques années, sans rien perdre de sa tenue.",
      },
      {
        src: '/images/source-adefrance/IMG-20250129-WA0077-opt.webp',
        w: 1600,
        h: 1200,
        alt: "Maison à ossature bois de 150 m² avec garage, mêlant ossature et maçonnerie traditionnelle, construite par L'Esprit Bois à Rauzan",
        legende:
          "Rauzan : une maison de 150 m² mêlant ossature bois et maçonnerie. L'extension et la maison neuve sont le même métier.",
      },
    ],
    chantiers: ['pyla-sur-mer', 'genissac', 'clerac', 'rauzan'],
    chantiersTitre: 'Nos extensions et nos maisons à ossature bois',
    chantiersIntro:
      "Au Pyla-sur-Mer, nous avons ajouté un étage entier en ossature bois à une maison existante. Les trois autres chantiers sont à l'intérieur des terres, du raccord sur un bâti ancien à la maison complète de 150 m².",
    guides: [
      {
        slug: 'extension-ossature-bois-prix-m2',
        titre: "Extension ossature bois : le prix au m²",
        pourquoi:
          "Les postes qui font le budget d'un agrandissement, à lire avant de comparer des devis sur le Bassin.",
      },
      {
        slug: 'veranda-ou-extension-ossature-bois',
        titre: 'Véranda ou extension à ossature bois ?',
        pourquoi:
          "Deux réponses très différentes au même besoin de surface, et l'une des deux se chauffe toute l'année.",
      },
      {
        slug: 'bardage-bois-facade-essences-pose',
        titre: 'Bardage bois : essences et pose',
        pourquoi:
          "Ce que le vent salé attaque en premier sur une façade neuve, et comment le bardage y répond.",
      },
    ],
    acces:
      ACCES_PREFIXE + "Sur une extension comme sur une maison, la fabrication reste à notre atelier des Billaux : l'ossature y est taillée et assemblée à blanc, puis levée sur place en quelques jours. Le relevé et l'étude de faisabilité sont gratuits, déplacement compris.",
    accesTitre: 'Sur le Bassin, et bientôt à La Teste-de-Buch',
    accesLien: ACCES_LIEN,
    faq: [
      {
        q: 'Peut-on agrandir une maison située près du rivage du Bassin ?',
        r: "Cela dépend de la parcelle, et la réponse se lit avant de dessiner. La loi Littoral du 3 janvier 1986 s'applique aux communes riveraines du Bassin. Hors des espaces déjà urbanisés, l'article L. 121-16 du code de l'urbanisme interdit les constructions dans une bande de cent mètres depuis la limite haute du rivage, et le plan local d'urbanisme peut élargir cette bande quand la sensibilité des milieux le justifie. S'y ajoute le principe de continuité avec l'urbanisation existante. Nous vérifions la situation exacte de votre parcelle au relevé.",
      },
      {
        q: 'Qu’est-ce que l’obligation de débroussaillement change à mon projet ?',
        r: "Beaucoup plus qu'on ne le croit, et cela ne concerne pas que le chantier. En Gironde, l'obligation s'applique dans les bois, forêts et landes de plus d'un demi-hectare et dans une bande de deux cents mètres autour d'eux. Il faut débroussailler sur cinquante mètres autour des constructions et six mètres de part et d'autre des accès privés. Quand la zone déborde sur la parcelle voisine, l'obligation reste la vôtre et l'accès se demande par lettre recommandée. Depuis l'arrêté préfectoral du 17 octobre 2025, le manquement est sanctionné jusqu'à cinquante euros par mètre carré, et l'assurance peut appliquer une franchise supplémentaire après un sinistre.",
      },
      {
        q: 'Le sable pose-t-il un problème pour une extension ?',
        r: "Le problème n'est pas la portance en soi, c'est le différentiel. Une extension descend des charges permanentes dans un sol qui se tasse inégalement, contre une maison fondée il y a des décennies et déjà stabilisée. Quelques millimètres d'écart entre les deux suffisent à fissurer le raccord. C'est la raison pour laquelle nous sondons avant de dessiner et refusons de chiffrer une extension sur le littoral sans être venus sur place.",
      },
      {
        q: 'Construisez-vous aussi des maisons neuves, ou seulement des extensions ?',
        r: "Les deux, et c'est le même métier. Notre chantier de Rauzan est une maison de 150 m² mêlant ossature bois et maçonnerie, conçue et réalisée par nos équipes. Dans les deux cas tout est sur mesure : la structure est en ossature bois, la toiture est traditionnelle ou en toit plat, l'isolation est en fibre de bois ou dans l'isolant de votre choix, et la finition extérieure se décide entre bardage bois, bardage métal, fibro-ciment et enduit. Nous posons aussi les menuiseries, en bois, en PVC ou en aluminium. Nous livrons hors d'eau hors d'air isolation comprise ; le second œuvre revient ensuite aux artisans de votre choix.",
      },
      {
        q: 'Combien de temps dure le chantier, à une heure de votre atelier ?',
        r: "Le levage lui-même est court, quelques jours pour une ossature préparée en atelier. Ce qui allonge le calendrier est en amont : l'instruction du permis, l'avis de l'Architecte des Bâtiments de France en périmètre protégé, et l'étude de sol. Nous compensons la distance en préparant davantage chez nous, ce qui réduit le nombre de journées sur place plutôt que d'ajouter des allers-retours.",
      },
    ],
  },

  // -----------------------------------------------------------------------
  // Carports sur le Bassin : page ouverte le 24/12/2026 sur les données
  // Search Console. « carport bois la teste de buch » est la deuxième requête
  // du site (620 impressions), et la grappe carport + Bassin pèse environ
  // 1 220 impressions, toutes à zéro clic, sans aucune page dédiée alors que
  // les trois autres offres du secteur ont la leur.
  //
  // Aucun carport n'est posé sur le Bassin à ce jour : la page le dit, comme
  // les pages sœurs le font pour leur propre ouvrage. Les références sont
  // Libourne et Les Billaux, et les légendes l'assument.
  // -----------------------------------------------------------------------
  {
    slug: 'carport-bassin-arcachon',
    nom: "Bassin d'Arcachon",
    article: 'sur le',
    ouvrage: 'Carports',
    parent: { slug: 'bassin-arcachon', nom: "Bassin d'Arcachon" },
    offres: [
      {
        slug: 'pergola-bassin-arcachon',
        titre: 'Pergolas sur le Bassin',
        icone: 'blinds',
        resume:
          "Le vent, les embruns et l'avis de l'Architecte des Bâtiments de France : les trois points qu'un devis de pergola oublie ici.",
      },
      {
        slug: 'terrasse-bois-bassin-arcachon',
        titre: 'Terrasses bois sur le Bassin',
        icone: 'deck',
        resume:
          "Le sable ne porte pas, la sous-face doit rester ventilée, et la nuance d'inox décide de l'aspect dans dix ans.",
      },
      {
        slug: 'extension-ossature-bois-bassin-arcachon',
        titre: 'Extensions et maisons bois sur le Bassin',
        icone: 'home_work',
        resume:
          'Gagner une pièce, ouvrir sur le jardin ou construire la maison entière : conception, fabrication et pose par la même équipe.',
      },
    ],
    projet: "Carport, Bassin d'Arcachon",
    communes: [
      'La Teste-de-Buch',
      'Arcachon',
      'Gujan-Mestras',
      'Le Teich',
      'Biganos',
      'Audenge',
      'Andernos-les-Bains',
      'Lège-Cap-Ferret',
    ],
    title: "Carport bois ou aluminium à La Teste et sur le Bassin",
    description:
      "Carport bois ou aluminium sur le Bassin d'Arcachon : ce que le vent, le sable et les embruns changent à l'ancrage, et quand la déclaration est due.",
    keywords:
      "carport bois La Teste-de-Buch, carport bois Bassin d'Arcachon, carport Arcachon, carport aluminium La Teste, carport bois Gujan-Mestras, carport adossé Bassin, abri voiture Bassin d'Arcachon",
    accent: 'sur mesure',
    h1: "Carports bois et aluminium sur mesure sur le Bassin d'Arcachon",
    chapo: `Nous travaillons déjà sur le Bassin, rendez-vous, relevés et chantiers, et nous y ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. Voici ce que le terrain change à un carport, et ce que nous en faisons.`,
    cover: '/images/realisations/carport-bois-trapeze-libourne-1.webp',
    coverW: 1448,
    coverH: 1086,
    coverAlt:
      "Carport bois raboté adossé au pignon en pierre d'une maison, ferme apparente et couverture en tuiles, réalisation de L'Esprit Bois à Libourne",
    contexte: {
      titre: 'Ce qui change pour un carport entre Libourne et le Bassin',
      paragraphes: [
        "Un carport est une structure légère, couverte et ouverte sur ses côtés. C'est précisément ce qui le rend sensible ici : le vent ne le contourne pas, il passe dessous. Sur le Bassin, c'est l'ancrage qui décide de sa tenue, pas la section des poteaux, et le zonage réglementaire du vent se lit à la commune.",
        "Le sol ajoute sa question. Le sable ne porte pas de la même façon qu'une terre du Libournais : la fondation se dimensionne au relevé, pas au catalogue. Sous pinède, les aiguilles de pin s'invitent dans les évacuations d'une couverture plate et finissent par la faire déborder.",
        "Le sel, lui, ne s'attaque pas au bois mais à la visserie : en ambiance marine, l'inox A4 n'est pas une option. Sur un carport aluminium, le thermolaquage seul ne dit rien de l'alliage, c'est la qualification du laqueur qui compte, Qualicoat pour le laquage et Qualimarine pour les ambiances marines.",
      ],
    },
    galerie: [
      {
        src: '/images/realisations/carport-aluminium-led-les-billaux-1.webp',
        w: 1600,
        h: 1200,
        alt: "Carport aluminium anthracite de 3 mètres sur 5 sur quatre poteaux, éclairage LED intégré, réalisation de L'Esprit Bois aux Billaux",
        legende:
          "Les Billaux, carport aluminium : ce n'est pas le Bassin, mais c'est la même question de laquage qu'en bord de mer.",
      },
      {
        src: '/images/realisations/carport-bois-trapeze-libourne-3.webp',
        w: 1600,
        h: 1200,
        alt: "Détail de la charpente d'un carport bois adossé, sous-face en lambris et pieds de poteaux décollés du sol, réalisation de L'Esprit Bois à Libourne",
        legende:
          "Libourne, carport bois en trapèze : pieds de poteaux décollés du sol, le détail qui décide de la durée de vie, ici comme sur le sable.",
      },
    ],
    chantiers: ['libourne-carport-trapeze', 'les-billaux-carport-aluminium'],
    chantiersTitre: 'Nos carports, à l\'intérieur des terres',
    chantiersIntro:
      "Disons-le franchement : nous n'avons pas encore posé de carport sur le Bassin. Nos deux références sont à Libourne, un carport bois en trapèze taillé pour une limite de propriété, et aux Billaux, un carport aluminium de 3 sur 5 mètres. Ce ne sont pas des chantiers de bord de mer, mais ce sont les mêmes questions d'ancrage, de limite séparative et de pieds de poteaux. Ce que le Bassin ajoute, nous le traitons déjà sur nos ouvrages posés là-bas.",
    guides: [
      {
        slug: 'carport-bois-guide',
        titre: 'Carport bois : le choisir et l\'intégrer',
        pourquoi:
          "Essences, toitures possibles et intégration au bâti : la base avant de parler ancrage et sel.",
      },
      {
        slug: 'carport-aluminium-ou-bois-comparatif',
        titre: 'Carport aluminium ou bois : le comparatif',
        pourquoi:
          "Contient le passage sur Qualicoat et Qualimarine, à lire avant de signer un devis en bord de mer.",
      },
      {
        slug: 'autorisation-urbanisme-abri-carport-pergola-2026',
        titre: 'Carport, abri, pergola : quelle autorisation ?',
        pourquoi:
          "En site classé, l'exonération sous 5 m² ne s'applique pas : le Bassin en concentre plusieurs.",
      },
    ],
    acces:
      ACCES_PREFIXE +
      "Le relevé et le devis sont gratuits, déplacement compris. La fabrication reste à notre atelier des Billaux, près de Libourne : la charpente y est taillée et assemblée à blanc, puis levée chez vous en quelques jours.",
    accesTitre: 'Sur le Bassin, et bientôt à La Teste-de-Buch',
    accesLien: ACCES_LIEN,
    faq: [
      {
        q: 'Avez-vous déjà posé un carport sur le Bassin ?',
        r: "Non, pas à ce jour, et nous préférons le dire. Nous travaillons sur le Bassin, avec des chantiers livrés dont une surélévation en ossature bois au Pyla-sur-Mer, mais nos carports sont pour l'instant à Libourne et aux Billaux. Les contraintes du secteur, vent, sable, sel et sites classés, nous les traitons déjà sur les ouvrages que nous y posons.",
      },
      {
        q: 'Un carport tient-il au vent du Bassin ?',
        r: "Oui, à condition d'être dimensionné pour, et c'est l'ancrage qui décide. Un carport est ouvert sur ses côtés : le vent passe dessous et cherche à soulever la couverture. Le zonage réglementaire du vent se lit à la commune, et l'exposition réelle d'une parcelle abritée par la forêt n'a rien à voir avec celle d'une façade ouverte sur l'eau. Nous relevons avant de dimensionner.",
      },
      {
        q: 'Faut-il une autorisation pour un carport à La Teste ou à Arcachon ?',
        r: "Presque toujours, et plus tôt qu'ailleurs. Le Bassin concentre les sites classés, la Ville d'Hiver d'Arcachon depuis 1985, la dune du Pilat, la forêt communale de La Teste-de-Buch. Dans ces périmètres, l'exonération sous 5 m² ne s'applique pas : la déclaration préalable est due dès le premier mètre carré. Nous montons le dossier avec vous.",
      },
      {
        q: 'Bois ou aluminium pour un carport en bord de mer ?',
        r: "Les deux tiennent, si on les prépare. En bois, nous taillons en douglas, en mélèze ou en red cedar et nous décollons systématiquement les pieds de poteaux du sol : c'est ce détail qui décide de la durée de vie, car le sel s'attaque à la visserie plus qu'au bois, d'où l'inox A4. En aluminium, demandez la qualification Qualimarine du laqueur, pas seulement Qualicoat.",
      },
      {
        q: 'Le sable supporte-t-il les fondations d\'un carport ?',
        r: "Oui, mais pas n'importe comment. La portance d'un sol sableux se vérifie au relevé : c'est elle qui décide du type et de la profondeur de fondation, et non une règle valable partout. C'est la même question que pour une terrasse sur le Bassin, et nous la posons avant de chiffrer.",
      },
    ],
  },

  // -----------------------------------------------------------------------
  // Page mère du Bassin d'Arcachon.
  //
  // Seul secteur du site à porter plusieurs pages d'offre, donc le seul à
  // avoir besoin d'une mère. Elle traite les contraintes à un niveau
  // synthétique et renvoie à la page qui approfondit chacune : si elle se met
  // à redire ce que disent ses filles, le groupe entier devient redondant.
  // -----------------------------------------------------------------------
  {
    slug: 'bassin-arcachon',
    nom: "Bassin d'Arcachon",
    article: 'sur le',
    offres: [
      {
        slug: 'carport-bassin-arcachon',
        titre: 'Carports sur le Bassin',
        icone: 'garage_home',
        resume:
          "Une structure ouverte sur ses côtés : le vent passe dessous, et c'est l'ancrage qui décide, pas la section des poteaux.",
      },
      {
        slug: 'pergola-bassin-arcachon',
        titre: 'Pergolas sur le Bassin',
        icone: 'blinds',
        resume:
          "Le vent décide de l'ancrage, les embruns du laquage, l'Architecte des Bâtiments de France du calendrier.",
        src: '/images/realisations/pergola-aluminium-store-zip-libourne-2.webp',
        w: 1100,
        h: 825,
        alt: "Pergola aluminium anthracite équipée d'un store screen à zip, guidage latéral visible, réalisée par L'Esprit Bois",
      },
      {
        slug: 'terrasse-bois-bassin-arcachon',
        titre: 'Terrasses bois sur le Bassin',
        icone: 'deck',
        resume:
          "Le sable ne porte pas, la sous-face doit rester ventilée, et la nuance d'inox décide de l'aspect dans dix ans.",
        src: '/images/terrasse-bois-plots-gironde-2.webp',
        w: 1200,
        h: 900,
        alt: "Terrasse bois posée sur sable devant une maison à bardage noir, vis de fondation visible sous la plinthe de rive, chantier de L'Esprit Bois à Lacanau",
      },
      {
        slug: 'extension-ossature-bois-bassin-arcachon',
        titre: 'Extensions et maisons bois sur le Bassin',
        icone: 'home_work',
        resume:
          "Gagner une pièce, ouvrir sur le jardin ou construire la maison entière : conception, fabrication et pose par la même équipe.",
        src: '/images/blog/extension-ossature-bois-prix-m2/extension-ossature-bois-baie-vitree-libourne.jpg',
        w: 1200,
        h: 900,
        alt: "Extension à ossature bois bardée avec grande baie vitrée posée, chantier de L'Esprit Bois à Génissac",
      },
    ],
    projet: "Projet extérieur, Bassin d'Arcachon",
    communes: [
      'La Teste-de-Buch',
      'Arcachon',
      'Gujan-Mestras',
      'Le Teich',
      'Biganos',
      'Andernos-les-Bains',
      'Lège-Cap-Ferret',
    ],
    title: "Aménagement extérieur bois sur le Bassin d'Arcachon",
    description:
      "Pergola, terrasse et aménagement extérieur sur le Bassin d'Arcachon : ce que le sable, le vent, le sel et les sites classés changent à un ouvrage en bois.",
    keywords:
      "aménagement extérieur Bassin d'Arcachon, artisan bois Bassin d'Arcachon, pergola Arcachon, terrasse bois Arcachon, menuisier extérieur La Teste-de-Buch, Cap-Ferret",
    accent: 'sur mesure',
    h1: "Aménagements extérieurs bois sur mesure sur le Bassin d'Arcachon",
    chapo:
      `Nous travaillons déjà sur le Bassin, rendez-vous, relevés et chantiers, et nous y ouvrons une agence à La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. Voici ce que le terrain impose, ouvrage par ouvrage.`,
    /* Seule couverture du site qui montre un lieu et non un ouvrage. C'est
       assumé : cette page est une page mère, elle annonce un secteur. L'alt le
       dit explicitement pour qu'on ne puisse pas la lire comme une réalisation. Photo fournie par David, libre de droits (confirmé le 25/08/2026). */
    cover: '/images/bassin-arcachon-passes-dune-du-pilat.jpg',
    coverW: 1400,
    coverH: 933,
    coverAlt:
      "Vue aérienne des passes du Bassin d'Arcachon, bancs de sable découverts et dune du Pilat en arrière-plan : le secteur où intervient L'Esprit Bois",
    contexte: {
      titre: "Ce que le Bassin change, quel que soit l'ouvrage",
      paragraphes: [
        "Le sable ne porte pas mal, il porte inégalement : une structure fondée en surface descend là où le sable se tasse, et nulle part ailleurs. Le vent commande l'ancrage plutôt que la lame. Le sel n'attaque pas le bois mais les métaux. Et les sites classés font tomber les exonérations d'urbanisme dès le premier mètre carré.",
      ],
    },
    contexteTuiles: [
      {
        titre: 'Le sol',
        icone: 'layers',
        texte:
          "Le sable ne porte pas mal, il porte inégalement. Une structure fondée en surface descend là où le sable se tasse, et nulle part ailleurs.",
      },
      {
        titre: 'Le vent',
        icone: 'air',
        texte:
          "Une pergola prend au vent, ses lames orientables davantage encore. C'est l'ancrage qui commande le dimensionnement, jamais la lame.",
      },
      {
        titre: 'Le sel',
        icone: 'water_drop',
        texte:
          "Il n'attaque pas le bois mais les métaux : la visserie d'un platelage, l'alliage d'un profilé. Inox A4 d'un côté, laqueur qualifié de l'autre.",
      },
      {
        titre: "L'urbanisme",
        icone: 'description',
        texte:
          "Ville d'Hiver, dune du Pilat, forêt de La Teste : en site classé, les exonérations tombent. Déclaration préalable, avis de l'ABF, deux mois d'instruction.",
      },
    ],
    contexteChute:
      "Chacun de ces quatre points se traite différemment selon l'ouvrage. C'est pourquoi nous avons une page par ouvrage plutôt qu'une page qui dirait tout à moitié.",
    galerie: [
      {
        src: '/images/terrasse-bois-plots-gironde-4.webp',
        w: 850,
        h: 1133,
        alt: "Terrasse bois posée à même le sable devant une maison à bardage noir, pins maritimes en arrière-plan, chantier de L'Esprit Bois à Lacanau",
        legende:
          'Lacanau, le sable vient jusqu\'à la rive du platelage. C\'est le sol du littoral, et il ne porte pas seul.',
      },
      {
        src: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-3.webp',
        w: 825,
        h: 1100,
        alt: "Pergola aluminium anthracite avec store screen à zip déployé sur un côté, posée sur une terrasse bois, réalisation de L'Esprit Bois à Saint-Pey-de-Castets",
        legende:
          'Saint-Pey-de-Castets, pergola aluminium et store à zip, la protection qui tient quand le vent se lève.',
      },
      {
        src: '/images/terrasse-bois-pool-house-noir.webp',
        w: 736,
        h: 981,
        alt: 'Plage de piscine en bois clair longeant un bassin, pool house à bardage noir au fond, réalisation de L\'Esprit Bois à Moulon',
        legende:
          'Moulon, plage de piscine et pool house : le même soin de rive que sur une terrasse de bord de mer.',
      },
    ],
    chantiers: ['pyla-sur-mer', 'lacanau'],
    chantiersTitre: 'Nos chantiers sur le littoral',
    chantiersIntro:
      "Au Pyla-sur-Mer, une surélévation en ossature bois et la toiture-terrasse qui l'entoure, face au Bassin. À Lacanau, sur la côte océane, une terrasse posée sur le sable : ce n'est pas le Bassin, mais le sol y pose la même question, et c'est celle qu'il faut poser à tout artisan qui vient chez vous.",
    guides: [
      {
        slug: 'autorisation-urbanisme-abri-carport-pergola-2026',
        titre: 'Quelle autorisation d’urbanisme en 2026 ?',
        pourquoi:
          'Les seuils de droit commun, à connaître avant de découvrir que le périmètre protégé les fait tomber.',
      },
      {
        slug: 'bois-local-pin-maritime-douglas-gironde',
        titre: 'Bois local en Gironde : que vaut la filière ?',
        pourquoi:
          'Le pin maritime des Landes de Gascogne pousse sur le même sable, durabilité réelle, et cas où nous proposons autre chose.',
      },
      {
        slug: 'traiter-bois-exterieur-avant-hiver',
        titre: 'Traiter ses bois avant l’hiver',
        pourquoi:
          "Sur le littoral, l'alternance humide-sec use plus vite qu'à l'intérieur des terres : la fenêtre de traitement compte.",
      },
    ],
    acces:
      ACCES_PREFIXE + "Le relevé et le devis sont gratuits, déplacement compris. La fabrication reste à notre atelier des Billaux, près de Libourne : nous préparons un maximum en atelier pour réduire le nombre de journées sur place.",
    accesTitre: 'Sur le Bassin, et bientôt à La Teste-de-Buch',
    accesLien: ACCES_LIEN,
    faq: [
      {
        q: 'Intervenez-vous sur le Bassin d’Arcachon ?',
        r: `Oui, nous y travaillons déjà : rendez-vous, relevés et chantiers, sur toutes les communes du Bassin. Nous y ouvrons une agence au 29 allée des Mousserons, à La Teste-de-Buch, en ${AGENCE_LA_TESTE.ouverture}. Le relevé et le devis sont gratuits, déplacement compris.`,
      },
      {
        q: 'Quels ouvrages réalisez-vous sur le secteur ?',
        r: "Pergolas, terrasses bois, extensions et maisons à ossature bois, chacune traitée sur sa propre page parce que le Bassin ne leur pose pas les mêmes problèmes. Les carports font aussi partie de nos gammes : parlez-nous de votre projet.",
      },
      {
        q: 'Le déplacement est-il facturé ?',
        r: `Non. Le relevé et le devis sont gratuits, déplacement compris, aujourd'hui comme après l'ouverture de l'agence de La Teste-de-Buch en ${AGENCE_LA_TESTE.ouverture}. La fabrication se fait à notre atelier des Billaux : nous y préparons un maximum pour réduire le nombre de journées sur place.`,
      },
      {
        q: 'Faut-il une autorisation pour un ouvrage extérieur sur le Bassin ?',
        r: "Plus souvent qu'ailleurs, et plus tôt. Les seuils de droit commun (déclaration préalable de 5 à 20 m², permis au-delà) cessent de s'appliquer en site classé et aux abords des monuments historiques : l'article R. 421-11 du code de l'urbanisme y remet en déclaration préalable ce qui en serait normalement dispensé, avec avis de l'Architecte des Bâtiments de France. Le Bassin concentre ces périmètres. Nous vérifions la situation de la parcelle au relevé.",
      },
    ],
  },
];

/** Format approximatif du bandeau de héros sur un écran large : le conteneur
 *  fait environ 1424 × 746 px, soit 1,9. */
const FORMAT_HERO = 1.9;

/** Part minimale de la hauteur de la photo qui doit rester visible dans le
 *  bandeau. En dessous, on ne montre plus une photo mais une bande prélevée en
 *  son milieu, et ce qu'elle contient relève de la chance. */
const PART_MINIMALE = 0.5;

/** Refuse une couverture de zone trop haute pour le bandeau du héros.
 *
 *  Constaté le 24/08/2026 sur la zone Entre-deux-Mers : sa couverture était une
 *  photo en portrait de 825 × 1100. `object-cover` n'en gardait qu'une bande
 *  centrale, ici la façade de la maison, et le voile du héros (0,9 à 0,6
 *  d'opacité) achevait de l'éteindre. Le héros s'affichait comme un rectangle
 *  noir, et rien dans le code ne le signalait.
 *
 *  Même politique que le contrôle de longueur des balises dans `lib/metadata.ts`
 *  : on échoue franchement au build et en développement, on se contente d'un
 *  avertissement en production, une page en ligne ne devant jamais tomber pour
 *  un motif d'affichage. */
function verifieCouvertures(zones: Zone[]) {
  const ecarts = zones
    .map((z) => {
      const part = Math.min(z.coverW / z.coverH / FORMAT_HERO, 1);
      if (part >= PART_MINIMALE) return null;
      return (
        `${z.slug} : couverture ${z.coverW}×${z.coverH}, ` +
        `le bandeau n'en garderait que ${Math.round(part * 100)} % de la hauteur ` +
        `(minimum ${PART_MINIMALE * 100} %). Prenez une photo au moins aussi large que haute.`
      );
    })
    .filter((x): x is string => x !== null);

  if (ecarts.length === 0) return;

  const message = '[ZONES] couverture inadaptée au bandeau du héros\n  ' + ecarts.join('\n  ');
  const bloquant =
    process.env.NEXT_PHASE === 'phase-production-build' ||
    process.env.NODE_ENV === 'development';

  if (bloquant) throw new Error(message);
  console.warn(message);
}

verifieCouvertures(ZONES);

export const getZone = (slug: string) => ZONES.find((z) => z.slug === slug);
