import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

// Cover : photo Orhan Akbaba, Pexels n° 15008617 (licence Pexels), recadrée 1200 × 646, webp.
// Grillage métallique givré, PAS une pergola : aucune photo libre ni maison d'une pergola à lames sous le
// givre n'existe. Lieu non indiqué par la source : jamais géolocalisée.
const COVER = '/images/blog/pergola-bioclimatique-gel-neige-lames/grillage-metallique-givre-gelee-blanche.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Pergola bioclimatique et gel : les bons gestes en Gironde',
  description:
    "Pergola bioclimatique et gel : lames à la verticale au réveil, toiture qui refuse de bouger ? C'est souvent l'antigel. Ne forcez pas. Conseils en Gironde.",
  keywords:
    'pergola bioclimatique gel, lames orientables gel, lames orientables neige, pergola bioclimatique hiver, fonction antigel pergola, pergola bioclimatique neige, capteur température pergola, pergola bioclimatique bloquée froid, pergola bioclimatique Libourne, pergola bioclimatique Gironde',
  path: '/blog/pergola-bioclimatique-gel-neige-lames',
  ogImage: COVER,
  ogTitle: 'Pergola bioclimatique et gel : pourquoi vos lames bougent seules, et pourquoi ne pas les forcer',
  ville: 'Libourne',
});

const lienInterne =
  'text-secondary-dark underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors';

const SOURCE_AKENA =
  'https://www.nova-86.fr/wp-content/uploads/sites/8306/2023/12/GUIDE-DENTRETIEN-AKENA-PERGOLAS.pdf';
const SOURCE_PROFILS_SYSTEMES =
  'https://www.profils-systemes.com/content/download/34533/706100/version/7/file/095-N01D-Notice-pergolas-414pe-1+verin-1poutre.pdf';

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
    q: "Pourquoi les lames de ma pergola bioclimatique s'ouvrent-elles toutes seules quand il gèle ?",
    r: "Le plus souvent, c'est la protection antigel de l'automatisme. Sur certains modèles, la centrale relève la température et place les lames à la verticale quand il fait froid : la notice de la pergola 414PE de Profils Systèmes, par exemple, indique que sous 5 °C les lames se positionnent à 90°. Si un capteur de pluie les avait fermées la veille, vous les retrouvez donc ouvertes au réveil. Ce n'est pas une panne, c'est l'automatisme qui protège la toiture.",
  },
  {
    q: 'Peut-on forcer une pergola bioclimatique prise par le gel ?',
    r: "Non. Si les lames sont prises par le gel ou chargées de neige, on ne les manœuvre pas : le moteur ou le vérin forcerait contre la glace, au risque d'abîmer les joints, les axes de lames et les composants électriques. Le guide d'entretien Akena va jusqu'à demander de ne pas manœuvrer la toiture en dessous de 3 °C. On attend le dégel complet, puis on fait une seule manœuvre en surveillant que tout bouge librement.",
  },
  {
    q: 'Lames ouvertes ou fermées quand il neige ?',
    r: "Cela dépend du modèle, et c'est la notice de votre pergola qui fait foi. Certains fabricants, comme Akena, demandent de placer les lames à la verticale en temps de neige, en rappelant que la toiture n'est pas conçue pour porter la neige. D'autres préfèrent une position d'ouverture partielle. Si la neige est déjà tombée sur des lames fermées, ne manœuvrez pas : dégagez prudemment sans monter sur la toiture, puis attendez la fonte et le dégel.",
  },
  {
    q: "Peut-on désactiver la fonction antigel pour garder la pergola fermée l'hiver ?",
    r: "Nous le déconseillons. L'antigel est justement ce qui évite aux lames de geler fermées, joints collés et eau prise dans les gouttières de lames. Le couper pour garder un abri fermé, c'est prendre le risque d'une manœuvre forcée au prochain matin de gelée. Si le comportement de l'automatisme vous gêne, demandez à votre installateur de vérifier les réglages et l'emplacement du capteur de température, sans supprimer la protection.",
  },
  {
    q: 'Le gel peut-il abîmer une pergola en aluminium ?',
    r: "La structure, non : des profilés aluminium thermolaqués ne craignent pas le froid. Ce qui peut souffrir, ce sont les pièces mobiles et souples : joints d'étanchéité, axes de lames, motorisation ou vérin, si l'on manœuvre une toiture prise par la glace. Bien utilisée, avec l'automatisme actif et des évacuations dégagées, une pergola bioclimatique passe l'hiver sans dommage.",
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
        name: 'Pergola bioclimatique et gel',
        item: 'https://lesprit-bois.fr/blog/pergola-bioclimatique-gel-neige-lames',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Pergola bioclimatique et gel : pourquoi vos lames bougent seules, et pourquoi ne pas les forcer',
    description:
      "Lames à la verticale un matin de gelée, toiture qui refuse une commande par grand froid : ce n'est pas une panne mais, le plus souvent, la protection antigel de l'automatisme. La structure aluminium ne craint pas le froid ; ce sont la motorisation, les joints et les axes de lames qui souffrent d'une manœuvre forcée. Les bons gestes, expliqués par un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/pergola-bioclimatique-gel-neige-lames',
    },
    about: [
      { '@type': 'Thing', name: 'pergola bioclimatique' },
      { '@type': 'Thing', name: 'lames orientables' },
      { '@type': 'Thing', name: 'gel' },
      { '@type': 'Thing', name: 'neige' },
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

export default function ArticlePergolaBioclimatiqueGelNeigeLamesPage() {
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
              alt="Profilés métalliques couverts de givre un matin de gelée blanche, le phénomène qui fait réagir l'antigel d'une pergola bioclimatique"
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
              <span className="text-secondary-fixed">Pergola bioclimatique et gel</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Pergolas aluminium
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Pergola bioclimatique et gel : pourquoi vos lames bougent seules, et pourquoi ne pas les forcer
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
              <span>30 novembre 2026</span>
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
                Vos lames se sont mises à la verticale pendant la nuit sans que personne ne touche la télécommande, ou
                votre pergola refuse de bouger ce matin ? Ce n&apos;est pas une panne : c&apos;est le plus souvent la
                protection antigel de l&apos;automatisme qui fait son travail. Et la consigne des fabricants est
                claire : on ne manœuvre pas des lames prises par le gel ou chargées de neige.
              </strong>{' '}
              La structure en profilés aluminium, elle, ne craint pas le froid. Ce qui souffre d&apos;une manœuvre
              forcée, ce sont la motorisation, les joints d&apos;étanchéité et les axes de lames. Voici ce que fait
              votre pergola quand il gèle, pourquoi, et les gestes que nous conseillons à nos clients autour de
              Libourne pour passer l&apos;hiver sans casse.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* Antigel */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pourquoi vos lames se sont mises à la verticale cette nuit
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une pergola bioclimatique motorisée n&apos;est pas qu&apos;une toiture : c&apos;est une toiture pilotée
                par une centrale, souvent reliée à des capteurs. Parmi ses fonctions, beaucoup de modèles intègrent une{' '}
                <strong className="text-primary font-semibold">protection contre le gel</strong>. Un exemple
                documenté :{' '}
                <a href={SOURCE_PROFILS_SYSTEMES} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  la notice de la pergola 414PE de Profils Systèmes
                </a>{' '}
                indique que cette protection est intégrée à la centrale et que,{' '}
                <strong className="text-primary font-semibold">
                  sous 5 °C, les lames se positionnent à la verticale (90°).
                </strong>{' '}
                Le seuil et la position varient d&apos;un fabricant à l&apos;autre ; la règle, c&apos;est la notice de
                votre modèle.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                L&apos;idée est simple. Lames fermées, les joints sont pressés les uns contre les autres et l&apos;eau
                restée dans les gouttières de lames peut geler : la toiture risque de se retrouver soudée. Lames à la
                verticale, rien ne se touche et rien ne retient l&apos;eau, donc rien ne colle. Le scénario
                classique d&apos;un matin de novembre ressemble à ceci :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['La veille au soir', "une averse passe, le capteur de pluie referme les lames pour garder la terrasse au sec. Vous allez vous coucher avec une toiture fermée."],
                  ['Pendant la nuit', "le ciel se dégage, la température chute. La centrale franchit son seuil antigel et ouvre les lames à la verticale, sans bruit ni alerte."],
                  ['Au réveil', "givre sur la terrasse, lames dressées. Vous n'avez rien touché, et c'est normal : l'automatisme a fait exactement ce qu'on lui a demandé."],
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
                L&apos;autre surprise, c&apos;est la pergola qui refuse une commande par grand froid. Là encore, le plus
                souvent, c&apos;est voulu : certaines centrales bloquent la manœuvre sous un seuil de température. Et
                certains fabricants le demandent noir sur blanc :{' '}
                <a href={SOURCE_AKENA} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  le guide d&apos;entretien des pergolas Akena
                </a>{' '}
                précise qu&apos;
                <strong className="text-primary font-semibold">
                  en dessous de 3 °C, il ne faut pas manœuvrer la toiture.
                </strong>
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                D&apos;où notre premier conseil, le plus important :{' '}
                <strong className="text-primary font-semibold">
                  ne désactivez pas l&apos;automatisme pour « récupérer » une toiture fermée.
                </strong>{' '}
                Il protège le moteur et les lames mieux que n&apos;importe quel réglage manuel. Le fonctionnement
                complet des lames et des options de pilotage est expliqué dans{' '}
                <a href="/blog/pergola-bioclimatique-aluminium-guide" className={lienInterne}>
                  notre guide de la pergola bioclimatique aluminium
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-gel-neige-lames/profiles-metalliques-verticaux-givre.webp"
              w={1200}
              h={800}
              alt="Profilés métalliques verticaux pris dans une épaisse couche de givre, illustration du gel sur des lames orientables"
              caption="Le givre s'accroche à tout ce qui est froid et exposé. Sur une toiture à lames, il soude les joints de lames fermées ; lames à la verticale, rien ne se touche. Photo d'illustration, pas une pergola : orlando s., Pexels."
            />

            {/* Ce que fait le gel */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que le gel fait réellement à une pergola bioclimatique
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Commençons par rassurer :{' '}
                <strong className="text-primary font-semibold">
                  la structure aluminium est indifférente au froid.
                </strong>{' '}
                Poteaux, poutres et lames sont des profilés thermolaqués qui ne gonflent pas, ne fendent pas et ne
                craignent pas une nuit à zéro degré. Le risque n&apos;est pas dans le métal, il est dans tout ce qui
                bouge ou qui est souple.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ["L'eau stagnante", "une pergola bioclimatique évacue la pluie par les gouttières intégrées aux lames puis par les chéneaux. Si un peu d'eau reste dans ces gouttières, ou si une évacuation est bouchée par des feuilles, elle gèle sur place et bloque la rotation."],
                  ["Les joints d'étanchéité", "ce sont eux qui rendent la toiture étanche lames fermées. Pris dans la glace, ils collent aux lames voisines ; une manœuvre forcée peut les arracher ou les déchirer, et l'étanchéité est perdue."],
                  ['Les axes et pivots de lames', "chaque lame tourne sur ses axes. Bloquée par la glace d'un côté et entraînée de l'autre, une lame peut se vriller ou se désynchroniser du reste de la toiture."],
                  ['La motorisation ou le vérin', "il pousse contre une résistance qu'il n'est pas censé vaincre. Au mieux, la centrale se met en sécurité ; au pire, on fatigue le moteur, le vérin ou l'électronique."],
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
                C&apos;est exactement ce que décrit le guide Akena cité plus haut : en cas de gel ou de neige sur des
                lames fermées, ne pas manœuvrer, en raison du risque pour le moteur et les composants électriques. Le
                gel n&apos;abîme presque jamais une pergola tout seul ; c&apos;est la manœuvre forcée qui fait les
                dégâts.
              </p>
            </section>

            {/* Neige */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Neige : lames ouvertes ou fermées ?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est la question qu&apos;on nous pose à chaque épisode neigeux, et la réponse honnête est :{' '}
                <strong className="text-primary font-semibold">cela dépend de votre modèle.</strong> Le point commun
                de toutes les notices que nous lisons, c&apos;est qu&apos;une toiture à lames n&apos;est pas un toit
                de maison. Le guide Akena le dit sans détour : la toiture n&apos;est pas conçue pour porter la neige,
                et il faut placer les lames à la verticale en temps de neige comme pour anticiper les gelées.
                D&apos;autres fabricants préfèrent une position de sécurité en ouverture partielle, réglée en usine.
                Les deux logiques existent ; seule la notice de votre pergola tranche.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le vrai piège, c&apos;est la neige tombée sur une toiture déjà fermée.{' '}
                <strong className="text-primary font-semibold">Dans ce cas, on ne touche pas à la télécommande.</strong>{' '}
                Ouvrir des lames chargées, c&apos;est demander au moteur de soulever le poids de la neige et
                d&apos;arracher des joints collés par le froid. La marche à suivre recommandée par Akena : dégager la
                neige, puis attendre le dégel et la fonte avant toute manœuvre.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Ne jamais monter sur la toiture', "les lames ne sont pas faites pour porter une personne, et une toiture enneigée est glissante. On travaille depuis le sol ou depuis un escabeau stable posé à côté, jamais dessus."],
                  ['Dégager en douceur', "un balai souple ou une raclette en plastique, poussés délicatement, suffisent à enlever l'essentiel. Pas de pelle métallique ni de grattoir sur les lames thermolaquées."],
                  ['Laisser finir le soleil', "la fine couche restante fondra seule. Une fois la toiture dégagée et le dégel bien installé, une seule manœuvre, en regardant les lames."],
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
                Le même guide applique ce geste vertical par vent, forte pluie, grêle et orage, et demande de ne pas
                manœuvrer par vent modéré ou fort. Si votre hiver ressemble plus à une tempête qu&apos;à une chute de
                neige, nous détaillons les bons réflexes dans{' '}
                <a href="/blog/pergola-aluminium-tempete-vent" className={lienInterne}>
                  notre article sur la pergola aluminium face à la tempête et au vent
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-gel-neige-lames/neige-couverture-metallique-nervuree.webp"
              w={1200}
              h={800}
              alt="Fine couche de neige sur une couverture métallique nervurée, le poids qu'une toiture de pergola bioclimatique à lames n'est pas faite pour porter"
              caption="Même une fine couche de neige pèse, et sur des lames fermées elle colle aux joints. Si elle est tombée sur une toiture fermée, on dégage depuis le sol et on attend la fonte. Photo d'illustration, couverture métallique et non pergola : Unaizat Abdulgamidova, Pexels."
            />

            {/* Bons gestes */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Les bons gestes par une matinée de gelée
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                La plupart des dégâts que nous voyons après un hiver viennent d&apos;une bonne intention : vouloir
                ouvrir ou fermer la pergola tout de suite. Le bon réflexe tient en une phrase :{' '}
                <strong className="text-primary font-semibold">
                  si les lames sont givrées, collées ou chargées, on attend.
                </strong>{' '}
                Voici ce que nous conseillons, et ce que nous déconseillons franchement.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Attendre le dégel', "laissez le soleil ou la remontée des températures faire le travail. Une toiture qui ne répond pas à 8 heures répond souvent sans difficulté à midi."],
                  ["Pas d'eau chaude", "verser de l'eau chaude sur des lames gelées crée un choc thermique sur les joints, et l'eau qui ruisselle regèle aussitôt dans les gouttières de lames et les chéneaux. Vous déplacez le problème."],
                  ['Pas de raclage', "ni grattoir sur les lames thermolaquées, ni outil glissé entre deux lames pour les « décoller ». C'est le meilleur moyen de rayer le thermolaquage et d'entailler un joint."],
                  ['Pas de manœuvre répétée', "appuyer cinq fois sur la télécommande, c'est faire forcer le moteur cinq fois contre la glace. Si rien ne bouge, on arrête et on attend."],
                  ["Pas de coupure de l'automatisme", "débrancher la centrale ou désactiver l'antigel pour reprendre la main, c'est retirer la protection au moment précis où elle sert."],
                  ['Vérifier les évacuations', "une fois le dégel venu, regardez que l'eau s'écoule bien par les descentes. Des feuilles d'automne dans un chéneau, et c'est un bouchon de glace à la prochaine gelée."],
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
                Ce dernier point se prépare avant l&apos;hiver. Le nettoyage des chéneaux, le contrôle des joints et
                l&apos;essai de la motorisation font partie de{' '}
                <a href="/blog/entretien-aluminium-pergola-veranda-revision-automne" className={lienInterne}>
                  la révision d&apos;automne d&apos;une pergola ou d&apos;une véranda aluminium
                </a>, et le cheminement de l&apos;eau, des lames jusqu&apos;au regard, est expliqué dans{' '}
                <a href="/blog/evacuation-eaux-pluviales-pergola-carport" className={lienInterne}>
                  notre article sur l&apos;évacuation des eaux pluviales d&apos;une pergola
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-gel-neige-lames/descente-eau-pluviale-glacon-gel.webp"
              w={1200}
              h={800}
              alt="Glaçon formé à la sortie d'une descente d'eau pluviale métallique après une nuit de gel"
              caption="L'eau qui n'a pas fini de s'écouler gèle là où elle s'arrête. Sur une pergola, c'est dans les gouttières de lames, le chéneau et la descente du poteau : d'où l'intérêt de les dégager des feuilles avant l'hiver. Photo d'illustration, pas une pergola : Diana, Pexels."
            />

            {/* Capteur */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Le capteur de température : où il doit être
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une protection antigel ne vaut que par la température qu&apos;elle mesure. Si la centrale est installée
                à l&apos;abri, dans un local ou sous la toiture, elle peut mesurer un air plus doux que celui des
                lames, déjà givrées. C&apos;est pourquoi la notice Profils Systèmes prévoit des capteurs de pluie, de vent et de
                température pour automatiser l&apos;ouverture et la fermeture, et{' '}
                <strong className="text-primary font-semibold">
                  rend le capteur externe de température obligatoire dans les régions les plus exposées ou quand la
                  centrale est abritée
                </strong>, avec une consigne de pose : le fixer dans un coin exposé au froid et au vent.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Exposé', "là où l'air extérieur circule, comme les lames elles-mêmes. Un capteur qui voit le même froid que la toiture déclenche l'antigel au bon moment."],
                  ['Pas sous la toiture', "sous des lames fermées, l'air est un peu protégé : le capteur réagirait en retard, au moment où les joints commencent déjà à prendre."],
                  ['Pas contre un mur chauffé', "un mur de façade restitue la chaleur de la maison, une bouche de ventilation ou l'unité extérieure d'une pompe à chaleur soufflent de l'air. Tout cela fausse la mesure."],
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
                C&apos;est un point que nous vérifions à la pose, au même titre que le sens d&apos;écoulement des
                chéneaux. Si votre pergola a été posée par quelqu&apos;un d&apos;autre et que l&apos;antigel vous
                semble se déclencher trop tard, ou jamais, regardez d&apos;abord où se trouve le capteur, et
                s&apos;il y en a un.
              </p>
            </section>

            {/* Gironde */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                En Gironde et dans le Libournais : peu de neige, mais des réveils surprises
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Autour de Libourne, la neige reste rare, et beaucoup de propriétaires en concluent que le gel ne les
                concerne pas. C&apos;est l&apos;inverse :{' '}
                <strong className="text-primary font-semibold">
                  ce sont justement les gelées blanches occasionnelles qui surprennent.
                </strong>{' '}
                Une nuit claire après une journée de pluie, et la toiture fermée par le capteur de pluie le soir se
                retrouve ouverte au matin, ou refuse de répondre. Dans le Libournais, entre vallées de la Dordogne et
                de l&apos;Isle et coteaux de vignes, les matins froids ne tombent pas au même endroit selon que la
                maison est en fond de vallée ou sur un plateau.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Comme ces épisodes sont rares, on n&apos;a pas les réflexes. C&apos;est précisément pour ça que
                l&apos;automatisme doit rester actif toute l&apos;année : il n&apos;oublie pas, lui. Et si vous comptez
                profiter de la terrasse en hiver, sachez que les fermetures latérales changent aussi le comportement
                de la pergola par temps froid : nous comparons les options dans{' '}
                <a href="/blog/fermer-pergola-bioclimatique-hiver-rideau-verre" className={lienInterne}>
                  notre article sur la fermeture d&apos;une pergola bioclimatique en hiver
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Vous pouvez voir des pergolas aluminium posées autour de Libourne dans{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations en Gironde</a>, et découvrir{' '}
                <a href="/pergolas" className={lienInterne}>
                  notre gamme de pergolas bioclimatiques aluminium sur mesure
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/realisations/pergola-aluminium-terrasse-bois-libourne-1-1200.webp"
              w={1200}
              h={675}
              alt="Pergola aluminium anthracite adossée à la maison au-dessus d'une terrasse bois, posée par L'Esprit Bois à Saint-Pey-de-Castets en Gironde"
              caption="Une de nos pergolas aluminium à Saint-Pey-de-Castets, dans le Libournais. Celle-ci a une toiture fixe en panneaux, sans lames orientables : pas d'antigel à gérer, mais le chéneau se vérifie avant l'hiver comme sur une bioclimatique."
            />

            {/* Quand appeler */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Quand nous appeler : les signes qui ne sont plus de l&apos;antigel
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Des lames qui bougent seules par grand froid, c&apos;est normal. Une pergola qui reste capricieuse{' '}
                <strong className="text-primary font-semibold">après un dégel complet</strong>, ça ne l&apos;est
                plus. Voici les signes qui méritent un appel plutôt qu&apos;une nouvelle tentative à la télécommande :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Une lame déformée ou vrillée', "elle ne ferme plus dans l'alignement des autres, ou laisse passer le jour lames fermées."],
                  ['Un joint sorti ou déchiré', "visible entre deux lames, ou trahi par une goutte qui tombe toujours au même endroit sous la pluie."],
                  ['Un moteur qui grogne', "bruit inhabituel, claquement, manœuvre saccadée ou qui s'arrête à mi-course alors que tout est dégelé."],
                  ['Des lames désynchronisées', "après le dégel, certaines lames ne tournent plus avec les autres, ou la toiture ne retrouve plus sa position fermée."],
                  ["Un message d'erreur persistant", "voyant ou code de la centrale qui ne disparaît pas une fois les températures remontées, ou télécommande qui ne répond plus du tout."],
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
                Dans tous ces cas, ne démontez ni le capot moteur ni les lames : notez ce que vous observez, prenez une
                photo si vous pouvez, et appelez votre installateur. Ce qui relève de la garantie, de
                l&apos;entretien ou d&apos;une mauvaise utilisation n&apos;est pas toujours évident, et nous
                expliquons comment s&apos;y retrouver dans{' '}
                <a href="/blog/garanties-sav-pergola-veranda-aluminium" className={lienInterne}>
                  notre article sur les garanties et le SAV d&apos;une pergola ou d&apos;une véranda aluminium
                </a>
                .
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
              Pergola bioclimatique, gel et neige : vos questions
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
              Quand il gèle, laissez faire l&apos;automatisme
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Des lames à la verticale un matin de gelée, ce n&apos;est pas une pergola en panne, c&apos;est une
              pergola qui se protège. L&apos;aluminium ne craint pas le froid ; ce sont la motorisation, les joints et
              les axes qui paient une manœuvre forcée. Attendez le dégel, gardez l&apos;antigel actif, suivez la notice
              de votre modèle. Nous posons des pergolas bioclimatiques aluminium à Libourne et dans toute la Gironde,
              avec un capteur de température placé là où il doit être, et nous vous expliquons à la livraison comment
              votre toiture se comporte l&apos;hiver.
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
