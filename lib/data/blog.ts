// =========================================================================
// L'ESPRIT BOIS, articles de blog.
// Ajoute un objet à ce tableau pour publier un nouvel article sur /blog.
// =========================================================================

export type Article = {
  slug: string;
  titre: string;
  extrait: string;
  date: string;
  categorie: string;
  image: string;
  /** Dimensions réelles du fichier image, à relever avant d'écrire l'entrée. */
  imageLargeur: number;
  imageHauteur: number;
};

export const articles: Article[] = [
  {
    slug: 'plancher-bois-ou-dalle-extension-ossature-bois',
    titre: 'Extension en ossature bois : dalle béton ou plancher bois sur vide sanitaire ?',
    extrait:
      "Sur un terrain plat et stable, la dalle béton est le choix naturel ; en pente, sur sol argileux ou quand le béton accède mal, le plancher bois prend l'avantage, à condition que le vide sanitaire soit réellement ventilé. Niveau avec la maison, confort, termites, tableau de décision et lignes à exiger au devis : le guide d'un artisan à Libourne, en Gironde.",
    date: '2027-01-01',
    categorie: 'Guide · Ossature bois',
    image: '/images/chantiers/extension-ossature-bois-levage-ossature-sur-dalle-gironde.jpg',
    imageLargeur: 880,
    imageHauteur: 1100,
  },
  {
    slug: 'pergola-veranda-aluminium-abf-monument-historique',
    titre: "Pergola ou véranda aluminium près d'un monument historique : ce que l'ABF regarde, de Libourne à Saint-Émilion",
    extrait:
      "Oui, une pergola ou une véranda en aluminium peut être acceptée près d'un monument historique, à condition d'être dessinée à partir de la maison et non choisie telle quelle au catalogue. Volume, rythme des ouvertures, teinte, visibilité, règlement de la juridiction de Saint-Émilion et échange avant le dépôt : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-30',
    categorie: 'Guide · Pergolas et vérandas aluminium',
    image: '/images/blog/pergola-veranda-aluminium-abf-monument-historique/saint-emilion-couverture.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'extension-bois-zone-inondable-libourne',
    titre: 'Agrandir sa maison en zone inondable à Libourne : ce que le PPRI permet, et comment construire en bois',
    extrait:
      "Agrandir en zone inondable à Libourne est souvent possible, mais la couleur de la zone et la cote de référence décident avant le dessin : en zone bleue, aucun plancher de logement sous la cote ; en zone rouge, une seule extension limitée. Règlement du PPRI, niveau du plancher, ossature bois posée hors d'eau et dossier à déposer : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-28',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/extension-bois-zone-inondable-libourne/crue-plaine-couverture.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'changer-toiture-veranda-polycarbonate-panneaux',
    titre: "Changer la toiture d'une véranda sans changer la véranda : quand c'est possible, et ce qu'il faut vérifier avant",
    extrait:
      "On peut changer la toiture d'une véranda sans remplacer la véranda si trois points passent l'examen : la structure, les profilés de toiture, et le raccord à la façade avec l'évacuation d'eau. Panneau isolant, vitrage ou toiture mixte, déroulé du chantier, urbanisme et ce qu'un toit neuf ne corrigera pas : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-24',
    categorie: 'Guide · Vérandas aluminium',
    image: '/images/blog/changer-toiture-veranda-polycarbonate-panneaux/veranda-adossee-maison-vue-jardin.webp',
    imageLargeur: 1200,
    imageHauteur: 658,
  },
  {
    slug: 'fenetre-baie-extension-ossature-bois-pose',
    titre: "Fenêtres et baies d'une extension en ossature bois : où les poser dans le mur, et comment les rendre étanches",
    extrait:
      "Dans une extension en ossature bois, la fenêtre se pose à un endroit précis de l'épaisseur du mur (applique intérieure, tunnel, feuillure ou applique extérieure), choisi au plan de l'ossature avant de commander les menuiseries : c'est lui qui décide de la continuité de l'isolant, du frein-vapeur et du pare-pluie. Appui, bavette, linteau des grandes baies et choix bois, aluminium ou PVC : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-19',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/extension-ossature-bois-prix-m2/extension-ossature-bois-baie-vitree-libourne.jpg',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'terrasse-bois-glissante-hiver',
    titre: "Terrasse en bois glissante en hiver : d'où ça vient, et ce qui marche vraiment",
    extrait:
      "Sur une terrasse en bois, ce qui glisse en hiver n'est presque jamais le bois lui-même mais le film d'algues, les mousses et les feuilles décomposées qui s'installent là où l'eau ne sèche plus. Le profil des lames compte moins qu'on le croit, l'entretien, l'exposition et l'écoulement de l'eau bien davantage : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-17',
    categorie: 'Guide · Terrasses bois',
    image: '/images/blog/terrasse-bois-glissante-hiver/platelage-bois-mousse-verte-humide-automne.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'pergola-bioclimatique-fuite-eau-lames',
    titre: "Pergola bioclimatique qui fuit : d'où vient l'eau, et ce qui se règle sans tout changer",
    extrait:
      "De l'eau sous une pergola bioclimatique lames fermées a presque toujours une cause identifiable : lames qui ne ferment plus complètement, chéneau encombré de feuilles, raccord à la façade, joint sorti, ou simple condensation un matin froid. Où tombe l'eau et quand elle tombe désignent la cause, et la plupart se règlent sans changer la pergola : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-13',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/pergola-bioclimatique-fuite-eau-lames/pergola-bioclimatique-lames-fermees-ciel-gris.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'humidite-condensation-abri-jardin-bois',
    titre: "Humidité dans un abri de jardin en bois : d'où vient la condensation, et comment l'éviter",
    extrait:
      "Des gouttes qui tombent du toit de l'abri un matin d'hiver, c'est presque toujours de la condensation, pas une fuite : l'air humide venu du sol et de ce qu'on range se condense sur la face froide du toit, surtout sous un bac acier sans régulateur. Couper les apports, ventiler bas et haut et traiter le toit règlent le problème, bien mieux que fermer ou isoler l'abri : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-10',
    categorie: 'Guide · Abri de jardin',
    image: '/images/blog/humidite-condensation-abri-jardin-bois/abri-bois-brouillard-automne-toit-moussu.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'pergola-bioclimatique-kit-ou-sur-mesure',
    titre: 'Pergola bioclimatique en kit ou sur mesure : ce que le prix affiché ne dit pas',
    extrait:
      "Une pergola bioclimatique en kit convient si elle est autoportante, de format standard, posée sur une dalle saine dans un jardin abrité et montée par deux bricoleurs aguerris. Dès qu'elle s'adosse à la façade, sort des cotes catalogue, affronte le vent ou se pose sur une terrasse bois, le sur-mesure posé par un artisan s'impose : le verdict d'un artisan à Libourne, en Gironde.",
    date: '2026-12-08',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/pergola-bioclimatique-lames-orientables-terrasse-dallee.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'extension-ossature-bois-bruit-acoustique',
    titre: 'Extension en ossature bois : est-ce que ça résonne ? Ce qui fait le vrai confort acoustique',
    extrait:
      "Contre les bruits extérieurs, un mur à ossature bois bien conçu fonctionne en masse-ressort-masse et fait très bien son travail ; son vrai point faible, ce sont les bruits de pas sur un plancher bois léger. Menuiseries, toiture et pluie, plancher d'étage et questions à poser avant de signer : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-12-06',
    categorie: 'Guide · Ossature bois',
    image: '/images/chantiers/extension-ossature-bois-bardage-douglas-maison-pierre-gironde.webp',
    imageLargeur: 1400,
    imageHauteur: 923,
  },
  {
    slug: 'pergola-bioclimatique-gel-neige-lames',
    titre: 'Pergola bioclimatique et gel : pourquoi vos lames bougent seules, et pourquoi ne pas les forcer',
    extrait:
      "Des lames à la verticale un matin de gelée, ou une pergola qui refuse de bouger, ce n'est pas une panne : c'est le plus souvent la protection antigel de l'automatisme. La structure aluminium ne craint pas le froid, mais une manœuvre forcée fait souffrir la motorisation, les joints et les axes de lames ; voici les bons gestes à Libourne et en Gironde.",
    date: '2026-11-30',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/pergola-bioclimatique-gel-neige-lames/grillage-metallique-givre-gelee-blanche.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'plui-libournais-extension-bois',
    titre: 'Extension bois dans le Libournais : ce que le nouveau PLUi change à votre projet',
    extrait:
      "Dans les 45 communes de La Cali, le PLUi approuvé le 26 février 2026 admet le bardage bois à lames verticales dans les zones UB, UC, UD, UH, A et N, Pomerol ayant ses propres règles. Emprise, pleine terre, toit plat, zones agricoles, annexes et modification déjà engagée : ce qu'il faut lire avant de dessiner une extension en ossature bois à Libourne et dans le Libournais, en Gironde.",
    date: '2026-11-26',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/plui-libournais-extension-bois/bardage-bois-lames-verticales-pignon-ossature-bois.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'pergola-baie-vitree-lumiere-hiver',
    titre: 'Une pergola devant la baie vitrée : la maison sera-t-elle plus sombre en hiver ?',
    extrait:
      "Couvrir une terrasse adossée, c'est couvrir la baie de la pièce de vie : la crainte de perdre la lumière en hiver est légitime, mais elle se règle à la conception. Orientation de la baie, type de couverture, avancée et hauteur, lames orientables ouvertes l'hiver et teintes claires : ce que nous regardons avant de dessiner une pergola à Libourne et en Gironde.",
    date: '2026-11-22',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/pergola-baie-vitree-lumiere-hiver/pergola-metallique-facade-baies-vitrees-ombres-soleil.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'toiture-extension-ossature-bois-toit-plat-ou-pente',
    titre: 'Extension en ossature bois : toit plat, monopente ou deux pentes ?',
    extrait:
      "La forme du toit d'une extension en ossature bois se lit sur la maison existante : toit plat quand la hauteur manque sous l'égout ou les fenêtres, monopente quand elle existe, deux pentes quand l'extension prolonge un pignon. Le PLU de votre commune peut ensuite trancher, et un toit plat n'est ni moins cher ni plus fragile par défaut.",
    date: '2026-11-09',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/toiture-extension-ossature-bois-toit-plat-ou-pente/toit-plat-membrane-extension-entre-toitures-tuiles.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'store-banne-ou-pergola-bioclimatique',
    titre: "Store banne ou pergola bioclimatique : ce qu'on gagne vraiment à remplacer la toile par des lames",
    extrait:
      "Un store banne fait de l'ombre mais se replie au premier vent et sous l'averse ; une pergola bioclimatique aluminium couvre la terrasse au soleil comme sous la pluie, au prix d'un ouvrage, d'une étude et d'une formalité d'urbanisme. Vent, pluie, chaleur, façade, entretien : quand garder la toile et quand passer aux lames, le verdict d'un artisan à Libourne (Gironde).",
    date: '2026-11-07',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/store-banne-ou-pergola-bioclimatique/pergola-bioclimatique-lames-orientables-terrasse-couverte.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'renover-bardage-bois-facade',
    titre: 'Rénover un bardage bois abîmé : nettoyer, changer des lames ou tout refaire ?',
    extrait:
      "Gris, noirci ou verdi, un bardage bois se nettoie : la couleur n'est presque jamais le problème. Ce qui décide entre nettoyer, remplacer des lames ou tout refaire, c'est l'état du pied de bardage, de la lame d'air, des tasseaux et du pare-pluie, le diagnostic d'un artisan à Libourne, en Gironde.",
    date: '2026-11-05',
    categorie: 'Guide · Bardage bois',
    image: '/images/blog/renover-bardage-bois-facade/facade-bardage-bois-grise-lames-voilees.webp',
    imageLargeur: 1200,
    imageHauteur: 750,
  },
  {
    slug: 'veranda-sur-terrasse-existante-dalle',
    titre: "Poser une véranda sur sa terrasse existante : ce que le sol doit valoir avant l'aluminium",
    extrait:
      "Une véranda aluminium ne se pose pas sur une terrasse, elle se pose sur une dalle : votre terrasse existante ne peut jouer ce rôle que si elle passe quatre examens, la portance des rives, l'absence de mouvement, une pente et un niveau compatibles avec le seuil de la maison, et un sol que l'on peut isoler. Sinon on la reprend ou on la démolit, et c'est souvent ce poste qui décide du confort de la pièce en Gironde.",
    date: '2026-11-03',
    categorie: 'Guide · Vérandas aluminium',
    image: '/images/blog/veranda-sur-terrasse-existante-dalle/veranda-structure-blanche-accolee-maison-vue-jardin.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'raccord-extension-ossature-bois-maison-existante',
    titre: 'Extension en ossature bois : le raccord avec la maison, là où tout se joue',
    extrait:
      "Une extension et une maison ne bougent pas de la même façon : un bon raccord ne cherche donc pas à les souder, il les laisse vivre chacune de son côté et rend le joint étanche, isolé et invisible. Ce guide détaille les quatre endroits où il se traite, le sol, le mur, le toit et l'ouverture, et ce qu'il faut retrouver sur le devis en Gironde.",
    date: '2026-11-01',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/raccord-extension-ossature-bois-maison-existante/extension-ossature-bois-toit-plat-accolee-maison-gironde.jpg',
    imageLargeur: 1600,
    imageHauteur: 1200,
  },
  {
    slug: 'condensation-veranda-aluminium-hiver',
    titre: "Condensation dans une véranda en hiver : d'où vient la buée, et quand c'est la structure qui parle",
    extrait:
      "La buée dans une véranda n'est pas d'abord un défaut : c'est l'air humide de la maison qui vient toucher la paroi la plus froide du logement. Pour savoir quoi faire, on regarde où l'eau apparaît : linge, plantes, cuisine ouverte et ventilation se corrigent sans travaux, alors que des profilés sans rupture de pont thermique, un simple vitrage ou une vieille toiture polycarbonate ne se corrigent pas à la marge. La méthode d'un artisan à Libourne.",
    date: '2026-10-24',
    categorie: 'Guide · Vérandas aluminium',
    image: '/images/blog/condensation-veranda-aluminium-hiver/buee-vitrages-profiles-metalliques-piece-vitree-hiver.webp',
    imageLargeur: 1600,
    imageHauteur: 1067,
  },
  {
    slug: 'fondation-abri-jardin-bois-dalle-plots',
    titre:
      'Sur quoi poser un abri de jardin en bois : dalle, plots, longrines ou vis de fondation ?',
    extrait:
      "Un abri de jardin en bois se pose sur une dalle béton s'il devient une pièce (atelier, bureau, autoportée), sur plots béton et longrines au-dessus d'un lit de graviers drainé pour le rangement, et sur vis de fondation en pente ou en sol argileux, jamais à même la terre. Ce qui l'use, c'est le bas des parois resté humide, pas l'essence : comment nous choisissons le support selon le sol, l'usage et la taille, autour de Libourne.",
    date: '2026-10-19',
    categorie: 'Guide · Abri de jardin',
    image: '/images/realisations/studio-jardin-ossature-bois-saint-martin-du-bois-2.webp',
    imageLargeur: 1360,
    imageHauteur: 1020,
  },
  {
    slug: 'fixer-pergola-aluminium-facade',
    titre: 'Pergola aluminium adossée : ce que votre façade doit pouvoir porter',
    extrait:
      "Sur une pergola aluminium adossée, le profilé de tête vissé en façade reprend une part du poids et surtout l'arrachement au vent : ce n'est pas la pergola qui décide de la fixation, c'est le mur. Pierre calcaire, parpaing, brique creuse, isolation par l'extérieur ou ossature bois, raccord étanche, et poteaux côté façade quand le mur ne peut pas porter : la méthode d'un artisan à Libourne.",
    date: '2026-10-17',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/fixer-pergola-aluminium-facade/pergola-aluminium-accolee-facade-enduite-saint-pey-de-castets.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'pergola-bois-essence-sections-poteaux',
    titre:
      "Pergola en bois : l'essence, les sections et les pieds de poteaux qui la font durer",
    extrait:
      "Une pergola en bois qui vieillit mal pèche rarement par son essence : ce sont des pieds de poteaux qui gardent l'eau, des sections trop justes pour la portée et du bois de bout exposé qui l'abîment. Douglas, mélèze, chêne ou pin autoclave, BMR ou lamellé-collé, pieds de poteaux et protection des têtes : ce que nous vérifions sur nos pergolas bois en Gironde.",
    date: '2026-10-13',
    categorie: 'Guide · Pergola bois',
    image: '/images/blog/pergola-bois-essence-sections-poteaux/pergola-bois-teintee-terrasse-arveyres.webp',
    imageLargeur: 1100,
    imageHauteur: 592,
  },
  {
    slug: 'pergola-aluminium-tempete-vent',
    titre:
      'Pergola et carport aluminium face aux tempêtes : ce qui les fait tenir, et les bons réflexes en Gironde',
    extrait:
      "Une pergola ou un carport aluminium bien conçu ne s'envole pas avec sa structure : il cède par son ancrage, par une toile ou un store qui fait voile, ou par un automatisme sur lequel on a compté à tort. Ancrage, dimensionnement au vent, position des lames, check-list avant l'alerte et démarches d'assurance après la tempête : le guide d'un artisan à Libourne.",
    date: '2026-10-05',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/blog/pergola-aluminium-tempete-vent/pergola-aluminium-ciel-charge-saint-pey-de-castets.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'ossature-bois-chantier-hiver-pluie',
    titre:
      'Construire en ossature bois en automne et en hiver : ce que la pluie fait vraiment au chantier',
    extrait:
      "La pluie sur une ossature en cours de levage n'est pas un drame : un bois mouillé en surface sèche, tant qu'on le laisse sécher. Ce qui abîme un chantier d'hiver, c'est de refermer la paroi côté intérieur sur un bois ou un isolant encore humide : le seuil de 18 % à l'assemblage, l'ordre qui protège jusqu'à la mise hors d'eau, le béton par temps froid et ce que l'hiver change vraiment en Gironde, le guide d'un artisan à Libourne.",
    date: '2026-10-01',
    categorie: 'Guide · Ossature bois',
    image: '/images/blog/ossature-bois-chantier-hiver-pluie/ossature-bois-hiver-pare-pluie-toiture-ciel-gris.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'delai-chantier-pergola-aluminium-fabrication-pose',
    titre: 'Pergola aluminium : la pose prend deux jours, alors où passent les semaines ?',
    extrait:
      "La pose d'une pergola aluminium se compte en jours, deux pour une pergola isolée, trois pour une pergola adossée équipée de stores sur nos chantiers en Gironde, mais le délai du projet se compte en semaines. Ce qui fait attendre, c'est l'autorisation d'urbanisme, avec son affichage et le délai de recours des tiers, puis la fabrication sur mesure des profilés et leur thermolaquage : les étapes, l'effet d'une teinte hors stock, ce qui se prépare pendant l'attente, le déroulé de la pose et ce qui décale vraiment un chantier, le guide d'un artisan à Libourne.",
    date: '2026-09-29',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/source-adefrance/construction-pool-house-aluminium-libourne.webp',
    imageLargeur: 768,
    imageHauteur: 512,
  },
  {
    slug: 'ossature-bois-risque-incendie-gironde',
    titre:
      'Une maison en ossature bois brûle-t-elle plus vite ? Ce que le risque incendie change en Gironde',
    extrait:
      "Le bois est combustible, mais une maison à ossature bois bien conçue ne se comporte pas moins bien au feu qu'une autre construction : ce qui la protège, c'est la paroi, avec ses parements, son isolant et ses recoupements, et non le matériau de structure pris seul. En Gironde, le vrai sujet est le feu de forêt venu de l'extérieur : combustion lente et couche carbonisée, réaction et résistance au feu, obligations légales de débroussaillement sur 50 m, détails de façade en lisière de pins, PPRIF et assurance, le guide d'un constructeur à ossature bois à Libourne, en Gironde.",
    date: '2026-09-26',
    categorie: 'Guide · Ossature bois',
    image: '/images/source-adefrance/IMG-20240712-WA0032.webp',
    imageLargeur: 1600,
    imageHauteur: 1200,
  },
  {
    slug: 'remplacer-veranda-ancienne-aluminium-renovation',
    titre:
      "Remplacer une véranda ancienne par de l'aluminium : ce qu'on garde, ce qui part",
    extrait:
      "Remplacer une véranda, ce n'est pas reconstruire à zéro : la valeur d'une rénovation se joue sur ce qu'on garde, la dalle et le muret d'allège survivant souvent à condition de les faire vérifier, la structure, la toiture et l'étanchéité presque jamais. Les signes de fin de vie, la dépose et le repérage amiante obligatoire avant travaux sur une maison d'avant 1997, le raccord à la façade, la reprise sur une dalle qu'on n'a pas coulée, la frontière entre réfection à l'identique et déclaration préalable, le budget face à un ouvrage neuf et le cas de la vieille pergola : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-09-24',
    categorie: 'Guide · Vérandas aluminium',
    image:
      '/images/blog/remplacer-veranda-ancienne-aluminium-renovation/veranda-vitree-adossee-maison-jardin.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'sol-argileux-gironde-etude-de-sol-extension',
    titre:
      "Sol argileux en Gironde : l'étude de sol avant de construire une extension",
    extrait:
      "En Gironde, ce qui décide d'une extension n'est pas le plan mais le sol : en zone d'exposition moyenne ou forte au retrait-gonflement des argiles, l'étude géotechnique de conception est exigée avant de conclure le contrat, et l'extension n'y échappe qu'à deux conditions réunies, moins de 20 m² et désolidarisée de la maison existante. Ce que l'argile fait vraiment au bâti, comment vérifier son adresse plutôt que sa commune, ce que change l'arrêté applicable depuis le 1er juillet 2026, pourquoi l'ossature bois allège les solutions sans jamais dispenser de l'étude, et ce qu'on écrit au devis : le guide d'un constructeur à ossature bois à Libourne, en Gironde.",
    date: '2026-09-19',
    categorie: 'Guide · Ossature bois',
    image:
      '/images/blog/sol-argileux-gironde-etude-de-sol-extension/extension-ossature-bois-accolee-maison-pierre-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'poser-pergola-aluminium-terrasse-bois-existante',
    titre: 'Poser une pergola aluminium sur une terrasse en bois existante',
    extrait:
      "On ne pose jamais une pergola aluminium sur une terrasse en bois : on la pose à travers, les poteaux traversant le platelage pour aller chercher un appui dur en dessous, plot béton dédié, massif ou dalle existante, et le platelage n'est jamais chargé. Pourquoi une lambourde ne reprend pas une descente de charge, comment traverser proprement et refaire l'étanchéité du perçage, les cas de la terrasse sur plots réglables et de la terrasse sur pilotis, et ce qu'on refuse de faire : la méthode de pose d'un artisan à Libourne, en Gironde.",
    date: '2026-09-14',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/realisations/terrasse-bois-pergola-aluminium-libourne-7.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'evacuation-eaux-pluviales-pergola-carport',
    titre: "Où part l'eau de votre pergola ? L'évacuation des eaux pluviales",
    extrait:
      "Une pergola couverte ou un carport transforment une surface perméable en surface ruisselante, et le poteau à descente intégrée n'est pas une solution d'évacuation : c'est un début de tuyau qui s'arrête à quelques centimètres du sol, la vraie question étant ce qui se passe au pied du poteau. Les trois destinations possibles de l'eau (réseau, infiltration à la parcelle, récupération), ce que les articles 640 et 681 du code civil imposent vis-à-vis du voisin, ce que le zonage pluvial de votre commune peut exiger, les désordres qui se voient au bout d'un hiver et ce qu'on écrit au devis : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-09-13',
    categorie: 'Guide · Aluminium',
    image:
      '/images/blog/evacuation-eaux-pluviales-pergola-carport/pergola-aluminium-toiture-fermee-terrasse-bois-gironde.webp',
    imageLargeur: 900,
    imageHauteur: 720,
  },
  {
    slug: 'isolation-ossature-bois-entre-montants',
    titre: "Isolation d'une ossature bois : quel isolant entre les montants ?",
    extrait:
      "Dans une ossature bois, l'isolant n'est pas rapporté contre un mur, il fait partie du mur : ce qu'on met entre les montants décide du confort d'été, de la durabilité de la paroi et du prix, et le choix n'est plus réversible une fois les doublages fermés. Ce que le NF DTU 31.2 couvre et ce qu'il ne couvre pas encore, ce qui sépare vraiment laine minérale, fibre de bois et ouate de cellulose, les ponts thermiques d'ossature, la continuité du frein-vapeur et ce que la RE2020 demande à une extension : le guide d'un constructeur à ossature bois à Libourne (Gironde).",
    date: '2026-09-11',
    categorie: 'Guide · Ossature bois',
    image:
      '/images/blog/isolation-ossature-bois-entre-montants/isolant-entre-montants-ossature-bois-chantier.webp',
    imageLargeur: 1120,
    imageHauteur: 840,
  },
  {
    slug: 'couverture-pergola-carport-toiture-materiaux',
    titre:
      'Quelle couverture choisir pour une pergola ou un carport aluminium ?',
    extrait:
      "On ne choisit pas une couverture sur son prix mais sur ce qu'on veut vivre en dessous : lames orientables si l'usage change dans la journée, verre feuilleté si la pièce derrière doit rester lumineuse toute l'année, polycarbonate alvéolaire si l'ouvrage abrite une voiture et pas des gens, panneau sandwich isolé pour l'ombre fraîche et le silence, tôle nervurée pour un abri utilitaire assumé. Ce que chaque matériau laisse passer en lumière, en chaleur et en bruit de pluie, ce qu'il demande au nettoyage et dans le temps, et le tableau de décision par usage : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-09-09',
    categorie: 'Guide · Aluminium',
    image: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-5.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'garage-ossature-bois-permis-dalle-budget',
    titre:
      "Garage en ossature bois : ce qu'on déclare, ce qu'on paie, ce qu'on prévoit",
    extrait:
      "Un garage en ossature bois n'est pas un carport avec des murs : en fermant le volume, c'est l'emprise au sol qui commande l'autorisation (déclaration préalable jusqu'à 20 m², permis de construire au-delà), la taxe d'aménagement s'applique puisqu'un garage détaché n'en est pas exonéré, et un volume clos non chauffé qui abrite une voiture mouillée condense s'il n'est pas ventilé. Urbanisme et PLU, fiscalité, dalle et lisse basse hors d'eau, ossature, bardage ventilé et couverture, portes, attente pour une future borne de recharge et budget poste par poste : le guide d'un artisan à Libourne, en Gironde.",
    date: '2026-09-06',
    categorie: 'Guide · Constructions bois',
    image: '/images/chantiers/ossature-bois-bardage-douglas-facade-tuiles-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'pergola-aluminium-bord-de-mer-bassin-arcachon',
    titre:
      "Aluminium en bord de mer : bien choisir sa pergola au Bassin d'Arcachon",
    extrait:
      "En bord de Bassin, ce qui décide de la tenue d'une pergola en aluminium n'est ni la marque du fabricant ni la teinte choisie, mais le prétraitement de surface appliqué avant le laquage et la visserie qui tient l'ouvrage : l'aluminium ne rouille pas, c'est l'interface entre le métal et sa laque qui souffre. Corrosion filiforme, exposition réelle d'Arès au Teich, mentions à faire écrire au devis, label Qualimarine du laqueur, couples de métaux et visserie inox, entretien littoral et tenue au vent : le guide d'un artisan de Libourne, en Gironde.",
    date: '2026-09-04',
    categorie: 'Guide · Aluminium',
    image: '/images/pergola-terrasse-bois-libourne-1.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire',
    titre:
      "Livré hors d'eau hors d'air : ce que vous recevez, et ce qu'il vous reste à faire",
    extrait:
      "Hors d'eau hors d'air n'est pas un niveau de finition, c'est une frontière contractuelle : vous recevez un bâtiment clos, couvert, isolé et étanche à l'air, et tout ce qui rend la maison habitable reste à faire. Ce que recouvrent les deux étapes, ce que contient exactement notre livraison, les lots de second œuvre qui restent, ce qu'on peut raisonnablement faire soi-même et ce qu'il faut confier, la réception et les garanties à ce stade précis, l'ordre dans lequel attaquer le chantier et l'effet réel sur le budget : le guide d'un constructeur à ossature bois à Libourne (Gironde).",
    date: '2026-09-02',
    categorie: 'Guide · Ossature bois',
    image: '/images/chantiers/ossature-bois-interieur-douglas-porte-vitree-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'garanties-sav-pergola-veranda-aluminium',
    titre:
      'Dans huit ans, qui répare votre pergola ? Garanties, pièces détachées et SAV',
    extrait:
      "Sur une pergola en aluminium, ce qui tombe en panne n'est presque jamais la structure mais le moteur, un capteur, un vérin de lames ou un store zip : des éléments d'équipement dissociables, couverts par la garantie de bon fonctionnement de deux ans et non par la décennale de dix ans qu'on vous montre en rendez-vous. La bonne question avant de signer n'est donc pas « combien d'années de garantie ? » mais « dans huit ans, qui vient, et avec quelle pièce ? » : les trois garanties légales et leur point de départ, ce que vaut vraiment une garantie commerciale de fabricant, la disponibilité des pièces détachées et les mentions à faire écrire sur le devis, par un artisan à Libourne (Gironde).",
    date: '2026-08-31',
    categorie: 'Guide · Garanties et SAV',
    image: '/images/realisations/pergola-aluminium-toit-polycarbonate-libourne-6.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'surelevation-ossature-bois-maison',
    titre:
      "Surélever sa maison en ossature bois : ce que l'existant doit pouvoir porter",
    extrait:
      "Une surélévation ne se décide pas sur la surface qu'on veut gagner mais sur ce que la maison peut déjà porter : fondations, murs porteurs et plancher haut commandent le projet, et c'est une étude de structure, confiée à un bureau d'études, qui tranche avant le premier dessin. La légèreté de l'ossature bois est précisément ce qui rend l'opération possible là où la maçonnerie serait exclue. Surélever ou s'étendre au sol selon le terrain et le PLU, seuils de déclaration préalable et de permis, hauteur maximale qui ne se devine pas, dépose de la toiture et mise hors d'eau, escalier, réseaux et raccords de façade : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-27',
    categorie: 'Guide · Surélévation bois',
    image: '/images/chantiers/ossature-bois-couverture-tuiles-posee-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'comparer-devis-pergola-postes-prix',
    titre:
      "Trois devis de pergola, trois prix : les postes qui expliquent vraiment l'écart",
    extrait:
      "Trois devis « pour la même pergola » vont couramment du simple au double, et l'écart ne vient presque jamais de la marge : il vient de ce que chacun a mis, ou n'a pas mis, dans le prix, à commencer par le support, le poste le plus souvent absent et celui qui décide de la tenue de l'ouvrage. Dalle, massifs et fixation sur terrasse existante, portée libre et section des profilés, nombre de moteurs, évacuation des eaux et raccord à la maison, exclusions à faire écrire : la grille de lecture poste par poste et six questions à poser avant de signer, par un artisan à Libourne (Gironde).",
    date: '2026-08-25',
    categorie: 'Guide · Devis pergola',
    image: '/images/realisations/pergola-aluminium-toit-polycarbonate-libourne-4.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'claustra-bois-separation-jardin',
    titre:
      "Claustra en bois : cacher un vis-à-vis, un local technique ou un coin de terrasse sans construire une clôture",
    extrait:
      "Un claustra n'est pas une clôture courte : posé à l'intérieur de la parcelle, il ne borne aucune limite et échappe donc aux contraintes qui pèsent sur une clôture séparative, c'est la séparation de jardin la plus rapide à mettre en œuvre. Et parce qu'on ne masque pas une vue mais un axe de regard, l'ouvrage juste est presque toujours plus court et plus bas qu'on ne l'imagine : ajour et prise au vent, motifs de lames, ancrage au sol ou sur une terrasse existante, essences, vieillissement et budget, le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-23',
    categorie: 'Guide · Claustra bois',
    image: '/images/blog/cloture-brise-vue-bois-guide/cloture-bois-claire-voie-ventilee-jardin.webp',
    imageLargeur: 1200,
    imageHauteur: 1798,
  },
  {
    slug: 'traiter-bois-exterieur-avant-hiver',
    titre:
      "Traiter ses bois avant l'hiver : la dernière fenêtre de l'année, et ce qu'on traite vraiment",
    extrait:
      "Il reste quelques semaines pour traiter ses bois extérieurs, après, ce n'est plus la peine : un saturateur ne pénètre que sur un bois sec, par temps doux et sans pluie derrière, sinon il reste en surface et part au premier hiver. Et on ne traite pas pour la couleur mais pour l'eau : terrasse, bardage, clôture, carport et abri ne demandent ni le même produit ni le même rythme, le guide tous ouvrages bois d'un artisan à Libourne (Gironde).",
    date: '2026-08-22',
    categorie: 'Guide · Entretien du bois',
    image: '/images/source-adefrance/Carport-bois-Libourne-2.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'fermer-pergola-bioclimatique-hiver-rideau-verre',
    titre:
      "Fermer sa pergola bioclimatique pour l'hiver : rideaux de verre, stores et ce que ça change vraiment",
    extrait:
      "Fermer une pergola prolonge la saison de quelques mois, mais ne fabrique pas une véranda : sans isolation ni rupture de pont thermique, on gagne un abri hors vent et hors pluie, pas une pièce chauffée, et si la pièce doit vivre en février, mieux vaut le dire. Rideau de verre, store screen à zip, panneaux fixes ou coulissants côté par côté, condensation, budget poste par poste, et le point que personne ne signale : fermer peut rendre l'ouvrage clos et couvert, donc taxable. Le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-21',
    categorie: 'Guide · Fermeture de pergola',
    image: '/images/realisations/salon-sous-pergola-aluminium-libourne-8.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'carport-voiture-electrique-borne-recharge',
    titre:
      'Carport et voiture électrique : borne de recharge, cheminement électrique et toiture photovoltaïque',
    extrait:
      "Le carport est le meilleur endroit pour recharger une voiture électrique, à condition d'y penser avant de couler les plots : ce qui coûte cher après coup, ce n'est jamais la borne, c'est la tranchée à rouvrir et le passage à faire sous un ouvrage déjà monté. Fourreaux et réservations à poser pendant le chantier, où placer la borne selon la trappe et le sens de stationnement, ce qu'une couverture photovoltaïque impose à la structure, la limite entre notre métier et celui de l'électricien, et la vérité sur l'aide fiscale supprimée au 1er janvier 2026 : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-20',
    categorie: 'Guide · Carport et voiture électrique',
    image: '/images/source-adefrance/carport-bois-libourne.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'bureau-jardin-bois-studio-reglementation-budget',
    titre:
      "Bureau de jardin en bois : autorisation, isolation et budget d'une vraie pièce en plus dans le jardin",
    extrait:
      "Ce qui coûte cher dans un bureau de jardin, ce n'est pas l'ossature : c'est tout ce qui le rend habitable, isolation, menuiseries, électricité et raccordements. Un abri devient un bureau le jour où on l'isole et où on l'alimente, et c'est ce jour-là que l'urbanisme et la taxe d'aménagement s'invitent : autorisation et PLU, valeur forfaitaire 2026 et exonération des 5 m², confort d'hiver et d'été, alimentation d'une construction détachée et budget poste par poste, par un artisan à Libourne (Gironde).",
    date: '2026-08-19',
    categorie: 'Guide · Bureau de jardin',
    image: '/images/source-adefrance/IMG-20250129-WA0077-opt.webp',
    imageLargeur: 900,
    imageHauteur: 1200,
  },
  {
    slug: 'entretien-aluminium-pergola-veranda-revision-automne',
    titre:
      "Entretenir sa pergola, sa véranda et ses menuiseries en aluminium : la révision d'avant-automne (et ce qui casse quand on l'oublie)",
    extrait:
      "Un ouvrage en aluminium ne s'entretient pas vraiment, il se surveille : le thermolaquage ne demande qu'un lavage à l'eau savonneuse, et ce qui lâche sur nos chantiers, ce sont les évacuations d'eau bouchées, les joints fatigués et la motorisation que personne n'a jamais regardée. La seule intervention qui compte avant l'hiver, dégager les chéneaux avant la chute des feuilles, les gestes qui abîment un profilé, les symptômes qui doivent alerter, où s'arrête le bricolage sur un moteur et notre calendrier de révision : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-15',
    categorie: 'Guide · Entretien aluminium',
    image: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-1.webp',
    imageLargeur: 1600,
    imageHauteur: 900,
  },
  {
    slug: 'abri-buches-bois-stockage-sechage',
    titre:
      "Abri à bûches en bois : bien stocker son bois de chauffage avant l'hiver (et le faire sécher pour de bon)",
    extrait:
      "Un bon abri à bûches ne protège pas le bois de l'eau, il le fait sécher : c'est la ventilation, pas la couverture, qui fait passer une bûche sous le seuil d'humidité utile, et un abri fermé sur ses quatre côtés fait pourrir le bois au lieu de le sécher. Les cinq règles de conception qui marchent, comment dimensionner son abri sur deux campagnes de séchage, où l'implanter, jamais contre le mur de la maison, et ce que ça coûte vraiment : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-14',
    categorie: 'Guide · Abri à bûches',
    image:
      '/images/blog/abri-buches-bois-stockage-sechage/abri-buches-bois-buches-empilees-sous-toit.webp',
    imageLargeur: 1200,
    imageHauteur: 796,
  },
  {
    slug: 'cloture-aluminium-lames-occultantes-guide',
    titre:
      'Clôture en aluminium : lames occultantes, limite séparative et raccord au portail, le guide en Gironde',
    extrait:
      "Une clôture en aluminium se choisit sur son taux d'occultation et sur sa prise au vent, pas sur son profil : c'est ce couple-là qui décide de la hauteur tenable, du nombre de poteaux et du type de scellement. Occulter seulement là où c'est utile, choisir entre lames pleines, espacées, ajourées ou orientables, dimensionner l'ancrage pour l'occultation réellement retenue, accorder la teinte au portail et aux menuiseries et rattraper une pente : le guide d'un artisan à Libourne (Gironde), avec nos fourchettes 2026 au mètre linéaire.",
    date: '2026-08-13',
    categorie: 'Guide · Clôture aluminium',
    image:
      '/images/blog/cloture-aluminium-lames-occultantes-guide/cloture-metallique-occultante-limite-propriete.webp',
    imageLargeur: 1200,
    imageHauteur: 901,
  },
  {
    slug: 'termites-gironde-ouvrage-bois-prevention',
    titre:
      'Termites en Gironde : comment concevoir un ouvrage en bois qui ne leur offre pas le couvert',
    extrait:
      "Les termites ne s'attaquent pas au bois parce qu'il est en bois, mais parce qu'il est humide, au contact du sol et jamais ventilé : trois défauts de pose que nous voyons bien plus souvent que des essences mal choisies. La Gironde étant déclarée totalement termitée par arrêté préfectoral du 12 février 2001, voici le point de vue du constructeur, rupture de capillarité et sabots de poteaux, ventilation de sous-face, réservoirs de cellulose à supprimer au jardin, ce que les classes d'emploi et les traitements font vraiment, et vos obligations légales, par un artisan à Libourne (Gironde).",
    date: '2026-08-12',
    categorie: 'Guide · Bois et termites',
    image: '/images/terrasse-bois-plots-gironde-3.webp',
    imageLargeur: 1000,
    imageHauteur: 1333,
  },
  {
    slug: 'aluminium-ecologique-recyclage-bas-carbone',
    titre:
      "L'aluminium est-il écologique ? Recyclage, bas carbone et ce que ça change face au bois en 2026",
    extrait:
      "L'aluminium neuf coûte cher en énergie, l'aluminium recyclé beaucoup moins, et c'est précisément là que la filière française bascule en 2026, avec les objectifs de collecte, de capacité de refonte et de traçabilité annoncés par le SNFA. Ce que cela change vraiment face au bois, qui garde l'avantage à la fabrication quand l'aluminium le reprend sur la durée de vie, l'entretien et la fin de vie, les quatre questions à poser à son installateur et l'arbitrage ouvrage par ouvrage (pergola, carport, garde-corps, véranda) par un artisan qui pose les deux matières à Libourne (Gironde).",
    date: '2026-08-11',
    categorie: 'Guide · Aluminium et environnement',
    image: '/images/realisations/pergola-aluminium-terrasse-bois-libourne-3.webp',
    imageLargeur: 825,
    imageHauteur: 1100,
  },
  {
    slug: 'protection-solaire-brise-soleil-orientable',
    titre:
      'Brise-soleil orientable ou store extérieur : quelle protection solaire pour vos baies vitrées en Gironde ?',
    extrait:
      "Une protection solaire n'est efficace que si elle arrête le rayonnement dehors, avant le vitrage : un store intérieur ne fait que gérer une chaleur déjà entrée. Lire l'orientation de sa façade avant de choisir, trancher entre brise-soleil orientable, store screen à zip et brise-soleil fixe, comprendre la tenue au vent, les automatismes et l'entretien réel des profilés thermolaqués, et savoir quand c'est en réalité une pergola bioclimatique qu'il faut : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-10',
    categorie: 'Guide · Protections solaires aluminium',
    image: '/images/realisations/pergola-aluminium-store-zip-libourne-2.webp',
    imageLargeur: 1100,
    imageHauteur: 825,
  },
  {
    slug: 'dimensions-carport-taille-hauteur',
    titre:
      'Quelle taille pour un carport ? Dimensions, hauteur et implantation pour bien garer sa voiture',
    extrait:
      "La cote qui rate un carport n'est presque jamais la longueur : c'est la hauteur libre sous traverse et la place pour ouvrir les portières, un SUV compact 2026 mesure 2,08 à 2,11 m rétroviseurs dépliés, un chiffre qui ne figure sur aucune plaquette de kit. Mesurer son véhicule réel accessoires montés, choisir sa trame selon le programme (une voiture, deux voitures, voiture + rangement), savoir où tombent les poteaux selon qu'on construit en bois ou en aluminium et implanter l'abri pour la manœuvre depuis la rue : le guide dimensionnel d'un artisan à Libourne (Gironde).",
    date: '2026-08-08',
    categorie: 'Guide · Carport',
    image: '/images/source-adefrance/Carport-bois-Libourne-6.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'veranda-ou-extension-ossature-bois',
    titre:
      'Véranda ou extension en ossature bois : que choisir pour agrandir sa maison en Gironde ?',
    extrait:
      "La véranda aluminium gagne quand on cherche de la lumière, une vue sur le jardin et un espace de vie clair ; l'extension en ossature bois s'impose dès que la pièce doit être une vraie pièce de la maison (chambre, bureau, suite parentale) utilisable à l'identique en février et en août. Points de bascule (surface vitrée voulue, heures d'occupation), confort d'été, seuils d'urbanisme et statut RE2020, budget 2026 de 1 200 à 2 500 €/m² posé, raccord à la maison existante et verdict par profil, par un artisan à Libourne (Gironde).",
    date: '2026-08-07',
    categorie: 'Guide · Agrandir sa maison',
    image: '/images/source-adefrance/aggrandissement-accueil.webp',
    imageLargeur: 768,
    imageHauteur: 512,
  },
  {
    slug: 'choisir-teinte-ral-aluminium',
    titre:
      'Choisir la teinte RAL de son aluminium : nuancier, finitions et teintes qui vieillissent bien en Gironde',
    extrait:
      "Une teinte d'aluminium ne se choisit pas vraiment sur un nuancier, mais sur trois critères : la finition (mate, satinée ou sablée), qui change plus l'aspect final que le code RAL lui-même, l'exposition, une teinte foncée plein sud chauffant et se dilatant davantage, et l'accord avec les menuiseries déjà posées plutôt qu'avec la couleur des murs. Lire un code du RAL Classic, comprendre ce que le thermolaquage et les labels garantissent vraiment, accorder l'ouvrage à la pierre blonde et à la tuile canal, raccorder pergola, carport et garde-corps posés à des dates différentes : le guide d'un artisan à Libourne (Gironde).",
    date: '2026-08-06',
    categorie: 'Guide · Aluminium',
    image:
      '/images/source-adefrance/construction-pool-house-aluminium-libourne-2.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'renover-terrasse-bois-existante',
    titre:
      'Rénover une terrasse en bois : poncer, changer les lames ou tout refaire ? Le diagnostic avant de dépenser',
    extrait:
      "Ce qui décide entre poncer, remplacer les lames et tout déposer n'est pas la couleur grise du platelage, esthétique et parfaitement réversible, mais l'état de la sous-face : lambourdes, appuis, ventilation, fixations. Diagnostic en trois gestes, dégrisage et ponçage dans le bon ordre, remplacement lame par lame sans reprendre la structure, et quatre scénarios chiffrés de 15 à 150 €/m² posé, par un artisan à Libourne (Gironde).",
    date: '2026-08-05',
    categorie: 'Guide · Rénovation terrasse',
    image:
      '/images/blog/renover-terrasse-bois-existante/terrasse-bois-grisee-lames-patinees.jpg',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'garde-corps-terrasse-aluminium-ou-bois',
    titre:
      'Garde-corps de terrasse : aluminium ou bois ? Sécurité, entretien et budget en Gironde',
    extrait:
      "L'aluminium l'emporte dès que la terrasse est haute, exposée au vent ou au bord d'un bassin et qu'il faut préserver la vue : profilés thermolaqués, verre feuilleté ou barreaudage fin, entretien réduit à un lavage. Le bois garde l'avantage quand le garde-corps prolonge une terrasse en bois ou un bâti girondin en pierre, et qu'on veut pouvoir le réparer pièce par pièce. Norme NF P01-012 révisée en 2024, coût réel sur quinze ans, fourchettes au mètre linéaire posé et qualité de l'ancrage, le point qui fait céder la plupart des garde-corps, par un artisan à Libourne (Gironde).",
    date: '2026-08-04',
    categorie: 'Guide · Aluminium & bois',
    image:
      '/images/blog/garde-corps-terrasse-aluminium-ou-bois/garde-corps-aluminium-verre-terrasse-surelevee.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'plage-piscine-bois-essences-pose',
    titre:
      "Plage de piscine en bois : quelle essence, quelle pose et quel budget autour d'un bassin en Gironde ?",
    extrait:
      "Le vrai critère d'une plage de piscine n'est pas l'essence « qui résiste au chlore » mais le trio stabilité dimensionnelle, antidérapance pieds nus et ventilation de la sous-face : l'eau de bassin, très diluée, agresse bien moins le bois que l'alternance permanente mouillé/sec et les UV du plein sud. Essences et classe d'emploi 4, lame brossée plutôt que rainurée, raccord aux margelles et trappes de visite, fixations inox A4, sécurité du bassin et budget 2026, par un artisan à Libourne (Gironde).",
    date: '2026-08-02',
    categorie: 'Guide · Plage de piscine',
    image: '/images/terrasse-bois-pool-house-libourne.webp',
    imageLargeur: 736,
    imageHauteur: 981,
  },
  {
    slug: 'veranda-aluminium-isolation-urbanisme-budget',
    titre:
      'Véranda en aluminium : isolation, urbanisme et budget, le guide pour agrandir sa maison en Gironde',
    extrait:
      "Une véranda aluminium se juge d'abord sur son confort douze mois par an : rupture de pont thermique des profilés, vitrages différenciés selon l'orientation et surtout traitement de la toiture, le poste le plus sous-estimé. Statut d'urbanisme (espace tampon ou vraie extension chauffée), seuils de déclaration préalable et de permis, étanchéité du raccord à la maison et fourchettes 2026 de 1 200 à 2 500 €/m² posé, par un artisan à Libourne (Gironde).",
    date: '2026-08-01',
    categorie: 'Guide · Vérandas aluminium',
    image:
      '/images/blog/veranda-aluminium-isolation-urbanisme-budget/veranda-aluminium-extension-vitree-exterieur.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'terrasse-bois-structure-plots-lambourdes',
    titre:
      "Structure d'une terrasse en bois : plots, lambourdes et ventilation, ce qui décide vraiment de sa durée de vie",
    extrait:
      "Une terrasse en bois ne meurt presque jamais de son essence : elle meurt de sa sous-face, faute de ventilation, de drainage ou de lambourdes correctement appuyées. Support et plots réglables, entraxe et sections, jeu entre lames, fixations inox et NF DTU 51.4 : le guide technique de ce qu'on ne voit plus une fois les lames posées, par un artisan à Libourne (Gironde).",
    date: '2026-08-01',
    categorie: 'Guide · Terrasses bois',
    image: '/images/terrasse-bois-plots-gironde-4.webp',
    imageLargeur: 850,
    imageHauteur: 1133,
  },
  {
    slug: 'carport-aluminium-ou-bois-comparatif',
    titre:
      'Carport aluminium ou carport bois : le comparatif de décision (budget, entretien, style)',
    extrait:
      "L'aluminium gagne sur l'entretien quasi nul, les grandes portées sans poteau central et l'évacuation des eaux intégrée aux poteaux ; le bois gagne sur la chaleur, le sur-mesure, la réparabilité et le ticket d'entrée. Nous vendons et posons les deux : fourchettes de prix 2026 posées, entretien sur quinze à vingt ans, urbanisme et verdict par profil de projet, par un artisan à Libourne (Gironde).",
    date: '2026-07-31',
    categorie: 'Guide · Carports',
    image: '/images/source-adefrance/Carport-aluminium-Libourne-4.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'pergola-bioclimatique-aluminium-guide',
    titre:
      'Pergola bioclimatique en aluminium : lames orientables, motorisation et budget en 2026',
    extrait:
      "Une pergola bioclimatique se juge d'abord sur l'étanchéité de ses lames et l'évacuation des eaux intégrée aux poteaux, la qualité des profilés et de leur thermolaquage, puis sur la pertinence de la motorisation, le prix ne vient qu'après (400 à 900 €/m² posé, fourchettes 2026). Lames orientables, capteurs de pluie et de vent, teinte RAL, stores zip, urbanisme et entretien : le guide produit, par un artisan à Libourne (Gironde).",
    date: '2026-07-30',
    categorie: 'Guide · Pergolas aluminium',
    image: '/images/source-adefrance/Pergolas-aluminium-Libourne-3.webp',
    imageLargeur: 768,
    imageHauteur: 512,
  },
  {
    slug: 'bois-local-pin-maritime-douglas-gironde',
    titre:
      'Bois local en Gironde : pin maritime, douglas et châtaignier, que vaut vraiment la filière Nouvelle-Aquitaine ?',
    extrait:
      "En Gironde, le bois vraiment local c'est d'abord le pin maritime des Landes de Gascogne, puis le douglas de la partie limousine et le châtaignier des feuillus régionaux, trois essences qui couvrent la grande majorité de nos ouvrages. Durabilité réelle, mention CTB B+, label Bois de France et cas où nous proposons franchement une autre essence, par un artisan à Libourne.",
    date: '2026-07-29',
    categorie: 'Guide · Filière bois local',
    image:
      '/images/blog/bois-local-pin-maritime-douglas-gironde/foret-pins-maritimes-bois-local-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'bardage-bois-facade-essences-pose',
    titre:
      'Bardage bois en façade : quelle essence, quelle pose et quel budget en 2026 ?',
    extrait:
      "L'essence décide de l'aspect et du prix, mais c'est la pose qui décide de la durée de vie : une lame d'air ventilée d'au moins 20 mm, entrée basse et sortie haute, comme le prévoit le NF DTU 41.2. Comparatif douglas, mélèze, red cedar et pin traité, classe d'emploi 3, claire-voie ou recouvrement, déclaration préalable et prix au m² posé, par un artisan à Libourne (Gironde).",
    date: '2026-07-28',
    categorie: 'Guide · Bardage bois',
    image: '/images/source-adefrance/IMG-20250303-WA0044-1.webp',
    imageLargeur: 1600,
    imageHauteur: 739,
  },
  {
    slug: 'poulailler-bois-reglementation-implantation',
    titre:
      'Poulailler en bois : réglementation 2026, bien-être des poules et bonne implantation',
    extrait:
      "Moins de 5 m² sans formalité, déclaration préalable de 5 à 20 m², et surtout, toute détention de volailles se déclare en mairie, même une seule poule. Dimensionnement au bien-être des poules, essences durables et bonne implantation : le guide du poulailler bois, par un artisan à Libourne (Gironde).",
    date: '2026-07-26',
    categorie: 'Guide · Poulailler',
    image: '/images/blog/poulailler-bois-reglementation-implantation/poulailler-bois-cover.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'abri-jardin-bois-kit-ou-sur-mesure',
    titre:
      'Abri de jardin en bois : kit ou sur-mesure ? Le comparatif honnête (budget, essence, durée)',
    extrait:
      "Le kit gagne sur le prix et le délai, le sur-mesure sur la durabilité et l'intégration : le comparatif de décision pour choisir sans se tromper. Budget 2026, essence et classes d'emploi, réglementation et implantation en Gironde, par un artisan à Libourne.",
    date: '2026-07-26',
    categorie: 'Guide · Abris de jardin',
    image: '/images/blog/abri-jardin-bois-kit-ou-sur-mesure/abri-jardin-bois-cover.jpg',
    imageLargeur: 1200,
    imageHauteur: 1800,
  },
  {
    slug: 'extension-ossature-bois-prix-m2',
    titre: 'Extension en ossature bois : prix au m², délais et avantages en 2026',
    extrait:
      "Comptez 1 700 à 2 500 €/m² pour une extension ossature bois sur mesure en 2026, selon finition et toiture. Légèreté adaptée aux sols argileux du Libournais, chantier court, isolation et bilan carbone RE2020 : le guide pour agrandir plutôt que déménager, en Gironde.",
    date: '2026-07-23',
    categorie: 'Guide · Construction bois',
    image: '/images/source-adefrance/WhatsApp-Image-2025-05-02-a-13.59.24_f4a63f6d-opt.webp',
    imageLargeur: 900,
    imageHauteur: 1200,
  },
  {
    slug: 'cloture-brise-vue-bois-guide',
    titre:
      "Clôture et brise-vue en bois : quelle essence, quelle hauteur autorisée et quel budget en 2026 ?",
    extrait:
      "Hauteur plafonnée par le PLU (souvent 1,80–2,00 m), Code civil à défaut et déclaration préalable souvent requise : le point réglementaire pour clôturer sans se tromper. Essences durables, styles claire-voie ou panneau plein, pose et budget au mètre linéaire, par un artisan en Gironde.",
    date: '2026-07-21',
    categorie: 'Guide · Clôtures bois',
    image: '/images/blog/cloture-brise-vue-bois-guide/cloture-bois-lames-horizontales-jardin-gironde.webp',
    imageLargeur: 1200,
    imageHauteur: 667,
  },
  {
    slug: 'proteger-terrasse-bois-canicule-entretien-ete',
    titre: "Protéger sa terrasse en bois de la canicule : le guide d'entretien d'été",
    extrait:
      "Ombre, saturateur et nettoyage doux : les trois leviers pour faire traverser l'été à une terrasse en bois, et la règle qu'on enfreint le plus souvent, ne jamais saturer un bois brûlant. Grisaillement, fissures, échauffement et gestes à proscrire, par un artisan en Gironde.",
    date: '2026-07-20',
    categorie: 'Guide · Entretien terrasse',
    image: '/images/terrasse-bois-plots-gironde-2.webp',
    imageLargeur: 1200,
    imageHauteur: 900,
  },
  {
    slug: 'pool-house-bois-guide',
    titre: 'Pool-house en bois : réglementation, usages et budget 2026',
    extrait:
      "Moins de 5 m² sans formalité, déclaration préalable jusqu'à 20 m², permis au-delà : le point sur la réglementation 2026 du pool-house. Usages réels, implantation par rapport au bassin, bois ou aluminium et budget honnête, pour un projet en Gironde.",
    date: '2026-07-16',
    categorie: 'Guide · Pool-house',
    image: '/images/pool-house-bois-terrasse-piscine-libourne.webp',
    imageLargeur: 1200,
    imageHauteur: 800,
  },
  {
    slug: 'autorisation-urbanisme-abri-carport-pergola-2026',
    titre: "Abri de jardin, carport, pergola : quelle autorisation d'urbanisme en 2026 ?",
    extrait:
      "Emprise au sol, seuils de 5, 20 et 40 m², secteurs protégés et nouveau CERFA n°16702 : le guide 2026 des formalités d'urbanisme pour abriter un véhicule ou aménager son jardin, en Gironde comme ailleurs.",
    date: '2026-07-11',
    categorie: 'Guide · Urbanisme',
    image: '/images/source-adefrance/Carport-bois-Libourne-3.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'pergola-bois-ou-bioclimatique',
    titre: 'Pergola bois ou pergola bioclimatique : comment choisir ?',
    extrait:
      "Pergola en bois chaleureuse et sur mesure, ou bioclimatique aluminium à lames orientables motorisées ? Comparatif honnête, cas d'usage, budget 2025-2026 et entretien pour trancher en Gironde.",
    date: '2026-07-09',
    categorie: 'Guide · Pergolas',
    image: '/images/pergola-bioclimatique-lisudestemps.webp',
    imageLargeur: 800,
    imageHauteur: 533,
  },
  {
    slug: 'carport-bois-guide',
    titre: "Carport en bois : bien le choisir et l'intégrer à sa maison",
    extrait:
      "Carport ou garage, adossé ou autoportant, essences, toiture et budget : le guide pour abriter votre voiture sans construire un garage, avec autorisation d'urbanisme et entretien pour un carport bois en Gironde.",
    date: '2026-07-09',
    categorie: 'Guide · Carports bois',
    image: '/images/source-adefrance/Carport-bois-Libourne-1.webp',
    imageLargeur: 1200,
    imageHauteur: 646,
  },
  {
    slug: 'quel-bois-pour-terrasse-exterieure',
    titre: 'Quel bois choisir pour une terrasse extérieure ? Le guide par essence',
    extrait:
      "Douglas, mélèze, red cedar, chêne ou bois exotique : comparatif, classe d'emploi, prix et conseils de pose pour une terrasse en Gironde.",
    date: '2026-07-09',
    categorie: 'Guide · Terrasses bois',
    image: '/images/terrasse-bois-plots-gironde-1.webp',
    imageLargeur: 950,
    imageHauteur: 1267,
  },
];
