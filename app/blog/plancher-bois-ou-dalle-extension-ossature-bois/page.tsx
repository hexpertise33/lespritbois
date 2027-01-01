import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/chantiers/extension-ossature-bois-levage-ossature-sur-dalle-gironde.jpg';

export const metadata: Metadata = buildMetadata({
  title: 'Extension ossature bois en Gironde : dalle ou plancher bois ?',
  description:
    'Dalle béton ou plancher bois sur vide sanitaire pour une extension en ossature bois en Gironde ? Pente, argile, ventilation, termites : comment trancher.',
  keywords:
    'plancher bois extension ossature bois, dalle béton extension, vide sanitaire extension bois, sol extension ossature bois Gironde, extension bois Libourne, ventilation vide sanitaire plancher bois',
  path: '/blog/plancher-bois-ou-dalle-extension-ossature-bois',
  ogImage: COVER,
  ogTitle: 'Extension en ossature bois : dalle béton ou plancher bois sur vide sanitaire ?',
  ville: 'Libourne',
});

const URL_SMABTP =
  'https://www.smabtp.fr/sma/upload/docs/application/pdf/2025-06/a.2_defaut_ventilation_planchers_bas.pdf';
const URL_CODIFAB = 'https://codifab.fr/uploads/media/696e6f2168d22/resume-salupbvs.pdf';
const URL_TERMITES = 'https://www.ecologie.gouv.fr/politiques-publiques/termites-insectes-xylophages-champignons-lignivores';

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

/* Source unique de la FAQ : le JSON-LD et l'affichage lisent le même tableau. */
const faq = [
  {
    q: 'Dalle béton ou plancher bois : que choisir pour une extension en ossature bois ?',
    r: "La dalle sur un terrain plat, stable et accessible, surtout si vous voulez un sol de plain-pied avec la maison et de l'inertie. Le plancher bois sur vide sanitaire si le terrain est en pente, argileux ou difficile d'accès pour le béton, à condition que le vide soit réellement ventilé. Dans les deux cas, c'est l'étude de sol qui fixe les fondations.",
  },
  {
    q: 'Un plancher bois sur vide sanitaire finit-il forcément par pourrir ?',
    r: "Non. Ce qui le fait pourrir, c'est l'humidité enfermée dans un vide où l'air ne circule pas. Il faut des ouvertures suffisantes, placées pour que l'air traverse, une hauteur libre sous le solivage et un sol débarrassé de toute matière organique. Il faut aussi que les grilles restent dégagées pendant toute la vie de la maison.",
  },
  {
    q: 'Quelle surface de ventilation faut-il pour le vide sanitaire ?',
    r: "La règle demande au moins 1/150e de la surface au sol. Pour une extension de 30 m², cela donne 0,20 m² d'ouvertures au total, à répartir sur des murs opposés. C'est un minimum, pas un objectif : un vide mal traversé par l'air peut poser problème même si le compte y est sur le papier.",
  },
  {
    q: 'Peut-on avoir un plancher bois de plain-pied avec la maison ?',
    r: "Parfois. Il faut loger, sous le niveau du sol fini, le revêtement, le plancher, ses solives et au moins 0,30 m de vide. Si la maison est surélevée par rapport au terrain, c'est souvent faisable. Si son sol est presque au niveau du jardin, il faut creuser ou accepter une marche, et la dalle redevient le choix le plus simple.",
  },
  {
    q: "Faut-il une étude de sol si l'extension est légère ?",
    r: "Nous la conseillons avant de choisir, et sur un terrain argileux elle peut être obligatoire. La légèreté du bois réduit les charges, elle n'empêche pas le sol de bouger. Nous ne réalisons pas cette étude : elle revient à un bureau d'études géotechnique, et nous appliquons ses prescriptions.",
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
        name: 'Dalle ou plancher bois',
        item: 'https://lesprit-bois.fr/blog/plancher-bois-ou-dalle-extension-ossature-bois',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Extension en ossature bois : dalle béton ou plancher bois sur vide sanitaire ?',
    description:
      "La dalle est le choix naturel sur un terrain plat et stable. Le plancher bois prend l'avantage en pente, sur argile ou quand le béton n'accède pas, à condition que le vide sanitaire soit réellement ventilé. Comment trancher, à Libourne et en Gironde.",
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
    datePublished: '2027-01-01',
    dateModified: '2027-01-01',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/plancher-bois-ou-dalle-extension-ossature-bois',
    },
    about: [
      { '@type': 'Thing', name: 'extension ossature bois' },
      { '@type': 'Thing', name: 'vide sanitaire' },
      { '@type': 'Thing', name: 'plancher bois' },
      { '@type': 'Thing', name: 'dalle béton' },
    ],
    areaServed: { '@type': 'AdministrativeArea', name: 'Gironde' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, r }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: r },
    })),
  },
];

const decisions = [
  ['Terrain plat, stable, accessible', 'Dalle béton', "Le niveau fini, calé sur celui de la maison avant de couler"],
  ['Sol de la maison presque au niveau du jardin', 'Dalle béton', "Le seuil et l'évacuation de l'eau de pluie devant les baies"],
  ['Terrain en pente', 'Plancher bois', "La hauteur libre au point le plus serré, côté haut de la pente"],
  ['Sol argileux', "Plancher bois, si l'étude le confirme", "Les fondations prescrites : elles passent avant le choix du plancher"],
  ['Béton difficile à acheminer', 'Plancher bois', "Le passage des bois, et le béton encore nécessaire aux appuis"],
  ['Vide impossible à ventiler', 'Dalle béton', "Rien à négocier : sans air qui traverse, pas de plancher bois"],
];

export default function ArticlePlancherBoisOuDallePage() {
  return (
    <>
      <JsonLd data={jsonld} />
      <SiteNav page="blog" />
      <main id="contenu">
        {/* Hero */}
        <header className="relative pt-40 pb-24 md:pt-48 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              width="880"
              height="1100"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Extension en ossature bois en chantier en Gironde, montants et linteau levés sur une dalle béton, débord de toit de la maison existante à gauche"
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
              <span className="text-secondary-fixed">Dalle ou plancher bois</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Ossature bois
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Extension en ossature bois : dalle béton ou plancher bois sur vide sanitaire ?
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
              <span>1er janvier 2027</span>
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
                Sur un terrain plat et stable, la dalle béton est le choix naturel, surtout si vous voulez un sol de
                plain-pied avec la maison et de l&apos;inertie. Sur un terrain en pente, un sol argileux ou un accès
                difficile pour le béton, le plancher bois sur vide sanitaire prend l&apos;avantage, à une condition non
                négociable : un vide réellement ventilé.
              </strong>{' '}
              Ce qui fait pourrir un plancher bas, c&apos;est l&apos;air qui ne circule pas, pas le bois. Quant aux
              fondations, c&apos;est l&apos;étude de sol qui les tranche, pas nous. Voici comment nous raisonnons pour
              une extension à Libourne et en Gironde.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Ce que le sol doit faire */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que le sol d&apos;une extension doit faire
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Avant de choisir entre béton et bois, nous partons de ce que l&apos;on attend du sol :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Porter', "les murs, la toiture, les meubles et les occupants, en transmettant ces charges à des fondations adaptées au terrain."],
                  ['Isoler', "sans rupture entre le sol et le pied des murs, là où le froid s'invite le plus facilement."],
                  ['Rester sec', "face à l'humidité qui monte du terrain, à la pluie qui rejaillit et à la vapeur d'eau produite dans la pièce."],
                  ['Arriver au bon niveau', "celui de la maison, pour passer d'une pièce à l'autre sans trébucher."],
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
                Une extension est une pièce habitée, reliée à la maison. On ne la pose pas comme un abri, dont les
                supports sont traités dans{' '}
                <a href="/blog/fondation-abri-jardin-bois-dalle-plots" className={lienInterne}>
                  notre guide des fondations d&apos;abri de jardin
                </a>.
              </p>
            </section>

            {/* 2. La dalle */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Quand la dalle béton gagne
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sur un terrain plat, stable et accessible aux engins, nous ne cherchons pas à placer du bois partout :{' '}
                <strong className="text-primary font-semibold">la dalle est la solution la plus simple</strong>. Elle
                offre un support continu et rigide, sur lequel la lisse basse de l&apos;ossature vient se fixer. Elle ne
                laisse pas de vide à ventiler ni à surveiller. Et elle permet de régler le sol fini au niveau de celui de
                la maison, même quand celui-ci est proche du jardin.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Son autre atout est l&apos;inertie. Le béton absorbe une partie de la chaleur de la journée et la restitue
                plus tard. Une ossature bois, légère par nature, profite de cette masse, à condition que l&apos;isolant
                soit placé sous la dalle et que le revêtement ne la coupe pas de la pièce.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                En contrepartie, elle demande un terrain préparé, du béton livré au bon endroit et un temps de séchage.
                Une fois coulée trop haut, on ne la redescend pas. Enfin, elle reste séparée de celle de la maison par un
                joint, expliqué dans{' '}
                <a href="/blog/raccord-extension-ossature-bois-maison-existante" className={lienInterne}>
                  notre guide du raccord entre l&apos;extension et la maison
                </a>.
              </p>
            </section>

            <Figure
              src="/images/blog/raccord-extension-ossature-bois-maison-existante/dalle-extension-ossature-bois-contre-mur-maison-gironde.jpg"
              w={1200}
              h={900}
              alt="Dalle béton d'une extension en Gironde, lisse basse en rive et premier mur à ossature bois dressé contre la maison existante"
              caption="Lisse basse en rive, premier mur dressé contre la maison : le niveau et la planéité du béton commandent toute la suite."
            />

            {/* 3. Le plancher bois */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Quand le plancher bois gagne
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un plancher bois, ce sont des solives portées par des appuis, un isolant logé entre elles et des panneaux
                par-dessus. Il prend l&apos;avantage dans trois situations :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le terrain en pente', "là où une dalle impose de décaisser d'un côté ou de remblayer de l'autre, le plancher reste horizontal et ce sont les appuis qui rattrapent le dénivelé."],
                  ['Le sol argileux', "le plancher ne repose pas sur la terre qui gonfle et se rétracte. Seules les fondations sont en contact avec elle, et c'est sur elles que se concentre la prescription de l'étude."],
                  ["L'accès difficile", "un jardin derrière une échoppe complique l'arrivée du béton. Des solives et des panneaux se portent plus facilement, même s'il reste souvent du béton à prévoir pour les appuis."],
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
                Attention au raccourci :{' '}
                <strong className="text-primary font-semibold">
                  si les fondations bougent, le plancher bouge avec elles.
                </strong>{' '}
                Nous n&apos;avons pas de fondation par défaut, et l&apos;étude revient à un bureau d&apos;études
                géotechnique. Pour savoir quand elle est exigée, lisez notre article sur{' '}
                <a href="/blog/sol-argileux-gironde-etude-de-sol-extension" className={lienInterne}>
                  le sol argileux en Gironde et l&apos;étude de sol
                </a>.
              </p>
            </section>

            <Figure
              src="/images/blog/plancher-bois-ou-dalle-extension-ossature-bois/solivage-plancher-bois-avant-panneaux.webp"
              w={1200}
              h={674}
              alt="Solivage en bois d'une plateforme en chantier, solives parallèles encore visibles au premier plan et partie déjà couverte à l'arrière"
              caption="Photo d'illustration, sur une plateforme en bois et non une extension : tant que les solives sont à nu, on peut contrôler les appuis, l'espace libre dessous et la propreté du sol."
            />

            {/* 4. Le vide sanitaire */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le vide sanitaire ventilé : ce qui décide de la durée de vie
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La{' '}
                <a href={URL_SMABTP} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  fiche pathologie publiée par le Pôle Bois de la SMABTP et de la FFB
                </a>, dans le baromètre de sinistralité 2025, le dit sans détour : « les planchers bas sur vide sanitaire
                pourrissent par défaut de ventilation ». Le terrain relâche de l&apos;humidité en permanence. Si
                l&apos;air la balaie, le bois reste sain. S&apos;il stagne, elle se fixe sur les solives, dans le noir, et
                personne ne la voit.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-4">
                D&apos;après cette fiche, le NF DTU 31.2, qui encadre la construction à ossature bois, demande un vide
                « bien ventilé » au sens du DTU 51.3. Concrètement :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ["Des ouvertures d'au moins 1/150e de la surface au sol", "pour une extension de 30 m², le calcul donne 30 / 150 = 0,20 m² d'ouvertures au total."],
                  ['Au moins 0,30 m de hauteur libre', "mesurés sous le solivage ou sous le support en bois le plus bas, pas sous le panneau."],
                  ['Un vide débarrassé de toute matière organique', "terre végétale, racines, chutes de bois et cartons sortent avant de fermer."],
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
                La surface ne suffit pas, la position compte autant. La fiche recommande des ouvertures sur des murs
                opposés, qui se correspondent, à 0,40 m au moins des angles et espacées de 5 m au plus, sans oublier les
                murs intermédiaires, qui arrêtent l&apos;air s&apos;ils ne sont pas percés. Elle place aussi une barrière
                à la vapeur entre le solivage et le panneau de plancher, pour que l&apos;humidité de la pièce ne descende
                pas dans le bois.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une extension ajoute ici une difficulté :{' '}
                <strong className="text-primary font-semibold">l&apos;un de ses côtés est collé à la maison</strong>.
                L&apos;air doit donc traverser entre les façades restées libres, et cela se dessine dès le plan. Il faut
                aussi regarder de l&apos;autre côté : si la maison possède son propre vide sanitaire, l&apos;extension ne
                doit pas en boucher les grilles.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Soyons honnêtes sur les règles elles-mêmes. Un{' '}
                <a href={URL_CODIFAB} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  résumé d&apos;étude CODIFAB et FCBA publié en 2026
                </a>{' '}
                indique que certaines prescriptions actuelles ne sont pas suffisamment fiables et peuvent, dans certaines
                situations, générer des problèmes de salubrité pour ces planchers à solivage bois sur vide sanitaire.
                L&apos;étude vise à les fiabiliser. Nous n&apos;en avons lu que le résumé, mais nous en tirons ceci :{' '}
                <strong className="text-primary font-semibold">
                  respecter le minimum est un point de départ, pas une garantie.
                </strong>
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Notre conseil : ne pas dessiner au plus juste, garder un accès pour inspecter et ne jamais condamner une
                grille, que ce soit par une terrasse ou par un massif. En zone inondable, le vide doit en plus pouvoir se
                vider : ce cas est traité dans{' '}
                <a href="/blog/extension-bois-zone-inondable-libourne" className={lienInterne}>
                  notre article sur l&apos;extension bois en zone inondable à Libourne
                </a>.
              </p>
            </section>

            {/* 5. Niveau et seuil */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le niveau avec la maison : souvent, c&apos;est le seuil qui décide
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Mesurez la hauteur entre le sol de la maison et le terrain. Avec un plancher bois, il faut y loger le
                revêtement, le panneau, les solives et au moins 0,30 m de vide. Si la maison est surélevée de quelques
                marches, tout cela peut trouver sa place et l&apos;on arrive de plain-pied. Si son sol affleure le jardin,
                il faudrait creuser.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Or un vide creusé plus bas que le terrain devient un point où l&apos;eau de pluie risque de se rassembler.
                Dans ce cas, nous préférons une dalle, ou une marche franche et assumée, à un vide sanitaire enterré.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Une question doit être posée tôt : quel revêtement, et quelle épaisseur ? Nous livrons hors d&apos;eau
                hors d&apos;air, et les revêtements de sol reviennent à l&apos;artisan de votre choix. Si le carrelage ou
                le parquet n&apos;est pas décidé quand on fixe le niveau du support, vous risquez un ressaut au passage.
              </p>
            </section>

            <Figure
              src="/images/source-adefrance/IMG-20240712-WA0039-opt.webp"
              w={825}
              h={1100}
              alt="Extension en ossature bois bardée accolée à une maison à Génissac, en Gironde, seuil de la baie coulissante au-dessus d'une terrasse dallée"
              caption="À Génissac, le seuil de la baie, la terrasse dallée et le terrain en contrebas : des niveaux à relever, avec celui du sol de la maison, avant de choisir la dalle ou le plancher."
            />

            {/* 6. Confort */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Confort au pied, isolation et bruit de pas
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un plancher bois bien isolé entre solives n&apos;a rien d&apos;un sol froid. Mais l&apos;air extérieur
                passe dessous : l&apos;isolant doit rester maintenu sans s&apos;affaisser et se raccorder à celui des
                murs, sans interruption sur le pourtour. La dalle demande la même continuité, avec un isolant dessous et
                sur ses rives.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;été, la dalle garde l&apos;avantage de la masse. Avec un plancher bois, il faut compter davantage
                sur les protections solaires et l&apos;aération de nuit, surtout derrière une grande baie plein sud.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Côté bruit, un plancher bois sonne différemment d&apos;un béton sous le pas. De plain-pied, il n&apos;y a
                personne dessous à déranger : la rigidité du solivage et une sous-couche adaptée jouent surtout sur la
                sensation. Le reste est dans{' '}
                <a href="/blog/extension-ossature-bois-bruit-acoustique" className={lienInterne}>
                  notre article sur le bruit dans une extension en ossature bois
                </a>.
              </p>
            </section>

            <Figure
              src="/images/chantiers/ossature-bois-interieur-douglas-porte-vitree-gironde.webp"
              w={1200}
              h={900}
              alt="Intérieur d'une construction à ossature bois en Gironde, sol en béton brut, murs habillés de bois et porte vitrée donnant sur le jardin"
              caption="Ici, le sol est encore en béton brut. Une fois le revêtement posé, l'œil ne distingue plus une dalle d'un plancher bois : la différence se sent au pied, et se joue dessous."
            />

            {/* 7. Termites */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Termites en Gironde : l&apos;interface avec le sol se protège dans les deux cas
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une dalle ne met pas à l&apos;abri des termites, et un plancher bois ne les attire pas par nature. Dans
                les zones délimitées par arrêté préfectoral, le{' '}
                <a href={URL_TERMITES} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  ministère chargé de l&apos;écologie
                </a>{' '}
                rappelle que l&apos;interface entre le sol et le bâtiment doit être protégée. Trois voies sont possibles
                en métropole : une barrière physique, une barrière physico-chimique ou un dispositif de construction
                contrôlable. Le constructeur remet une notice technique au plus tard à la réception.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Et pour une extension ? La page du ministère vise les constructions dont le permis a été déposé depuis le 1er novembre
                2007, « ainsi que les autres travaux d&apos;aménagement ou de construction engagés à compter de cette même
                date ». Le mot « extension » n&apos;y figure pas, mais la formule est large : faites préciser au devis
                quelle protection est prévue.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Un vide propre et accessible permet aussi d&apos;aller regarder, sans remplacer la protection demandée. Le
                statut du département et les gestes de prévention sont détaillés dans{' '}
                <a href="/blog/termites-gironde-ouvrage-bois-prevention" className={lienInterne}>
                  notre guide des termites en Gironde
                </a>.
              </p>
            </section>

            {/* 8. Décision et devis */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Notre choix selon votre terrain, et ce que le devis doit dire
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Voici où nous penchons avant l&apos;étude de sol, qui garde le dernier mot sur les fondations :
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Votre situation</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Notre préférence</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Le point à vérifier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decisions.map((ligne, i) => (
                      <tr key={ligne[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}>
                        <td className="px-4 py-3 text-primary font-semibold">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-6 mb-4">
                Quand deux lignes se contredisent, la ventilation l&apos;emporte. Sur le devis, « sol de
                l&apos;extension » en une ligne ne suffit pas. Cherchez :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  "Pour les deux : l'étude de sol prise en référence, les fondations, l'isolant et sa position, le niveau fini attendu, la protection contre les termites et ce qui reste à la charge du poseur de revêtement.",
                  "Pour une dalle : la préparation du terrain, l'évacuation des terres, la protection contre les remontées d'humidité et le joint avec la maison.",
                  "Pour un plancher bois : le nombre, la surface et la position des ouvertures, la hauteur libre sous le solivage, le nettoyage du vide, la barrière à la vapeur et l'accès pour l'inspection.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                    <span className="text-body-md text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Comparez des prix complets, terrassement, appuis et accès compris. Le budget est détaillé dans{' '}
                <a href="/blog/extension-ossature-bois-prix-m2" className={lienInterne}>
                  notre guide du prix au m² d&apos;une extension en ossature bois
                </a>.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                À Libourne comme ailleurs en Gironde, nature du sol, pente et accès font partie de ce que nous regardons
                en premier pour nos{' '}
                <a href="/constructions-bois" className={lienInterne}>
                  constructions bois
                </a>. Vous pouvez aussi parcourir{' '}
                <a href="/realisations" className={lienInterne}>
                  nos réalisations
                </a>.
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
              Dalle ou plancher bois : vos questions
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
              Terrain plat, la dalle. Terrain difficile, le bois, mais ventilé
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Si votre terrain est plat, stable et accessible, prenez la dalle. S&apos;il est en pente, argileux ou
              difficile à atteindre, le plancher bois est le meilleur choix, et si le vide ne peut pas être ventilé, nous
              vous le déconseillerons. L&apos;Esprit Bois, entreprise qualifiée Qualibat, vient regarder votre terrain à
              Libourne et dans toute la Gironde avant de chiffrer votre extension.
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
