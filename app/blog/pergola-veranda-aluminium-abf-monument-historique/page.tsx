import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

const COVER = '/images/blog/pergola-veranda-aluminium-abf-monument-historique/saint-emilion-couverture.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Pergola, véranda et ABF : de Libourne à Saint-Émilion',
  description:
    "Pergola ou véranda aluminium près d'un monument historique : ce que l'ABF regarde et comment préparer le dossier, à Libourne et en Gironde.",
  keywords:
    'pergola aluminium ABF, véranda abords monument historique, avis architecte des bâtiments de France véranda, pergola Saint-Émilion, véranda Saint-Émilion, véranda Libourne, pergola aluminium Libourne, secteur protégé Gironde',
  path: '/blog/pergola-veranda-aluminium-abf-monument-historique',
  ogImage: COVER,
  ogTitle:
    "Pergola ou véranda aluminium près d'un monument historique : ce que l'ABF regarde, de Libourne à Saint-Émilion",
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
    q: "L'ABF refuse-t-il systématiquement l'aluminium ?",
    r: "Non, il n'y a pas de refus de principe. Une fiche conseil des services de l'État dans le Calvados cite même l'aluminium parmi les matériaux de structure possibles pour une véranda, pour la finesse de ses profils et son choix de couleurs. Ce qui pose problème, c'est surtout un modèle standard sans rapport avec la maison. Certains règlements locaux encadrent toutefois la matière : il faut lire celui de votre commune.",
  },
  {
    q: "Ma maison est à moins de 500 mètres d'un monument historique : suis-je forcément concerné ?",
    r: "Pas forcément. Si un périmètre délimité des abords existe, c'est lui qui compte, et tous les travaux extérieurs sur les immeubles protégés à ce titre sont concernés. Sans périmètre délimité, il faut deux conditions réunies : être à moins de 500 mètres du monument et dans son champ de visibilité. C'est l'ABF qui apprécie ce lien visuel, pas le propriétaire ni l'entreprise.",
  },
  {
    q: "Combien de temps dure l'instruction en abords de monument historique ?",
    r: "Selon le ministère de la Culture, comptez deux mois pour une déclaration préalable et trois mois pour un permis de construire de maison individuelle. À l'intérieur de ces délais, l'ABF dispose d'un mois pour une déclaration préalable et de deux mois pour un permis. Ajoutez en amont le temps du dessin et de l'échange préalable, et ne commandez rien avant d'avoir la décision.",
  },
  {
    q: 'Peut-on poser une véranda aluminium dans la juridiction de Saint-Émilion ?',
    r: "Le règlement de l'AVAP du Grand Saint-Émilionnais que nous avons consulté admet les vérandas sous conditions : conception architecturale spécifique, solutions en kit exclues, structure en bois ou en métal peint, remplissage verrier, hauteur et surface proportionnées au bâtiment. Que l'aluminium thermolaqué soit accepté comme métal peint se fait confirmer avant de commander. Dans la cité elle-même, un plan de sauvegarde distinct s'applique.",
  },
  {
    q: "Peut-on rencontrer l'ABF avant de déposer son dossier ?",
    r: "En Gironde, l'UDAP propose une information préalable sur un projet avant son dépôt, par une démarche en ligne, et un rendez-vous peut être proposé. Des permanences se tiennent aussi dans des collectivités, dont l'agglomération du Libournais et le Saint-Émilionnais. Les modalités se demandent à la collectivité où se trouve votre projet.",
  },
  {
    q: "Que faire si ma pergola est refusée après l'avis de l'ABF ?",
    r: "Commencez par lire les motifs : un projet redessiné sur les points critiqués est souvent la voie la plus simple. Si vous contestez la décision, vous avez deux mois à compter de sa notification pour saisir le préfet désigné dans la décision, avant tout recours au tribunal. Lisez les voies de recours qui y sont mentionnées et faites-vous conseiller par un juriste : nous ne le sommes pas.",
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
        name: "Pergola, véranda et avis de l'ABF",
        item: 'https://lesprit-bois.fr/blog/pergola-veranda-aluminium-abf-monument-historique',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline:
      "Pergola ou véranda aluminium près d'un monument historique : ce que l'ABF regarde, de Libourne à Saint-Émilion",
    description:
      "En secteur protégé, l'aluminium n'est pas le problème : c'est le modèle standard posé tel quel qui l'est. Périmètre concerné, délais, critères de l'ABF pour une véranda, adaptation d'une pergola bioclimatique, règlement de la juridiction de Saint-Émilion, dossier et recours : le guide d'un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/pergola-veranda-aluminium-abf-monument-historique',
    },
    about: [
      { '@type': 'Thing', name: 'pergola aluminium' },
      { '@type': 'Thing', name: 'véranda aluminium' },
      { '@type': 'Thing', name: 'architecte des bâtiments de France' },
      { '@type': 'Thing', name: 'abords des monuments historiques' },
      { '@type': 'Thing', name: 'juridiction de Saint-Émilion' },
    ],
    areaServed: [
      { '@type': 'City', name: 'Libourne' },
      { '@type': 'City', name: 'Saint-Émilion' },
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

const adaptation = [
  [
    'Une largeur choisie au catalogue, qui déborde de la façade ou coupe une baie',
    'Caler la largeur et les poteaux sur les ouvertures et les angles de la maison',
  ],
  [
    'Un cadre haut et épais, qui barre le mur sous les fenêtres de l’étage',
    'Baisser l’ensemble, réduire la portée pour affiner les profilés, rester sous la ligne de toit',
  ],
  [
    'Un gris très foncé ou un blanc vif devant une pierre blonde',
    'Une teinte RAL mate, choisie sur échantillon devant le mur et les menuiseries',
  ],
  [
    'Une pose en façade sur rue, face au monument',
    'Un emplacement côté jardin, ou une structure détachée de la maison',
  ],
];

export default function ArticlePergolaVerandaAbfPage() {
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
              alt="Toits de tuiles et maisons en pierre de Saint-Émilion, en Gironde, avec une tour médiévale à droite"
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
              <span className="text-secondary-fixed">Pergola, véranda et avis de l&apos;ABF</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Pergolas et vérandas aluminium
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Pergola ou véranda aluminium près d&apos;un monument historique : ce que l&apos;ABF regarde, de Libourne à
              Saint-Émilion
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
              <span>30 décembre 2026</span>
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
                Oui, une pergola ou une véranda en aluminium peut être acceptée près d&apos;un monument historique. Ce
                qui coince le plus souvent, c&apos;est le modèle standard posé tel quel. L&apos;architecte des bâtiments
                de France (ABF) regarde le volume, le rythme des ouvertures, la teinte et ce que l&apos;on voit depuis
                l&apos;espace public. Dessinez le projet à partir de la maison, et consultez-le avant le dépôt, pas
                après un refus.
              </strong>{' '}
              Nous vendons et posons le bois et l&apos;aluminium autour de Libourne : nous n&apos;avons donc aucune
              raison de forcer l&apos;un des deux là où il n&apos;a pas sa place. Personne ne peut vous garantir un
              accord. On peut en revanche éviter les erreurs qui mènent droit au refus.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Êtes-vous concerné ? */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Êtes-vous concerné ? Abords, 500 mètres et site patrimonial
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La règle des 500 mètres est connue, mais souvent mal comprise. D&apos;après{' '}
                <a
                  href="https://www.culture.gouv.fr/Sites-thematiques/Monuments-historiques/Interventions-demarches/Realiser-des-travaux-en-abords-d-un-monument-historique"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  la page du ministère de la Culture sur les travaux en abords
                </a>, deux situations existent.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Un périmètre délimité des abords existe', 'c’est son tracé qui compte. Tous les travaux extérieurs sur les immeubles protégés à ce titre sont concernés, que l’on voie ou non le monument.'],
                  ['Aucun périmètre n’a été délimité', 'deux conditions doivent être réunies : se trouver à moins de 500 mètres du monument et dans son champ de visibilité. C’est l’ABF qui apprécie ce lien visuel.'],
                  ['Vous êtes dans un site patrimonial remarquable', 'un règlement propre au secteur peut s’ajouter, avec des prescriptions écrites sur les volumes, les matériaux et les teintes.'],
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
                Pour vous situer, regardez l&apos;Atlas des patrimoines, la carte en ligne du ministère, puis faites
                confirmer par le service urbanisme de votre mairie. Ne concluez pas seul que « d&apos;ici, on ne voit
                pas le clocher ».
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Libourne est aussi concernée : la ville a un site patrimonial remarquable, d&apos;après{' '}
                <a
                  href="https://www.culture.gouv.fr/switchToLanguage/329131/fre-FR"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  l&apos;UDAP de la Gironde
                </a>, le service de l&apos;État où travaillent les ABF. Nous n&apos;avons pas étudié son règlement pour
                cet article : demandez en mairie s&apos;il couvre votre adresse, et ce qu&apos;il prévoit.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-veranda-aluminium-abf-monument-historique/facade-maison-pierre-volets.webp"
              w={900}
              h={675}
              alt="Grande maison ancienne en pierre blonde, fenêtres à volets bruns alignées à l'étage, vue depuis le jardin"
              caption="Avant de parler de pergola, on lit la façade : l'alignement des fenêtres, la hauteur du toit et la couleur de la pierre donnent les règles du projet. Photo d'illustration."
            />

            {/* 2. Ce que ça change au dossier */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que l&apos;avis de l&apos;ABF change à votre dossier
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le dossier se dépose toujours en mairie. La différence, c&apos;est que l&apos;ABF est consulté et que son
                avis pèse :{' '}
                <strong className="text-primary font-semibold">
                  sans son accord, l&apos;autorisation ne peut pas être accordée.
                </strong>{' '}
                Le maire ne peut donc pas passer outre parce que le projet lui plaît.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Les délais sont aussi plus longs. Le ministère indique deux mois d&apos;instruction pour une déclaration
                préalable et trois mois pour un permis de construire de maison individuelle. Dans cette enveloppe,
                l&apos;ABF dispose d&apos;un mois pour la première et de deux mois pour le second.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Quant à savoir si votre projet relève de l&apos;une ou de l&apos;autre, cela dépend surtout de sa
                surface. Nous avons détaillé les seuils, y compris en secteur protégé, dans notre guide des{' '}
                <a href="/blog/autorisation-urbanisme-abri-carport-pergola-2026" className={lienInterne}>
                  autorisations d&apos;urbanisme pour un abri, un carport ou une pergola
                </a>. Côté planning, retenez ceci : si vous visez les beaux jours, le dessin commence en hiver.
              </p>
            </section>

            {/* 3. Véranda */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que l&apos;ABF regarde sur une véranda aluminium
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Les services de l&apos;État publient des fiches conseils qui aident à comprendre leur regard. Ainsi,{' '}
                <a
                  href="https://www.culture.gouv.fr/Media/Regions/Drac-Normandie/fiche-conseil-udap-14-verandas"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  la fiche conseil « Vérandas » de l&apos;UDAP du Calvados
                </a>, publiée en 2021, montre bien la façon de raisonner. Elle vient d&apos;un autre département : elle
                est indicative et n&apos;a pas valeur de règle en Gironde.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le volume', 'il reste proportionné à la maison existante. La véranda accompagne le bâtiment, elle ne le domine pas.'],
                  ['La pente du toit', 'elle s’accorde à celle de la maison. Un toit presque plat accolé à une toiture de tuiles se remarque aussitôt.'],
                  ['Le rythme des montants', 'il répond à celui des ouvertures existantes. Des travées régulières valent mieux qu’un découpage dicté par la largeur des vitrages disponibles.'],
                  ['Le soubassement', 'on le garde bas, pour que les vitrages conservent leur verticalité.'],
                  ['Les teintes et les matériaux', 'ils s’harmonisent avec les murs et les menuiseries déjà en place.'],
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
                Et l&apos;aluminium ? La fiche le cite parmi les matériaux de structure, pour la finesse de ses profils
                et l&apos;étendue de ses couleurs, à condition de prévoir une rupture de pont thermique.{' '}
                <strong className="text-primary font-semibold">
                  Sur ces critères, la matière compte moins que le dessin.
                </strong>{' '}
                Des profilés fins, bien répartis, peuvent s&apos;effacer devant un mur de pierre. Des profilés larges,
                posés sans lien avec les fenêtres, se verront quelle que soit leur couleur.
              </p>
            </section>

            {/* 4. Pergola bioclimatique */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pergola bioclimatique : pourquoi le modèle standard coince, et comment l&apos;adapter
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une pergola bioclimatique est, par construction, un cadre horizontal : des poteaux, des poutres qui
                cachent les chéneaux, des lames orientables. Sur une maison contemporaine, cela tombe juste. Devant une
                façade ancienne, ce rectangle peut avoir l&apos;air rapporté.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Les UDAP d&apos;Auvergne-Rhône-Alpes le disent dans leur fiche sur les piscines, datée de juin 2025 :
                les modèles standards ne sont pas toujours adaptés au cadre bâti. Elles conseillent, quand c&apos;est
                faisable, de partir des volumes existants et d&apos;éviter l&apos;effet d&apos;excroissance, et jugent
                que des pergolas dessinées pour le lieu, en matériaux fins, s&apos;intègrent mieux. Là encore,
                c&apos;est une autre région, donc un repère et pas une règle. Voici comment nous le traduisons en
                choix concrets.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Ce qui coince</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Comment nous l&apos;adaptons</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adaptation.map((ligne, i) => (
                      <tr key={ligne[0]} className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}>
                        <td className="px-4 py-3 text-primary font-semibold">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-6 mb-5">
                Ces adaptations ont une limite. Un système à lames a ses propres sections et ses propres portées : on
                ne peut pas l&apos;affiner indéfiniment.{' '}
                <strong className="text-primary font-semibold">
                  Sur une façade ancienne très visible, nous conseillons plutôt une structure légère en bois, ou un autre
                  emplacement.
                </strong>{' '}
                À l&apos;inverse, côté jardin, sur une extension récente ou à l&apos;écart de la maison, une pergola
                aluminium bien dessinée garde tout son intérêt.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Vous pouvez comparer les deux familles sur{' '}
                <a href="/pergolas" className={lienInterne}>notre page consacrée aux pergolas</a>. L&apos;emplacement,
                lui, se décide sur place.
              </p>
            </section>

            <Figure
              src="/images/pergola-terrasse-bois-libourne-2.webp"
              w={900}
              h={1200}
              alt="Pergola aluminium gris foncé adossée à une maison enduite, sur une terrasse en bois côté jardin, à Saint-Pey-de-Castets en Gironde"
              caption="Le cadre horizontal d'une pergola aluminium se lit de loin, d'où l'importance de caler poteaux et hauteur sur la façade. Ici, l'un de nos chantiers à Saint-Pey-de-Castets, sur une maison enduite : la toiture est en panneaux, pas en lames orientables, mais le cadre se lit de la même façon."
            />

            {/* 5. Juridiction de Saint-Émilion */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Juridiction de Saint-Émilion : ce que dit le règlement patrimonial
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Ici, on ne raisonne plus seulement par analogie, il y a un texte. Les communes de la juridiction relèvent
                du{' '}
                <a
                  href="https://saintsulpicedefaleyrens.com/wp-content/uploads/2021/08/REGLEMENT.pdf"
                  className={lienInterne}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  règlement de l&apos;AVAP du Grand Saint-Émilionnais
                </a>, approuvée en 2016 et dont une modification a été approuvée le 28 mars 2019. Son article 2.4.4
                traite des vérandas.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Pas de kit', 'la véranda fait l’objet d’une conception architecturale spécifique, et toute solution en kit est exclue.'],
                  ['Une emprise limitée', 'sur la façade principale, elle reste inférieure au tiers de la façade.'],
                  ['Des proportions tenues', 'la hauteur et la surface sont proportionnées au bâtiment.'],
                  ['Des matériaux nommés', 'structure en bois ou en métal peint, remplissage verrier.'],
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
                L&apos;aluminium thermolaqué entre-t-il dans le « métal peint » ? Le thermolaquage est bien une peinture
                en poudre cuite au four, mais ce n&apos;est pas à nous de trancher l&apos;interprétation du règlement.{' '}
                <strong className="text-primary font-semibold">
                  Nous le faisons confirmer avant de commander le moindre profilé.
                </strong>{' '}
                D&apos;autant que le même texte est réservé ailleurs : les menuiseries doivent être de teinte neutre, le
                blanc pur est exclu, les portails en aluminium sont interdits et, sur un bâtiment ancien, les fenêtres en
                aluminium coloré ne sont admises qu&apos;en façade non visible de l&apos;espace public.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Pour les pergolas, c&apos;est plus simple et plus incertain à la fois : le mot n&apos;apparaît pas dans
                ce règlement. Cela ne veut pas dire que tout est permis, mais que le sujet se traite directement avec
                l&apos;ABF, dessin en main.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Deux précautions. Dans la cité de Saint-Émilion, c&apos;est un plan de sauvegarde distinct qui
                s&apos;applique. Et ces textes évoluent : demandez la version en vigueur au service urbanisme de votre
                commune avant de dessiner quoi que ce soit.
              </p>
            </section>

            <Figure
              src="/images/pergola-terrasse-bois-libourne-4.webp"
              w={1000}
              h={1333}
              alt="Poteau et poutre en aluminium gris foncé d'une pergola en cours de pose, vus de près sur une terrasse en bois"
              caption="De près, un poteau montre sa largeur, ses rainures et sa teinte. Ce gris foncé, posé sur l'un de nos chantiers à Saint-Pey-de-Castets, se détache nettement : devant une pierre blonde, nous partirions sur un ton plus neutre."
            />

            {/* 6. Préparer le dossier */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Préparer le dossier : l&apos;échange d&apos;abord, le dépôt ensuite
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est l&apos;étape que l&apos;on saute le plus volontiers, et celle qui fait gagner le plus de
                temps. L&apos;UDAP de la Gironde permet d&apos;obtenir une information préalable sur un projet avant son
                dépôt, par une démarche en ligne. Un rendez-vous peut être proposé. Des permanences se tiennent aussi
                dans des collectivités, dont l&apos;agglomération du Libournais et le Saint-Émilionnais : renseignez-vous
                auprès de celle où se trouve votre projet.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Venez avec une esquisse, pas avec un bon de commande. Une esquisse se corrige en quelques traits.
                Voici ce que nous conseillons de réunir, la liste officielle des pièces à déposer étant à vérifier en
                mairie.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Des photos de loin et de près', 'la maison depuis la rue, depuis le jardin, et dans la direction du monument. Montrez aussi ce qui gêne : une photo évitée se remarque.'],
                  ['La façade dessinée avec le projet', 'à l’échelle, ouvertures comprises. C’est là que l’on voit si les poteaux et les montants tombent juste.'],
                  ['Une coupe', 'elle montre la hauteur, la pente et le raccord au mur ou sous le toit.'],
                  ['Une vue d’insertion', 'le projet replacé dans une photo réelle, à la bonne taille et dans la bonne couleur, sans végétation ajoutée pour le cacher.'],
                  ['Un échantillon de teinte', 'le code RAL, la finition et, si possible, un vrai morceau de profilé présenté devant la pierre.'],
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
                Sur ce dernier point, un nuancier papier ne suffit pas. Notre guide pour{' '}
                <a href="/blog/choisir-teinte-ral-aluminium" className={lienInterne}>
                  choisir la teinte RAL de son aluminium
                </a>{' '}
                explique pourquoi une couleur se juge dehors, à la lumière du lieu. Devant une pierre calcaire, nous
                commençons par les tons neutres et mats, et nous écartons le blanc vif.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-veranda-aluminium-abf-monument-historique/plans-crayons-table-travail.webp"
              w={1200}
              h={1000}
              alt="Mains dessinant au crayon une maison en partie en pierre, sur une feuille fixée à une table"
              caption="Au stade du crayon, tout se modifie encore sans rien perdre : c'est le bon moment pour demander un avis. Photo d'illustration."
            />

            {/* 7. Avis défavorable ou prescriptions */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Prescriptions ou avis défavorable : que faire ?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                <strong className="text-primary font-semibold">L&apos;accord est assorti de prescriptions.</strong>{' '}
                Une teinte à changer, une hauteur à réduire, une travée à redessiner : ce n&apos;est pas un refus, mais
                ce n&apos;est pas une suggestion non plus. Ces demandes doivent se retrouver dans le devis, dans les
                plans de fabrication et sur le chantier. L&apos;aluminium est fabriqué et laqué à la commande : une
                prescription oubliée ne se rattrape pas sur place. C&apos;est pourquoi il ne faut lancer aucune
                fabrication avant la décision.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                <strong className="text-primary font-semibold">L&apos;autorisation est refusée.</strong>{' '}
                Lisez les motifs avant de réagir. S&apos;ils portent sur le volume, la teinte ou l&apos;emplacement, le
                projet peut être repris et redéposé, idéalement après un échange avec l&apos;UDAP. C&apos;est la voie
                que nous conseillons en premier. Si c&apos;est la présence même d&apos;un ouvrage à cet endroit qui est
                en cause, changer de couleur ne servira à rien : il faut revoir l&apos;emplacement.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                <strong className="text-primary font-semibold">Vous contestez la décision.</strong>{' '}
                Un recours existe. Après un refus fondé sur l&apos;avis de l&apos;ABF, vous avez deux mois à compter de
                la notification pour saisir le préfet désigné dans la décision, et cette étape vient avant tout recours
                au tribunal. Les règles ont bougé en 2026 : fiez-vous aux voies de recours mentionnées sur votre
                décision, pas à un modèle de lettre trouvé en ligne. Nous sommes artisans, pas juristes : pour un vrai
                litige, faites-vous conseiller.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Si votre projet en est encore au stade de l&apos;idée, vous pouvez parcourir{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations</a> pour voir des volumes et des
                teintes en situation, lire{' '}
                <a href="/verandas" className={lienInterne}>notre page consacrée aux vérandas</a>, et découvrir notre
                approche de{' '}
                <a href="/amenagement-exterieur" className={lienInterne}>l&apos;aménagement extérieur en Gironde</a>.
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
              Pergola, véranda et ABF : vos questions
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
              Partir de la maison, pas du catalogue
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Près d&apos;un monument historique, une pergola ou une véranda se dessine d&apos;abord, se montre ensuite,
              et ne se commande qu&apos;une fois la décision obtenue. L&apos;Esprit Bois, entreprise qualifiée Qualibat,
              étudie votre projet en aluminium ou en bois à Libourne, autour de Saint-Émilion et dans toute la Gironde,
              et vous dit franchement quand un autre emplacement serait meilleur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/amenagement-exterieur"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Étudier mon projet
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
