import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/blog/extension-ossature-bois-prix-m2/extension-ossature-bois-baie-vitree-libourne.jpg';

export const metadata: Metadata = buildMetadata({
  title: "Pose des menuiseries en ossature bois, Gironde | L'Esprit Bois",
  description:
    "Applique, tunnel ou feuillure : où poser les fenêtres d'une extension ossature bois et comment raccorder pare-pluie et frein-vapeur. Guide en Gironde.",
  keywords:
    "pose menuiserie ossature bois, fenêtre ossature bois, baie vitrée extension bois, pose en applique, pose en tunnel, pose en feuillure, étanchéité à l'air fenêtre, appui de fenêtre bavette, linteau baie coulissante ossature bois, extension ossature bois Libourne, menuiseries extension bois Gironde",
  path: '/blog/fenetre-baie-extension-ossature-bois-pose',
  ogImage: COVER,
  ogTitle: "Fenêtres et baies d'une extension en ossature bois : où les poser, comment les rendre étanches",
  ville: 'Libourne',
});

const lienInterne =
  'text-secondary-dark underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors';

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
        name: 'Fenêtres et baies en ossature bois',
        item: 'https://lesprit-bois.fr/blog/fenetre-baie-extension-ossature-bois-pose',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      "Fenêtres et baies d'une extension en ossature bois : où les poser dans le mur, et comment les rendre étanches",
    description:
      "Dans une extension en ossature bois, la position de la menuiserie dans l'épaisseur du mur (applique intérieure, tunnel, feuillure, applique extérieure) décide de la continuité de l'isolant, du frein-vapeur et du pare-pluie. Appui, bavette, linteau des grandes baies, choix bois, aluminium ou PVC : le guide d'un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/fenetre-baie-extension-ossature-bois-pose',
    },
    about: [
      { '@type': 'Thing', name: 'pose de menuiseries en ossature bois' },
      { '@type': 'Thing', name: 'baie vitrée' },
      { '@type': 'Thing', name: 'extension en ossature bois' },
      { '@type': 'Thing', name: "étanchéité à l'air" },
    ],
    areaServed: { '@type': 'AdministrativeArea', name: 'Gironde' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: "Quelle pose choisir pour les fenêtres d'une extension en ossature bois ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Il n'y a pas de pose universelle : l'applique intérieure, le tunnel, la feuillure et l'applique extérieure sont toutes des familles reconnues. Le bon choix est celui qui garde la menuiserie au plus près du plan de l'isolant et qui permet de raccorder proprement le pare-pluie dehors et le frein-vapeur dedans. Il se fait au plan de l'ossature, avec le type de menuiserie et le bardage, avant de commander les fenêtres.",
        },
      },
      {
        '@type': 'Question',
        name: "Pourquoi y a-t-il de la buée ou un courant d'air autour d'une fenêtre neuve en ossature bois ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Le plus souvent parce que le frein-vapeur intérieur n'a pas été raccordé au dormant, ou que le calfeutrement entre la menuiserie et l'ossature est incomplet. L'air chaud et humide de la pièce passe alors dans le joint, se refroidit et condense, ou l'air froid entre directement. La fenêtre elle-même est rarement en cause : c'est la jonction qui fuit.",
        },
      },
      {
        '@type': 'Question',
        name: "Par où l'eau entre-t-elle le plus souvent autour d'une fenêtre ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Par le bas. L'appui reçoit toute l'eau qui ruisselle sur le vitrage et le dormant : s'il ne rejette pas cette eau franchement vers l'extérieur, au-delà du bardage, elle finit derrière. Dans une paroi bois, l'appui en bois est capoté par une bavette métallique, et le pare-pluie est relevé sous l'appui pour renvoyer dehors une éventuelle infiltration.",
        },
      },
      {
        '@type': 'Question',
        name: 'Une grande baie coulissante est-elle possible dans une extension en ossature bois ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Oui, c'est même un point fort de l'ossature bois, à condition que l'ouverture soit prévue dès la conception. La baie interrompt des montants : un linteau reprend les charges au-dessus et les renvoie sur des montants renforcés de part et d'autre. Ce linteau et ces renforts sont dimensionnés par l'étude de structure, en tenant compte de la sensibilité d'un coulissant aux déformations.",
        },
      },
      {
        '@type': 'Question',
        name: "Bois, aluminium ou PVC : quelles menuiseries pour une extension bardée de bois ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Pour une grande baie coulissante ouverte sur le jardin, nous conseillons l'aluminium à rupture de pont thermique : profils fins, rigidité, entretien quasi nul et teinte RAL accordée au bardage. Pour les fenêtres ouvrantes d'une extension où l'on veut du bois à l'intérieur, le bois-aluminium est le meilleur compromis. Le PVC reste une solution économique pour de petites fenêtres sur une façade peu exposée.",
        },
      },
    ],
  },
];

const faq = [
  {
    q: "Quelle pose choisir pour les fenêtres d'une extension en ossature bois ?",
    r: (
      <>
        Il n&apos;y a pas de pose universelle : l&apos;applique intérieure, le tunnel, la feuillure et l&apos;applique
        extérieure sont toutes des familles reconnues. Le bon choix est celui qui garde la menuiserie au plus près du
        plan de l&apos;isolant et qui permet de raccorder proprement le pare-pluie dehors et le frein-vapeur dedans. Il se
        fait au plan de l&apos;ossature, avec le type de menuiserie et le bardage, avant de commander les fenêtres.
      </>
    ),
  },
  {
    q: "Pourquoi y a-t-il de la buée ou un courant d'air autour d'une fenêtre neuve en ossature bois ?",
    r: (
      <>
        Le plus souvent parce que le frein-vapeur intérieur n&apos;a pas été raccordé au dormant, ou que le
        calfeutrement entre la menuiserie et l&apos;ossature est incomplet. L&apos;air chaud et humide de la pièce passe
        alors dans le joint, se refroidit et condense, ou l&apos;air froid entre directement. La fenêtre elle-même est
        rarement en cause : c&apos;est la jonction qui fuit.
      </>
    ),
  },
  {
    q: "Par où l'eau entre-t-elle le plus souvent autour d'une fenêtre ?",
    r: (
      <>
        Par le bas. L&apos;appui reçoit toute l&apos;eau qui ruisselle sur le vitrage et le dormant : s&apos;il ne rejette
        pas cette eau franchement vers l&apos;extérieur, au-delà du bardage, elle finit derrière. Dans une paroi bois,
        l&apos;appui en bois est capoté par une bavette métallique, et le pare-pluie est relevé sous l&apos;appui pour
        renvoyer dehors une éventuelle infiltration.
      </>
    ),
  },
  {
    q: 'Une grande baie coulissante est-elle possible dans une extension en ossature bois ?',
    r: (
      <>
        Oui, c&apos;est même un point fort de l&apos;ossature bois, à condition que l&apos;ouverture soit prévue dès la
        conception. La baie interrompt des montants : un linteau reprend les charges au-dessus et les renvoie sur des
        montants renforcés de part et d&apos;autre. Ce linteau et ces renforts sont dimensionnés par l&apos;étude de
        structure, en tenant compte de la sensibilité d&apos;un coulissant aux déformations.
      </>
    ),
  },
  {
    q: 'Bois, aluminium ou PVC : quelles menuiseries pour une extension bardée de bois ?',
    r: (
      <>
        Pour une grande baie coulissante ouverte sur le jardin, nous conseillons l&apos;aluminium à rupture de pont
        thermique : profils fins, rigidité, entretien quasi nul et teinte RAL accordée au bardage. Pour les fenêtres
        ouvrantes d&apos;une extension où l&apos;on veut du bois à l&apos;intérieur, le bois-aluminium est le meilleur
        compromis. Le PVC reste une solution économique pour de petites fenêtres sur une façade peu exposée.
      </>
    ),
  },
];

const poses = [
  [
    'Applique intérieure',
    'Dormant fixé côté intérieur, sur une feuillure reconstituée dans l’encadrement',
    'Raccord du frein-vapeur simple et accessible, menuiserie protégée au fond du tableau',
    'Tableau extérieur profond à habiller, retour du pare-pluie à soigner',
  ],
  [
    'Tunnel',
    'Menuiserie logée entre les tableaux, dans l’épaisseur du mur',
    'Peut se caler dans le plan de l’isolant, aspect sobre des deux côtés',
    'Raccords à réussir sur tout le pourtour, calfeutrement exigeant',
  ],
  [
    'Feuillure',
    'Dormant appuyé contre un ressaut ménagé dans l’encadrement',
    'Recouvrement qui protège naturellement le joint de la pluie',
    'Encadrement à façonner précisément, à prévoir avec le menuisier',
  ],
  [
    'Applique extérieure',
    'Dormant fixé côté extérieur, dans le plan du pare-pluie',
    'Continuité du pare-pluie directe, tableau intérieur profond et lumineux',
    'Menuiserie exposée aux intempéries, frein-vapeur à ramener jusqu’au dormant',
  ],
];

export default function ArticleFenetreBaieExtensionOssatureBoisPage() {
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
              height="900"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Extension en ossature bois bardée de lames verticales, grande baie coulissante aluminium noir et habillages de tableau, en Gironde"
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
              <span className="text-secondary-fixed">Fenêtres et baies en ossature bois</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Ossature bois
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Fenêtres et baies d&apos;une extension en ossature bois : où les poser dans le mur, et comment les rendre
              étanches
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
              <span>19 décembre 2026</span>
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
                Dans une extension en ossature bois, une fenêtre se pose à un endroit précis de l&apos;épaisseur du mur
                (en applique intérieure, en tunnel, en feuillure ou en applique extérieure), et ce choix se fait au plan
                de l&apos;ossature, avant de commander les menuiseries. Il décide de la continuité de l&apos;isolant, du
                frein-vapeur et du pare-pluie autour de la baie, donc de la buée, des courants d&apos;air et des
                infiltrations.
              </strong>{' '}
              La fenêtre n&apos;est pas un trou qu&apos;on bouche : c&apos;est l&apos;endroit où les trois couches qui
              protègent le mur sont interrompues, et où il faut les raccorder à la main. Sur nos chantiers en Gironde, la
              zone qui pardonne le moins n&apos;est d&apos;ailleurs pas la fenêtre elle-même, mais son encadrement :
              l&apos;appui, la bavette, le rejingot et les habillages. Voici comment raisonner, couche par couche.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* Différence avec la maçonnerie */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pourquoi la fenêtre d&apos;une ossature bois ne se pose pas comme dans un mur en parpaing
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Dans un mur en parpaing, la fenêtre se fixe dans un bloc massif et homogène : le mur porte, ferme et
                résiste à l&apos;eau d&apos;un seul tenant, l&apos;isolant est ajouté d&apos;un côté. Un mur à ossature
                bois fonctionne autrement. C&apos;est{' '}
                <strong className="text-primary font-semibold">un empilement de couches qui ont chacune un rôle</strong>{' '}
                : le bardage et sa lame d&apos;air ventilée côté extérieur, le pare-pluie qui arrête l&apos;eau mais laisse
                sortir la vapeur, l&apos;ossature et son isolant entre les montants, puis le frein-vapeur côté intérieur
                qui empêche l&apos;humidité de la maison de migrer dans le mur, enfin le parement.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Percer une baie dans ce mur, c&apos;est couper chacune de ces couches. Si l&apos;une d&apos;elles
                n&apos;est pas raccordée au cadre de la fenêtre, le mur perd sa fonction à cet endroit précis : de
                l&apos;air passe, de la vapeur se condense dans l&apos;isolant, ou de l&apos;eau de pluie trouve un
                chemin vers l&apos;ossature. C&apos;est pour cela que{' '}
                <a
                  href="https://www.ffbatiment.fr/techniques-batiment/gros-oeuvre-structure/construction-charpente-bois/dossier-bam/nf-dtu-31-2-un-texte-de-synthese-pour-la-construction-bois"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  le NF DTU 31.2, révisé en mai 2019
                </a>{' '}
                traite les parois à ossature bois avec revêtement extérieur ventilé comme un tout, isolation et
                étanchéité à l&apos;eau, à l&apos;air et à la vapeur comprises. Les encadrements de baies rapportés en
                relèvent ; la mise en œuvre des menuiseries à encadrement intégré relève, elle, du{' '}
                <a
                  href="https://www.ffbatiment.fr/techniques-batiment/enveloppe-du-batiment/menuiseries-exterieures-facades-rideaux/calepin/calepin-chantier-fenetres-et-portes-exterieures"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  NF DTU 36.5 sur la mise en œuvre des fenêtres et portes extérieures
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Conséquence pratique : sur une ossature bois, la fenêtre est l&apos;affaire de deux corps de métier,
                celui qui construit le mur et celui qui pose la menuiserie. Les deux doivent s&apos;être mis d&apos;accord
                avant le chantier sur la position de la fenêtre et sur qui raccorde quoi. C&apos;est le même raisonnement
                que pour{' '}
                <a href="/blog/isolation-ossature-bois-entre-montants" className={lienInterne}>
                  l&apos;isolation entre les montants d&apos;une ossature bois
                </a>{' '}
                : la performance se gagne aux jonctions, pas au milieu des panneaux.
              </p>
            </section>

            <Figure
              src="/images/chantiers/extension-ossature-bois-pare-pluie-volume-accole-gironde.jpg"
              w={1100}
              h={825}
              alt="Extension en ossature bois accolée à une maison, murs sous pare-pluie et tasseaux, baie encore ouverte avant la pose de la menuiserie, en Gironde"
              caption="Sur ce chantier girondin, pare-pluie et tasseaux sont posés mais la baie reste ouverte : c'est à ce stade que se décide la position de la menuiserie dans l'épaisseur du mur."
            />

            {/* Les quatre familles de pose */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les quatre familles de pose : applique intérieure, tunnel, feuillure, applique extérieure
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le{' '}
                <a
                  href="https://www.proreno.fr/storage/media/shares/pdf/00284/ccencadrementsbaiesmenuiserieparoisboisneufavril18180web.pdf"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  calepin de chantier du programme Pacte consacré aux encadrements de baies en paroi bois neuve
                </a>{' '}
                classe la pose des menuiseries en quatre familles, selon la position du dormant dans l&apos;épaisseur du
                mur. Il précise qu&apos;il ne se substitue pas aux DTU, mais il a le mérite de poser un vocabulaire clair,
                que nous reprenons ici.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm mb-6">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Pose</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Principe</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Ce qu&apos;elle facilite</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Point de vigilance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {poses.map((ligne, i) => (
                      <tr key={ligne[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}>
                        <td className="px-4 py-3 text-primary font-semibold whitespace-nowrap">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Ce qui compte pour la thermique, c&apos;est la position du dormant par rapport au plan de l&apos;isolant.{' '}
                <strong className="text-primary font-semibold">
                  Plus la menuiserie s&apos;éloigne de ce plan, plus le tableau devient un pont thermique
                </strong>{' '}
                qu&apos;il faut traiter par un retour d&apos;isolant ou un habillage isolé. Une fenêtre calée dans
                l&apos;épaisseur isolée prolonge naturellement l&apos;isolation du mur ; une fenêtre poussée tout au bord
                laisse un tableau froid sur lequel l&apos;humidité intérieure peut se déposer.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Aucune famille n&apos;est meilleure dans l&apos;absolu. L&apos;applique intérieure, réalisée sur une
                feuillure reconstituée, simplifie le raccord du frein-vapeur et abrite la menuiserie ; l&apos;applique
                extérieure simplifie celui du pare-pluie mais expose davantage le cadre. Le choix dépend du type de
                menuiserie retenu, du bardage, de l&apos;exposition de la façade et de la profondeur de tableau que vous
                voulez voir de l&apos;intérieur. C&apos;est pourquoi{' '}
                <strong className="text-primary font-semibold">
                  il se tranche au plan de l&apos;ossature, avant de commander les fenêtres,
                </strong>{' '}
                et non le jour où elles arrivent sur le chantier.
              </p>
            </section>

            {/* Les trois membranes */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les trois membranes à raccorder : pare-pluie dehors, frein-vapeur dedans, et le calfeutrement entre les
                deux
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Autour d&apos;une baie, trois continuités doivent être rétablies, chacune avec son propre rôle :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  [
                    'Le pare-pluie, côté extérieur',
                    "il est retourné dans le tableau et raccordé au dormant ou à l'encadrement, en recouvrement dans le sens de l'écoulement : la membrane du haut passe toujours par-dessus celle du bas, comme des tuiles.",
                  ],
                  [
                    'Le frein-vapeur, côté intérieur',
                    "il vient jusqu'au dormant et y est collé ou adhésivé en continu, sans pli ni découpe ouverte. C'est lui qui assure l'étanchéité à l'air de la pièce autour de la fenêtre.",
                  ],
                  [
                    'Le calfeutrement, entre les deux',
                    "le vide entre la menuiserie et l'ossature est rempli d'un isolant adapté, puis fermé. Une mousse posée à la va-vite, sans membrane de part et d'autre, ne fait ni l'étanchéité à l'air ni celle à l'eau.",
                  ],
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
                La règle qui guide l&apos;ensemble est simple :{' '}
                <strong className="text-primary font-semibold">
                  plus étanche à la vapeur dedans, plus ouvert à la vapeur dehors
                </strong>
                . L&apos;humidité qui entrerait malgré tout dans le joint doit pouvoir ressortir vers l&apos;extérieur,
                jamais rester piégée contre le bois. Un joint fermé côté pluie mais ouvert côté pièce fait exactement
                l&apos;inverse : la vapeur de la maison s&apos;y engouffre, refroidit et condense. La buée en coin de
                fenêtre, la petite tache sur l&apos;habillage, le filet d&apos;air froid qu&apos;on sent à la main en
                hiver : ces symptômes viennent presque toujours d&apos;un frein-vapeur interrompu, rarement de la fenêtre
                elle-même. Le mécanisme est d&apos;ailleurs le même que celui de{' '}
                <a href="/blog/condensation-veranda-aluminium-hiver" className={lienInterne}>
                  la condensation qui se forme en hiver dans une véranda aluminium
                </a>{' '}
                : de l&apos;air chargé d&apos;humidité qui rencontre une surface froide.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Ces raccords se font à un moment précis du chantier, une fois l&apos;extension close et avant les
                doublages. Notre article sur{' '}
                <a href="/blog/hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire" className={lienInterne}>
                  ce qui reste à faire une fois l&apos;ossature bois hors d&apos;eau hors d&apos;air
                </a>{' '}
                détaille cette étape, qu&apos;on a tort de croire terminée quand les fenêtres sont posées.
              </p>
            </section>

            <Figure
              src="/images/blog/isolation-ossature-bois-entre-montants/membrane-etancheite-air-pare-vapeur-ossature-bois.webp"
              w={1200}
              h={887}
              alt="Frein-vapeur posé côté intérieur d'une paroi à ossature bois, lés et pourtour d'une baie adhésivés avant doublage, en Gironde"
              caption="Avant doublage, les bandes adhésives noires ferment chaque recouvrement de lés et tout le pourtour de la baie ; reste à raccorder la membrane au dormant une fois la menuiserie posée."
            />

            {/* Appui et bavette */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                L&apos;appui et la bavette : là où l&apos;eau entre vraiment
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Si l&apos;on devait ne retenir qu&apos;un point de cet article, ce serait celui-ci :{' '}
                <strong className="text-primary font-semibold">
                  les infiltrations autour d&apos;une baie viennent presque toujours du bas
                </strong>
                . Tout ce qui ruisselle sur le vitrage, le dormant et les montants de tableau finit sur l&apos;appui. Sa
                seule mission est de rejeter cette eau franchement vers l&apos;extérieur, au-delà du bardage, sans
                qu&apos;elle puisse revenir sous la menuiserie ou glisser derrière la lame d&apos;air.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sur une paroi à ossature bois, la solution de référence est un appui en bois capoté par une bavette
                métallique, telle que la définit le NF DTU 31.2 et que la reprend le{' '}
                <a
                  href="https://www.codifab.fr/uploads/media/64b6274e4c05d/guide-fermetures-exterieures-sur-parois-ossature-bois-juin-2023-fcba-codifab-v1-1.pdf"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  guide CODIFAB et FCBA sur les fermetures extérieures en paroi ossature bois
                </a>
                . Concrètement, plusieurs détails travaillent ensemble :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['La pente', "l'appui et sa bavette sont inclinés vers l'extérieur, pour que l'eau ne stagne jamais au pied du dormant."],
                  ['Le rejingot', "ce relief à l'arrière de l'appui, contre lequel vient la menuiserie, empêche l'eau poussée par le vent de remonter sous le cadre."],
                  ['Le débord et le larmier', "la bavette dépasse le nu du bardage et se termine par un pli qui casse le ruissellement : l'eau tombe dans le vide au lieu de couler sur le bardage."],
                  ['Les relevés latéraux', "aux deux extrémités, la bavette remonte contre les tableaux ; c'est souvent là, dans les angles, que l'eau trouve son chemin quand ils sont négligés."],
                  ['Le pare-pluie sous l’appui', "relevé et raccordé sous l'appui, il forme une seconde barrière qui renvoie dehors une éventuelle infiltration."],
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
                Les habillages de tableau et de linteau prolongent ce travail : ils protègent la tranche du bardage, se
                recouvrent dans le sens de l&apos;eau et laissent la lame d&apos;air ventilée respirer. Un bardage coupé
                net contre un dormant, sans habillage ni bavette, se voit tout de suite ; il se paie quelques hivers plus
                tard.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Même vigilance pour les volets et les stores. Le guide CODIFAB et FCBA rappelle que les DTU ne traitent
                pas la pose des fermetures dans ces baies, ce qui a justifié un guide dédié : un coffre de volet roulant
                ou un store extérieur se prévoit dans l&apos;encadrement dès le plan de l&apos;ossature, sous peine de
                percer après coup un pare-pluie qui était continu.
              </p>
            </section>

            <Figure
              src="/images/blog/fenetre-baie-extension-ossature-bois-pose/appui-fenetre-bavette-bardage-bois.webp"
              w={1200}
              h={801}
              alt="Fenêtre dans un bardage bois vertical, habillages de tableau et bavette métallique d'appui débordant du bardage"
              caption="Sous la fenêtre, la bavette métallique court sur toute la largeur et dépasse le nu du bardage ; les habillages de tableau protègent la tranche des lames."
            />

            {/* Grandes baies et linteaux */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Grandes baies coulissantes et linteaux : ce que l&apos;ouverture demande à l&apos;ossature
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une extension sert souvent d&apos;abord à cela : ouvrir la maison sur le jardin par une grande baie
                coulissante. L&apos;ossature bois s&apos;y prête très bien, à une condition :{' '}
                <strong className="text-primary font-semibold">
                  que l&apos;ouverture soit pensée comme un élément de structure,
                </strong>{' '}
                pas comme un vide dans le mur.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une baie interrompt plusieurs montants. Les charges qu&apos;ils portaient (toiture, éventuel étage, neige,
                vent) doivent être reprises au-dessus par un linteau, qui les renvoie sur des montants renforcés de part
                et d&apos;autre de l&apos;ouverture, puis jusqu&apos;à la lisse basse et aux fondations. Plus la baie est
                large, plus ce linteau travaille. Sa section, ses appuis et les renforts latéraux{' '}
                <strong className="text-primary font-semibold">sont dimensionnés par l&apos;étude de structure</strong>,
                au cas par cas : nous ne donnons pas de portée type, parce qu&apos;elle dépend de ce que le mur porte.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un coulissant ajoute une exigence : il supporte mal les déformations. Un linteau qui fléchit, même
                légèrement, finit par gêner le roulement des vantaux ou fatiguer les joints. L&apos;étude doit donc
                vérifier la rigidité autant que la résistance. Le seuil demande lui aussi une attention particulière :
                c&apos;est un appui très large, souvent recherché de plain-pied avec la terrasse, qui doit rester protégé
                de l&apos;eau qui ruisselle sur le sol extérieur.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Lorsque la baie s&apos;ouvre dans le mur de la maison existante plutôt que dans l&apos;extension, la
                question change de nature : c&apos;est alors la jonction entre l&apos;ancien et le neuf qui commande. Nous
                l&apos;avons détaillée dans notre guide sur{' '}
                <a href="/blog/raccord-extension-ossature-bois-maison-existante" className={lienInterne}>
                  le raccord d&apos;une extension ossature bois à la maison existante
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/sol-argileux-gironde-etude-de-sol-extension/extension-ossature-bois-accolee-maison-pierre-gironde.webp"
              w={1200}
              h={646}
              alt="Extension en ossature bois bardée de douglas accolée à une maison en pierre, porte vitrée ouvrant de plain-pied sur une terrasse dallée, en Gironde"
              caption="Sur cette extension girondine, la porte vitrée ouvre de plain-pied sur la terrasse dallée : un seuil au niveau du sol extérieur doit rester à l'abri de l'eau qui ruisselle."
            />

            {/* Bois, alu ou PVC */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Bois, aluminium ou PVC pour les menuiseries d&apos;une extension bois
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Précisons notre rôle : nous ne fabriquons pas de fenêtres. Nous construisons l&apos;ossature et ses
                encadrements, et nous coordonnons la pose avec le menuisier retenu. Sur une extension bardée de bois,
                trois critères comptent plus que la matière elle-même :{' '}
                <strong className="text-primary font-semibold">
                  l&apos;entretien, la finesse des profils et la cohérence avec le bardage
                </strong>
                .
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  [
                    'Pour une grande baie coulissante : l’aluminium',
                    "c'est notre conseil franc. Profilés fins et rigides, qui laissent le maximum de vitrage, rupture de pont thermique, thermolaquage dans une teinte RAL accordée au bardage ou aux habillages, entretien quasi nul. Sur une grande ouverture exposée, c'est la matière qui vieillit le mieux sans contrainte.",
                  ],
                  [
                    'Pour les fenêtres ouvrantes, si vous voulez du bois dedans : le bois-aluminium',
                    "la chaleur du bois côté pièce, un capot aluminium côté extérieur qui encaisse les intempéries. C'est le meilleur compromis pour une extension où l'intérieur est habillé de bois.",
                  ],
                  [
                    'Le bois massif',
                    "il dialogue naturellement avec le bardage et se répare, mais il demande un entretien régulier de la finition côté extérieur. À réserver aux façades abritées et aux propriétaires qui acceptent cet entretien.",
                  ],
                  [
                    'Le PVC',
                    "économique et sans entretien, il convient à de petites fenêtres sur une façade peu exposée. Sur une grande baie, ses profils plus épais et ses teintes plus limitées s'accordent mal à un bardage bois.",
                  ],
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
                Quelle que soit la matière, le point décisif reste le même : le type de menuiserie (dormant, présence
                d&apos;un encadrement intégré, système de fixation) doit être connu au moment où l&apos;on dessine les
                encadrements. C&apos;est lui qui fixe la famille de pose, et donc la manière de raccorder les membranes.
              </p>
            </section>

            {/* Libournais */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Dans le Libournais : vent d&apos;ouest, pluies battantes et orientation des baies
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Autour de Libourne, sur les coteaux du Saint-Émilionnais comme dans la vallée de la Dordogne, les
                pluies d&apos;hiver arrivent surtout de l&apos;ouest, poussées par le vent. Les façades ouest et
                sud-ouest reçoivent une pluie battante, qui frappe la baie de biais au lieu de tomber verticalement.
                C&apos;est sur ces façades que l&apos;appui, le rejingot, les relevés de bavette et les recouvrements de
                pare-pluie sont mis à l&apos;épreuve. Nous y privilégions les poses qui abritent le mieux le joint, et un
                débord de toiture ou un auvent quand l&apos;architecture le permet.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;orientation joue aussi sur le confort. Une grande baie au sud apporte une lumière précieuse en
                hiver, mais elle chauffe fort en été en Gironde. Plutôt que de réduire la baie, nous préférons gérer
                l&apos;ombre portée : un débord bien dimensionné, un store extérieur prévu dès l&apos;encadrement ou une
                pergola devant la baie. Notre guide sur{' '}
                <a href="/blog/pergola-baie-vitree-lumiere-hiver" className={lienInterne}>
                  la pergola devant une baie vitrée sans perdre la lumière d&apos;hiver
                </a>{' '}
                détaille ce réglage, et nos{' '}
                <a href="/pergolas" className={lienInterne}>pergolas bois et aluminium</a> se dessinent volontiers en même
                temps que l&apos;extension.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                C&apos;est cette lecture du terrain, façade par façade, que nous faisons avant de dessiner une{' '}
                <a href="/constructeur-ossature-bois-gironde" className={lienInterne}>
                  extension en ossature bois en Gironde
                </a>
                . Vous pouvez voir le résultat sur{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations dans le Libournais et en Gironde</a>, et
                l&apos;ensemble de notre savoir-faire sur la page{' '}
                <a href="/constructions-bois" className={lienInterne}>constructions bois</a>.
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
              Fenêtres et baies en ossature bois : vos questions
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
              Des baies dessinées avec l&apos;ossature, pas après
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Une fenêtre étanche dans une extension en ossature bois, c&apos;est une position choisie dans le mur, trois
              membranes raccordées sans interruption et un appui qui rejette l&apos;eau loin du bardage. Tout cela se
              décide au plan, avant la commande des menuiseries. C&apos;est ainsi que nous concevons les extensions chez
              L&apos;Esprit Bois, à Libourne et dans toute la Gironde, en coordonnant la pose avec le menuisier pour que
              chaque baie soit traitée du linteau jusqu&apos;à la bavette.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/devis-extension"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Demander mon devis d&apos;extension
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
