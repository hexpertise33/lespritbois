import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import DevisForm from '@/components/DevisForm';
import DevisStickyBar from '@/components/DevisStickyBar';
import DevisDesktopPopup from '@/components/DevisDesktopPopup';
import { CONTACT, ENTREPRISE_REF, SITE } from '@/lib/data/navigation';

/** Page créée le 24/12/2026 sur les données Search Console (90 j).
 *
 *  L'étanchéité et la toiture étaient citées dans sept pages, toujours comme
 *  technique au service d'autre chose : un garage, une véranda, une extension.
 *  Jamais comme savoir-faire en propre, alors que la demande est mesurée :
 *  « toit plat ossature bois » 87 impressions, « devis charpente bois bassin
 *  arcachon » 58, « toit en pente ou à pignon » 45, « ossature bois toit plat »
 *  21, plus une quinzaine de variantes (monopente, raccord de toiture, deux
 *  pans) qui portent la grappe autour de 500. Zéro clic.
 *
 *  Tout le contenu vient de ce que l'entreprise a réellement fait ou dit :
 *  le chantier du Pyla (lib/data/chantiers.ts, id pyla-sur-mer) pour
 *  l'étanchéité d'un toit-terrasse, le catalogue d'offres de l'accueil pour
 *  les types de couverture, et l'article toiture-extension-ossature-bois pour
 *  le choix entre plat et pente. La reprise d'étanchéité sur un toit-terrasse
 *  existant est confirmée par David le 24/12/2026.
 *
 *  Ne rien promettre ici qui n'y figure pas : ni délai, ni prix au mètre
 *  carré, ni garantie au-delà de la décennale déjà souscrite. */
const COVER = '/images/realisations/surelevation-ossature-bois-pyla-la-teste-1.webp';

/* Étiquettes d'attribution : sans elles, un lead de cette page arriverait
   indistinct de ceux des pages de construction. */
const PROJET = 'Toiture et étanchéité';
const PAGE_LABEL = '/toiture-etancheite';

export const metadata: Metadata = buildMetadata({
  title: 'Toiture et étanchéité en Gironde : toit plat et toit-terrasse',
  description:
    "Toit plat, monopente ou deux pans, bac acier ou tuile, et l'étanchéité des toits-terrasses, en neuf comme en rénovation, à Libourne et en Gironde.",
  keywords:
    "toiture ossature bois, toit plat ossature bois, étanchéité toit-terrasse Gironde, rénovation toit-terrasse, charpente bois Gironde, toiture monopente, raccord toiture extension, couverture bac acier, dalles sur plots, charpentier couvreur Libourne",
  path: '/toiture-etancheite',
  ogImage: COVER,
  ogTitle: 'Toiture et étanchéité en Gironde, du neuf à la rénovation',
  ville: 'Libourne',
});

/* Les formes de toit que l'entreprise pose réellement. Reprises du catalogue
   d'offres de l'accueil : « Tous types de toit : toit plat et étanchéité, bac
   acier, plaque sous tuile, tuile. » */
const TOITURES = [
  {
    icone: 'horizontal_split',
    titre: 'Toit plat et toit-terrasse',
    texte:
      "La forme qui demande le plus de soin, parce que l'eau n'en part pas toute seule. La pente reste faible mais elle existe, et c'est l'étanchéité qui tient l'ouvrage, pas la couverture.",
  },
  {
    icone: 'roofing',
    titre: 'Monopente et deux pans',
    texte:
      "Une seule pente pour s'adosser à l'existant sans masquer une fenêtre d'étage, deux pans quand l'extension doit répondre à la maison. Le choix se fait sur place, pas sur plan.",
  },
  {
    icone: 'layers',
    titre: 'Bac acier, plaque sous tuile, tuile',
    texte:
      "Du bac acier nervuré à la tuile de terre cuite posée sur plaque, la couverture suit ce que le bâti voisin impose, et parfois ce que le règlement d'urbanisme exige.",
  },
  {
    icone: 'water_drop',
    titre: 'Étanchéité et évacuations',
    texte:
      "Membrane, relevés, couvertines, descentes : la partie qu'on ne voit plus une fois le chantier fini, et la seule qui décide si le plafond du dessous restera sec.",
  },
];

/* Détail technique repris mot pour mot de notre chantier du Pyla : c'est la
   référence réelle de la page, pas un exemple générique. */
const ETANCHEITE = [
  "L'étanchéité passe avant tout le reste, parce qu'une terrasse qui couvre une pièce est d'abord une toiture.",
  "Elle est relevée en pied de mur et sous les couvertines des acrotères : c'est là que l'eau s'infiltre quand elle s'infiltre.",
  "Les dalles reposent ensuite sur des plots : l'eau s'écoule librement dessous jusqu'aux évacuations, et une dalle se soulève sans toucher à la membrane.",
];

const RENOVATION = [
  "Reprendre l'étanchéité d'un toit-terrasse déjà construit, quand la membrane a fait son temps ou qu'une infiltration est apparue.",
  "Refaire les relevés et les couvertines d'acrotère, qui sont presque toujours en cause avant la partie courante.",
  "Déposer un platelage ou des dalles, traiter le support, puis remettre en œuvre : c'est l'occasion de passer aux plots si ce n'était pas le cas.",
];

const FAQ = [
  {
    q: "Reprenez-vous l'étanchéité d'un toit-terrasse déjà construit ?",
    r: "Oui. Nous intervenons en rénovation sur des toits-terrasses existants, pas seulement sur les ouvrages que nous construisons. Le travail commence par identifier d'où vient l'eau : dans notre expérience, les relevés en pied de mur et les couvertines d'acrotère sont en cause bien plus souvent que la partie courante de la membrane. Nous venons relever sur place avant de chiffrer quoi que ce soit.",
  },
  {
    q: 'Toit plat ou toit en pente pour une extension ?',
    r: "Cela dépend de la hauteur disponible sous les fenêtres de l'étage, de la façon dont l'extension se raccorde à la toiture existante, et de ce que le règlement d'urbanisme autorise dans votre commune. Le toit plat libère de la hauteur et se raccorde discrètement ; la pente évacue l'eau d'elle-même et s'accorde souvent mieux au bâti girondin. Notre guide compare les deux cas de figure en détail.",
  },
  {
    q: "L'étanchéité relève-t-elle de la garantie décennale ?",
    r: "L'étanchéité touche à ce qui rend l'ouvrage imperméable : c'est le cœur de ce que couvre la garantie décennale, contrairement à un moteur ou à un capteur qui se démontent sans abîmer le bâti. Nos ouvrages sont couverts dix ans par notre garantie décennale, assurée par la SMABTP. Notre guide sur les garanties détaille ce qui relève de quoi.",
  },
  {
    q: "Intervenez-vous sur le Bassin d'Arcachon ?",
    r: "Oui, et c'est précisément là que se trouve notre chantier d'étanchéité le plus parlant : au Pyla-sur-Mer, sur la commune de La Teste-de-Buch, nous avons ajouté un étage en ossature bois à une maison, refait l'étanchéité de la toiture-terrasse qui entoure le nouvel étage, puis couvert cette terrasse de dalles sur plots. Nous y travaillons déjà, et nous y ouvrons une agence.",
  },
  {
    q: 'Quelles couvertures posez-vous sur une toiture en pente ?',
    r: "Bac acier nervuré, plaque support sous tuile, ou tuile de terre cuite directement. Le choix dépend de la pente, du bâti voisin et de ce qu'impose le règlement d'urbanisme local. Nous livrons nos constructions hors d'eau hors d'air : la couverture et l'étanchéité font partie du lot, le second œuvre revient aux artisans de votre choix.",
  },
];

const jsonld = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Constructions bois', item: `${SITE.url}/constructions-bois` },
      { '@type': 'ListItem', position: 3, name: 'Toiture et étanchéité', item: `${SITE.url}/toiture-etancheite` },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Toiture, couverture et étanchéité',
    serviceType: 'Toiture et étanchéité',
    url: `${SITE.url}/toiture-etancheite`,
    provider: ENTREPRISE_REF,
    areaServed: [
      { '@type': 'City', name: 'Libourne' },
      { '@type': 'City', name: 'Bordeaux' },
      { '@type': 'City', name: 'La Teste-de-Buch' },
      { '@type': 'AdministrativeArea', name: 'Gironde' },
    ],
    description:
      "Toitures en ossature bois, toit plat, monopente ou deux pans, couverture bac acier, plaque sous tuile ou tuile, et étanchéité des toits-terrasses, en construction neuve comme en rénovation.",
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r },
    })),
  },
];

const lienInterne =
  'text-secondary-dark underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors';

export default function ToitureEtancheitePage() {
  return (
    <>
      <JsonLd data={jsonld} />
      <SiteNav page="constructions-bois" ancreDevis="#devis-bas" />
      <main id="contenu">
        <header data-devis-hero className="relative pt-40 pb-20 md:pt-48 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              width="1600"
              height="1200"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              src={COVER}
              alt="Surélévation en ossature bois à bardage vertical blanc, entourée d'une toiture-terrasse en dalles sur plots, sous les pins du Pyla-sur-Mer à La Teste-de-Buch"
            />
            <div className="absolute inset-0 hero-interne"></div>
          </div>
          <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-16">
            <p className="font-label-md text-label-md text-white/60 mb-6">
              <a href="/" className="hover:text-secondary-fixed transition-colors">
                Accueil
              </a>
              <span className="mx-2 text-secondary" aria-hidden="true">
                /
              </span>
              <a href="/constructions-bois" className="hover:text-secondary-fixed transition-colors">
                Constructions bois
              </a>
              <span className="mx-2 text-secondary" aria-hidden="true">
                /
              </span>
              <span className="text-secondary-fixed">Toiture &amp; étanchéité</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Charpente, couverture &amp; étanchéité
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Toiture et étanchéité en Gironde
            </h1>
            <p className="font-body-lg text-body-lg text-white/85 max-w-2xl mb-8">
              Toit plat, monopente ou deux pans, bac acier ou tuile, et l&apos;étanchéité des toits-terrasses.
              Sur nos constructions neuves comme en reprise d&apos;un ouvrage existant, à Libourne et dans
              toute la Gironde.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#devis-bas"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95 shimmer-effect text-center"
              >
                Décrire mon projet
              </a>
              <a
                href={CONTACT.telHref}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-white/20 transition-all text-center"
              >
                {CONTACT.telAffiche}
              </a>
            </div>
          </div>
        </header>

        <section className="py-20 md:py-28 bg-surface" id="toitures">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display-md text-display-md-mobile md:text-display-md text-on-surface mb-6">
                Les toitures que nous posons
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Une toiture se décide sur place : la hauteur disponible sous les fenêtres de l&apos;étage, la
                façon dont l&apos;ouvrage se raccorde à l&apos;existant, et ce que le règlement
                d&apos;urbanisme de votre commune autorise. Voici les formes que nous construisons.
              </p>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TOITURES.map((t) => (
                <li key={t.titre} className="bg-surface-container-low rounded-2xl p-8 border border-surface-variant">
                  <span className="material-symbols-outlined text-secondary-dark text-4xl mb-4" aria-hidden="true">
                    {t.icone}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-3">{t.titre}</h3>
                  <p className="text-on-surface-variant text-body-md">{t.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-surface-container" id="toit-terrasse">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <div className="max-w-3xl">
              <h2 className="font-display-md text-display-md-mobile md:text-display-md text-on-surface mb-8">
                Un toit-terrasse est une toiture avant d&apos;être une terrasse
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                C&apos;est la phrase qui résume le sujet, et c&apos;est ce que nous avons appliqué au
                Pyla-sur-Mer, sur un étage ajouté à une maison du Bassin : la terrasse qui court autour du
                nouvel étage sert de toiture au niveau inférieur.
              </p>
              <ul className="space-y-4 mb-8">
                {ETANCHEITE.map((e) => (
                  <li key={e} className="flex gap-4">
                    <span className="material-symbols-outlined text-secondary-dark shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body-md text-body-md text-on-surface-variant">{e}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ce chantier est raconté en détail, photos à l&apos;appui, parmi{' '}
                <a href="/realisations" className={lienInterne}>
                  nos réalisations
                </a>
                . C&apos;est aussi notre référence sur le{' '}
                <a href="/bassin-arcachon" className={lienInterne}>
                  Bassin d&apos;Arcachon
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-surface" id="renovation">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <div className="max-w-3xl">
              <h2 className="font-display-md text-display-md-mobile md:text-display-md text-on-surface mb-8">
                La reprise d&apos;un toit-terrasse existant
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                Nous n&apos;intervenons pas uniquement sur ce que nous construisons. Quand une membrane a fait
                son temps ou qu&apos;une tache apparaît au plafond du dessous, le premier travail consiste à
                trouver par où l&apos;eau entre, et ce n&apos;est presque jamais au milieu.
              </p>
              <ul className="space-y-4 mb-8">
                {RENOVATION.map((r) => (
                  <li key={r} className="flex gap-4">
                    <span className="material-symbols-outlined text-secondary-dark shrink-0" aria-hidden="true">
                      water_drop
                    </span>
                    <span className="font-body-md text-body-md text-on-surface-variant">{r}</span>
                  </li>
                ))}
              </ul>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Nous venons relever sur place avant de chiffrer quoi que ce soit, déplacement compris.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-surface-container" id="raccord">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <div className="max-w-3xl">
              <h2 className="font-display-md text-display-md-mobile md:text-display-md text-on-surface mb-8">
                Le raccord avec la toiture existante
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Sur une extension ou une surélévation, le point délicat n&apos;est pas la toiture neuve :
                c&apos;est l&apos;endroit où elle rencontre celle qui existe déjà. Hauteur de raccord, reprise
                de la couverture en place, traitement de la jonction entre un toit plat et une pente.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Nous avons écrit un guide complet sur{' '}
                <a href="/blog/toiture-extension-ossature-bois-toit-plat-ou-pente" className={lienInterne}>
                  le choix entre toit plat et toit en pente pour une extension
                </a>
                , et un autre sur{' '}
                <a href="/blog/raccord-extension-ossature-bois-maison-existante" className={lienInterne}>
                  le raccord d&apos;une extension à la maison existante
                </a>
                . Ils expliquent les cas de figure avant même qu&apos;il soit question de devis.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-surface">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <h2 className="font-display-md text-display-md-mobile md:text-display-md text-on-surface mb-12">
              Questions fréquentes
            </h2>
            <div className="max-w-3xl space-y-4">
              {FAQ.map((f) => (
                <details key={f.q} className="group border border-outline-variant rounded-xl p-6 bg-surface-container">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer font-title-md text-title-md text-on-surface">
                    {f.q}
                    <span
                      className="material-symbols-outlined text-secondary-dark shrink-0 group-open:rotate-180 transition-transform"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-4">{f.r}</p>
                </details>
              ))}
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-12 max-w-3xl">
              La toiture fait partie de nos{' '}
              <a href="/constructions-bois" className={lienInterne}>
                constructions bois
              </a>{' '}
              et de nos{' '}
              <a href="/garages-abris-jardin" className={lienInterne}>
                garages et abris de jardin
              </a>
              , livrés hors d&apos;eau hors d&apos;air. Pour une{' '}
              <a href="/devis-extension" className={lienInterne}>
                extension de maison
              </a>
              , elle se décide en même temps que le raccord à l&apos;existant.
            </p>
          </div>
        </section>

        <section id="devis-bas" className="py-20 md:py-28 bg-primary text-on-primary">
          <div className="max-w-container-max mx-auto px-6 md:px-16">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-headline-md text-headline-md mb-4 text-center">Parlons de votre toiture</h2>
              <p className="font-body-md text-body-md text-on-primary/80 mb-8 text-center">
                Construction neuve ou reprise d&apos;un toit-terrasse existant : dites-nous ce que vous avez,
                et ce que vous constatez. Vous pouvez aussi appeler le{' '}
                <a href={CONTACT.telHref} className="underline underline-offset-4">
                  {CONTACT.telAffiche}
                </a>
                .
              </p>
              <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-xl">
                <DevisForm instanceId="bas" projet={PROJET} pageLabel={PAGE_LABEL} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <DevisStickyBar />
      <DevisDesktopPopup pageLabel={PAGE_LABEL} />
    </>
  );
}
