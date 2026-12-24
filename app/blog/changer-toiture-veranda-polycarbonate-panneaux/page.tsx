import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/blog/changer-toiture-veranda-polycarbonate-panneaux/veranda-adossee-maison-vue-jardin.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Changer la toiture de sa véranda sans tout refaire en Gironde',
  description:
    "Changer la toiture d'une véranda sans la remplacer : structure, profilés, raccord à vérifier, panneau isolant ou vitrage. Guide d'un artisan à Libourne.",
  keywords:
    "changer toiture véranda, remplacer toiture véranda polycarbonate, panneau isolant toiture véranda, véranda froide l'hiver, véranda trop chaude l'été, toiture véranda bruyante pluie, rénovation toiture véranda Libourne, véranda Libourne, véranda Gironde",
  path: '/blog/changer-toiture-veranda-polycarbonate-panneaux',
  ogImage: COVER,
  ogTitle:
    "Changer la toiture d'une véranda sans changer la véranda : quand c'est possible, et ce qu'il faut vérifier avant",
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

/** Source unique de la FAQ : la section visible ET le JSON-LD FAQPage lisent ce
 *  tableau, leurs textes ne peuvent donc pas diverger. */
const faq = [
  {
    q: "Peut-on remplacer le polycarbonate d'une véranda par des panneaux isolants ?",
    r: "Oui, souvent, à trois conditions : que les chevrons et les poteaux puissent porter la nouvelle couverture, que les profilés de toiture acceptent l'épaisseur du panneau, et que le raccord à la façade et l'évacuation d'eau soient sains ou repris en même temps. Si l'une des trois manque et ne se corrige pas, mieux vaut étudier le remplacement de la véranda que poser un toit neuf sur une structure fatiguée.",
  },
  {
    q: 'Un toit en panneaux isolants va-t-il assombrir ma véranda ?',
    r: "Oui, et la pièce située derrière aussi, puisque la lumière ne viendra plus que des façades. Si votre séjour prend son jour à travers la véranda, demandez une toiture mixte : des panneaux isolants sur la plus grande partie, et une ou plusieurs travées vitrées placées là où la lumière sert vraiment. Leur position se décide avant la commande, pas une fois les panneaux posés.",
  },
  {
    q: 'Changer la toiture suffit-il à rendre une véranda habitable toute l’année ?',
    r: "Pas toujours. Une toiture isolante améliore nettement la pièce, parce que c'est par le haut qu'elle perd le plus de chaleur l'hiver et qu'elle en reçoit le plus l'été. Mais si les profilés verticaux sont sans rupture de pont thermique ou si les façades sont en simple vitrage, elles resteront froides et pourront continuer à condenser. Le toit neuf rend alors la véranda plus agréable, sans en faire une pièce comme les autres.",
  },
  {
    q: 'Faut-il une déclaration préalable pour changer la toiture de sa véranda ?',
    r: "En principe oui, dès que l'aspect extérieur change : remplacer des plaques translucides par des panneaux opaques, ou changer de teinte, en fait partie. Une réfection à l'identique en est en principe dispensée. En secteur protégé ou aux abords d'un monument historique, les règles sont plus strictes. Dans tous les cas, posez la question au service urbanisme de votre mairie avant de commander.",
  },
  {
    q: 'Peut-on changer soi-même les plaques de polycarbonate de sa véranda ?',
    r: "Nous le déconseillons. Une vieille plaque est cassante et ne porte pas le poids d'une personne : le risque de passer au travers est réel. Le reste est affaire de détails qui ne pardonnent pas, comme le sens de pose de la face protégée contre les UV, l'orientation et l'obturation des alvéoles, la dilatation des plaques, les joints et le raccord à la façade. Et personne n'aura vérifié la structure pendant qu'elle était à nu.",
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
        name: "Changer la toiture d'une véranda",
        item: 'https://lesprit-bois.fr/blog/changer-toiture-veranda-polycarbonate-panneaux',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      "Changer la toiture d'une véranda sans changer la véranda : quand c'est possible, et ce qu'il faut vérifier avant",
    description:
      "On peut changer la toiture d'une véranda sans remplacer la véranda si trois points passent l'examen : la structure, les profilés de toiture, le raccord à la façade avec l'évacuation d'eau. Panneau isolant, vitrage ou polycarbonate neuf, toiture mixte, déroulé du chantier, urbanisme, et ce qu'un toit neuf ne corrigera pas : le guide d'un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/changer-toiture-veranda-polycarbonate-panneaux',
    },
    about: [
      { '@type': 'Thing', name: 'toiture de véranda' },
      { '@type': 'Thing', name: 'véranda aluminium' },
      { '@type': 'Thing', name: 'panneau isolant de toiture' },
      { '@type': 'Thing', name: 'polycarbonate alvéolaire' },
      { '@type': 'Thing', name: 'rénovation de véranda' },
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

const decision = [
  [
    'Une pièce à vivre, trop chaude l’été et froide l’hiver',
    'Panneau isolant',
    'La lumière du toit disparaît : à compenser par les façades ou une travée vitrée',
  ],
  [
    'Un séjour qui prend son jour à travers la véranda',
    'Toiture mixte',
    'Placer les travées vitrées avant de commander, pas une fois les panneaux posés',
  ],
  [
    'Une véranda où l’on tient à voir le ciel',
    'Vitrage isolant à contrôle solaire',
    'Le remplissage le plus lourd : la structure doit être prévue pour, et une protection solaire reste utile',
  ],
  [
    'Un passage, un coin plantes, un espace non chauffé',
    'Polycarbonate neuf',
    'Le plus léger et le plus simple à reposer, mais le bruit de pluie et la surchauffe resteront présents',
  ],
];

export default function ArticleChangerToitureVerandaPage() {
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
              height="658"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Toiture ancienne d'une véranda adossée à une maison en briques blanches, avec ses chevrons et sa gouttière"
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
              <span className="text-secondary-fixed">Changer la toiture d&apos;une véranda</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Vérandas aluminium
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Changer la toiture d&apos;une véranda sans changer la véranda : quand c&apos;est possible, et ce
              qu&apos;il faut vérifier avant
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
              <span>24 décembre 2026</span>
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
                Oui, on peut changer la toiture d&apos;une véranda sans remplacer la véranda, si trois choses passent
                l&apos;examen : la structure, qui doit pouvoir porter la nouvelle couverture ; les profilés de toiture,
                qui doivent accepter son épaisseur ; et le raccord à la façade, avec l&apos;évacuation d&apos;eau. Si
                l&apos;une des trois échoue sans pouvoir être reprise, un toit neuf est de l&apos;argent perdu, et
                c&apos;est l&apos;ensemble qu&apos;il faut remplacer.
              </strong>{' '}
              Le cas est courant : une véranda qui a pris de l&apos;âge, des façades encore correctes, et au-dessus un
              polycarbonate jauni, bruyant sous la pluie, glacial en janvier et brûlant en août. Nous vendons et posons
              des vérandas aluminium autour de Libourne. Voici comment nous raisonnons avant de dire oui, et ce
              qu&apos;un toit neuf ne corrigera pas.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Ce que subit la pièce */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce qu&apos;une vieille toiture de véranda fait subir à la pièce
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Dans une véranda, le toit travaille plus que les façades. Il reçoit le soleil d&apos;été presque de
                face, il voit s&apos;échapper l&apos;air chaud qui monte en hiver, et il prend toute la pluie. Quand il
                vieillit, c&apos;est la pièce entière qui devient difficile à vivre.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Froide l’hiver', 'les plaques anciennes isolent peu. La chaleur monte, traverse la couverture, et le chauffage tourne sans que la pièce devienne confortable.'],
                  ['Trop chaude l’été', 'le rayonnement traverse la plaque et l’air chaud s’accumule sous la toiture. Même les ouvrants grands ouverts peinent à suivre.'],
                  ['Bruyante sous la pluie', 'une plaque mince et creuse résonne sous les gouttes. Pendant une averse, on hausse la voix ou on quitte la pièce.'],
                  ['Terne', 'le polycarbonate jaunit et s’opacifie, les alvéoles se chargent de salissures et de traces vertes impossibles à nettoyer de l’extérieur.'],
                  ['Fragile', 'une plaque fatiguée par le soleil devient cassante. C’est une raison de plus pour ne jamais monter dessus.'],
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
                Un doute à lever avant d&apos;accuser le toit : s&apos;il goutte par temps sec et froid, c&apos;est
                probablement de la condensation, pas une fuite. Notre article pour{' '}
                <a href="/blog/condensation-veranda-aluminium-hiver" className={lienInterne}>
                  comprendre la condensation dans une véranda en hiver
                </a>{' '}
                donne le test simple qui sépare les deux.
              </p>
            </section>

            <Figure
              src="/images/blog/changer-toiture-veranda-polycarbonate-panneaux/plaques-polycarbonate-alveolaire.webp"
              w={1200}
              h={800}
              alt="Plaques de polycarbonate alvéolaire neuves de plusieurs teintes, alvéoles visibles sur la tranche"
              caption="Des plaques neuves, ici teintées : sur la tranche, on voit les alvéoles vides qui rendent le polycarbonate si léger, et si sonore sous la pluie."
            />

            {/* 2. Les trois vérifications */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les trois vérifications avant de commander une nouvelle toiture
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Elles se font sur place, dans cet ordre, et avant tout choix de matériau. Un devis de toiture de véranda
                établi sur une surface et une photo ne répond à aucune des trois.
              </p>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                1. La structure : peut-elle porter le nouveau toit ?
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une véranda coiffée de polycarbonate a été conçue pour une couverture très légère. Un panneau isolant peut
                peser davantage, et un vitrage pèse beaucoup plus lourd. On regarde donc la section et la portée des chevrons, la
                poutre qui les reçoit en façade, les poteaux, les fixations au mur de la maison et les appuis au sol. Un
                chevron qui fléchit déjà, un assemblage qui a pris du jeu ou un poteau qui n&apos;est plus
                d&apos;aplomb sont des signaux d&apos;arrêt.{' '}
                <strong className="text-primary font-semibold">
                  La capacité de la structure se vérifie auprès du fabricant de la gamme ou par le calcul, jamais à
                  l&apos;œil.
                </strong>
              </p>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                2. Les profilés de toiture : acceptent-ils l&apos;épaisseur ?
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le remplissage du toit se loge dans une feuillure et il est maintenu par des capots serrés sur des
                joints. Cet ensemble est fait pour une épaisseur donnée. La situation la plus favorable est celle où un
                panneau existe dans l&apos;épaisseur de la plaque déposée : les capots se remontent avec des joints
                neufs. Sinon, il faut des capots ou des profilés d&apos;adaptation compatibles, ce qui suppose
                d&apos;identifier la gamme. Si le fabricant a disparu et que rien ne s&apos;ajuste proprement, nous ne
                compensons pas au mastic.
              </p>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                3. Le raccord à la façade et l&apos;évacuation d&apos;eau
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est là que les vérandas fuient. On contrôle le profil fixé au mur, le solin ou la bavette qui le
                recouvre, l&apos;état de l&apos;enduit ou de la pierre, puis la pente, le chéneau et les descentes.
                Changer le toit sans reprendre un raccord douteux, c&apos;est enfermer la fuite sous du neuf. Les règles
                de bon sens sur les chéneaux et les rejets sont les mêmes que pour{' '}
                <a href="/blog/evacuation-eaux-pluviales-pergola-carport" className={lienInterne}>
                  l&apos;évacuation des eaux pluviales d&apos;une pergola ou d&apos;un carport
                </a>.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Un préalable enfin sur une maison ancienne : si la couverture comporte des plaques de fibrociment, on ne
                les perce pas et on ne les casse pas avant repérage de l&apos;amiante, comme nous l&apos;expliquons dans
                notre guide pour{' '}
                <a href="/blog/remplacer-veranda-ancienne-aluminium-renovation" className={lienInterne}>
                  remplacer une véranda ancienne
                </a>.
              </p>
            </section>

            <Figure
              src="/images/blog/remplacer-veranda-ancienne-aluminium-renovation/pergola-aluminium-profiles-anthracite-toiture-saint-pey-de-castets.webp"
              w={1200}
              h={800}
              alt="Profilés aluminium anthracite d'une pergola adossée à une maison, vus de dessous, entre panneaux opaques et plaques transparentes"
              caption="Sur cette pergola aluminium que nous avons posée à Saint-Pey-de-Castets, on lit bien l'ossature : ce sont ces profilés qui portent les panneaux opaques et les travées transparentes. Une toiture de véranda se regarde de la même façon."
            />

            {/* 3. Choisir le remplissage */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Panneau isolant, vitrage ou polycarbonate neuf : décider selon la pièce
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Une fois la structure validée, la question n&apos;est pas « quel est le meilleur matériau », mais « à
                quoi sert cette pièce ». Nous ne refaisons pas ici le comparatif complet, déjà détaillé dans notre
                article sur{' '}
                <a href="/blog/couverture-pergola-carport-toiture-materiaux" className={lienInterne}>
                  les matériaux de couverture, du polycarbonate au panneau isolé
                </a>. Pour une véranda existante, notre grille de décision tient en quatre lignes.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Votre véranda</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Notre conseil</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Le point à surveiller</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decision.map((ligne, i) => (
                      <tr key={ligne[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}>
                        <td className="px-4 py-3 text-primary font-semibold">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-6 mb-5">
                Pour une pièce où l&apos;on veut vraiment vivre,{' '}
                <strong className="text-primary font-semibold">
                  le panneau isolant est la réponse que nous conseillons en premier.
                </strong>{' '}
                Il est fait d&apos;une âme isolante prise entre deux parements : il agit à la fois sur le froid, sur la
                surchauffe et sur le bruit de la pluie, et il reste bien plus léger qu&apos;un vitrage. C&apos;est donc
                souvent le meilleur équilibre sur une structure prévue pour du polycarbonate.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Le polycarbonate neuf n&apos;est pas une mauvaise solution pour autant. Sur un espace non chauffé, il
                rend la clarté d&apos;origine sans charger la structure. Mais si vous changez le toit parce que la pièce
                est invivable, reposer la même chose en neuf ne réglera qu&apos;une partie du problème.
              </p>
            </section>

            <Figure
              src="/images/blog/changer-toiture-veranda-polycarbonate-panneaux/interieur-veranda-plafond-clair-facades-vitrees.webp"
              w={1200}
              h={600}
              alt="Intérieur d'une véranda à plafond clair et opaque, éclairée par ses façades vitrées à profilés sombres"
              caption="Sous un toit opaque, la lumière ne vient plus que des façades : une sous-face claire aide à la répartir."
            />

            {/* 4. Lumière et toiture mixte */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                La lumière perdue avec un toit opaque, et la toiture mixte
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est le regret le plus prévisible, alors parlons-en avant la commande. Un toit opaque supprime la
                lumière qui tombe du ciel. La véranda elle-même reste claire grâce à ses façades, mais{' '}
                <strong className="text-primary font-semibold">
                  c&apos;est la pièce située derrière qui paie la note
                </strong>{' '}
                : le séjour ou la cuisine recevait son jour à travers ce toit. On perd aussi le soleil
                d&apos;hiver qui, les belles journées, réchauffait un peu la véranda par le haut.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La réponse est la toiture mixte : des panneaux isolants sur la plus grande partie, et une ou plusieurs
                travées vitrées. Leur position compte plus que leur nombre.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Face à la baie du séjour', 'c’est là qu’une travée vitrée rend le plus de lumière à la maison.'],
                  ['À l’écart de la table et du canapé', 'on évite le soleil de midi sur les personnes et sur les écrans.'],
                  ['Selon l’orientation', 'au nord, on peut vitrer plus largement ; plein sud ou à l’ouest, on reste mesuré et on prévoit un vitrage à contrôle solaire ou un store.'],
                  ['Là où la structure le permet', 'une travée vitrée pèse plus lourd que ses voisines : les chevrons qui la bordent doivent être vérifiés pour cela.'],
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
                Et si la chaleur entre surtout par les façades au couchant, le toit n&apos;y pourra rien : il faut
                arrêter le soleil dehors, par exemple avec{' '}
                <a href="/blog/protection-solaire-brise-soleil-orientable" className={lienInterne}>
                  des brise-soleil orientables
                </a>.
              </p>
            </section>

            {/* 5. Déroulé du chantier */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Comment se déroule le chantier, de la dépose à l&apos;essai à l&apos;eau
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une toiture de véranda se change sur une maison habitée, au-dessus d&apos;un sol fini. L&apos;ordre des
                opérations compte donc autant que la pose. Voici celui que nous défendons, et que vous pouvez demander à
                n&apos;importe quel poseur.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Protéger', 'on vide la pièce ou on regroupe les meubles, on couvre le sol et les vitrages, et on ferme le passage vers la maison.'],
                  ['Déposer', 'capots, joints et plaques sont retirés depuis un accès sécurisé, sans jamais prendre appui sur l’ancienne couverture, puis triés et évacués.'],
                  ['Contrôler la structure à nu', 'c’est le seul moment où l’on voit tout : feuillures, fixations, corrosion des vis, état du mur derrière le raccord. Un bon devis dit ce qui se passe si une surprise apparaît ici.'],
                  ['Garder la maison hors d’eau', 'les panneaux sont sur place avant la dépose, on choisit une fenêtre de temps sec et un bâchage est prêt si une averse arrive.'],
                  ['Poser avec des joints neufs', 'on ne remonte pas de vieux joints durcis sur un remplissage neuf. Les plaques et panneaux gardent le jeu nécessaire à leur dilatation.'],
                  ['Refaire le raccord à la façade', 'solin ou bavette adaptés au mur, et pas un simple cordon de mastic.'],
                  ['Essayer à l’eau', 'on arrose par zones, du bas vers le haut, pendant que quelqu’un observe à l’intérieur. Puis on vérifie que le chéneau et les descentes avalent bien l’eau.'],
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
                Profitez de l&apos;échafaudage pour traiter ce qui sera difficile d&apos;accès ensuite : nettoyage des
                chevrons, passage d&apos;un câble pour l&apos;éclairage, ouvrant de toiture pour évacuer l&apos;air
                chaud. Une fois le toit fermé, il ne restera que{' '}
                <a href="/blog/entretien-aluminium-pergola-veranda-revision-automne" className={lienInterne}>
                  l&apos;entretien courant des joints et des chéneaux
                </a>.
              </p>
            </section>

            <Figure
              src="/images/blog/remplacer-veranda-ancienne-aluminium-renovation/pergola-aluminium-raccord-toiture-tuiles-saint-pey-de-castets.webp"
              w={1200}
              h={800}
              alt="Toiture d'une pergola aluminium au ras des tuiles de la maison, vue d'en haut, panneaux opaques et plaques transparentes mouillés"
              caption="La même pergola vue du toit de la maison : la couverture arrive au ras des tuiles. Sur une véranda aussi, cette jonction se reprend en même temps que la toiture, pas après la première fuite."
            />

            {/* 6. Urbanisme */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Urbanisme : changer le toit, c&apos;est souvent changer l&apos;aspect
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La véranda existe déjà, sa surface ne bouge pas, et pourtant une démarche peut être nécessaire. Des
                travaux qui modifient l&apos;aspect extérieur d&apos;une construction relèvent en principe de la{' '}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F17578"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  déclaration préalable de travaux
                </a>.
                Remplacer des plaques translucides par des panneaux opaques, ou choisir une autre teinte RAL, entre dans
                ce cas.{' '}
                <strong className="text-primary font-semibold">
                  Une réfection à l&apos;identique en est en principe dispensée.
                </strong>
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                En secteur protégé ou aux abords d&apos;un monument historique, les règles sont plus strictes : la
                mairie est votre premier interlocuteur. Ailleurs aussi, un appel au service urbanisme avant la commande
                évite les mauvaises surprises, et si vous habitez un lotissement ou une copropriété, relisez son
                règlement.
              </p>
            </section>

            {/* 7. Quand tout remplacer */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Quand il vaut mieux tout remplacer
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un toit neuf ne rajeunit pas ce qui se trouve dessous. Il faut l&apos;entendre avant de signer, parce
                que certains défauts resteront exactement où ils sont.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Des profilés verticaux sans rupture de pont thermique', 'ils conduisent le froid vers l’intérieur, et cette barrière isolante ne s’ajoute pas après coup. Avec un toit mieux isolé, ce sont eux qui deviennent la surface froide où l’humidité se dépose.'],
                  ['Des façades en simple vitrage', 'le toit ne compense pas des parois froides de haut en bas. Les remplacer par des vitrages isolants est parfois possible, si les profilés l’acceptent.'],
                  ['Des coulissants qui ferment mal', 'l’air froid continuera de passer par les joints et les rails fatigués.'],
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
                Notre position est tranchée.{' '}
                <strong className="text-primary font-semibold">
                  Façades saines et structure capable : on change le toit, et on garde le reste sans regret.
                </strong>{' '}
                Structure qui fléchit, profilés incompatibles, ou véranda froide de partout que vous voulez chauffer
                comme un séjour : on ne met pas un toit neuf là-dessus. Il faudrait le déposer le jour où le reste
                lâchera, et vous auriez payé deux fois.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Dans ce second cas, tout ne part pas forcément : la dalle et le muret peuvent souvent resservir après
                vérification, comme le détaille notre article sur{' '}
                <a href="/blog/remplacer-veranda-ancienne-aluminium-renovation" className={lienInterne}>
                  ce qu&apos;on garde et ce qui part quand on remplace une véranda
                </a>. Pour cadrer le projet neuf, lisez aussi notre guide de{' '}
                <a href="/blog/veranda-aluminium-isolation-urbanisme-budget" className={lienInterne}>
                  la véranda aluminium, isolation, urbanisme et budget
                </a>.
              </p>
            </section>

            {/* 8. Gironde / Libourne */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                En Gironde, autour de Libourne : un toit qui doit tenir les deux saisons
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Notre climat met une toiture de véranda à l&apos;épreuve toute l&apos;année : des étés chauds et très
                ensoleillés, des hivers doux mais humides, de longues pluies venues de l&apos;océan et des orages
                parfois chargés de grêle. Un toit choisi seulement pour l&apos;hiver, ou seulement pour la lumière, finit
                par décevoir à la saison suivante.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Deux points locaux méritent l&apos;attention. Sur les maisons en pierre du Libournais, le mur est
                rarement plan : le raccord de façade demande un vrai travail d&apos;ajustement. Et autour de
                Saint-Émilion comme dans les centres anciens, les secteurs protégés sont fréquents, si bien que la
                couleur et l&apos;aspect du toit peuvent être encadrés.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Pour préparer une visite, réunissez quelques photos de la toiture vue de l&apos;intérieur, du raccord au
                mur et du chéneau, ainsi que la facture d&apos;origine si vous l&apos;avez : le nom de la gamme fait
                gagner beaucoup de temps. Vous pouvez ensuite{' '}
                <a href="/contact" className={lienInterne}>nous décrire votre véranda</a>, découvrir{' '}
                <a href="/verandas" className={lienInterne}>nos vérandas aluminium</a> et notre approche de{' '}
                <a href="/amenagement-exterieur" className={lienInterne}>l&apos;aménagement extérieur en Gironde</a>, ou
                parcourir <a href="/realisations" className={lienInterne}>nos réalisations</a>.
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
              Changer la toiture d&apos;une véranda : vos questions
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
              Un toit neuf, seulement si le reste le mérite
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Changer la toiture d&apos;une véranda est une bonne rénovation quand la structure, les profilés et le
              raccord à la façade passent l&apos;examen. Quand ils ne le passent pas, nous préférons vous le dire avant
              la commande. L&apos;Esprit Bois, entreprise qualifiée Qualibat, étudie votre véranda sur place, à Libourne
              et dans toute la Gironde.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/amenagement-exterieur"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Faire examiner ma toiture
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
