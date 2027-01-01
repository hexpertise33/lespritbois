import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/blog/extension-bois-zone-inondable-libourne/crue-plaine-couverture.webp';

const URL_PPRI =
  'https://www.libourne.fr/fileadmin/medias/Arborescence/Utile/urbanisme/Reglementation/PPRI/reglement_PPRI.pdf';
const URL_AQC =
  'https://qualiteconstruction.com/wp-content/uploads/2024/05/Plaquette-Constructions-Zones-Inondables-Conception-Adaptation-AQC.pdf';
const URL_ETAT_RISQUES = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12239';
const URL_GEORISQUES = 'https://www.georisques.gouv.fr/';

export const metadata: Metadata = buildMetadata({
  title: 'Extension bois en zone inondable à Libourne : les règles',
  description:
    "Extension en zone inondable à Libourne, en Gironde : zone rouge ou bleue du PPRI, cote de référence du plancher et ossature bois posée hors d'eau.",
  keywords:
    'extension zone inondable Libourne, PPRI Libourne extension, zone rouge zone bleue PPRI, cote de référence plancher, ossature bois zone inondable, agrandir maison inondable Gironde, extension ossature bois Libourne',
  path: '/blog/extension-bois-zone-inondable-libourne',
  ogImage: COVER,
  ogTitle:
    'Agrandir sa maison en zone inondable à Libourne : ce que le PPRI permet, et comment construire en bois',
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
    q: 'Peut-on agrandir sa maison en zone inondable à Libourne ?',
    r: "Souvent, oui, selon la zone du PPRI. En zone bleue, le règlement admet l'extension à condition que les niveaux de plancher situés sous la cote de référence n'aient pas une vocation de logement. En zone rouge, il n'autorise qu'une extension limitée, une seule fois. Le PLUi s'applique en plus, et la décision revient à l'administration.",
  },
  {
    q: "Quelle surface d'extension est possible en zone rouge du PPRI ?",
    r: "Le règlement du PPRI du secteur du Libournais fixe un maximum de 10 m² là où la hauteur d'eau dépasse 1 m en crue de référence, et de 20 m² d'emprise au sol là où elle est inférieure ou égale à 1 m. Cette mesure ne s'applique qu'une fois : vérifiez en mairie qu'un ancien propriétaire ne l'a pas déjà utilisée.",
  },
  {
    q: 'Comment connaître la cote de référence de mon terrain ?',
    r: "Elle se cherche dans le dossier du PPRI, ou se demande par écrit à la mairie ou à la DDTM. Il faut ensuite la comparer à l'altitude réelle de votre terrain et de votre plancher : c'est le rôle d'un plan coté en NGF, établi par un géomètre. Une estimation à l'œil ou sur une carte en ligne ne suffit pas pour fixer un niveau de plancher.",
  },
  {
    q: "L'ossature bois est-elle adaptée à une zone inondable ?",
    r: "Oui, à condition de rester au-dessus de l'eau. Sa légèreté et son plancher porté facilitent un niveau surélevé. En revanche, si l'eau l'atteint, les panneaux peuvent se dégrader, l'ossature se déformer et l'isolant se gorger d'eau. Nous la réservons donc aux niveaux hors d'atteinte de la crue de référence, sur un soubassement maçonné ou en béton.",
  },
  {
    q: 'Un carport, un abri de jardin ou une terrasse sont-ils autorisés par le PPRI ?',
    r: "Le règlement du PPRI du secteur du Libournais ne les cite pas nommément. En zone rouge, le principe est défavorable : les constructions nouvelles y sont interdites, sauf exceptions listées. Nous ne tranchons pas pour autant : décrivez l'ouvrage, son emprise et son niveau à la mairie ou à la DDTM, et demandez une réponse écrite. Deux règles sont en revanche explicites en zones rouge et bleue : pas de clôture pleine, et pas de dépôt de matériaux susceptibles de flotter sous la cote de référence.",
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
        name: 'Extension bois en zone inondable à Libourne',
        item: 'https://lesprit-bois.fr/blog/extension-bois-zone-inondable-libourne',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      'Agrandir sa maison en zone inondable à Libourne : ce que le PPRI permet, et comment construire en bois',
    description:
      "Zone rouge, zone bleue, cote de référence : ce que le règlement du PPRI du secteur du Libournais admet pour une extension, et comment dessiner une ossature bois qui reste au-dessus de l'eau, à Libourne et en Gironde.",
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
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/extension-bois-zone-inondable-libourne',
    },
    about: [
      { '@type': 'Thing', name: 'PPRI du secteur du Libournais' },
      { '@type': 'Thing', name: 'extension ossature bois' },
      { '@type': 'Thing', name: 'construction en zone inondable' },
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

const recapitulatif = [
  [
    'Rouge',
    'Secteurs inondables non urbanisés, quelle que soit la hauteur d’eau ; parties urbanisées et centre bourg historique au-delà d’un mètre d’eau',
    'Une seule fois : 10 m² maximum si l’eau dépasse 1 m en crue de référence, 20 m² d’emprise au sol maximum si elle est inférieure ou égale à 1 m',
    'Exhaussements de sol (sauf exceptions), ouvrages qui ralentissent l’écoulement, clôtures pleines, dépôts pouvant flotter sous la cote, même temporaires',
  ],
  [
    'Bleue',
    'Centre bourg historique et parties urbanisées sous moins d’un mètre d’eau',
    'Admise si les niveaux de plancher situés sous la cote de référence n’ont pas une vocation de logement',
    'Tout espace sous le terrain naturel, clôtures pleines, dépôts pouvant flotter sous la cote, même temporaires',
  ],
  [
    'Blanche',
    'Aucun risque connu à ce jour',
    'Le PLUi s’applique comme ailleurs. Attention à la variante hachurée de rouge, inconstructible tant que ses conditions ne sont pas remplies',
    'À vérifier dans le règlement et au PLUi',
  ],
];

export default function ArticleExtensionBoisZoneInondableLibournePage() {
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
              alt="Vue aérienne d'une plaine agricole inondée, haies et arbres entourés d'eau entre des prairies"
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
              <span className="text-secondary-fixed">Extension en zone inondable</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Ossature bois
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Agrandir sa maison en zone inondable à Libourne : ce que le PPRI permet, et comment construire en bois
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
              <span>28 décembre 2026</span>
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
                Oui, c&apos;est souvent possible, mais deux choses décident avant le dessin : la couleur de la zone et la
                cote de référence. En zone bleue, l&apos;extension est admise si aucun plancher situé sous la cote
                n&apos;a vocation de logement. En zone rouge, une seule extension limitée est autorisée, de 10 m² ou
                20 m² au plus selon la hauteur d&apos;eau. L&apos;ossature bois convient, à condition d&apos;être posée
                au-dessus de l&apos;eau, pas dedans.
              </strong>{' '}
              Nous citons ici le règlement du plan de prévention du risque inondation (PPRI) des communes du secteur du
              Libournais. Il ne vaut que pour son périmètre : d&apos;autres communes de Gironde ont leur propre PPRI,
              avec leurs propres règles. Cet article croise ces textes publics et notre métier de constructeur bois.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Zone et cote */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Lire sa zone et sa cote : trois documents avant le premier croquis
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Libourne est au confluent de l&apos;Isle et de la Dordogne. L&apos;État y étudie deux aléas : les
                débordements de la Dordogne et les submersions marines. Le PPRI cité ici a été approuvé le 16 juin
                2003, selon le Géoportail de l&apos;urbanisme. C&apos;est une servitude d&apos;utilité publique, annexée
                aux documents d&apos;urbanisme :{' '}
                <strong className="text-primary font-semibold">
                  elle s&apos;ajoute au PLUi, elle ne le remplace pas
                </strong>. Un projet conforme à l&apos;un peut donc être refusé au titre de l&apos;autre.
              </p>
              <ul className="space-y-3 mb-5">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                  <span className="text-body-md text-on-surface-variant">
                    <strong className="text-primary font-semibold">Le plan de zonage du PPRI</strong> : il donne la
                    couleur de votre parcelle. Une même parcelle peut être coupée par une limite : regardez
                    l&apos;emplacement exact de l&apos;extension, pas seulement celui de la maison.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                  <span className="text-body-md text-on-surface-variant">
                    <strong className="text-primary font-semibold">Le règlement du PPRI</strong> :{' '}
                    <a href={URL_PPRI} className={lienInterne} target="_blank" rel="noopener noreferrer">
                      le texte mis en ligne par la Ville de Libourne
                    </a>{' '}
                    dit ce que chaque couleur permet.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary-dark text-[22px] mt-0.5" aria-hidden="true">check_circle</span>
                  <span className="text-body-md text-on-surface-variant">
                    <strong className="text-primary font-semibold">L&apos;état des risques</strong> :{' '}
                    <a href={URL_ETAT_RISQUES} className={lienInterne} target="_blank" rel="noopener noreferrer">
                      ce document
                    </a>{' '}
                    contient l&apos;extrait du zonage et du règlement concernant le bien. Si vous venez d&apos;acheter,
                    vous l&apos;avez sans doute déjà ; il doit dater de moins de 6 mois, donc refaites-le s&apos;il a
                    vieilli. Le site{' '}
                    <a href={URL_GEORISQUES} className={lienInterne} target="_blank" rel="noopener noreferrer">
                      Géorisques
                    </a>{' '}
                    permet une première recherche à l&apos;adresse.
                  </span>
                </li>
              </ul>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Reste la cote de référence, c&apos;est-à-dire l&apos;altitude à laquelle le règlement compare vos
                planchers. Ce n&apos;est pas une hauteur au-dessus de votre pelouse : sur un terrain en pente, la même
                cote peut frôler l&apos;herbe d&apos;un côté et monter haut de l&apos;autre. Un PPRI est aussi
                révisable. Demandez donc à la mairie ou à la DDTM, la direction départementale des territoires et de la
                mer, la version en vigueur et la cote applicable à votre parcelle.
              </p>
            </section>

            {/* 2. Tableau */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Zone rouge, bleue ou blanche : ce que le PPRI du Libournais admet
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Le règlement définit la zone rouge comme une « zone dont le principe est l&apos;inconstructibilité ».
                Pour la bleue, le ton change :{' '}
                <strong className="text-primary font-semibold">
                  « Le développement n&apos;est pas interdit, il est seulement réglementé. »
                </strong>{' '}
                Voici ce que cela donne pour une extension :
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Zone</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Secteurs visés</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Extension</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Interdits à connaître</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recapitulatif.map((ligne, i) => (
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
              <p className="mt-3 text-center font-label-md text-label-md text-on-surface-variant">
                Synthèse du règlement du PPRI des communes du secteur du Libournais. Le texte complet et la version en
                vigueur priment.
              </p>
            </section>

            {/* 3. Zone rouge */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                En zone rouge : 10 ou 20 m², une seule fois, à ne pas gâcher
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;article 2.2.2.1 du règlement permet d&apos;abord d&apos;aménager le volume existant, sans créer de
                nouveau logement ni augmenter la capacité d&apos;accueil. Pour le reste, il est net : « Seule, une
                extension limitée est autorisée, cette mesure ne s&apos;appliquant qu&apos;une fois ». Le maximum est de{' '}
                <strong className="text-primary font-semibold">
                  10 m² là où la hauteur d&apos;eau dépasse 1 m en crue de référence, et de 20 m² d&apos;emprise au sol
                  là où elle est inférieure ou égale à 1 m
                </strong>.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une petite surface qui ne se redemande pas mérite plus de réflexion qu&apos;une grande. Avant de la
                consommer :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Vérifiez qu’elle est encore disponible', 'un ancien propriétaire a pu l’utiliser. La mairie peut vous aider à retrouver les autorisations passées.'],
                  ['Repensez d’abord l’existant', 'déplacer une cloison ou un escalier libère parfois la pièce qui manque. L’extension sert alors à ce que la maison ne peut pas offrir.'],
                  ['Donnez-lui un seul usage', 'agrandir un séjour ou une cuisine se défend mieux, sur si peu de place, que de vouloir y loger deux fonctions.'],
                  ['Faites confirmer le niveau du plancher', 'demandez par écrit ce que l’administration attend pour votre cas, même pour quelques mètres carrés.'],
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
                Et monter d&apos;un étage ? L&apos;idée vient vite, puisqu&apos;elle éloigne de l&apos;eau. Le règlement
                ne cite pas la surélévation : nous ne pouvons donc vous dire ni qu&apos;elle échappe à la limite, ni
                qu&apos;elle y entre. Posez la question à la mairie ou à la DDTM avant toute étude. Le volet technique,
                lui, est traité dans{' '}
                <a href="/blog/surelevation-ossature-bois-maison" className={lienInterne}>
                  notre guide de la surélévation en ossature bois
                </a>.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Il faut aussi savoir renoncer. Là où le courant est fort ou la submersion rapide, l&apos;Agence Qualité
                Construction (AQC) juge préférable d&apos;abandonner le projet. Nous partageons cet avis.
              </p>
            </section>

            <Figure
              src="/images/realisations/studio-jardin-ossature-bois-saint-martin-du-bois-5.webp"
              w={982}
              h={736}
              alt="Bâtiment de jardin en ossature bois en cours de montage sur un soubassement béton à Saint-Martin-du-Bois, en Gironde"
              caption="À Saint-Martin-du-Bois, sur un bâtiment de jardin : l'ossature commence au-dessus du soubassement béton. La photo illustre ce principe, pas un projet en zone inondable."
            />

            {/* 4. Zone bleue */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                En zone bleue : le niveau du plancher commande tout le dessin
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                À l&apos;article 2.3.2.1, une construction nouvelle est admise « à condition que le niveau du plancher
                soit situé au-dessus de la cote de référence ». Pour une extension, la formule est différente : « à
                condition que les niveaux de plancher situés sous la cote de référence n&apos;aient pas une vocation de
                logement ». Pour une chambre, un séjour ou une cuisine, la conclusion pratique est la même :{' '}
                <strong className="text-primary font-semibold">le plancher passe au-dessus de la cote</strong>.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Or votre maison, elle, est peut-être plus bas. C&apos;est là que le projet se joue :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le passage intérieur', 'il faut des marches entre l’ancien plancher et le nouveau. Elles prennent de la place dans la pièce existante : on les dessine dès l’esquisse.'],
                  ['L’accessibilité', 'une chambre de plain-pied pour un parent âgé perd son intérêt derrière des marches. Si une rampe est nécessaire, on vérifie tôt qu’elle a la longueur pour exister.'],
                  ['La hauteur disponible', 'relever le plancher mange la hauteur sous l’égout du toit existant. Soit le plafond baisse, soit l’extension prend sa propre toiture, plus haute.'],
                  ['Le seuil côté jardin', 'la baie s’ouvre au-dessus de l’herbe. Il faut un palier et des marches, donc un ouvrage extérieur à concevoir en même temps.'],
                  ['Le raccord', 'la jonction entre deux niveaux doit rester étanche à la pluie et ne pas créer de recoin où l’eau stagne contre l’ossature.'],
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
                Un plancher relevé pousse aussi le toit vers le haut, alors que le document d&apos;urbanisme limite les
                hauteurs. Les deux textes se lisent ensemble : voyez{' '}
                <a href="/blog/plui-libournais-extension-bois" className={lienInterne}>
                  ce que le PLUi du Libournais change à une extension bois
                </a>. Quant à un niveau bas déclaré sans vocation de logement, ne comptez pas l&apos;aménager plus tard en
                chambre : c&apos;est précisément ce que la règle écarte.
              </p>
            </section>

            {/* 5. L'ossature bois, franchement */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                L&apos;ossature bois en zone inondable, franchement
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Nous construisons en bois, et nous ne dirons pas que le bois résout tout. Son avantage tient au poids et
                au plancher. Une ossature est légère, et son plancher bois peut être porté au-dessus du sol, sur plots,
                sur longrines ou{' '}
                <a href="/blog/plancher-bois-ou-dalle-extension-ossature-bois" className={lienInterne}>
                  au-dessus d&apos;un vide sanitaire
                </a>. Se placer plus haut fait donc partie de sa logique
                constructive. Cette légèreté a une contrepartie : l&apos;ancrage aux fondations se calcule, il ne
                s&apos;improvise pas.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sa faiblesse apparaît si l&apos;eau l&apos;atteint. L&apos;ossature peut se déformer, les
                panneaux se dégrader, et une laine minérale se gorge d&apos;eau. La lisse basse, cette pièce horizontale qui reçoit les
                montants, est la première exposée. Une paroi mouillée de l&apos;intérieur sèche mal, et il faut
                l&apos;ouvrir pour savoir dans quel état elle est.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Aucune étiquette ne lève ce doute.{' '}
                <a href={URL_AQC} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  La plaquette de l&apos;AQC
                </a>, datée de mars 2024, le rappelle : « il n&apos;existe pas de classement normalisé des matériaux testés
                face à une inondation ». Méfiez-vous donc d&apos;un panneau ou d&apos;un isolant vendu comme « spécial
                inondation » sans autre précision. Le même document distingue trois stratégies :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Éviter', 'placer le premier niveau habitable au-dessus de l’eau. C’est la voie à privilégier dans tous les cas, avec une « réduction très forte des dommages ». Elle entraîne un surcoût si elle n’est pas prévue dès la conception.'],
                  ['Résister', 'empêcher l’eau d’entrer, avec des batardeaux par exemple. Cela suppose moins de 1 m d’eau, une submersion de moins de 48 h, une crue prévisible plusieurs heures avant et des occupants présents.'],
                  ['Céder', 'laisser entrer l’eau, au-delà de 1 m ou de 48 h, avec des matériaux peu sensibles ou remplaçables. Les dommages peuvent rester importants.'],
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
                Notre position en découle :{' '}
                <strong className="text-primary font-semibold">
                  pour une extension en ossature bois, nous ne retenons que la première
                </strong>. Dessous, un soubassement maçonné ou en béton. Dessus, le bois, avec une marge par rapport à la
                cote. Si une partie doit rester sous le niveau d&apos;eau, elle ne se construit pas en ossature isolée ;
                le règlement du PPRI recommande, sous la cote, une isolation et des revêtements insensibles à l&apos;eau. Au-dessus, le choix redevient
                classique, comme l&apos;explique{' '}
                <a href="/blog/isolation-ossature-bois-entre-montants" className={lienInterne}>
                  notre article sur l&apos;isolation entre montants
                </a>.
              </p>
            </section>

            <Figure
              src="/images/terrasse-bois-plots-gironde-2.webp"
              w={1200}
              h={900}
              alt="Terrasse en bois portée au-dessus du sable par des appuis métalliques, avec un espace libre dessous, en Gironde"
              caption="Une de nos terrasses, portée par des appuis ponctuels : le bois ne touche pas le sol. La photo illustre ce principe, pas un plancher d'extension ni un projet en zone inondable."
            />

            {/* 6. Ce qu'on dessine */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que l&apos;on dessine sous le plancher et dans les murs
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La partie qui compte le plus est celle que l&apos;on ne photographie jamais. Voici les points à faire
                figurer sur les plans, d&apos;après le règlement du PPRI et la plaquette de l&apos;AQC :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Un vide sanitaire qui se vide', 'il faut prévoir sa vidange et sa ventilation. En zone bleue, tout espace sous le terrain naturel est interdit : faites valider que le fond du vide n’est pas creusé plus bas que le terrain.'],
                  ['Des pilotis qui restent ouverts', 'l’AQC alerte sur la tentation de les fermer plus tard pour gagner une pièce. L’espace libre sous la maison n’est pas un futur cellier.'],
                  ['Pas de remblai pour gagner de la hauteur', 'les exhaussements de sol sont interdits en zone rouge, sauf exceptions, et l’AQC écarte les remblais continus : l’eau que vous repoussez va chez le voisin.'],
                  ['Des réseaux hauts', 'en zones rouge et bleue, l’eau, le gaz et l’électricité intérieurs sont placés au-dessus de la cote ou dotés d’une mise hors service automatique. Chaudières et citernes sont protégées.'],
                  ['Des équipements encore plus hauts', 'pour une habitation, le règlement recommande compteurs et chauffage à la cote de référence plus 50 cm.'],
                  ['Des clapets anti-retour', 'l’eau peut aussi remonter par les évacuations, sans passer par la porte.'],
                  ['Une issue vers le haut', 'le règlement recommande un accès au niveau supérieur ou à la toiture pour l’évacuation.'],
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
                Restent les fondations. L&apos;eau en mouvement peut creuser le sol à leur pied : c&apos;est
                l&apos;affouillement, et une étude de sol doit en tenir compte. Dans le Libournais, l&apos;argile peut
                s&apos;y ajouter, un sujet détaillé dans{' '}
                <a href="/blog/sol-argileux-gironde-etude-de-sol-extension" className={lienInterne}>
                  notre article sur les sols argileux et l&apos;étude de sol
                </a>. L&apos;étude de sol, le levé altimétrique et l&apos;étude hydraulique ne sont pas notre métier :
                ils reviennent à des bureaux d&apos;études et à un géomètre, et nous dessinons à partir de leurs
                conclusions.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Le chantier compte aussi. Le règlement demande d&apos;intégrer le risque inondation à la prévention de
                chantier. Pour nous, la conséquence est directe : du bois de charpente flotte. On ne stocke donc pas une
                ossature au point bas du terrain, et on cale la livraison sur le levage.
              </p>
            </section>

            {/* 7. Dehors */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Et dehors : clôture, terrasse, abri, bois stocké
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Pour la clôture, le règlement ne laisse pas de doute en zones rouge et bleue :{' '}
                <strong className="text-primary font-semibold">
                  « Toute réalisation de clôture pleine est interdite »
                </strong>. L&apos;eau doit passer. Un panneau occultant jointif ou un mur plein sont donc exclus. Une
                clôture bois ajourée, avec de vrais vides entre les lames, va dans le bon sens, à faire valider avec son
                dessin. Notre{' '}
                <a href="/blog/cloture-brise-vue-bois-guide" className={lienInterne}>
                  guide des clôtures et brise-vue en bois
                </a>{' '}
                présente les types de pose.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Pour l&apos;abri de jardin, le carport et la terrasse, le règlement ne les cite pas nommément. En
                zone rouge, partez d&apos;un principe défavorable : les constructions nouvelles et les obstacles à
                l&apos;écoulement y sont interdits, sauf exceptions listées. Pour le reste, nous ne tranchons pas à sa place. Décrivez l&apos;ouvrage à la mairie ou à la DDTM, avec son emprise, son niveau
                et ce qu&apos;il laisse passer, puis attendez une réponse écrite. Un abri fermé ou une terrasse posée bas
                peuvent soulever des questions d&apos;écoulement et de flottaison que personne ne doit deviner.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Dernier point, souvent oublié : les dépôts de matériaux susceptibles de flotter sont interdits sous la
                cote de référence, en zone rouge comme en zone bleue, même de façon temporaire. Un tas de
                bûches ou une pile de planches flottent, et l&apos;eau les emporte contre la première clôture venue. Rangez-les au-dessus de la cote.
              </p>
            </section>

            <Figure
              src="/images/blog/extension-bois-zone-inondable-libourne/cloture-bois-ajouree.webp"
              w={1200}
              h={800}
              alt="Clôture ajourée en piquets de bois patinés au bord d'une pelouse, avec des vides réguliers entre les piquets"
              caption="Des vides francs entre les piquets : la clôture marque la limite sans faire barrage. Le modèle exact reste à valider avec la mairie."
            />

            {/* 8. Dossier */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Déposer un dossier qui tient à Libourne
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Un bon dossier répond à la question de l&apos;instructeur avant qu&apos;il la pose : où est l&apos;eau,
                où est le plancher ? Nous conseillons cet ordre :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Demander la règle par écrit', 'à la mairie ou à la DDTM : version du PPRI en vigueur, zone à l’emplacement de l’extension, cote applicable, et tout point que le texte ne cite pas.'],
                  ['Faire coter le terrain', 'un géomètre établit un plan en altitude NGF, avec le terrain naturel, le plancher existant et les seuils.'],
                  ['Dessiner une coupe', 'une seule coupe où figurent la cote de référence, l’ancien plancher et le nouveau en dit plus qu’une page d’explications.'],
                  ['Lancer les études utiles', 'étude de sol, et étude hydraulique si l’administration la demande, avant de figer les fondations.'],
                  ['Déposer, puis seulement commander', 'la fabrication attend l’autorisation. Un niveau de plancher à revoir change toute l’ossature.'],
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
                La formalité elle-même,{' '}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F17578"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  déclaration préalable
                </a>{' '}
                ou{' '}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1986"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  permis de construire
                </a>, se vérifie sur les fiches officielles et avec le service urbanisme.
              </p>
              <div className="my-14">
                <Figure
                  src="/images/blog/extension-bois-zone-inondable-libourne/prairie-inondee.webp"
                  w={1200}
                  h={800}
                  alt="Prairie inondée avec des bandes d'herbe émergées, une clôture de piquets et quatre arbres nus reflétés dans l'eau"
                  caption="Prairie inondée à Nimègue, aux Pays-Bas. En plaine, une faible différence d'altitude suffit à séparer le sec du mouillé : c'est pourquoi le niveau se mesure, il ne s'estime pas."
                />
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                De notre côté,{' '}
                <a href="/constructeur-ossature-bois-gironde" className={lienInterne}>
                  constructeur ossature bois en Gironde
                </a>, nous dessinons l&apos;extension à partir du plan coté et des réponses reçues. Nous ne promettons
                pas une autorisation : la décision appartient à l&apos;administration. Notre offre s&apos;arrête hors
                d&apos;eau hors d&apos;air, un terme de chantier qui signifie protégé de la pluie et du vent, pas à
                l&apos;abri d&apos;une crue. Nos{' '}
                <a href="/constructions-bois" className={lienInterne}>constructions bois</a> et{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations</a> montrent les volumes que nous
                posons.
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
              Extension en zone inondable à Libourne : vos questions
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
              La cote d&apos;abord, le bois au-dessus
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Une couleur sur un plan, une altitude, un plancher au bon niveau : le projet tient ou tombe sur ces trois
              points. L&apos;Esprit Bois, entreprise qualifiée Qualibat installée aux Billaux, étudie votre extension en
              ossature bois à Libourne et dans toute la Gironde, règlement et plan coté en main, et vous dit franchement
              quand il vaut mieux renoncer.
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
