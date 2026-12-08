import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

// Couverture : photo Tile Merchant Ireland sur Unsplash (lCmZqcHM-OY), licence Unsplash, recadrée 1200 × 646.
// Pas un chantier maison : jamais géolocalisée.
const COVER = '/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/pergola-bioclimatique-lames-orientables-terrasse-dallee.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Pergola bioclimatique en kit ou sur mesure ? | Libourne',
  description:
    'Pergola bioclimatique en kit ou sur mesure ? Cotes, ancrage, étanchéité, SAV : ce que le prix affiché ne dit pas, et quand le kit suffit. Libourne, Gironde.',
  keywords:
    'pergola bioclimatique en kit, pergola bioclimatique kit, pergola bioclimatique sur mesure, pergola aluminium kit ou pose professionnelle, kit pergola bioclimatique aluminium, monter pergola bioclimatique soi-même, pergola bioclimatique Libourne, pose pergola aluminium Gironde, pergola bioclimatique Gironde',
  path: '/blog/pergola-bioclimatique-kit-ou-sur-mesure',
  ogImage: COVER,
  ogTitle: 'Pergola bioclimatique en kit ou sur mesure : ce que le prix affiché ne dit pas',
  ville: 'Libourne',
});

const lienInterne =
  'text-secondary-dark underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors';

const SOURCE_URBANISME_PERGOLA = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F36773';

function Figure({
  src,
  alt,
  caption,
  w,
  h,
}: {
  src: string;
  alt: string;
  caption: string;
  /** Dimensions réelles du fichier, à vérifier, sinon la réservation d'espace est fausse. */
  w: number;
  h: number;
}) {
  return (
    <figure className="-mx-6 md:-mx-16">
      <img
        loading="lazy"
        decoding="async"
        width={w}
        height={h}
        className="w-full h-auto rounded-2xl object-cover shadow-sm"
        src={src}
        alt={alt}
      />
      <figcaption className="mt-3 text-center font-label-md text-label-md text-on-surface-variant">
        {caption}
      </figcaption>
    </figure>
  );
}

/* FAQ : source unique pour l'affichage et le JSON-LD FAQPage, pour qu'ils restent strictement alignés. */
const faq = [
  {
    q: 'Une pergola bioclimatique en kit, est-ce une mauvaise affaire ?',
    r: "Non, pas dans son cas d'usage. Une pergola autoportante de format standard, posée sur une dalle béton saine et plane, dans un jardin abrité, par deux bricoleurs aguerris qui suivent la notice à la lettre : le kit fait le travail. Il devient une mauvaise affaire quand on lui demande ce qu'il n'est pas conçu pour faire : s'adosser à une façade, couvrir une terrasse aux cotes hors standard, tenir sur une terrasse bois sur plots ou affronter un site très exposé au vent.",
  },
  {
    q: 'Peut-on adosser une pergola bioclimatique en kit à sa maison ?',
    r: "Certains kits existent en version adossée, mais c'est là que le montage amateur prend le plus de risques. Le raccord à la façade doit être étanche sur toute sa longueur, la fixation doit tenir dans un mur dont on ne connaît pas toujours la composition, et la hauteur doit passer sous l'égout de toiture et au-dessus de la baie. Ce sont des cotes que la maison impose et qu'un format catalogue ne connaît pas. Dans ce cas, nous conseillons le sur-mesure.",
  },
  {
    q: 'Le kit dispense-t-il de déclaration en mairie ?',
    r: "Non. L'administration ne regarde pas si la pergola sort d'un carton ou d'un atelier : elle regarde la surface, l'implantation et les règles de votre commune. Selon les cas, une pergola relève d'une déclaration préalable ou d'un permis de construire, kit ou sur mesure. La fiche officielle de service-public.fr sur les pergolas et la mairie restent les références à consulter avant d'acheter.",
  },
  {
    q: 'Qui assure le SAV d\'une pergola bioclimatique achetée en kit ?',
    r: "Le vendeur et le fabricant, selon les conditions de la fiche produit, qui distinguent souvent la structure, la finition et la partie électrique avec des durées différentes. En pratique, c'est vous qui diagnostiquez la panne, commandez la pièce et la remplacez. Avec une pose par un artisan, l'interlocuteur est celui qui a monté la pergola et qui connaît votre chantier.",
  },
  {
    q: 'Une pergola sur mesure demande-t-elle des travaux plus lourds ?',
    r: "Pas forcément. Le sur-mesure commence par un relevé : cotes de la terrasse, état du support, nature de la façade, pente, exposition. Si la dalle est saine, la pose se fait sur l'existant. S'il faut reprendre un support ou créer des plots, c'est que le kit aurait eu le même besoin, sans que personne ne l'ait vérifié.",
  },
];

const jsonld = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://lesprit-bois.fr/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://lesprit-bois.fr/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Pergola bioclimatique en kit ou sur mesure',
        item: 'https://lesprit-bois.fr/blog/pergola-bioclimatique-kit-ou-sur-mesure',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Pergola bioclimatique en kit ou sur mesure : ce que le prix affiché ne dit pas',
    description:
      "Une pergola bioclimatique aluminium en kit convient à un cas précis : autoportante, de format standard, sur une dalle saine, dans un jardin abrité, montée par deux bricoleurs aguerris. Dès qu'elle s'adosse à la façade, sort des cotes catalogue, affronte le vent ou se pose sur une terrasse bois, le sur-mesure posé par un artisan s'impose. Comparatif honnête par un artisan de Libourne, en Gironde.",
    image: 'https://lesprit-bois.fr' + COVER,
    author: AUTEUR_REF,
    publisher: {
      '@type': 'Organization',
      name: "L'Esprit Bois",
      logo: {
        '@type': 'ImageObject',
        url: 'https://lesprit-bois.fr/icon-512.png',
        width: 512,
        height: 512,
      },
    },
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/pergola-bioclimatique-kit-ou-sur-mesure',
    },
    about: [
      { '@type': 'Thing', name: 'pergola bioclimatique' },
      { '@type': 'Thing', name: 'pergola en kit' },
      { '@type': 'Thing', name: 'pergola aluminium sur mesure' },
    ],
    areaServed: [
      { '@type': 'City', name: 'Libourne' },
      { '@type': 'AdministrativeArea', name: 'Gironde' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.r },
    })),
  },
];

const comparatif = [
  ['Implantation', 'Autoportante, au milieu de la terrasse ou du jardin', 'Adossée à la façade, entre deux murs, en angle'],
  ['Dimensions', 'Format catalogue proche de la terrasse', 'Cotes de la terrasse hors standard, baie, égout'],
  ['Support', 'Dalle béton existante, saine et plane', 'Terrasse bois sur plots, dalle douteuse, sol à reprendre'],
  ['Exposition', 'Jardin abrité, peu de vent', 'Coteau, plaine dégagée, couloir de vent'],
  ['Équipements', 'Lames manuelles ou motorisation simple', 'Stores, fermetures, éclairage, capteurs, domotique'],
  ['Montage', 'Deux bricoleurs aguerris, notice suivie à la lettre', 'Équipe de pose, relevé préalable, suivi après pose'],
];

export default function ArticlePergolaBioclimatiqueKitOuSurMesurePage() {
  return (
    <>
      <JsonLd data={jsonld} />
      <SiteNav page="blog" />
      <main id="contenu">
        {/* Hero */}
        <header className="relative pt-40 pb-24 md:pt-48 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              width="1200"
              height="646"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Pergola bioclimatique aluminium à lames orientables au-dessus d'un salon de jardin, sur une terrasse dallée"
            />
            <div className="absolute inset-0 hero-interne"></div>
          </div>
          <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-16">
            <p className="font-label-md text-label-md text-white/60 mb-6">
              <a href="/" className="hover:text-secondary-fixed transition-colors">
                Accueil
              </a>
              <span className="mx-2 text-secondary">/</span>
              <a href="/blog" className="hover:text-secondary-fixed transition-colors">
                Blog
              </a>
              <span className="mx-2 text-secondary">/</span>
              <span className="text-secondary-fixed">Pergola bioclimatique en kit ou sur mesure</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Pergolas aluminium
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Pergola bioclimatique en kit ou sur mesure : ce que le prix affiché ne dit pas
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/70 font-label-md text-label-md">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">person</span>
                <a
                  href="/auteur/david-bertrand"
                  className="underline underline-offset-4 decoration-white/30 hover:decoration-secondary hover:text-white transition-colors"
                >
                  David Bertrand
                </a>,
                L&apos;Esprit Bois
              </span>
              <span className="text-secondary">·</span>
              <span>8 décembre 2026</span>
              <span className="text-secondary">·</span>
              <span>9 min de lecture</span>
            </div>
          </div>
        </header>

        {/* Chapô answer-first */}
        <section className="py-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16">
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              <strong className="text-primary font-semibold">
                Une pergola bioclimatique en kit convient à un cas précis : autoportante, de format standard, posée sur
                une dalle saine dans un jardin abrité, et montée par deux bricoleurs aguerris. Dès qu&apos;elle doit
                s&apos;adosser à la façade, épouser des cotes hors catalogue, tenir au vent ou se poser sur une terrasse
                bois, le sur-mesure posé par un artisan s&apos;impose.
              </strong>{' '}
              Nous vendons et posons des pergolas bioclimatiques aluminium sur mesure, nous ne sommes donc pas neutres,
              et nous le disons. Mais nous ne dirons pas non plus que le kit ne vaut rien : il a sa place. Ce qui
              compte, c&apos;est ce que le prix affiché sur la fiche produit laisse de côté : le support, le raccord à la
              maison, l&apos;eau, le vent, le service après-vente. Voici où se joue vraiment la différence, poste par
              poste.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* Ce qu'on achète */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce qu&apos;on achète vraiment avec une pergola bioclimatique en kit
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une pergola bioclimatique en kit, en grande surface de bricolage ou en vente en ligne, c&apos;est un
                ensemble de profilés aluminium thermolaqués, de lames orientables, de visserie et d&apos;une notice de
                montage, livré en colis. Les fiches marchandes proposent surtout quelques formats récurrents :{' '}
                <strong className="text-primary font-semibold">3 × 3 m, 3 × 3,6 m, 3 × 4 m et 3 × 6 m</strong>. Le
                modèle le plus courant est autoportant, sur quatre poteaux, parfois décliné en version adossée.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['La structure', "poteaux, poutres et chéneaux en profilés aluminium, dans une poignée de teintes RAL standard, le plus souvent gris anthracite, blanc ou sable."],
                  ['La toiture', "des lames orientables qui pivotent pour laisser passer l'air et la lumière, ou se ferment pour abriter de la pluie."],
                  ['La manœuvre', "manuelle, par manivelle, ou motorisée avec télécommande. Les options (capteurs de pluie ou de vent, éclairage, stores) varient beaucoup d'un modèle à l'autre."],
                  ['La notice', "c'est elle qui fait l'essentiel du travail de l'installateur, à condition que votre terrasse ressemble à celle qu'elle imagine."],
                ].map(([titre, texte]) => (
                  <li key={titre} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                    <span className="text-body-md text-on-surface-variant">
                      <strong className="text-primary font-semibold">{titre}</strong> : {texte}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Ce que le colis ne contient pas : le relevé de votre terrasse, la vérification du support, le raccord à
                votre façade, le branchement électrique de la motorisation, la gestion de l&apos;eau en pied de poteau
                et le temps de deux personnes pendant une ou deux journées. Ce n&apos;est pas un reproche, c&apos;est la
                définition d&apos;un kit : on achète le matériel, on fournit le reste.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                C&apos;est aussi pourquoi comparer le prix d&apos;un colis à un devis posé n&apos;a pas grand sens. Pour
                mettre les deux sur la même ligne, nous détaillons{' '}
                <a href="/blog/comparer-devis-pergola-postes-prix" className={lienInterne}>
                  les postes d&apos;un devis de pergola, un par un
                </a>, et les ordres de grandeur sont dans{' '}
                <a href="/blog/pergola-bioclimatique-aluminium-guide" className={lienInterne}>
                  notre guide de la pergola bioclimatique aluminium
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/notice-montage-cartons-deballes-plongee.webp"
              w={1200}
              h={800}
              alt="Vue en plongée d'un particulier qui lit la notice de montage au milieu des cartons et films de protection déballés"
              caption="Cartons ouverts, films de protection, notice en main : un kit livre du matériel et un mode d'emploi. Le relevé, le support, le raccord à la maison et l'eau restent à la charge de celui qui monte. Photo @felipepelaquim, Pexels."
            />

            {/* Cotes */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                C&apos;est la terrasse qui fixe les cotes, pas le catalogue
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le premier écart entre un kit et une pergola sur mesure se voit avant même le premier coup de visseuse.
                Votre terrasse ne mesure presque jamais exactement 3 × 4 m. Elle fait souvent quelques dizaines de
                centimètres de plus ou de moins, elle longe une façade plus large qu&apos;elle, elle s&apos;arrête sur
                une marche ou une jardinière. Avec un format catalogue, on choisit le modèle le plus proche et on accepte
                le décalage : un débord qui couvre la pelouse, ou une bande de terrasse qui reste sous la pluie.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['La terrasse réelle', "on couvre l'espace de vie, pas un rectangle théorique. Une table, des chaises qu'on recule, un passage vers le jardin : c'est ce qui donne la profondeur utile."],
                  ['Le seuil de la baie', "la pergola doit laisser la baie s'ouvrir et les volets se manœuvrer, et son chéneau ne doit pas renvoyer l'eau vers le seuil."],
                  ["La hauteur sous l'égout", "adossée, la pergola doit se glisser entre le haut de la baie et le bas de la gouttière de la maison. C'est souvent une affaire de quelques centimètres, et les kits ont une hauteur fixe ou peu réglable."],
                  ["L'adossement", "un mur crépi, un bardage, une pierre irrégulière ne reçoivent pas une fixation de la même façon. La notice ne connaît pas votre façade."],
                  ['La pente', "une terrasse a une pente pour évacuer l'eau, et un jardin rarement le même niveau d'un poteau à l'autre. Il faut la rattraper sans fausser l'équerrage de la structure."],
                ].map(([titre, texte]) => (
                  <li key={titre} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                    <span className="text-body-md text-on-surface-variant">
                      <strong className="text-primary font-semibold">{titre}</strong> : {texte}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                En sur-mesure, ces contraintes sont l&apos;entrée du projet, pas un problème à régler sur place :{' '}
                <strong className="text-primary font-semibold">
                  on relève la terrasse, puis on fait fabriquer la pergola à ses cotes
                </strong>, dans la teinte RAL qui s&apos;accorde à vos menuiseries (voir{' '}
                <a href="/blog/choisir-teinte-ral-aluminium" className={lienInterne}>
                  comment choisir une teinte RAL pour l&apos;aluminium
                </a>
                ). Le relevé prend du temps et la fabrication aussi, mais c&apos;est ce qui permet à la pergola de
                paraître d&apos;origine.
              </p>
            </section>

            {/* Support */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le support et l&apos;ancrage : ce que la notice suppose déjà acquis
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Toutes les notices de pergola commencent par la même hypothèse, parfois écrite en petit :{' '}
                <strong className="text-primary font-semibold">un support sain, plan et capable de recevoir les
                fixations</strong>. La visserie et les chevilles fournies sont prévues pour ce support-là,
                généralement une dalle béton. Si votre dalle est fissurée, trop fine, faite d&apos;un carrelage collé
                sur une chape fatiguée, ou si les poteaux tombent au bord d&apos;une dalle, la notice ne vous le dira
                pas. Elle suppose le problème réglé.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Or une pergola bioclimatique n&apos;est pas un parasol. Lames fermées, elle offre une surface pleine au
                vent, et toute la structure travaille sur ses pieds de poteaux. Une cheville qui tient dans un béton
                sain peut arracher un éclat dans une dalle de mauvaise qualité. C&apos;est la partie de la pergola
                qu&apos;on ne voit plus une fois posée, et celle qu&apos;on regrette le plus quand elle a été négligée.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Notre approche est simple :{' '}
                <strong className="text-primary font-semibold">on vérifie le support avant tout</strong>, avant même de
                parler de teinte ou d&apos;options. Épaisseur et état de la dalle, distance des poteaux au bord,
                nature du revêtement, composition du mur si la pergola s&apos;adosse. Selon ce que l&apos;on trouve, on
                pose sur l&apos;existant, on crée des massifs sous les poteaux, ou on choisit un autre mode de
                fixation. Nous détaillons ce diagnostic côté mur dans{' '}
                <a href="/blog/fixer-pergola-aluminium-facade" className={lienInterne}>
                  notre article sur la fixation d&apos;une pergola aluminium en façade
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Le cas le plus piégeux reste la terrasse bois sur plots ou sur lambourdes : on ne visse pas un poteau de
                pergola dans une lame de terrasse. Il faut aller chercher un appui sous le platelage, ce que les kits ne
                prévoient pas. Toutes les options sont décrites dans{' '}
                <a href="/blog/poser-pergola-aluminium-terrasse-bois-existante" className={lienInterne}>
                  notre guide pour poser une pergola aluminium sur une terrasse bois existante
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/pied-poteau-pergola-aluminium-dalle-platine.webp"
              w={1200}
              h={800}
              alt="Pied de poteau d'une pergola aluminium fixé sur une terrasse dallée par une platine à quatre vis"
              caption="Une platine, quatre vis : c'est sur ces quelques centimètres carrés que travaille toute la pergola quand le vent souffle sur des lames fermées. Ce qu'il y a sous la dalle se vérifie avant la pose, pas après. Photo Tile Merchant Ireland, Unsplash."
            />

            {/* Pluie, vent, gel */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pluie, vent, gel : là où les écarts se voient après un hiver
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le jour du montage, un kit bien monté et une pergola sur mesure se ressemblent beaucoup. Les
                différences apparaissent après les premières pluies d&apos;automne, le premier coup de vent et la
                première gelée blanche. Quatre points concentrent les retours que nous voyons sur des pergolas posées
                par d&apos;autres.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ["L'évacuation des eaux dans les poteaux", "sur une bioclimatique, la pluie descend des lames vers le chéneau, puis dans les poteaux. La vraie question est la sortie en pied de poteau : sur la dalle, contre le seuil, ou vers un regard ? Un kit laisse souvent l'eau ressortir là où elle peut."],
                  ['Le raccord étanche à la façade', "sur une pergola adossée, la jonction entre la poutre murale et le mur doit rester étanche sur toute sa longueur. Un profil de raccord collé contre un crépi irrégulier laisse passer l'eau, et elle finit le long du mur, côté terrasse."],
                  ['La tenue au vent', "elle dépend du produit, mais autant de son ancrage et de son exposition. Sur un coteau dégagé ou en bout de plaine, il faut des fixations adaptées et, sur une version motorisée, un capteur de vent qui sait remettre les lames en position de sécurité."],
                  ['La protection antigel de la motorisation', "tous les modèles n'en ont pas, et tous les capteurs de température ne sont pas bien placés. Sans elle, des lames fermées peuvent geler soudées et le moteur force au premier matin froid."],
                ].map(([titre, texte]) => (
                  <li key={titre} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                    <span className="text-body-md text-on-surface-variant">
                      <strong className="text-primary font-semibold">{titre}</strong> : {texte}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Aucun de ces points n&apos;est réservé au sur-mesure : un kit peut très bien être équipé d&apos;un
                capteur de vent ou d&apos;une sortie d&apos;eau raccordable. La différence, c&apos;est qui y pense
                avant la pose et qui les règle. Avec un kit, c&apos;est vous. Avec un artisan, c&apos;est son métier, et
                c&apos;est lui qu&apos;on rappelle si l&apos;eau ne va pas où elle doit.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Pour aller plus loin sur chacun de ces sujets : le parcours de l&apos;eau, des lames au regard, est
                expliqué dans{' '}
                <a href="/blog/evacuation-eaux-pluviales-pergola-carport" className={lienInterne}>
                  notre article sur l&apos;évacuation des eaux pluviales d&apos;une pergola
                </a>; les bons réflexes par grand vent dans{' '}
                <a href="/blog/pergola-aluminium-tempete-vent" className={lienInterne}>
                  la pergola aluminium face à la tempête
                </a>; et le comportement des lames l&apos;hiver dans{' '}
                <a href="/blog/pergola-bioclimatique-gel-neige-lames" className={lienInterne}>
                  notre article sur la pergola bioclimatique, le gel et la neige
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/pergola-aluminium-adossee-baie-saint-pey-de-castets.webp"
              w={1000}
              h={750}
              alt="Pergola aluminium sur mesure adossée à la façade d'une maison à Saint-Pey-de-Castets, poutre murale entre le haut de la porte-fenêtre et les tuiles du toit"
              caption="Sur ce chantier de Saint-Pey-de-Castets, la poutre murale court juste au-dessus des volets de la porte-fenêtre, et l'on aperçoit les tuiles du toit à travers les panneaux translucides. Ce sont les cotes de la maison, pas celles du catalogue."
            />

            {/* Garanties et SAV */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Garanties et SAV : qui revient dans huit ans ?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sur une fiche produit de grande surface, la garantie s&apos;affiche en gros. En lisant le détail, on
                constate que{' '}
                <strong className="text-primary font-semibold">
                  les conditions distinguent souvent la structure, la finition et la partie électrique, avec des
                  durées différentes
                </strong>
                . C&apos;est logique : un profilé aluminium et un moteur ne vieillissent pas de la même façon. Mais
                cela veut dire que la durée la plus longue affichée ne couvre pas la pièce la plus susceptible de
                tomber en panne. Lisez aussi si la garantie suppose un montage conforme à la notice, et comment ce
                montage se prouve.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La vraie question n&apos;est pas la durée inscrite, c&apos;est{' '}
                <strong className="text-primary font-semibold">qui revient, et avec quelle pièce</strong>, le jour où
                une lame ne tourne plus ou que la télécommande ne répond plus. Avec un kit, le parcours ressemble
                souvent à ceci : vous diagnostiquez la panne, vous contactez le service client, vous identifiez la
                référence exacte, vous attendez la pièce, vous la remplacez. Encore faut-il que le modèle soit
                toujours au catalogue, ou que les pièces détachées soient suivies quand il ne l&apos;est plus.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Avec une pose par un artisan, vous avez un interlocuteur qui connaît votre chantier, sait quel moteur
                est en place et ce qui a été fait au montage. Ce n&apos;est pas une garantie de perfection, mais
                c&apos;est un numéro de téléphone qui ne change pas. Nous expliquons comment démêler ce qui relève de
                la garantie, de l&apos;entretien ou de l&apos;usage dans{' '}
                <a href="/blog/garanties-sav-pergola-veranda-aluminium" className={lienInterne}>
                  notre article sur les garanties et le SAV d&apos;une pergola ou d&apos;une véranda aluminium
                </a>
                .
              </p>
            </section>

            {/* Urbanisme */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Urbanisme : la même formalité, kit ou sur mesure
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est une idée reçue tenace : un kit acheté en magasin serait du « mobilier de jardin » et
                échapperait aux démarches.{' '}
                <strong className="text-primary font-semibold">
                  C&apos;est faux. Une pergola relève, selon les cas, d&apos;une déclaration préalable ou d&apos;un
                  permis de construire, qu&apos;elle sorte d&apos;un carton ou d&apos;un atelier.
                </strong>{' '}
                L&apos;administration regarde la surface, l&apos;implantation, la zone et le règlement de votre commune,
                pas le circuit d&apos;achat. Les règles applicables sont décrites dans{' '}
                <a href={SOURCE_URBANISME_PERGOLA} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  la fiche officielle de service-public.fr consacrée aux pergolas
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Nous ne recopions pas de seuils ici, parce qu&apos;ils ne disent rien de votre PLU, d&apos;un éventuel
                secteur protégé ou du règlement de votre lotissement. La bonne démarche reste la même dans tous les
                cas :{' '}
                <strong className="text-primary font-semibold">vérifier en mairie avant d&apos;acheter</strong>, pas
                après avoir monté. Le détail des formalités, pergola, carport et abri, est dans{' '}
                <a href="/blog/autorisation-urbanisme-abri-carport-pergola-2026" className={lienInterne}>
                  notre guide des autorisations d&apos;urbanisme
                </a>
                . Quand nous posons une pergola, nous faisons cette vérification avec vous avant d&apos;engager la
                fabrication.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-kit-ou-sur-mesure/lames-orientables-entrouvertes-contre-plongee.webp"
              w={1200}
              h={800}
              alt="Lames orientables d'une pergola bioclimatique aluminium vues en contre-plongée, entrouvertes sur le ciel, avec chauffages radiants suspendus"
              caption="Vues d'en dessous, toutes les lames se ressemblent. Ce qui fait la différence se trouve ailleurs : dans les cotes, l'ancrage, l'étanchéité et le suivi de la motorisation. Photo Jan Canty, Pexels."
            />

            {/* Verdict */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Notre verdict, à Libourne et en Gironde : quand le kit suffit, quand le sur-mesure s&apos;impose
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Nous posons des pergolas bioclimatiques aluminium sur mesure autour de Libourne et dans toute la
                Gironde, et nous croisons régulièrement des pergolas en kit. Certaines fonctionnent très bien.
                D&apos;autres nous appellent au deuxième hiver. La différence ne tient presque jamais à la qualité
                des lames : elle tient au cas dans lequel le kit a été posé.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm mb-6">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Critère</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Le kit convient</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Le sur-mesure s&apos;impose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparatif.map((ligne, i) => (
                      <tr
                        key={ligne[0]}
                        className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}
                      >
                        <td className="px-4 py-3 text-primary font-semibold whitespace-nowrap">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                <strong className="text-primary font-semibold">Le kit convient</strong> quand toutes les cases de
                gauche sont cochées en même temps : une pergola autoportante, d&apos;un format standard proche de votre
                terrasse, posée sur une dalle existante saine, dans un jardin abrité, sans adossement, montée par deux
                bricoleurs aguerris qui ont le temps et l&apos;outillage. Dans ce cas, nous vous le disons sans
                détour : achetez le kit, lisez la notice deux fois, vérifiez la dalle, et gardez l&apos;argent pour
                le mobilier.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                <strong className="text-primary font-semibold">Le sur-mesure s&apos;impose</strong> dès qu&apos;une
                seule case de droite est cochée : pergola adossée à la façade, cotes hors standard, exposition au
                vent, terrasse bois sur plots, stores ou fermetures intégrés, motorisation et domotique que vous voulez
                voir suivies dans le temps. Dans le Libournais, le vent n&apos;est pas le même sur un coteau de
                Saint-Émilion ou de Fronsac qu&apos;en fond de vallée de l&apos;Isle ou de la Dordogne, et beaucoup de
                maisons ont des terrasses bois ou des façades en pierre qui demandent une fixation réfléchie.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un dernier mot, qui vaut pour tous les cas :{' '}
                <strong className="text-primary font-semibold">« kit » ne veut pas dire « facile »</strong>. Un kit de
                pergola bioclimatique, ce sont des profilés longs et lourds à lever à hauteur d&apos;homme, des lames
                à aligner au millimètre, parfois une motorisation à raccorder au réseau électrique. On retrouve la même
                logique pour d&apos;autres ouvrages dans{' '}
                <a href="/blog/abri-jardin-bois-kit-ou-sur-mesure" className={lienInterne}>
                  notre comparatif abri de jardin en kit ou sur mesure
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Vous pouvez voir des pergolas aluminium posées en Gironde dans{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations</a>, découvrir{' '}
                <a href="/pergolas" className={lienInterne}>
                  notre gamme de pergolas bioclimatiques aluminium sur mesure
                </a>, ou nous décrire votre terrasse via{' '}
                <a href="/contact" className={lienInterne}>notre page contact</a>, y compris pour nous demander
                honnêtement si un kit ferait l&apos;affaire.
              </p>
            </section>
          </div>
        </article>

        {/* FAQ */}
        <section className="py-section-padding bg-surface-container-low">
          <div className="max-w-4xl mx-auto px-6 md:px-16">
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary-dark">
              Questions fréquentes
            </span>
            <h2 className="font-headline-md text-headline-md text-primary mt-4 mb-12">
              Pergola bioclimatique en kit ou sur mesure : vos questions
            </h2>
            <div className="space-y-4">
              {faq.map((item, i) => (
                <details
                  key={item.q}
                  className="group bg-white rounded-xl border border-surface-variant p-6 open:shadow-lg transition-shadow"
                  {...(i === 0 ? { open: true } : {})}
                >
                  <summary className="flex justify-between items-center cursor-pointer list-none">
                    <h3 className="font-headline-sm text-headline-sm text-primary pr-6">{item.q}</h3>
                    <span className="material-symbols-outlined text-secondary-dark shrink-0 group-open:rotate-180 transition-transform" aria-hidden="true">
                      expand_more
                    </span>
                  </summary>
                  <p className="text-on-surface-variant text-body-md mt-4">{item.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion + CTA */}
        <section className="py-section-padding bg-primary text-white">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Le mot de la fin
            </span>
            <h2 className="font-headline-md text-headline-md mt-4 mb-6">
              Le bon choix se fait devant la terrasse, pas devant la fiche produit
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Un kit autoportant sur une dalle saine, dans un jardin abrité, peut très bien faire l&apos;affaire. Une
              pergola adossée, hors cotes, exposée au vent ou posée sur une terrasse bois mérite un relevé, un ancrage
              vérifié et un interlocuteur qui revient. C&apos;est ce que nous faisons chez L&apos;Esprit Bois,
              entreprise qualifiée Qualibat, à Libourne et dans toute la Gironde : nous venons voir la terrasse, nous
              vérifions le support et les formalités, et nous vous disons franchement si le sur-mesure se justifie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/pergolas"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Demander mon étude gratuite
              </a>
              <a
                href="tel:+33557406580"
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-white/20 transition-all"
              >
                05 57 40 65 80
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
