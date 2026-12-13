import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

// Cover : photo Tile Merchant Ireland, Unsplash (mJNtQr4fSXw), licence Unsplash, recadrée 1200 × 646, webp.
// Recadrage inédit sur la toiture (le même cliché ne sert ailleurs que recadré sur un pied de poteau).
// Pas un chantier maison : jamais géolocalisée.
const COVER = '/images/blog/pergola-bioclimatique-fuite-eau-lames/pergola-bioclimatique-lames-fermees-ciel-gris.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Pergola bioclimatique qui fuit : causes et solutions en Gironde',
  description:
    "Pergola bioclimatique qui fuit ? Regardez où et quand tombe l'eau : lames mal fermées, chéneau bouché, raccord façade, condensation. Conseils à Libourne.",
  keywords:
    'pergola bioclimatique fuite, pergola bioclimatique qui fuit, pergola bioclimatique goutte entre les lames, étanchéité pergola bioclimatique, chéneau pergola bouché, fuite pergola adossée façade, condensation pergola aluminium, joint lame pergola, pergola bioclimatique Libourne, pergola bioclimatique Gironde',
  path: '/blog/pergola-bioclimatique-fuite-eau-lames',
  ogImage: COVER,
  ogTitle: "Pergola bioclimatique qui fuit : d'où vient l'eau, et ce qui se règle sans tout changer",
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

/* Tableau de lecture : où tombe l'eau, quand, et ce que cela signe. */
const lecture = [
  [
    'Au milieu de la toiture, en ligne le long d’une jonction de lames',
    'Pendant l’averse',
    'Lames qui ne ferment plus complètement (fin de course dérivée) ou joint de lame sorti',
  ],
  [
    'En bout de lames, côté poutre',
    'Pendant les grosses pluies, après quelques heures',
    'Gouttières de lames ou chéneau encombrés qui débordent, joint ou embout d’extrémité',
  ],
  [
    'Le long de la façade, parfois en coulure sur le mur',
    'Pendant la pluie, et encore un moment après',
    'Raccord entre la pergola adossée et le mur : solin, bavette, joint profilé-maçonnerie',
  ],
  [
    'En pied de poteau, ou en rideau d’eau sur un bord',
    'Pendant les averses soutenues',
    'Chéneau ou descente intégrée au poteau bouchés : l’eau n’a plus d’issue et déborde',
  ],
  [
    'Partout, en gouttes réparties sous les lames',
    'Par temps sec, un matin froid après une nuit claire',
    'Condensation sous le métal froid : pas une fuite',
  ],
  [
    'Quelques gouttes quand on ouvre les lames',
    'Après la pluie',
    'Eau restée dans les gouttières de lames qui s’égoutte : normal',
  ],
];

/* FAQ : source unique pour l'affichage et le JSON-LD FAQPage, pour qu'ils restent strictement alignés. */
const faq = [
  {
    q: 'Une pergola bioclimatique est-elle vraiment étanche ?',
    r: "Oui, à la pluie courante : lames fermées, l'eau est recueillie par les gouttières intégrées aux lames, conduite au chéneau puis évacuée par les poteaux. Mais une toiture à lames orientables reste une couverture mobile, pas une toiture de maison : sous une averse très violente, surtout poussée par le vent, certains modèles peuvent laisser passer quelques gouttes aux jonctions. Un goutte-à-goutte à chaque pluie ordinaire, en revanche, signale une cause à chercher : lames mal fermées, chéneau bouché, joint sorti ou raccord à la façade.",
  },
  {
    q: 'Faut-il ouvrir les lames après une averse ?',
    r: "Entrouvrir les lames après la pluie pour laisser s'égoutter l'eau restée dans leurs gouttières est un conseil courant des fabricants, mais il dépend du modèle : vérifiez ce que dit la notice de votre pergola. Une règle ne souffre aucune exception : on ne manœuvre jamais des lames par temps de gel, ni si elles sont prises par la glace ou chargées de neige.",
  },
  {
    q: 'Peut-on mettre du mastic entre les lames ?',
    r: "Non. Les lames doivent pivoter librement : un mastic ou un joint ajouté entre elles bloque leur rotation, force la motorisation et arrache au premier mouvement les joints d'origine. Si l'eau passe entre deux lames, la cause est ailleurs : fin de course à régler, lame désynchronisée ou joint à repositionner, ce qui relève de l'installateur ou du SAV.",
  },
  {
    q: "Des gouttes tombent sous ma pergola un matin sans pluie : est-ce une fuite ?",
    r: "Presque certainement pas. Par une nuit claire, les lames en aluminium se refroidissent plus que l'air, et l'humidité de l'air sous la toiture se condense sur leur face inférieure. Les gouttelettes grossissent puis tombent, réparties sur toute la surface. Aucun joint ne règle ce phénomène : on le limite en laissant l'air circuler et en évitant les sources d'humidité sous la toiture fermée.",
  },
  {
    q: 'Qui appeler si ma pergola bioclimatique fuit ?',
    r: "D'abord l'entreprise qui a posé la pergola : c'est elle qui connaît le modèle, qui règle la motorisation et qui répond de la pose. Avant d'appeler, notez où tombe l'eau et à quel moment, et prenez une photo : le diagnostic va beaucoup plus vite. Autour de Libourne et en Gironde, nous intervenons sur les pergolas aluminium que nous avons posées.",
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
        name: 'Pergola bioclimatique qui fuit',
        item: 'https://lesprit-bois.fr/blog/pergola-bioclimatique-fuite-eau-lames',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Pergola bioclimatique qui fuit : d'où vient l'eau, et ce qui se règle sans tout changer",
    description:
      "De l'eau sous une pergola bioclimatique lames fermées a presque toujours une cause identifiable : lames qui ne ferment plus complètement, gouttières de lames et chéneau encombrés de feuilles, raccord à la façade d'une pergola adossée, joint sorti, ou simple condensation un matin froid. Où tombe l'eau et quand elle tombe désignent la cause, et la plupart se règlent sans changer la pergola. Le guide d'un artisan à Libourne, en Gironde.",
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
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/pergola-bioclimatique-fuite-eau-lames',
    },
    about: [
      { '@type': 'Thing', name: 'pergola bioclimatique' },
      { '@type': 'Thing', name: 'étanchéité' },
      { '@type': 'Thing', name: 'évacuation des eaux pluviales' },
      { '@type': 'Thing', name: 'condensation' },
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

export default function ArticlePergolaBioclimatiqueFuiteEauLamesPage() {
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
              alt="Pergola bioclimatique en aluminium gris anthracite, lames orientables fermées vues de dessous sous un ciel couvert"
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
              <span className="text-secondary-fixed">Pergola bioclimatique qui fuit</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Pergolas aluminium
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Pergola bioclimatique qui fuit : d&apos;où vient l&apos;eau, et ce qui se règle sans tout changer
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
              <span>13 décembre 2026</span>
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
                De l&apos;eau sous une pergola bioclimatique aux lames fermées, ce n&apos;est presque jamais
                l&apos;étanchéité des lames elles-mêmes qui est en cause. Avant d&apos;accuser un joint, regardez où
                tombe l&apos;eau et quand elle tombe : pendant l&apos;averse, juste après, ou par temps sec un matin
                froid. Chaque emplacement signe une cause, et la plupart se règlent sans changer la pergola.
              </strong>{' '}
              Lames qui ne ferment plus tout à fait, chéneau plein de feuilles, raccord à la façade fatigué ou simple
              condensation : en ce début d&apos;hiver, ce sont les situations que nous rencontrons le plus souvent sur
              les pergolas aluminium autour de Libourne. Voici comment lire votre fuite, ce que vous pouvez faire
              vous-même, et ce qui relève de l&apos;installateur.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* Lire la fuite */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Lire où tombe l&apos;eau avant de chercher la cause
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une pergola bioclimatique ne fonctionne pas comme un toit classique. L&apos;eau ne glisse pas sur une
                couverture continue : elle est <strong className="text-primary font-semibold">guidée</strong>. Chaque
                lame porte une petite gouttière intégrée qui conduit la pluie vers ses extrémités, l&apos;eau tombe
                ensuite dans le chéneau logé dans la poutre, puis descend par l&apos;évacuation intégrée au poteau.
                Une goutte qui atterrit sur votre terrasse s&apos;est échappée de ce circuit à un endroit précis, et
                c&apos;est cet endroit qu&apos;il faut trouver.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Notre conseil : à la prochaine pluie, sortez avec une lampe, filmez quelques secondes et notez le
                moment. Pendant l&apos;averse, une heure après, le lendemain matin par temps sec ? Ce simple relevé
                oriente le diagnostic bien mieux qu&apos;une description au téléphone. Voici comment nous le lisons :
              </p>
              <div className="overflow-x-auto rounded-2xl border border-surface-variant shadow-sm">
                <table className="w-full border-collapse text-body-md">
                  <thead>
                    <tr className="bg-primary text-white text-left">
                      <th className="px-4 py-3 font-label-md text-label-md">Où tombe l&apos;eau</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Quand</th>
                      <th className="px-4 py-3 font-label-md text-label-md">Cause probable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lecture.map((ligne, i) => (
                      <tr
                        key={ligne[0]}
                        className={i % 2 === 0 ? 'bg-white' : 'bg-surface-container-low'}
                      >
                        <td className="px-4 py-3 text-primary font-semibold">{ligne[0]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[1]}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{ligne[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-6">
                Ce tableau donne une piste, pas un verdict : deux causes peuvent se cumuler, et un chéneau plein
                peut très bien faire déborder l&apos;eau près de la façade. Mais il évite l&apos;erreur la plus
                fréquente, celle qui consiste à soupçonner les lames alors que l&apos;eau vient d&apos;ailleurs.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-fuite-eau-lames/sous-face-lames-orientables-fermees-pergola.webp"
              w={1200}
              h={800}
              alt="Sous-face d'une pergola bioclimatique aluminium : lames orientables entrouvertes à gauche, fermées à droite, de part et d'autre d'une poutre"
              caption="Vue de dessous, une toiture à lames se lit comme un plan : à gauche les lames entrouvertes laissent voir le ciel, à droite, fermées, elles s'alignent bord à bord. Une goutte en ligne le long d'une jonction ne raconte pas la même histoire qu'une goutte en bout de lame. Photo AgostiniJulien, CC BY-SA 4.0, Wikimedia Commons (recadrée)."
            />

            {/* Lames mal fermées */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Des lames qui ne ferment plus tout à fait
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sur une toiture motorisée, la position « fermée » correspond à une{' '}
                <strong className="text-primary font-semibold">fin de course</strong> réglée à la pose : le moteur ou
                le vérin s&apos;arrête quand les lames sont jointives, joints en appui. Avec les manœuvres répétées,
                une coupure de courant en plein mouvement ou une manœuvre contrariée, ce réglage peut dériver. Les
                lames s&apos;arrêtent alors juste avant la butée. À l&apos;œil, la toiture paraît fermée ; sous la
                pluie, l&apos;eau franchit la jonction entre deux lames et tombe en ligne régulière.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Variante plus localisée : une seule lame ne vient plus en butée, décalée par rapport à ses voisines.
                Un axe fatigué ou une pièce de liaison déréglée suffit à la désynchroniser. Les signes à repérer :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le jour entre les lames', "lames fermées, on aperçoit un filet de ciel entre deux lames, sur toute la longueur ou à une extrémité."],
                  ['Une lame hors de l’alignement', "vue de dessous, elle n'a pas tout à fait le même angle que les autres, ou elle bouge en décalé pendant la manœuvre."],
                  ['Une goutte en ligne', "l'eau tombe au milieu de la toiture, le long d'une jonction, dès le début de l'averse, et pas seulement par grosse pluie."],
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
                Ce qu&apos;il ne faut surtout pas faire :{' '}
                <strong className="text-primary font-semibold">forcer.</strong> Ni pousser une lame à la main, ni
                insister à la télécommande, ni ouvrir le capot du moteur. Le réglage d&apos;une fin de course se fait
                avec l&apos;outil ou la procédure du fabricant : c&apos;est une intervention de l&apos;installateur ou
                du SAV, courte quand elle est bien faite. Et quand il gèle, on ne manœuvre pas du tout, pour les
                raisons expliquées dans{' '}
                <a href="/blog/pergola-bioclimatique-gel-neige-lames" className={lienInterne}>
                  notre article sur la pergola bioclimatique face au gel et à la neige
                </a>
                .
              </p>
            </section>

            {/* Chéneau encombré */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Gouttières de lames et chéneau encombrés : la fausse fuite de saison
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                En décembre, c&apos;est la cause que nous croisons le plus. Feuilles mortes, aiguilles de pin (nos
                pins maritimes en sèment partout en Gironde), mousse, graines, poussière : tout finit dans les
                gouttières des lames et dans le chéneau. Quand le chéneau se remplit ou que la descente du poteau se
                bouche, l&apos;eau n&apos;a plus d&apos;issue. Elle monte, passe par-dessus le profilé ou ressort aux
                extrémités des lames.{' '}
                <strong className="text-primary font-semibold">
                  Vu d&apos;en dessous, un débordement ressemble trait pour trait à une fuite.
                </strong>
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le signe distinctif : ça ne coule que par grosse pluie, souvent après quelques heures, et ça
                s&apos;aggrave au fil de l&apos;automne. Gouttes en bout de lames, rideau d&apos;eau le long
                d&apos;une poutre, flaque au pied d&apos;un poteau : le circuit d&apos;évacuation sature. Une bonne
                partie se traite sans outil :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Travailler depuis un escabeau stable', "posé à côté de la pergola, jamais en montant sur les lames, qui ne sont pas faites pour porter une personne."],
                  ['Dégager les gouttières de lames', "hors gel, ouvrez les lames pour accéder à leurs gouttières et retirez les débris à la main ou avec une brosse souple."],
                  ['Vider le chéneau', "enlevez feuilles et dépôts aux extrémités et aux abords de la descente, là où ils s'accumulent."],
                  ['Tester la descente', "versez un peu d'eau dans le chéneau et vérifiez qu'elle ressort bien en pied de poteau. Si elle stagne, la descente est bouchée plus bas."],
                  ['Oublier la haute pression', "un jet puissant dirigé vers les joints ou les extrémités peut les déplacer et créer la fuite que vous cherchiez à éviter."],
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
                Le trajet complet de l&apos;eau, des lames jusqu&apos;au regard, est détaillé dans{' '}
                <a href="/blog/evacuation-eaux-pluviales-pergola-carport" className={lienInterne}>
                  notre article sur l&apos;évacuation des eaux pluviales d&apos;une pergola
                </a>
                . Et le meilleur moment pour éviter ce scénario reste l&apos;automne, juste après la chute des
                feuilles : c&apos;est le cœur de{' '}
                <a href="/blog/entretien-aluminium-pergola-veranda-revision-automne" className={lienInterne}>
                  la révision d&apos;automne d&apos;une pergola ou d&apos;une véranda aluminium
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-fuite-eau-lames/gouttiere-bouchee-feuilles-mortes.webp"
              w={1200}
              h={800}
              alt="Gouttière remplie de feuilles mortes sous un arbre, au départ de sa descente : le même bouchon guette le chéneau d'une pergola bioclimatique"
              caption="Une gouttière pleine de feuilles ne fuit pas : elle déborde. Sur une pergola, le chéneau caché dans la poutre se bouche de la même façon, et l'eau ressort en bout de lames ou le long d'une poutre, là où l'on soupçonne une fuite. Photo d'illustration, gouttière de toit et non pergola : MChe Lee, Unsplash."
            />

            {/* Raccord façade */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pergola adossée : le raccord à la façade, premier suspect
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Sur une pergola adossée, la poutre côté maison est fixée contre le mur. Entre ce profilé et la façade,
                l&apos;étanchéité repose sur des pièces qu&apos;on ne voit plus une fois la pose terminée : un{' '}
                <strong className="text-primary font-semibold">solin ou une bavette</strong> qui recouvre le haut du
                profilé et renvoie l&apos;eau du mur vers la toiture, un joint entre le profilé et la maçonnerie, et
                l&apos;étanchéité des fixations qui traversent le mur.{' '}
                <strong className="text-primary font-semibold">
                  C&apos;est le point d&apos;infiltration le plus courant d&apos;une pergola adossée.
                </strong>
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Un joint vieilli ou décollé', "sur un enduit qui farine, une pierre irrégulière ou un support resté humide à la pose, le joint finit par se détacher du mur."],
                  ['Une bavette absente ou trop courte', "l'eau qui ruisselle sur la façade passe derrière le profilé au lieu d'être renvoyée sur les lames."],
                  ["Une façade qui ruisselle d'elle-même", "pas de débord de toit, une fenêtre ou un appui juste au-dessus : l'eau arrive par le mur, bien au-dessus de la pergola."],
                  ['Une fixation mal étanchée', "la cheville qui traverse la façade devient un petit chemin d'eau si elle n'a pas été traitée."],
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
                Le signe : des gouttes en ligne parallèle au mur, une coulure sous la poutre, parfois de l&apos;eau qui
                continue de tomber après la pluie, le temps que la façade se vide. Ce défaut ne se rattrape pas avec
                un cordon de mastic posé au hasard : sur un support sale ou humide, il décolle à la saison suivante,
                et si l&apos;eau vient de plus haut sur le mur, il ne fait que la déplacer. On cherche d&apos;abord
                d&apos;où elle arrive, puis on reprend le solin ou le joint dans les règles. Les bons principes de
                fixation sont expliqués dans{' '}
                <a href="/blog/fixer-pergola-aluminium-facade" className={lienInterne}>
                  notre article sur la fixation d&apos;une pergola aluminium en façade
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-fuite-eau-lames/jonction-toiture-pergola-aluminium-tuiles-saint-pey-de-castets.webp"
              w={1200}
              h={800}
              alt="Jonction entre les tuiles canal d'une maison et la toiture d'une pergola aluminium adossée, mouillée après une averse, à Saint-Pey-de-Castets en Gironde"
              caption="Sur notre chantier de Saint-Pey-de-Castets, vu depuis le toit de la maison après une averse : le dernier rang de tuiles déborde sur la rive arrière de la pergola. C'est sur cette ligne que se joue l'étanchéité d'une pergola adossée. Celle-ci a une toiture fixe en panneaux opaques et translucides, pas de lames orientables."
            />

            {/* Joints et extrémités */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Joints de lames et extrémités : ce qui s&apos;use, et ce qui est normal
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Chaque lame porte des joints qui viennent s&apos;appuyer contre la lame voisine en position fermée,
                et des embouts ou joints à ses extrémités, côté poutre. Ce sont des pièces souples : elles vieillissent
                au soleil, et elles peuvent sortir de leur rainure après un nettoyage trop énergique, une manœuvre
                forcée par temps de gel, ou une intervention après laquelle elles ont été mal repositionnées. Un joint
                sorti se voit souvent depuis le sol, sous la forme d&apos;un petit bourrelet qui pend entre deux lames.
                La goutte, elle, tombe toujours au même endroit.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Bonne nouvelle : repositionner ou remplacer un joint est une intervention légère, qui ne demande ni de
                changer les lames ni de démonter la toiture. C&apos;est typiquement le genre de fuite qui se règle en
                une visite.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Il faut aussi être honnête sur ce qu&apos;on peut attendre.{' '}
                <strong className="text-primary font-semibold">
                  Une pergola à lames est une couverture étanche à la pluie courante, pas une toiture de maison.
                </strong>{' '}
                Ses lames tournent, et une toiture mobile ne peut pas être aussi continue qu&apos;une couverture
                fixe. Sous une très forte averse, surtout poussée par le vent, certains modèles laissent passer
                quelques gouttes aux jonctions ou en bout de lames. Quelques gouttes pendant un orage violent ne
                signalent donc pas forcément un défaut ; un goutte-à-goutte à chaque pluie ordinaire, si. Pour savoir
                ce que votre modèle promet, la référence reste sa notice.
              </p>
            </section>

            {/* Condensation */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Des gouttes par temps sec : c&apos;est de la condensation
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est le cas qui déroute le plus. Il n&apos;a pas plu, le ciel était dégagé, et pourtant des
                gouttes tombent des lames au petit matin, ou leur face inférieure est couverte de gouttelettes.{' '}
                <strong className="text-primary font-semibold">Ce n&apos;est pas une fuite.</strong> Par une nuit
                claire, la toiture rayonne vers le ciel et l&apos;aluminium se refroidit davantage que l&apos;air
                qui l&apos;entoure. L&apos;air sous la pergola, chargé de l&apos;humidité du jardin, d&apos;une
                pelouse, d&apos;une terrasse encore mouillée ou d&apos;une pièce qui s&apos;ouvre dessous, se condense
                au contact du métal froid. Les gouttelettes grossissent, puis tombent.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Comment la reconnaître', "gouttes réparties sur toute la surface et non en ligne, par temps sec, un matin froid, qui disparaissent dans la matinée."],
                  ['Ce qui ne marche pas', "un joint, un mastic ou un produit d'étanchéité : l'eau ne vient pas de dehors, elle se forme dessous."],
                  ["Ce qui aide", "laisser l'air circuler sous la toiture, éviter de fermer tous les côtés hermétiquement, ne pas stocker de linge humide ni de plantes arrosées sous les lames fermées."],
                  ['Entrouvrir les lames', "si la notice de votre modèle le prévoit, et jamais par temps de gel : la règle de l'article sur le gel s'applique toujours."],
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
                C&apos;est exactement le même phénomène que sous le toit d&apos;un abri de jardin, que nous
                décrivons dans{' '}
                <a href="/blog/humidite-condensation-abri-jardin-bois" className={lienInterne}>
                  notre article sur l&apos;humidité et la condensation dans un abri
                </a>{' '}
                : la matière change, la physique reste la même. Dans le Libournais, entre vallées de la Dordogne et
                de l&apos;Isle, les matins humides d&apos;hiver la rendent particulièrement fréquente.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-fuite-eau-lames/gouttelettes-condensation-surface-metallique.webp"
              w={1200}
              h={800}
              alt="Fines gouttelettes réparties uniformément sur une surface métallique brossée, l'aspect de la condensation souvent confondue avec une fuite de pergola bioclimatique"
              caption="Des gouttelettes fines, réparties partout et non alignées sur une jonction : c'est l'aspect de la condensation. Sous une pergola, elle apparaît par temps sec, un matin froid. Aucun joint ne la supprime, l'aération la limite. Photo d'illustration, surface métallique et non pergola : Patrick (jaralol), Pexels."
            />

            {/* Garantie, entretien, quand appeler */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Garantie, entretien ou réglage : qui fait quoi, et quand nous appeler
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une fois la cause identifiée, reste à savoir qui s&apos;en occupe. Trois cas se présentent, et ils
                ne se traitent pas de la même façon :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ["L'entretien, à votre charge", "gouttières de lames et chéneau dégagés, descentes vérifiées, nettoyage doux des lames et des joints. Une fuite due à un chéneau jamais nettoyé n'est en général pas un défaut de la pergola."],
                  ['Le réglage, par le SAV', "fin de course qui a dérivé, lame désynchronisée, joint sorti de sa rainure : des interventions courantes, sans remplacement de la toiture."],
                  ['La garantie', "un défaut de fabrication (profilé, joint ou motorisation défectueux d'origine) ou un défaut de pose (pente du chéneau, raccord à la façade, descente mal raccordée). Ses durées et ses conditions dépendent du fabricant et de votre contrat."],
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
                Pour faire la part des choses entre ces trois cas, nous détaillons ce que couvrent les différentes
                garanties dans{' '}
                <a href="/blog/garanties-sav-pergola-veranda-aluminium" className={lienInterne}>
                  notre article sur les garanties et le SAV d&apos;une pergola ou d&apos;une véranda aluminium
                </a>
                . Appelez votre installateur sans attendre si l&apos;eau tombe au même endroit à chaque pluie
                ordinaire, si elle coule le long de la façade, si une lame ne ferme plus, si l&apos;eau ressort du
                poteau alors que le chéneau est propre, ou si elle ruisselle près de la motorisation ou d&apos;un
                éclairage intégré : dans ce dernier cas, ne manœuvrez plus la toiture en attendant.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Nous posons et entretenons des pergolas aluminium autour de Libourne et dans toute la Gironde. Si la
                vôtre vient de chez nous, décrivez-nous la fuite (où, quand, une photo) via{' '}
                <a href="/contact" className={lienInterne}>notre formulaire de contact</a> : nous saurons souvent
                avant de nous déplacer s&apos;il s&apos;agit d&apos;un réglage, d&apos;un nettoyage ou d&apos;un
                joint. Si elle a été posée par une autre entreprise, commencez par elle : c&apos;est elle qui répond
                de sa pose. Et si vous préparez un projet, voyez{' '}
                <a href="/pergolas" className={lienInterne}>nos pergolas bioclimatiques aluminium sur mesure</a> et{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations en Gironde</a>, où chéneaux et
                raccords à la façade sont pensés dès la pose.
              </p>
            </section>

            <Figure
              src="/images/blog/pergola-bioclimatique-fuite-eau-lames/pergola-aluminium-terrasse-maison-saint-pey-de-castets.webp"
              w={1200}
              h={800}
              alt="Pergola aluminium gris anthracite adossée à une maison au crépi jaune, au-dessus d'une terrasse bois, à Saint-Pey-de-Castets près de Libourne"
              caption="Notre pergola aluminium de Saint-Pey-de-Castets, dans le Libournais : pergola adossée à la façade, juste sous la gouttière de la maison, toiture fixe en panneaux opaques et translucides. Pas de lames ici, mais les mêmes points à surveiller qu'une bioclimatique : chéneau, descente et raccord au mur."
            />
          </div>
        </article>

        {/* FAQ */}
        <section className="py-section-padding bg-surface-container-low">
          <div className="max-w-4xl mx-auto px-6 md:px-16">
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary-dark">
              Questions fréquentes
            </span>
            <h2 className="font-headline-md text-headline-md text-primary mt-4 mb-12">
              Pergola bioclimatique qui fuit : vos questions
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
              Une fuite se lit avant de se réparer
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Une pergola bioclimatique qui goutte n&apos;est presque jamais une pergola à remplacer. Lames à régler,
              chéneau à vider, joint à remettre en place, raccord à la façade à reprendre, ou simple condensation à
              laisser s&apos;évaporer : où tombe l&apos;eau et quand elle tombe vous disent déjà l&apos;essentiel.
              Pas de mastic entre les lames, pas de manœuvre forcée, et un coup d&apos;œil aux chéneaux après la chute
              des feuilles. Nous posons et entretenons des pergolas aluminium à Libourne et dans toute la Gironde :
              décrivez-nous ce que vous observez, nous vous dirons ce qui se règle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Nous décrire ma fuite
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
