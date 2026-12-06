import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/chantiers/extension-ossature-bois-bardage-douglas-maison-pierre-gironde.webp';

const URL_CODIFAB =
  'https://www.codifab.fr/actions-collectives/problematiques-des-basses-frequences-planchers-bois-solive-2649';
const URL_ADEME =
  'https://agirpourlatransition.ademe.fr/particuliers/maison/emmenagement/isolation-phonique-mur-sol-plafond-comment-reduire-nuisances-sonores';

export const metadata: Metadata = buildMetadata({
  title: 'Isolation acoustique ossature bois : extension à Libourne',
  description:
    "Une extension en ossature bois résonne-t-elle ? Bruit aérien, bruits d'impact, plancher, menuiseries : ce qui fait le vrai confort acoustique, à Libourne.",
  keywords:
    "isolation acoustique ossature bois, extension ossature bois bruit, maison ossature bois résonne, isolation phonique extension bois Libourne, bruits d'impact plancher bois, ossature bois acoustique Gironde, masse ressort masse, surélévation bois bruit, extension ossature bois Libourne",
  path: '/blog/extension-ossature-bois-bruit-acoustique',
  ogImage: COVER,
  ogTitle: 'Extension en ossature bois : est-ce que ça résonne ? Ce qui fait le vrai confort acoustique',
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

/** Source unique : la FAQ visible et le JSON-LD FAQPage lisent ce même tableau. */
const faq = [
  {
    q: "Une maison en ossature bois est-elle plus bruyante qu'une maison en parpaing ?",
    r: "Pas contre les bruits venus de l'extérieur. Un mur à ossature bois bien conçu fonctionne en masse-ressort-masse : deux parements séparés par un isolant souple, ce qui coupe efficacement les voix, la circulation et le voisinage. La différence se joue ailleurs : un plancher bois léger transmet plus facilement les bruits de pas et les chocs qu'une dalle béton. C'est un sujet pour un étage, pas pour une extension de plain-pied.",
  },
  {
    q: "Entend-on la pluie dans une extension en ossature bois ?",
    r: "Cela dépend de la couverture bien plus que de l'ossature. Des tuiles, lourdes, restent discrètes. Un toit plat sous membrane, avec son isolant posé dessous, l'est aussi. Un bac acier peut tambouriner s'il est posé sans isolant ni plafond sous lui ; avec un isolant épais et un plafond fermé, la gêne devient faible. C'est un choix à faire au moment de dessiner la toiture.",
  },
  {
    q: "Comment limiter les bruits de pas sur un plancher bois à l'étage ?",
    r: "En combinant trois leviers : ajouter de la masse sur le plancher (chape sèche ou panneaux lourds), interposer une sous-couche résiliente sous le revêtement, et suspendre le plafond du dessous sur des fixations désolidarisées avec un isolant dans le vide. Ces choix se prévoient dès la conception, car la structure doit être dimensionnée pour porter la masse ajoutée. Rattraper un plancher bruyant après coup coûte beaucoup plus cher.",
  },
  {
    q: "Une extension de maison doit-elle respecter une réglementation acoustique ?",
    r: "La réglementation acoustique des logements neufs, et l'attestation remise en fin de travaux, visent les bâtiments collectifs et les maisons accolées relevant d'un même permis. Une maison individuelle isolée n'est en principe pas concernée par cette attestation, et nous n'avons trouvé aucun texte imposant une performance acoustique chiffrée à l'extension d'une telle maison. Pour un cas particulier (maison mitoyenne, division en logements), renseignez-vous en mairie.",
  },
  {
    q: "Peut-on améliorer l'acoustique d'une extension bois déjà construite ?",
    r: "Oui, en partie. Les fuites se traitent assez simplement : joints de menuiseries, entrées d'air acoustiques, calfeutrement des boîtiers électriques, remplacement d'un vitrage. Doubler une cloison ou ajouter un plafond désolidarisé reste possible mais prend de la hauteur et de la surface. Le plancher d'étage est le plus difficile à reprendre une fois les revêtements posés : c'est pourquoi nous le traitons avant.",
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
        name: 'Ossature bois et acoustique',
        item: 'https://lesprit-bois.fr/blog/extension-ossature-bois-bruit-acoustique',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Extension en ossature bois : est-ce que ça résonne ? Ce qui fait le vrai confort acoustique',
    description:
      "Une maison bois, c'est bruyant ? À moitié vrai. Contre les bruits aériens, le mur à ossature bois fonctionne en masse-ressort-masse et fait bien son travail ; le point faible est le plancher léger face aux bruits d'impact. Menuiseries, toiture, pluie, plancher d'étage et questions à poser : le guide d'un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/extension-ossature-bois-bruit-acoustique',
    },
    about: [
      { '@type': 'Thing', name: 'isolation acoustique ossature bois' },
      { '@type': 'Thing', name: 'extension ossature bois' },
      { '@type': 'Thing', name: "bruits d'impact plancher bois" },
    ],
    areaServed: { '@type': 'AdministrativeArea', name: 'Gironde' },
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

const bruits = [
  ['Bruit aérien extérieur', 'Voix, circulation, voisinage, chiens', 'Bon, si le mur est un vrai système', 'Les fuites : menuiseries, coffres, entrées d’air'],
  ['Bruit aérien intérieur', 'Télévision, conversation d’une pièce à l’autre', 'Bon avec cloisons isolées et doublées', 'Transmissions latérales par la structure'],
  ['Bruit d’impact', 'Pas, chute d’objet, chaise qu’on tire', 'Point faible d’un plancher bois léger', 'Basses fréquences, à traiter dès la conception'],
  ['Bruit de pluie', 'Averse sur la couverture', 'Dépend de la couverture, pas de l’ossature', 'Bac acier posé sans isolant ni plafond'],
];

export default function ArticleExtensionOssatureBoisAcoustiquePage() {
  return (
    <>
      <JsonLd data={jsonld} />
      <SiteNav page="blog" />
      <main id="contenu">
        {/* Hero */}
        <header className="relative pt-40 pb-24 md:pt-48 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              width="1400"
              height="923"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Extension en ossature bois bardée de douglas, porte vitrée et baie coulissante sur la terrasse, accolée à une maison en pierre en Gironde"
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
              <span className="text-secondary-fixed">Ossature bois et acoustique</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Ossature bois
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Extension en ossature bois : est-ce que ça résonne ? Ce qui fait le vrai confort acoustique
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
              <span>6 décembre 2026</span>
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
                « Une maison bois, c&apos;est bruyant » : c&apos;est à moitié vrai. Contre les bruits aériens (voix,
                route, voisinage), un mur à ossature bois bien conçu fonctionne en masse-ressort-masse et fait très bien
                son travail. Son vrai point faible, c&apos;est la légèreté : les bruits de pas et les chocs sur un
                plancher bois, surtout dans les basses fréquences. Pour une extension de plain-pied, l&apos;acoustique
                n&apos;est donc pas un argument contre le bois ; pour un étage au-dessus d&apos;une chambre, le plancher
                se traite dès la conception.
              </strong>{' '}
              Le reste tient aux détails : une baie mal choisie, un coffre de volet ou une entrée d&apos;air peuvent
              ruiner un excellent mur. Voici ce que nous regardons sur nos extensions à Libourne et en Gironde, et les
              questions à poser avant de signer.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Réponse courte */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                La réponse courte : ce qui résonne et ce qui ne résonne pas
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le mot « bruit » recouvre deux phénomènes qui n&apos;ont rien à voir. Le{' '}
                <strong className="text-primary font-semibold">bruit aérien</strong> naît dans l&apos;air et frappe la
                paroi : une conversation, une voiture qui passe, la télévision du voisin. Le{' '}
                <strong className="text-primary font-semibold">bruit d&apos;impact</strong> naît d&apos;un choc sur la
                structure elle-même : des pas, un jouet qui tombe, une chaise qu&apos;on tire. Le premier se combat avec
                un système de parois, le second avec de la masse et de la désolidarisation.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un mur maçonné isole surtout par sa masse : plus il est lourd, moins il vibre. L&apos;ossature bois
                n&apos;a pas cette masse, elle compense par la{' '}
                <strong className="text-primary font-semibold">conception en couches</strong>. Contre le bruit aérien,
                ça marche très bien. Contre le choc sur un plancher léger, c&apos;est plus difficile, et il serait
                malhonnête de le cacher. Le tableau résume où se situe chaque type de bruit :
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Type de bruit</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Exemples</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Ossature bois bien conçue</th>
                      <th className="px-4 py-3 font-label-md text-label-md">À surveiller</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bruits.map((ligne, i) => (
                      <tr key={ligne[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}>
                        <td className="px-4 py-3 text-primary font-semibold">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-6">
                Un mot sur l&apos;impression de « creux ». Quand on toque sur une cloison en plaques de plâtre, elle
                sonne creux, et beaucoup en concluent que la maison va résonner. C&apos;est une confusion : ce son
                renseigne sur la surface que vous frappez, pas sur ce que la paroi laisse passer d&apos;une pièce à
                l&apos;autre. Un mur qui sonne creux sous le doigt peut très bien arrêter la voix du voisin.
              </p>
            </section>

            {/* 2. Masse-ressort-masse */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le mur à ossature bois, un système masse-ressort-masse
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le principe est simple et{' '}
                <a href={URL_ADEME} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  l&apos;ADEME le décrit
                </a>{' '}
                pour l&apos;isolation phonique : deux parements séparés par un isolant souple, comme la laine minérale,
                la fibre de bois ou le chanvre. Le premier parement reçoit le son et vibre, l&apos;isolant amortit cette
                vibration, le second parement n&apos;en reçoit qu&apos;une partie. C&apos;est{' '}
                <strong className="text-primary font-semibold">la logique même d&apos;un mur à ossature bois</strong>,
                à condition de ne rien court-circuiter. De l&apos;extérieur vers l&apos;intérieur, on trouve :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le bardage et le pare-pluie', 'la peau extérieure, posée sur une lame d’air ventilée, avec le panneau de contreventement fixé sur l’ossature : première masse.'],
                  ['L’isolant entre montants', 'le « ressort ». Il doit remplir la cavité sans vide ni tassement. Un isolant dense et fibreux, comme la fibre de bois, amortit mieux qu’un isolant léger et apporte un peu de masse.'],
                  ['Le frein-vapeur', 'sa fonction est hygrométrique et d’étanchéité à l’air ; il compte aussi pour le son, car une paroi qui fuit l’air fuit aussi le bruit.'],
                  ['Le parement intérieur', 'la seconde masse. Une double plaque de plâtre, ou une plaque à haute densité, est nettement plus efficace qu’une simple plaque légère.'],
                  ['La désolidarisation', 'quand le parement intérieur est fixé sur des fourrures ou des suspentes souples plutôt que vissé en direct, les vibrations passent moins d’une couche à l’autre.'],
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
                Ce qui ruine un tel mur, ce n&apos;est pas le bois, c&apos;est une cavité mal remplie, un isolant tassé
                ou une plaque percée au mauvais endroit. Pour le choix de l&apos;isolant lui-même et son épaisseur selon
                la conception, voyez notre article sur{' '}
                <a href="/blog/isolation-ossature-bois-entre-montants" className={lienInterne}>
                  l&apos;isolation entre les montants d&apos;une ossature bois
                </a>.
              </p>
            </section>

            <Figure
              src="/images/realisations/studio-jardin-ossature-bois-saint-martin-du-bois-4.webp"
              w={1600}
              h={1200}
              alt="Intérieur d'un bâtiment en ossature bois en chantier à Saint-Martin-du-Bois, murs fermés côté intérieur par leur membrane, charpente apparente"
              caption="Côté intérieur, la membrane ferme le mur sur toute sa surface : posée sans trou et jointoyée à chaque raccord, elle empêche l'air, et donc le bruit, de contourner l'isolant."
            />

            {/* 3. Plancher et bruits d'impact */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le vrai point faible : le plancher bois et les bruits d&apos;impact
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Voici la partie vraie de l&apos;objection. Un plancher sur solives bois est léger et rigide : quand on
                marche dessus, il vibre et transmet le choc à la pièce du dessous. Les études de la filière bois menées
                avec le FCBA et le CODIFAB identifient{' '}
                <a href={URL_CODIFAB} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  les bruits d&apos;impact en basses fréquences sur les planchers bois légers
                </a>{' '}
                comme une cause fréquente d&apos;inconfort. C&apos;est le « boum » sourd des pas, plus que le claquement
                d&apos;un talon, et c&apos;est justement le bruit qu&apos;un isolant léger arrête mal.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Ce sujet concerne la{' '}
                <a href="/blog/surelevation-ossature-bois-maison" className={lienInterne}>
                  surélévation en ossature bois
                </a>{' '}
                et l&apos;extension à étage. Pour une extension de plain-pied, il n&apos;y a personne sous le plancher :
                la question ne se pose pas. Quand il y a un étage, trois leviers se combinent :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Ajouter de la masse', 'une chape sèche, des panneaux lourds ou un lest sur le plancher : c’est ce qui limite la vibration en basses fréquences.'],
                  ['Désolidariser le revêtement', 'une sous-couche résiliente sous le sol fini, et des bandes périphériques pour qu’il ne touche pas les murs.'],
                  ['Suspendre le plafond du dessous', 'un plafond sur suspentes antivibratiles, avec un isolant dans le plénum, plutôt qu’une plaque vissée sous les solives.'],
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
                <strong className="text-primary font-semibold">Tout cela se décide à la conception</strong>, pas après.
                La masse ajoutée pèse sur les solives, qu&apos;il faut dimensionner pour la porter. Le plafond suspendu
                prend de la hauteur, qu&apos;il faut réserver. Rattraper un plancher bruyant une fois les sols posés
                coûte beaucoup plus cher que de l&apos;avoir prévu. Notre règle : quand une chambre se trouve sous une
                pièce de vie, le complexe de plancher se dessine avant la charpente.
              </p>
            </section>

            <Figure
              src="/images/chantiers/extension-ossature-bois-interieur-raccord-mur-existant-gironde.jpg"
              w={1100}
              h={826}
              alt="Solivage bois vu de dessous dans une extension en ossature bois en chantier en Gironde, montants et panneaux OSB, raccord au mur existant"
              caption="Un solivage bois vu de dessous, sur l'une de nos extensions : léger et rigide, c'est ce type de plancher qui, sous un étage, transmet les bruits de pas."
            />

            {/* 4. Les fuites */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les fuites qui ruinent un bon mur
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le son passe par le chemin le plus faible. Un mur excellent percé d&apos;une baie médiocre se comporte
                comme une baie médiocre. Sur une façade, le{' '}
                <strong className="text-primary font-semibold">maillon faible est presque toujours la menuiserie</strong>,
                puis tout ce qui traverse la paroi. Voici les points que nous vérifions :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Les menuiseries', 'le vitrage compte (un vitrage dit acoustique, avec des verres d’épaisseurs différentes ou un verre feuilleté, coupe mieux qu’un double vitrage standard), mais les joints et la qualité de pose comptent autant.'],
                  ['Les coffres de volets roulants', 'un coffre intérieur est un caisson creux posé dans le mur : un point faible classique. Un coffre extérieur ou isolé, bien calfeutré, limite la fuite.'],
                  ['Les entrées d’air', 'indispensables à la ventilation, ce sont des trous dans la façade. Côté rue, des modèles acoustiques existent ; ils se choisissent avec les menuiseries.'],
                  ['Les gaines et boîtiers électriques', 'deux prises posées dos à dos dans une cloison font un passage direct. On les décale, on calfeutre, et on traverse le frein-vapeur avec des manchons.'],
                  ['Les transmissions latérales', 'une lisse ou un plancher continu sous deux pièces transmet la vibration de l’une à l’autre, en contournant la cloison. On interrompt ou on désolidarise là où le calme compte.'],
                  ['Le raccord avec la maison existante', 'la jonction entre l’ossature neuve et le mur ancien doit être calfeutrée sur toute sa hauteur, sans vide ni joint sec.'],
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
                Le raccord a une bonne nouvelle : l&apos;ancien mur de façade, souvent maçonné, devient une paroi
                intérieure lourde entre la maison et l&apos;extension. C&apos;est l&apos;ouverture qu&apos;on y perce qui
                compte alors. Nous détaillons cette jonction dans{' '}
                <a href="/blog/raccord-extension-ossature-bois-maison-existante" className={lienInterne}>
                  notre guide du raccord entre extension et maison existante
                </a>.
              </p>
            </section>

            <Figure
              src="/images/realisations/surelevation-ossature-bois-pyla-la-teste-4.webp"
              w={1600}
              h={1200}
              alt="Deux fenêtres à volets roulants posées dans le mur bardé d'une surélévation en ossature bois au Pyla-sur-Mer, à La Teste-de-Buch"
              caption="Fenêtres, coffres de volets et entrées d'air sont les points faibles d'une façade : c'est leur choix et leur calfeutrement qui décident de ce qui passe."
            />

            {/* 5. Toiture et pluie */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                La toiture et la pluie : ce que vous entendrez vraiment
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sous une averse, ce n&apos;est pas l&apos;ossature qui parle, c&apos;est la couverture. Trois cas
                reviennent sur nos chantiers :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Les tuiles', 'lourdes et posées sur liteaux, elles amortissent bien l’impact des gouttes. Avec l’isolant et le plafond dessous, la pluie reste discrète.'],
                  ['Le toit plat sous membrane', 'la membrane repose sur un isolant et un support plein : la goutte tombe sur une surface amortie. C’est en général silencieux.'],
                  ['Le bac acier', 'une tôle mince vibre comme une peau de tambour. Posé sur un garage ouvert, il s’entend. Sur une pièce habitée, l’isolant épais et le plafond fermé changent tout, et certains bacs reçoivent en sous-face un feutre qui aide aussi.'],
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
                La toiture est aussi la paroi la plus exposée au bruit qui vient d&apos;en haut ou de loin : une
                départementale passante, une voie ferrée, un axe de poids lourds. Dans ce cas, une chambre sous
                rampants mérite le même soin qu&apos;un mur : isolant dense, frein-vapeur continu, parement intérieur
                lourd, fenêtres de toit choisies pour leur vitrage.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Le choix entre toit plat et toit en pente se fait d&apos;abord pour d&apos;autres raisons (règlement
                d&apos;urbanisme, hauteur disponible, raccord à la maison), que nous détaillons dans{' '}
                <a href="/blog/toiture-extension-ossature-bois-toit-plat-ou-pente" className={lienInterne}>
                  notre guide de la toiture d&apos;extension, plate ou en pente
                </a>. L&apos;acoustique vient ensuite en arbitrage, surtout si vous hésitez avec un bac acier.
              </p>
            </section>

            {/* 6. À Libourne et en Gironde */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                À Libourne et en Gironde : ce que nous faisons sur nos extensions
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Nous ne vendons pas de chiffre de performance acoustique : il dépendrait de votre terrain, de vos
                menuiseries et du second œuvre, que nous ne maîtrisons pas tous. Nous pouvons en revanche dire ce que
                nous faisons, chantier après chantier, autour de Libourne et dans le reste de la Gironde :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le plan d’abord', 'la meilleure isolation phonique est gratuite : placer la chambre côté jardin, loin de la rue, et la séparer du séjour par un dressing ou une salle d’eau plutôt que par une simple cloison.'],
                  ['Un cellier tampon', 'côté route ou côté voisin, un cellier, une buanderie ou un garage fait écran avant les pièces de nuit.'],
                  ['La fibre de bois', 'c’est l’isolant que nous posons entre les montants de nos ouvrages : sa densité joue en faveur du confort d’été comme de l’acoustique.'],
                  ['Un frein-vapeur continu', 'adhésifs et manchons à chaque traversée : ce qui ne fuit pas l’air fuit beaucoup moins le bruit.'],
                  ['La double plaque, conseillée', 'notre offre s’arrête hors d’eau hors d’air : les doublages relèvent du second œuvre. Nous conseillons une double plaque aux artisans qui prennent la suite, en particulier autour des chambres.'],
                  ['Le plancher d’étage dessiné tôt', 'sur une surélévation ou une extension à étage, nous dimensionnons le plancher pour porter la masse ajoutée et réservons la hauteur d’un plafond désolidarisé.'],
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
                Pour savoir précisément ce qui est inclus dans notre livraison et ce qui reste à faire après nous,
                lisez{' '}
                <a href="/blog/hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire" className={lienInterne}>
                  ce que contient une livraison hors d&apos;eau hors d&apos;air
                </a>. Et pour voir à quoi ressemblent ces extensions une fois habitées, parcourez{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations en Gironde</a>.
              </p>
            </section>

            <Figure
              src="/images/blog/extension-ossature-bois-bruit-acoustique/chambre-plain-pied-baie-vitree-jardin.webp"
              w={1200}
              h={801}
              alt="Chambre de plain-pied ouverte sur le jardin par une grande baie vitrée, loin de la rue"
              caption="Le plan fait la moitié du travail : une pièce calme côté jardin, loin de la rue, avant même de parler d'isolant."
            />

            {/* 7. Questions à poser */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les questions à poser à votre constructeur avant de signer
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un devis d&apos;extension parle rarement d&apos;acoustique. Ces questions font apparaître en quelques
                minutes si le sujet a été pensé :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  'Quel isolant entre les montants, de quelle nature, et comment garantissez-vous qu’il remplit toute la cavité ?',
                  'Le parement intérieur est-il prévu en simple ou en double plaque, et qui le pose ?',
                  'Pour un étage : quelle composition de plancher contre les bruits d’impact, et la structure est-elle dimensionnée pour une masse ajoutée ?',
                  'Le plafond sous l’étage est-il suspendu sur des fixations désolidarisées ?',
                  'Quels vitrages, quels coffres de volets et quelles entrées d’air sont prévus côté rue ?',
                  'Comment est traitée la jonction avec la maison existante ?',
                  'Qu’est-ce qui est inclus dans votre lot, et qu’est-ce qui relève du second œuvre ?',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                    <span className="text-body-md text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Côté réglementation, restons prudents. La réglementation acoustique des logements neufs, et
                l&apos;attestation acoustique remise en fin de travaux, visent les bâtiments collectifs et les maisons
                accolées relevant d&apos;un même permis.{' '}
                <strong className="text-primary font-semibold">
                  Une maison individuelle isolée n&apos;est en principe pas concernée par cette attestation
                </strong>, et nous n&apos;avons trouvé aucun texte qui impose une performance acoustique chiffrée à
                l&apos;extension d&apos;une telle maison. Pour un cas particulier, maison mitoyenne ou création
                d&apos;un logement distinct, renseignez-vous en mairie.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Autrement dit, le confort acoustique de votre extension ne dépend d&apos;aucune obligation : il dépend
                de ce que vous demandez. Notre approche de{' '}
                <a href="/constructeur-ossature-bois-gironde" className={lienInterne}>
                  constructeur ossature bois en Gironde
                </a>{' '}
                et l&apos;ensemble de nos{' '}
                <a href="/constructions-bois" className={lienInterne}>constructions bois</a> partent de cette
                discussion, avant le premier trait de crayon.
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
              Ossature bois et bruit : vos questions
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
              Un mur bois ne résonne pas, un plancher mal pensé si
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              De plain-pied, une extension en ossature bois bien conçue n&apos;a rien à envier à la maçonnerie face aux
              bruits extérieurs. À l&apos;étage, le plancher se dessine avant tout le reste. L&apos;Esprit Bois,
              entreprise qualifiée Qualibat installée aux Billaux, étudie votre extension à Libourne et dans toute la
              Gironde, plan des pièces et composition des parois sur la table, et la livre hors d&apos;eau hors
              d&apos;air.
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
