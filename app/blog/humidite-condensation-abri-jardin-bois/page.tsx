import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/blog/humidite-condensation-abri-jardin-bois/abri-bois-brouillard-automne-toit-moussu.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Condensation dans un abri de jardin bois : causes et remèdes',
  description:
    "Gouttes sous le toit, outils rouillés, moisissure : d'où vient la condensation dans un abri de jardin bois et comment l'éviter, nos conseils en Gironde.",
  keywords:
    'condensation abri de jardin bois, humidité abri de jardin, toit bac acier condensation, ventilation abri de jardin, moisissure abri bois, régulateur de condensation, feutre anti-condensation, abri de jardin Libourne, abri de jardin Gironde',
  path: '/blog/humidite-condensation-abri-jardin-bois',
  ogImage: COVER,
  ogTitle: "Humidité dans un abri de jardin en bois : d'où vient la condensation, et comment l'éviter",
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
        name: 'Condensation dans un abri de jardin',
        item: 'https://lesprit-bois.fr/blog/humidite-condensation-abri-jardin-bois',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Humidité dans un abri de jardin en bois : d'où vient la condensation, et comment l'éviter",
    description:
      "Gouttes qui tombent du toit, outils rouillés, tondeuse et mobilier qui moisissent : comment distinguer fuite et condensation dans un abri de jardin en bois, d'où vient l'eau, et comment l'éviter en coupant les apports, en ventilant et en traitant la face froide du toit, en Gironde.",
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
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/humidite-condensation-abri-jardin-bois',
    },
    about: [
      { '@type': 'Thing', name: 'condensation abri de jardin' },
      { '@type': 'Thing', name: 'abri de jardin bois' },
      { '@type': 'Thing', name: 'ventilation' },
    ],
    areaServed: { '@type': 'AdministrativeArea', name: 'Gironde' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: "Pourquoi mon abri de jardin goutte-t-il alors qu'il ne pleut pas ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Parce que l'eau ne vient pas de dehors mais de l'air de l'abri. Par nuit claire, le toit rayonne vers le ciel et devient plus froid que l'air intérieur ; la vapeur d'eau contenue dans cet air se condense sur sa face intérieure, puis retombe en gouttes. C'est particulièrement net sous une tôle ou un bac acier sans régulateur de condensation. Des gouttes réparties sur toute la sous-face, un matin sans pluie, signent la condensation ; une coulure localisée pendant une averse signe une fuite.",
        },
      },
      {
        '@type': 'Question',
        name: "Faut-il fermer hermétiquement un abri de jardin pour le protéger de l'humidité ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Non, c'est la pire configuration. L'humidité qui entre par le sol, par ce que l'on range ou à chaque ouverture de porte n'a plus d'issue : elle se condense la nuit, s'évapore le jour et recommence, au détriment du bois, des outils et du mobilier. Un abri sain respire, avec des entrées d'air en partie basse et des sorties en partie haute, maintenues dégagées.",
        },
      },
      {
        '@type': 'Question',
        name: "Un absorbeur d'humidité suffit-il dans un abri de jardin ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Pas pour l'abri entier. Un absorbeur est pensé pour un petit volume fermé ; dans un abri ventilé, il se sature vite sans changer grand-chose à l'air ambiant. Il garde son intérêt dans un coffre ou une caisse fermée où l'on range les petits outils. Pour l'abri lui-même, les vrais leviers restent de couper les apports d'humidité, de ventiler bas et haut et de traiter la face froide du toit.",
        },
      },
      {
        '@type': 'Question',
        name: 'Peut-on ajouter un feutre anti-condensation sous un toit en bac acier existant ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Des produits à rapporter après coup existent, feutres adhésifs ou revêtements, avec des résultats variables selon l'état et la préparation de la tôle. Avant d'y recourir, commencez par couper les apports d'humidité et par améliorer la ventilation, ce qui suffit parfois. Quand la couverture est à refaire de toute façon, le plus sûr est une tôle livrée avec son régulateur de condensation, ou une couverture posée sur un voligeage bois.",
        },
      },
      {
        '@type': 'Question',
        name: 'Faut-il isoler un abri de jardin en bois ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "En général non. Un abri non chauffé n'a pas de chaleur à conserver, et un isolant mal posé sous une tôle, sans pare-vapeur continu ni lame d'air ventilée, piège l'eau de condensation à l'abri des regards et fait pourrir la charpente. L'isolation se justifie quand l'abri devient un atelier chauffé, un bureau ou un studio : c'est alors un autre ouvrage, conçu comme un local habitable.",
        },
      },
    ],
  },
];

const faq = [
  {
    q: "Pourquoi mon abri de jardin goutte-t-il alors qu'il ne pleut pas ?",
    r: (
      <>
        Parce que l&apos;eau ne vient pas de dehors mais de l&apos;air de l&apos;abri. Par nuit claire, le toit rayonne
        vers le ciel et devient plus froid que l&apos;air intérieur ; la vapeur d&apos;eau contenue dans cet air se
        condense sur sa face intérieure, puis retombe en gouttes. C&apos;est particulièrement net sous une tôle ou un
        bac acier sans régulateur de condensation. Des gouttes réparties sur toute la sous-face, un matin sans pluie,
        signent la condensation ; une coulure localisée pendant une averse signe une fuite.
      </>
    ),
  },
  {
    q: "Faut-il fermer hermétiquement un abri de jardin pour le protéger de l'humidité ?",
    r: (
      <>
        Non, c&apos;est la pire configuration. L&apos;humidité qui entre par le sol, par ce que l&apos;on range ou à
        chaque ouverture de porte n&apos;a plus d&apos;issue : elle se condense la nuit, s&apos;évapore le jour et
        recommence, au détriment du bois, des outils et du mobilier. Un abri sain respire, avec des entrées d&apos;air
        en partie basse et des sorties en partie haute, maintenues dégagées.
      </>
    ),
  },
  {
    q: "Un absorbeur d'humidité suffit-il dans un abri de jardin ?",
    r: (
      <>
        Pas pour l&apos;abri entier. Un absorbeur est pensé pour un petit volume fermé ; dans un abri ventilé, il se
        sature vite sans changer grand-chose à l&apos;air ambiant. Il garde son intérêt dans un coffre ou une caisse
        fermée où l&apos;on range les petits outils. Pour l&apos;abri lui-même, les vrais leviers restent de couper
        les apports d&apos;humidité, de ventiler bas et haut et de traiter la face froide du toit.
      </>
    ),
  },
  {
    q: 'Peut-on ajouter un feutre anti-condensation sous un toit en bac acier existant ?',
    r: (
      <>
        Des produits à rapporter après coup existent, feutres adhésifs ou revêtements, avec des résultats variables
        selon l&apos;état et la préparation de la tôle. Avant d&apos;y recourir, commencez par couper les apports
        d&apos;humidité et par améliorer la ventilation, ce qui suffit parfois. Quand la couverture est à refaire de
        toute façon, le plus sûr est une tôle livrée avec son régulateur de condensation, ou une couverture posée sur
        un voligeage bois.
      </>
    ),
  },
  {
    q: 'Faut-il isoler un abri de jardin en bois ?',
    r: (
      <>
        En général non. Un abri non chauffé n&apos;a pas de chaleur à conserver, et un isolant mal posé sous une tôle,
        sans pare-vapeur continu ni lame d&apos;air ventilée, piège l&apos;eau de condensation à l&apos;abri des
        regards et fait pourrir la charpente. L&apos;isolation se justifie quand l&apos;abri devient un atelier
        chauffé, un bureau ou un studio : c&apos;est alors un autre ouvrage, conçu comme un local habitable.
      </>
    ),
  },
];

export default function ArticleHumiditeCondensationAbriJardinBoisPage() {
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
              height="800"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Petit abri en bois au toit couvert de mousse, sous les arbres un jour de brouillard : l'humidité ambiante qui favorise la condensation dans un abri de jardin bois"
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
              <span className="text-secondary-fixed">Condensation dans un abri de jardin</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Abri de jardin
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Humidité dans un abri de jardin en bois : d&apos;où vient la condensation, et comment l&apos;éviter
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
              <span>10 décembre 2026</span>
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
                Si des gouttes tombent du toit de votre abri de jardin en bois un matin de décembre, c&apos;est presque
                toujours de la condensation, pas une fuite : l&apos;air humide de l&apos;abri se transforme en eau au
                contact de la face intérieure du toit, devenue plus froide que lui pendant une nuit claire, surtout sous
                une tôle ou un bac acier sans régulateur de condensation. L&apos;eau vient du sol et de ce que l&apos;on
                range bien plus que du ciel. Le remède tient en trois leviers : couper les apports d&apos;humidité,
                ventiler bas et haut, et supprimer la surface froide au toit.
              </strong>{' '}
              Deux réflexes bien intentionnés aggravent souvent les choses : fermer l&apos;abri hermétiquement « pour
              le protéger », qui est la pire configuration, et l&apos;isoler sans le chauffer, qui n&apos;est presque
              jamais la bonne réponse. Voici comment faire le diagnostic, comprendre d&apos;où vient l&apos;eau et
              corriger ce qui peut l&apos;être, avec ce que nous voyons chaque hiver autour de Libourne.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Diagnostic */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Fuite ou condensation ? Le diagnostic en cinq minutes
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La scène est toujours la même : on ouvre l&apos;abri un matin froid, des gouttes tombent sur la nuque,
                l&apos;établi est mouillé, la bêche a pris une teinte orangée et les coussins du salon de jardin sentent
                le moisi. Le premier réflexe est de chercher le trou dans la toiture.{' '}
                <strong className="text-primary font-semibold">
                  Dans la grande majorité des cas que l&apos;on nous décrit, il n&apos;y en a pas.
                </strong>{' '}
                Quatre observations suffisent à trancher :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Où tombe l’eau', 'des gouttes réparties sur toute la sous-face du toit, qui perlent le long de chaque nervure de la tôle, c’est de la condensation ; une coulure concentrée sous un point précis (faîtage, fixation, raccord, angle), c’est une fuite.'],
                  ['Quand elle apparaît', 'le matin après une nuit claire et calme, sans la moindre averse : condensation. Pendant la pluie ou juste après, surtout par vent fort : fuite.'],
                  ['Les traces laissées', 'des auréoles un peu partout, de la rouille sur tout ce qui est métallique, des moisissures sur le mobilier et les cartons : condensation. Une trace d’écoulement verticale sur une paroi, un chevron noirci à un seul endroit, du bois qui s’abîme autour d’une vis : fuite.'],
                  ['Le test de la main', 'un matin froid sans pluie, passez la main sous la tôle. Si elle ressort trempée sur toute la surface, vous avez votre réponse.'],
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
                Les deux peuvent coexister, et une fuite se traite à part : une fixation à reprendre, un faîtage ou un
                closoir à refaire. Mais si votre diagnostic penche vers la condensation, inutile de colmater quoi que ce
                soit. Le problème est ailleurs, et c&apos;est l&apos;objet de la suite.
              </p>
            </section>

            <Figure
              src="/images/garages-abris/couverture-bac-acier-pose-2.webp"
              w={900}
              h={1200}
              alt="Couverture en bac acier gris anthracite d'un carport bois en cours de pose en Gironde, en hiver, vue du dessus"
              caption="Un bac acier posé par nos équipes en Gironde, en plein hiver. Une tôle aussi fine se refroidit en quelques minutes la nuit : c'est sur sa face intérieure, invisible ici, que la condensation se forme."
            />

            {/* 2. Point de rosée */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pourquoi l&apos;air de l&apos;abri se transforme en gouttes
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;air contient toujours de la vapeur d&apos;eau, invisible. Plus il est froid, moins il peut en
                porter. Quand il touche une surface suffisamment froide, il ne peut plus garder toute sa vapeur et
                dépose l&apos;excédent sous forme d&apos;eau : c&apos;est ce qu&apos;on appelle le{' '}
                <strong className="text-primary font-semibold">point de rosée</strong>. C&apos;est la buée sur la
                bouteille sortie du réfrigérateur, ou le pare-brise mouillé au petit matin.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Reste à comprendre pourquoi le toit devient plus froid que l&apos;air. La nuit, par ciel dégagé, une
                toiture rayonne sa chaleur vers le ciel et se refroidit plus que l&apos;air qui l&apos;entoure.
                C&apos;est pour cela qu&apos;on trouve parfois du givre sur les toits et les pare-brise alors que
                l&apos;air ne gèle pas. Par temps couvert, les nuages font écran et le phénomène s&apos;atténue
                nettement : voilà pourquoi votre abri goutte surtout après les nuits étoilées.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La nature de la couverture change tout.{' '}
                <strong className="text-primary font-semibold">
                  Une tôle ou un bac acier est mince, conducteur et sans inertie
                </strong>{' '}
                : il prend immédiatement la température du ciel nocturne et devient la surface la plus froide de
                l&apos;abri. Lisse et étanche, il ne retient rien : l&apos;eau perle, ruisselle le long des nervures et
                tombe. La Fédération française du bâtiment le rappelle dans ses{' '}
                <a
                  href="https://www.ffbatiment.fr/techniques-batiment/enveloppe-du-batiment/couverture/dossier-bam/preconisations-pour-eviter-la-condensation-1"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  préconisations sur les couvertures en bac acier
                </a>{' '}
                : un bac acier posé sur un local mal isolé expose la toiture à la condensation. Un abri de jardin non
                chauffé est exactement ce cas.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Sous une couverture posée sur un <strong className="text-primary font-semibold">voligeage bois</strong>{' '}
                (bardeaux, shingle, tuiles), la face que voit l&apos;intérieur de l&apos;abri est du bois. Moins
                conducteur, il descend moins bas, et il absorbe un peu d&apos;humidité la nuit pour la restituer le jour.
                Ce n&apos;est pas magique : une volige mouillée en permanence finit par souffrir. Mais il n&apos;y a pas
                de goutte-à-goutte. Retenez surtout ceci : la condensation naît de la rencontre entre{' '}
                <strong className="text-primary font-semibold">un air chargé d&apos;eau et une surface froide</strong>.
                Agir sur l&apos;un des deux réduit le problème ; agir sur les deux le règle.
              </p>
            </section>

            {/* 3. Sources d'eau */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                D&apos;où vient l&apos;eau qui est dans l&apos;air de l&apos;abri
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;Agence Qualité Construction le décrit dans sa{' '}
                <a
                  href="https://qualiteconstruction.com/wp-content/uploads/2024/01/fi-pathologie-batiment-c07-condensation-sous-face-couvertures-metalliques.pdf"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  fiche pathologie sur la condensation en sous-face des couvertures métalliques
                </a>{' '}
                : l&apos;air situé sous la couverture se charge de la vapeur d&apos;eau venue du local. Dans un abri de
                jardin, ce « local », c&apos;est le sol qui est dessous et tout ce que l&apos;on range dedans. Trois
                sources se partagent la responsabilité :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le sol', 'une dalle coulée sans film sous le béton, un plancher posé directement sur la terre, un abri sans vide d’air dessous : le sol évapore en continu vers l’intérieur. Sur une terre argileuse gorgée d’eau tout l’hiver, c’est souvent la première source.'],
                  ['Ce que l’on range', 'des bûches fraîchement fendues rendent leur eau en séchant, une tondeuse rentrée avec l’herbe humide collée sous le carter, des vélos mouillés, des bottes, des coussins pas tout à fait secs, des sacs de terreau : chacun ajoute sa part, chaque jour.'],
                  ['L’air extérieur', 'l’hiver, l’air qui entre est lui-même déjà très humide. Ventiler ne l’assèche donc pas autant qu’on l’espère : cela évite surtout que l’humidité produite à l’intérieur ne s’accumule.'],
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
                Côté sol, tout se joue à la pose : un abri doit reposer sur un support qui coupe les remontées et laisse
                l&apos;air circuler sous le plancher. Nous détaillons les options dans notre guide{' '}
                <a href="/blog/fondation-abri-jardin-bois-dalle-plots" className={lienInterne}>
                  sur quoi poser un abri de jardin en bois : dalle, plots ou vis de fondation
                </a>
                . Côté stockage, le bois de chauffage est le grand coupable : des bûches vertes n&apos;ont rien à faire
                dans un abri fermé, elles sèchent mieux sous un abri ouvert et ventilé, comme nous l&apos;expliquons
                dans notre article sur{' '}
                <a href="/blog/abri-buches-bois-stockage-sechage" className={lienInterne}>
                  le stockage et le séchage du bois de chauffage
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Couper les apports est le levier le plus efficace, et souvent le moins coûteux. Avant de toucher au
                toit, commencez toujours par là.
              </p>
            </section>

            <Figure
              src="/images/blog/humidite-condensation-abri-jardin-bois/bois-stocke-sous-appentis-ouvert-construction-bois.webp"
              w={1200}
              h={800}
              alt="Billots et fagots de bois empilés sous un appentis ouvert, adossé à une construction en bois, pour stocker le bois hors de l'abri fermé"
              caption="Billots et fagots rangés sous un appentis ouvert, à l'air libre : le bois qui sèche rend son eau dehors, pas dans l'abri fermé où l'on range la tondeuse. Photo Joerg Hartmann, Pexels."
            />

            {/* 4. Ventiler */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ventiler un abri de jardin : en bas, en haut, et jamais bouché
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;air chaud et humide monte. Une entrée d&apos;air en partie basse et une sortie en partie haute
                créent un tirage naturel qui renouvelle l&apos;air en douceur, sans courant d&apos;air violent ni pluie
                qui entre. C&apos;est le principe de toute ventilation de local non chauffé, et il s&apos;applique très
                bien à un abri :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Des entrées basses', 'des grilles en bas de paroi ou au-dessus de la porte, placées assez haut pour échapper aux rejaillissements de pluie et de terre.'],
                  ['Des sorties hautes', 'en pignon, sous le faîtage ou en débord de toit, là où l’air humide s’accumule ; idéalement sur la face opposée aux entrées, pour que l’air traverse tout le volume.'],
                  ['Le bon côté', 'les ouvertures principales du côté abrité des vents dominants, pour éviter la pluie battante.'],
                  ['Des grilles libres', 'une moustiquaire contre les insectes, oui ; des feuilles, des toiles d’araignée, une étagère plaquée devant ou un carton scotché « contre le froid », non.'],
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
                Soyons francs sur l&apos;erreur la plus répandue :{' '}
                <strong className="text-primary font-semibold">
                  un abri fermé hermétiquement « pour le protéger » est la pire configuration qui soit.
                </strong>{' '}
                L&apos;humidité continue d&apos;entrer, par le sol, par ce que l&apos;on range, à chaque ouverture de
                porte. Elle n&apos;a simplement plus d&apos;issue : elle se condense la nuit, s&apos;évapore le jour et
                recommence. Le bois, les outils et le mobilier vivent alors dans une étuve froide.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Mais la ventilation a ses limites, et nous préférons les dire.{' '}
                <strong className="text-primary font-semibold">
                  Sous une tôle nue, ventiler ne suffit pas toujours.
                </strong>{' '}
                Par nuit claire, la tôle descend plus bas que l&apos;air extérieur lui-même : même un air parfaitement
                renouvelé peut condenser dessus. La ventilation réduit nettement le phénomène et permet à l&apos;abri
                de sécher le jour ; elle ne supprime pas la surface froide. C&apos;est le rôle du toit.
              </p>
            </section>

            <Figure
              src="/images/blog/humidite-condensation-abri-jardin-bois/grille-ventilation-pignon-bardage-bois.webp"
              w={1200}
              h={900}
              alt="Grille de ventilation à lames en haut d'un pignon en bardage bois, sous la pointe du toit"
              caption="Une grille à lames tout en haut du pignon, là où s'accumule l'air chaud et humide. La peinture qui s'écaille autour rappelle ce que l'eau fait à un bardage mal entretenu. Photo Eric Broder Van Dyke, Pexels."
            />

            {/* 5. Le toit */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le toit, là où tout se joue
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Puisque la condensation se forme sur la face intérieure du toit, c&apos;est là qu&apos;il faut agir pour
                la maîtriser. Trois solutions existent, de la plus simple à la plus complète :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le régulateur de condensation sur bac acier', 'un feutre collé en usine sous la tôle. Il retient les gouttes qui se forment la nuit et les rend à l’air dans la journée, quand l’abri redevient plus sec. Il limite le goutte-à-goutte, il ne supprime pas la condensation : il doit lui-même pouvoir sécher, d’où l’importance de la ventilation. Il se choisit à la commande de la tôle, et les abris en kit n’en sont pas toujours équipés.'],
                  ['L’écran de sous-toiture avec lame d’air', 'une membrane tendue sous la couverture, séparée d’elle par une lame d’air ventilée. Les gouttes qui se forment sous la tôle tombent sur l’écran et sont conduites vers l’extérieur, au lieu de pleuvoir dans l’abri. Plus de travail, mais une vraie protection pour ce qui est rangé dessous.'],
                  ['La couverture sur voligeage bois', 'bardeaux, shingle ou tuiles posés sur un plancher de toit en bois. L’intérieur de l’abri ne voit plus de métal froid, et la volige tamponne les variations d’humidité.'],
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
                Sur les abris que nous concevons et posons sur mesure,{' '}
                <strong className="text-primary font-semibold">
                  nous privilégions une couverture posée sur un voligeage bois
                </strong>
                . Quand le projet appelle du bac acier (rendu contemporain, faible pente, accord avec un carport
                voisin), nous retenons une tôle équipée de son régulateur de condensation, avec une ventilation basse et
                haute dessinée dès le plan. C&apos;est un choix au cas par cas, selon l&apos;usage et ce que l&apos;on
                range, pas un dogme. Notre comparatif des{' '}
                <a href="/blog/couverture-pergola-carport-toiture-materiaux" className={lienInterne}>
                  matériaux de couverture pour une pergola ou un carport
                </a>{' '}
                détaille les atouts et limites de chaque famille, et notre page{' '}
                <a href="/garages-abris-jardin" className={lienInterne}>garages et abris de jardin</a> présente la
                façon dont nous concevons ces ouvrages.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Et si votre tôle est déjà posée, sans feutre ? Commencez par les deux premiers leviers, couper les
                apports et ventiler, qui suffisent parfois à rendre la situation acceptable. Des produits
                anti-condensation à rapporter après coup existent, feutres adhésifs ou revêtements, avec des résultats
                variables selon l&apos;état et la préparation de la tôle. Quand la couverture est à refaire de toute
                façon, c&apos;est le moment de passer à une tôle équipée ou à un voligeage.
              </p>
            </section>

            {/* 6. Isoler ? */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Faut-il isoler un abri de jardin ?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;intuition dit oui : isoler, c&apos;est protéger.{' '}
                <strong className="text-primary font-semibold">
                  Pour un abri non chauffé, c&apos;est rarement la bonne réponse.
                </strong>{' '}
                Un abri de rangement n&apos;a aucune chaleur à conserver. Isolé, il reste froid et humide à
                l&apos;intérieur ; il suit simplement l&apos;extérieur avec un peu de retard.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Mal fait, il aggrave même la situation. Prenons le cas que nous voyons le plus : une laine ou des
                panneaux glissés entre les chevrons, sous une tôle, sans pare-vapeur continu côté intérieur ni lame
                d&apos;air ventilée côté couverture. La vapeur d&apos;eau traverse l&apos;isolant, atteint la tôle froide
                et s&apos;y condense, cette fois derrière l&apos;isolant, là où personne ne la voit. L&apos;isolant se
                gorge, ne sèche plus, et les chevrons restent mouillés tout l&apos;hiver.{' '}
                <strong className="text-primary font-semibold">On a fabriqué un piège à eau</strong>, bien pire que la
                tôle nue dont au moins on voyait les gouttes.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Isoler correctement suppose un pare-vapeur continu et soigné aux jonctions, une lame d&apos;air
                ventilée, des menuiseries à la hauteur : c&apos;est le métier d&apos;un local habitable, pas d&apos;un
                abri à outils. Pour lutter contre la condensation sans chauffer, le régulateur ou le voligeage décrits
                plus haut font mieux qu&apos;un isolant.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                L&apos;exception est claire : si l&apos;abri doit devenir un atelier chauffé, un bureau ou un studio,
                l&apos;isolation devient indispensable, et c&apos;est un autre ouvrage, avec sa conception, son budget et
                parfois ses formalités propres. Notre guide du{' '}
                <a href="/blog/bureau-jardin-bois-studio-reglementation-budget" className={lienInterne}>
                  bureau de jardin en bois, de la réglementation au budget
                </a>{' '}
                traite ce cas en détail.
              </p>
            </section>

            <Figure
              src="/images/blog/humidite-condensation-abri-jardin-bois/interieur-abri-bois-etagere-haute-rangement.webp"
              w={900}
              h={1200}
              alt="Intérieur d'un abri de jardin en bois lambrissé, pots de peinture et bacs rangés sur une étagère haute, escabeau contre la paroi"
              caption="Pots et bacs montés sur une étagère haute, escabeau rangé contre la paroi : ce qui ne touche pas le sol échappe à l'humidité qui remonte et laisse l'air circuler. Photo Lisa Fotios, Pexels."
            />

            {/* 7. Libournais */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Dans le Libournais : les gestes de décembre
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Autour de Libourne, les hivers sont plutôt doux, mais longuement humides. Les brouillards montent des
                vallées de la Dordogne et de l&apos;Isle, s&apos;attardent au fond des jardins et des parcelles basses,
                puis laissent place à des nuits dégagées.{' '}
                <strong className="text-primary font-semibold">
                  Un air saturé le soir, un ciel clair la nuit : ce sont exactement les conditions de la condensation.
                </strong>{' '}
                Un abri planté en fond de parcelle, près d&apos;un fossé ou contre une haie dense cumule les
                handicaps. Voici les gestes qui font la différence cet hiver :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Ranger sec', 'tondeuse nettoyée et séchée avant l’hivernage, vélos essuyés, coussins du salon de jardin rentrés à la maison ou dans un coffre fermé.'],
                  ['Surélever', 'rien à même le sol : étagères, crochets muraux, caillebotis ou palette sous ce qui doit rester au sol, outils suspendus à distance des parois.'],
                  ['Sortir les bûches vertes', 'sous un abri à bûches ouvert, pas dans l’abri fermé.'],
                  ['Ouvrir par temps sec', 'un après-midi ensoleillé et venté, porte grande ouverte quelques heures, fait plus qu’une semaine fermée ; refermez avant la tombée du jour et le retour du brouillard.'],
                  ['Vérifier les grilles', 'retirer feuilles et toiles d’araignée, déplacer ce qui a été empilé devant.'],
                  ['Surveiller les pieds de bardage', 'pas de terre, de feuilles ou de bois appuyés contre les lames basses, pas de gouttière qui déborde au pied de l’abri. Un bois traité pour sa classe d’emploi tient mieux, mais aucun bois n’aime rester humide.'],
                  ['Protéger les petits outils', 'un coup de chiffon gras sur les lames, et un coffre fermé pour ce qui craint la rouille ; c’est là, et seulement là, qu’un absorbeur d’humidité a un intérêt.'],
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
                Si votre abri est en fin de vie ou n&apos;a jamais été pensé pour notre climat, le remplacer est aussi
                l&apos;occasion de régler la question à la source : support ventilé, couverture adaptée, ventilation
                prévue dès le dessin. Notre comparatif{' '}
                <a href="/blog/abri-jardin-bois-kit-ou-sur-mesure" className={lienInterne}>
                  abri de jardin en kit ou sur mesure
                </a>{' '}
                vous aide à choisir, et{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations en Gironde</a> montrent comment nous
                traitons ces détails. Pour en parler, passez par notre{' '}
                <a href="/contact" className={lienInterne}>page contact</a>.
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
              Condensation dans un abri de jardin : vos questions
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
              Un abri sec se conçoit, il ne se calfeutre pas
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              La condensation dans un abri de jardin en bois n&apos;est pas une fatalité de l&apos;hiver : couper les
              apports d&apos;humidité, laisser l&apos;air entrer en bas et sortir en haut, et ne pas offrir à cet air une
              tôle froide suffisent dans la plupart des cas. C&apos;est ainsi que nous concevons, fabriquons et posons nos
              abris sur mesure chez L&apos;Esprit Bois, entreprise qualifiée Qualibat, à Libourne et dans toute la
              Gironde : du support à la toiture, pensés pour les hivers humides du Libournais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/garages-abris-jardin"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Parler de mon projet d&apos;abri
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
