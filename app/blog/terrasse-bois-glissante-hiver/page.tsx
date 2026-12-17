import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { AUTEUR_REF } from '@/lib/data/navigation';
import JsonLd from '@/components/JsonLd';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

// Couverture : photo Lora Rikky, Pexels n° 19202489 (licence Pexels), recadrée 1200 × 800, webp.
const COVER = '/images/blog/terrasse-bois-glissante-hiver/platelage-bois-mousse-verte-humide-automne.webp';

export const metadata: Metadata = buildMetadata({
  title: 'Terrasse bois glissante en hiver : causes et remèdes',
  description:
    "Lames verdies, mousse, feuilles : pourquoi une terrasse bois devient glissante en hiver et ce qui marche vraiment, conseils d'artisan en Gironde.",
  keywords:
    'terrasse bois glissante, terrasse bois verte, mousse terrasse bois, antidérapant terrasse bois, lames rainurées ou lisses, entretien terrasse bois hiver, nettoyer terrasse bois, terrasse bois Libourne, terrasse bois Gironde',
  path: '/blog/terrasse-bois-glissante-hiver',
  ogImage: COVER,
  ogTitle: "Terrasse en bois glissante en hiver : d'où ça vient, et ce qui marche vraiment",
  ville: 'Libourne',
});

const lienInterne =
  'text-secondary-dark underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary transition-colors';

const SOURCE_CODIFAB = 'https://codifab.fr/actions-collectives/resistance-a-la-glissance-des-platelages';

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
        name: 'Terrasse bois glissante en hiver',
        item: 'https://lesprit-bois.fr/blog/terrasse-bois-glissante-hiver',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Terrasse en bois glissante en hiver : d'où ça vient, et ce qui marche vraiment",
    description:
      "Sur une terrasse en bois, ce qui glisse en hiver n'est presque jamais le bois lui-même mais le film d'algues, les mousses et les feuilles décomposées qui s'installent dans les zones d'ombre. Ce que disent les essais sur les lames lisses et rainurées, les bons gestes d'entretien, où ajouter de l'antidérapant et quand la glissance signale un problème de fond, en Gironde.",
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
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://lesprit-bois.fr/blog/terrasse-bois-glissante-hiver',
    },
    about: [
      { '@type': 'Thing', name: 'terrasse bois glissante' },
      { '@type': 'Thing', name: 'entretien terrasse bois' },
      { '@type': 'Thing', name: 'antidérapant terrasse' },
    ],
    areaServed: { '@type': 'AdministrativeArea', name: 'Gironde' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Pourquoi ma terrasse en bois devient-elle glissante en hiver ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Parce qu'en hiver, l'eau ne sèche plus sur les zones à l'ombre. Un film d'algues et de micro-organismes s'y installe, puis des mousses, et les feuilles tombées se décomposent en une pâte grasse. C'est ce dépôt qui glisse, bien plus que le bois lui-même. Il apparaît d'abord là où le soleil ne passe pas, sous les arbres, côté nord, au pied des murs et partout où l'eau stagne.",
        },
      },
      {
        '@type': 'Question',
        name: 'Des lames rainurées sont-elles moins glissantes que des lames lisses ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Pas d'après les essais. Une étude du FCBA financée par le CODIFAB et France Bois Forêt, publiée fin 2024, a testé des platelages en pin, chêne et ipé selon la norme d'essai NF EN 16165 : les classements de glissance sont identiques que la face supérieure soit plate lisse, plate rainurée ou bombée lisse. Seules les lames équipées d'inserts en résine à charges minérales ont obtenu un meilleur classement. Le choix du profil relève donc surtout de l'esthétique ; l'entretien et l'écoulement de l'eau comptent davantage.",
        },
      },
      {
        '@type': 'Question',
        name: 'Peut-on nettoyer une terrasse bois verte au nettoyeur haute pression ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Nous le déconseillons, surtout utilisé de près. Le jet arrache les fibres tendres en surface et laisse un bois pelucheux, plus rugueux, qui retient l'eau et accroche la saleté : la terrasse reverdit souvent plus vite qu'avant. Une brosse dure, de l'eau et un rinçage, passés dans le sens des lames, font le travail sans abîmer le bois.",
        },
      },
      {
        '@type': 'Question',
        name: 'Quelle solution antidérapante pour des marches de terrasse en bois ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Sur les marches, le seuil de porte et les abords de piscine, on peut rapporter des bandes ou des profils antidérapants vissés sur le nez de marche, ou poser des lames à inserts minéraux sur ces zones précises. Ces solutions améliorent l'adhérence, mais il faut vérifier leur tenue dans le temps et les garder propres : un insert encrassé perd une partie de son intérêt.",
        },
      },
      {
        '@type': 'Question',
        name: 'Faut-il mettre du sel sur une terrasse en bois verglacée ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Mieux vaut l'éviter. Le sel de déneigement peut marquer le bois, abîmer les finitions et attaquer les fixations métalliques, et il ruisselle vers la structure. Les matins de gel, le plus sûr reste de limiter le passage, de dégager la neige au balai ou à la pelle en plastique et, si besoin, de répandre un peu de sable sec à balayer ensuite.",
        },
      },
    ],
  },
];

const faq = [
  {
    q: 'Pourquoi ma terrasse en bois devient-elle glissante en hiver ?',
    r: (
      <>
        Parce qu&apos;en hiver, l&apos;eau ne sèche plus sur les zones à l&apos;ombre. Un film d&apos;algues et de
        micro-organismes s&apos;y installe, puis des mousses, et les feuilles tombées se décomposent en une pâte grasse.
        C&apos;est ce dépôt qui glisse, bien plus que le bois lui-même. Il apparaît d&apos;abord là où le soleil ne
        passe pas, sous les arbres, côté nord, au pied des murs et partout où l&apos;eau stagne.
      </>
    ),
  },
  {
    q: 'Des lames rainurées sont-elles moins glissantes que des lames lisses ?',
    r: (
      <>
        Pas d&apos;après les essais. Une étude du FCBA financée par le CODIFAB et France Bois Forêt, publiée fin 2024,
        a testé des platelages en pin, chêne et ipé selon la norme d&apos;essai NF EN 16165 : les classements de
        glissance sont identiques que la face supérieure soit plate lisse, plate rainurée ou bombée lisse. Seules les
        lames équipées d&apos;inserts en résine à charges minérales ont obtenu un meilleur classement. Le choix du
        profil relève donc surtout de l&apos;esthétique ; l&apos;entretien et l&apos;écoulement de l&apos;eau comptent
        davantage.
      </>
    ),
  },
  {
    q: 'Peut-on nettoyer une terrasse bois verte au nettoyeur haute pression ?',
    r: (
      <>
        Nous le déconseillons, surtout utilisé de près. Le jet arrache les fibres tendres en surface et laisse un bois
        pelucheux, plus rugueux, qui retient l&apos;eau et accroche la saleté : la terrasse reverdit souvent plus vite
        qu&apos;avant. Une brosse dure, de l&apos;eau et un rinçage, passés dans le sens des lames, font le travail
        sans abîmer le bois.
      </>
    ),
  },
  {
    q: 'Quelle solution antidérapante pour des marches de terrasse en bois ?',
    r: (
      <>
        Sur les marches, le seuil de porte et les abords de piscine, on peut rapporter des bandes ou des profils
        antidérapants vissés sur le nez de marche, ou poser des lames à inserts minéraux sur ces zones précises. Ces
        solutions améliorent l&apos;adhérence, mais il faut vérifier leur tenue dans le temps et les garder propres :
        un insert encrassé perd une partie de son intérêt.
      </>
    ),
  },
  {
    q: 'Faut-il mettre du sel sur une terrasse en bois verglacée ?',
    r: (
      <>
        Mieux vaut l&apos;éviter. Le sel de déneigement peut marquer le bois, abîmer les finitions et attaquer les
        fixations métalliques, et il ruisselle vers la structure. Les matins de gel, le plus sûr reste de limiter le
        passage, de dégager la neige au balai ou à la pelle en plastique et, si besoin, de répandre un peu de sable sec
        à balayer ensuite.
      </>
    ),
  },
];

export default function ArticleTerrasseBoisGlissanteHiverPage() {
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
              alt="Platelage en bois couvert de mousse verte et resté humide : le dépôt qui rend une terrasse bois glissante en hiver"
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
              <span className="text-secondary-fixed">Terrasse bois glissante en hiver</span>
            </p>
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-secondary">
              Guide · Terrasses bois
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mt-4 mb-6 max-w-4xl">
              Terrasse en bois glissante en hiver : d&apos;où ça vient, et ce qui marche vraiment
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
              <span>17 décembre 2026</span>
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
                Sur une terrasse en bois, ce qui glisse en hiver n&apos;est presque jamais le bois lui-même, mais ce qui
                s&apos;installe dessus : un film d&apos;algues et de micro-organismes, des mousses, des feuilles
                décomposées, dans les zones d&apos;ombre où l&apos;eau ne sèche plus. Le profil des lames, lisses ou
                rainurées, compte beaucoup moins qu&apos;on le croit ; l&apos;entretien, l&apos;exposition et
                l&apos;écoulement de l&apos;eau comptent bien davantage.
              </strong>{' '}
              C&apos;est une bonne nouvelle : dans la plupart des cas, une terrasse glissante se corrige sans changer un
              seul madrier, avec une brosse, de l&apos;eau et quelques réglages autour. Mais certains coins glissants
              signalent aussi un défaut de fond qu&apos;il vaut mieux repérer tôt. Voici comment faire la différence,
              avec ce que nous voyons chaque hiver sur les terrasses du Libournais.
            </p>
          </div>
        </section>

        {/* Corps */}
        <article className="pb-section-padding bg-surface">
          <div className="max-w-3xl mx-auto px-6 md:px-16 space-y-14">
            {/* 1. Le film vert */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce qui glisse vraiment : le film vert, pas le bois
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Passez la main sur une lame propre et sèche : elle accroche. Passez-la sur la même lame, à l&apos;ombre,
                un matin de décembre : elle est grasse, presque savonneuse. Entre les deux, le bois n&apos;a pas changé.
                Ce qui a changé, c&apos;est{' '}
                <strong className="text-primary font-semibold">la couche vivante qui s&apos;est installée en surface</strong>.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le film d’algues et de micro-organismes', 'invisible au début, puis verdâtre ou noirâtre. Il se développe dès qu’une surface reste humide longtemps, et c’est lui qui donne cette sensation de savon sous la semelle.'],
                  ['Les mousses', 'elles s’installent ensuite, surtout dans les joints entre lames et sur les bords. Gorgées d’eau, elles glissent et entretiennent l’humidité autour d’elles.'],
                  ['Les feuilles décomposées', 'une feuille sèche craque sous le pied ; une feuille qui pourrit sur place depuis des semaines devient une pâte qui se comporte comme un dépôt de boue, et nourrit à son tour le film vert.'],
                  ['La pellicule de gel', 'les matins froids, l’eau retenue par ces dépôts gèle en une fine couche. Sur un bois propre et bien drainé, il reste moins d’eau à geler.'],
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
                Tout ce petit monde a un point commun :{' '}
                <strong className="text-primary font-semibold">il lui faut de l&apos;eau qui dure</strong>. En été, la
                terrasse sèche en quelques heures et le film ne prend pas. En hiver, avec des journées courtes, un
                soleil bas et un air chargé d&apos;humidité, certaines zones ne sèchent plus du tout pendant des
                semaines. C&apos;est là, et seulement là, que la terrasse devient dangereuse. Comprendre pourquoi ce sont
                toujours les mêmes endroits, c&apos;est déjà avoir fait la moitié du chemin.
              </p>
            </section>

            {/* 2. Lisses ou rainurées */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Lames lisses ou rainurées : ce que disent les essais
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                C&apos;est la question qu&apos;on nous pose le plus, souvent au moment de choisir les lames : « Il faut
                prendre des rainurées, non, pour que ça ne glisse pas ? » L&apos;intuition est logique. Les essais disent
                autre chose.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Le FCBA, l&apos;institut technologique de la filière bois, a mené une étude financée par le CODIFAB et
                France Bois Forêt, dont le rapport final date de novembre 2024 et que le CODIFAB présente sur sa{' '}
                <a href={SOURCE_CODIFAB} className={lienInterne} target="_blank" rel="noopener noreferrer">
                  fiche consacrée à la résistance à la glissance des platelages
                </a>
                . Des platelages en <strong className="text-primary font-semibold">pin, chêne et ipé</strong> y ont été
                testés selon la norme d&apos;essai NF EN 16165, avec trois parements de face supérieure : plat lisse,
                plat rainuré et bombé lisse.{' '}
                <strong className="text-primary font-semibold">
                  Résultat : les classements de glissance sont identiques quel que soit le parement.
                </strong>{' '}
                Seules les lames équipées d&apos;inserts en résine à charges minérales ont obtenu un meilleur classement,
                avec, précise la fiche, une tenue dans le temps de ces inserts qu&apos;il faut s&apos;assurer de
                vérifier. Ces travaux doivent servir à proposer des classements de glissance dans le NF DTU 51.4, le
                document qui encadre la pose des platelages extérieurs en bois, actuellement en cours de révision.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Soyons honnêtes sur ce que l&apos;étude dit et ne dit pas. Elle compare des profils de lames entre eux ;{' '}
                <strong className="text-primary font-semibold">
                  elle ne traite ni de l&apos;encrassement, ni des mousses, ni du vieillissement d&apos;une terrasse
                  réelle
                </strong>
                . La conclusion que nous en tirons est donc un raisonnement d&apos;artisan, pas un résultat de
                laboratoire : si le profil ne change pas le classement d&apos;une lame neuve, ce qui fait glisser une
                terrasse en hiver ne peut pas venir principalement du profil. Cela rejoint ce que nous constatons sur le
                terrain : une terrasse rainurée verdie glisse, une terrasse lisse propre et bien drainée glisse peu.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Nous dirions même que les rainures ont un petit revers : elles retiennent davantage de terre, de débris
                et d&apos;eau dans leurs creux, et se nettoient moins facilement à la brosse. Choisissez donc votre
                profil pour son aspect et son confort sous le pied, et votre essence pour sa durabilité, comme nous
                l&apos;expliquons dans notre guide{' '}
                <a href="/blog/quel-bois-pour-terrasse-exterieure" className={lienInterne}>
                  quel bois choisir pour une terrasse extérieure
                </a>
                . Pour l&apos;adhérence, les vrais leviers sont ailleurs.
              </p>
            </section>

            <Figure
              src="/images/terrasse-bois-pool-house-noir.webp"
              w={736}
              h={981}
              alt="Terrasse en ipé à lames lisses le long d'une piscine à Moulon, en Gironde : lames lisses ou rainurées, le profil change peu la glissance"
              caption="Une plage de piscine en ipé à lames lisses, posée par nos soins à Moulon. Dans les essais du FCBA, lames lisses et rainurées obtiennent le même classement de glissance ; le profil lisse a en plus l'intérêt de se brosser facilement."
            />

            {/* 3. Pourquoi un coin glisse */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Pourquoi un coin glisse et pas le reste
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une terrasse n&apos;est presque jamais glissante partout. Elle l&apos;est sur une bande, dans un angle,
                au pied d&apos;une marche. Regardez où se trouvent ces zones : elles ont toujours une raison
                d&apos;être plus humides que le reste.
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['L’ombre portée', 'le pied d’un mur, l’ombre de la maison, un angle fermé : en hiver, le soleil bas n’y entre plus du tout, et l’eau du matin y est encore là le soir.'],
                  ['L’exposition nord', 'une terrasse ou une partie de terrasse tournée au nord reste humide quasiment tout l’hiver. C’est là que le film vert apparaît en premier.'],
                  ['Les arbres', 'ils cumulent l’ombre, les gouttes qui tombent longtemps après la pluie, les feuilles, et parfois les fleurs ou les fruits qui se décomposent sur les lames.'],
                  ['Les feuilles qui s’accumulent', 'contre un muret, dans un angle, sous un salon de jardin resté dehors : elles forment un tapis humide qui étouffe le bois.'],
                  ['Le jeu entre lames bouché', 'l’espace laissé entre deux lames sert à évacuer l’eau et à ventiler le dessous. Rempli de terre, d’aiguilles et de mousse, il ne joue plus son rôle : l’eau reste en surface.'],
                  ['L’eau qui stagne', 'une lame qui a tuilé et forme une petite cuvette, une descente de gouttière qui se vide sur la terrasse, une zone posée sans pente : partout où une flaque tient, le film vert suit.'],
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
                Ce repérage n&apos;est pas un exercice théorique : il vous dit où concentrer l&apos;entretien, et ce
                qu&apos;il faudrait corriger pour que la zone sèche mieux. Élaguer une branche basse, déplacer une
                jardinière, raccorder une descente d&apos;eau pluviale ou dégager les joints change parfois plus les
                choses qu&apos;un nettoyage complet.
              </p>
            </section>

            <Figure
              src="/images/blog/terrasse-bois-glissante-hiver/terrasse-bois-mouillee-feuilles-mortes-accumulees.webp"
              w={1200}
              h={900}
              alt="Feuilles mortes accumulées sur une terrasse en bois mouillée, contre une contremarche au pied d'un arbre"
              caption="Les feuilles finissent toujours au même endroit, ici contre une contremarche au pied d'un arbre. Laissées quelques semaines, elles gardent l'eau contre le bois et nourrissent le film vert. Photo Nika Alekseeva, Pexels."
            />

            {/* 4. Les bons gestes */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Cet hiver : les bons gestes, et ceux à éviter
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Pour rendre de l&apos;adhérence à une terrasse verdie, il n&apos;y a pas de produit miracle à acheter.{' '}
                <strong className="text-primary font-semibold">
                  Il s&apos;agit d&apos;enlever le dépôt sans abîmer le bois, puis d&apos;empêcher qu&apos;il revienne
                  trop vite.
                </strong>{' '}
                Les gestes qui marchent sont simples :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Ramasser les feuilles', 'au balai ou au râteau à feuilles, régulièrement pendant la chute, avant qu’elles ne se décomposent. C’est le geste le plus rentable de tout l’hiver.'],
                  ['Brosser à l’eau', 'une brosse dure (type brosse de pont) et de l’eau claire, passées dans le sens des lames, décollent le film vert sans attaquer les fibres. Insistez sur les zones repérées plutôt que sur toute la surface.'],
                  ['Rincer', 'un rinçage au tuyau d’arrosage évacue ce que la brosse a décollé, au lieu de le laisser se redéposer dans les joints.'],
                  ['Dégager les joints', 'une lame fine ou un grattoir de joint passé entre les lames rend à l’eau son chemin vers le bas.'],
                  ['Laisser sécher', 'profitez d’un épisode sec et venté pour intervenir : une terrasse brossée qui sèche bien reste propre plus longtemps.'],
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
                Et trois réflexes, pourtant très répandus, que nous déconseillons franchement :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le nettoyeur haute pression utilisé de près', 'le résultat est spectaculaire le jour même, mais le jet arrache les fibres tendres du bois en surface. La lame devient pelucheuse et rugueuse, retient davantage l’eau et offre plus de prise à la saleté : la terrasse reverdit souvent plus vite qu’avant, et le bois s’use à chaque passage.'],
                  ['Le sel de déneigement', 'il peut marquer le bois, abîmer une finition, attaquer les vis et fixations métalliques, et il finit sous la terrasse, sur la structure. Sous notre climat, la neige reste rare : quelques matins de gel se gèrent sans lui.'],
                  ['Les produits ménagers agressifs', 'les nettoyants chlorés ou fortement acides décolorent le bois, peuvent l’attaquer et ruissellent ensuite vers le jardin. Ils ne règlent pas la cause : si la zone reste à l’ombre et humide, le film revient.'],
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
                Les matins de gel, le plus sûr reste de limiter le passage, de dégager une éventuelle neige au balai ou à
                la pelle en plastique et, si un accès doit rester praticable, de répandre un peu de sable sec à balayer
                ensuite. Pour la protection du bois lui-même avant et pendant la mauvaise saison, nous détaillons ce qui
                se fait et ce qui peut attendre dans notre article{' '}
                <a href="/blog/traiter-bois-exterieur-avant-hiver" className={lienInterne}>
                  faut-il traiter le bois extérieur avant l&apos;hiver
                </a>
                .
              </p>
            </section>

            {/* 5. Antidérapant */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Marches, seuil de porte, abords de piscine : où ajouter de l&apos;antidérapant
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Une terrasse propre et bien drainée suffit dans la plupart des usages. Mais certains endroits cumulent
                le risque : on y change de niveau, on y passe avec les mains chargées, on y marche pieds nus et
                mouillés. C&apos;est là, et pas partout, que{' '}
                <strong className="text-primary font-semibold">
                  l&apos;antidérapant pour terrasse bois a vraiment du sens
                </strong>
                .
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Les marches et les nez de marche', 'le pied s’y pose en partie, souvent dans la pente du mouvement. Une chute y est plus grave qu’à plat. C’est la priorité.'],
                  ['Le seuil de la porte-fenêtre', 'on sort en chaussons, on rentre avec les semelles mouillées, et la zone est souvent à l’ombre d’un débord de toit.'],
                  ['Les abords de piscine', 'pieds nus, eau en permanence, enfants qui courent. Le sujet de la glissance s’y pose toute l’année, pas seulement en hiver.'],
                  ['Les passages obligés à l’ombre', 'l’allée vers l’abri ou le bûcher, longée par une haie, que l’on emprunte quel que soit le temps.'],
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
                Deux familles de solutions existent. Sur une terrasse en place, on peut{' '}
                <strong className="text-primary font-semibold">rapporter des bandes ou des profils antidérapants</strong>,
                vissés sur le nez de marche ou en travers d&apos;un passage : c&apos;est ciblé, rapide, et réversible. Sur
                une terrasse neuve ou une reprise, on peut poser{' '}
                <strong className="text-primary font-semibold">des lames à inserts</strong> sur les zones sensibles.
                C&apos;est la seule famille qui ressorte avec un meilleur classement dans l&apos;étude citée plus haut,
                pour des inserts en résine à charges minérales, avec la réserve que la fiche du CODIFAB formule
                elle-même : il faut s&apos;assurer de leur tenue dans le temps. Dans les deux cas, un antidérapant
                encrassé perd une partie de son intérêt ; il ne dispense pas de l&apos;entretien.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Pour une plage de piscine, le choix de l&apos;essence, de la finition et du dessin de pose se pense
                d&apos;emblée avec cette contrainte : nous y consacrons un guide complet,{' '}
                <a href="/blog/plage-piscine-bois-essences-pose" className={lienInterne}>
                  plage de piscine en bois : essences et pose
                </a>
                .
              </p>
            </section>

            <Figure
              src="/images/terrasse-bois-plots-gironde-3.webp"
              w={1000}
              h={1333}
              alt="Terrasse en bois posée devant une baie vitrée, avec une marche en nez de terrasse : zone prioritaire pour un antidérapant, en Gironde"
              caption="Sur l'une de nos terrasses en pin, en Gironde, la marche qui descend de la baie vitrée se loge dans l'angle du mur. C'est là qu'on sort en chaussons, et là qu'une bande antidérapante sur le nez de marche se justifie en premier."
            />

            {/* 6. Problème de fond */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Quand la glissance signale un problème de fond
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Parfois, on brosse, on rince, on ramasse les feuilles, et la même zone reverdit à peine sèche. Dans ce
                cas, le film vert n&apos;est plus le problème : c&apos;est un symptôme.{' '}
                <strong className="text-primary font-semibold">
                  Une terrasse qui reste mouillée en permanence à un endroit a souvent un défaut sous les lames.
                </strong>{' '}
                Quelques signes à vérifier :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['De l’eau qui stagne sous la terrasse', 'en regardant entre les lames avec une lampe, vous voyez une flaque, de la terre détrempée ou de la végétation qui pousse dessous. La terrasse ne peut pas sécher par le bas.'],
                  ['Une structure trop près du sol', 'lambourdes posées à même la terre ou noyées dans les feuilles, sans vide d’air ni écoulement : elles restent humides et transmettent cette humidité aux lames.'],
                  ['Des lames qui ramollissent', 'la pointe d’un tournevis s’enfonce facilement, le bois se délite en fibres, une lame fléchit ou sonne creux. C’est le signe d’un début de pourriture, à traiter avant que la structure ne soit touchée.'],
                  ['Des lames qui tuilent ou se fendent', 'une lame qui se creuse en cuvette retient l’eau à chaque pluie. Elle peut venir d’un mauvais sens de pose, d’un bois inadapté ou d’un dessous trop humide.'],
                  ['Des vis qui ressortent ou se tachent', 'autour des fixations, des auréoles noires ou du bois qui s’effrite indiquent que l’eau entre et ne ressort pas.'],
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
                Ces défauts ne se règlent pas avec une brosse. Ils tiennent à la façon dont la terrasse a été posée :
                hauteur sous lambourdes, écoulement de l&apos;eau, ventilation du dessous, choix des appuis. Nous
                expliquons ce qui fait une bonne structure dans notre guide{' '}
                <a href="/blog/terrasse-bois-structure-plots-lambourdes" className={lienInterne}>
                  terrasse bois : plots, lambourdes et structure
                </a>
                .
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                La bonne nouvelle, c&apos;est qu&apos;une terrasse touchée par endroits se reprend souvent sans tout
                démonter : remplacement des lames abîmées, reprise d&apos;une lambourde, amélioration de
                l&apos;écoulement. Notre article sur{' '}
                <a href="/blog/renover-terrasse-bois-existante" className={lienInterne}>
                  la rénovation d&apos;une terrasse bois existante
                </a>{' '}
                vous aide à faire la part entre ce qui se répare et ce qui doit être refait.
              </p>
            </section>

            {/* 7. Libourne et Gironde */}
            <section>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                Ce que nous faisons à Libourne et en Gironde
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-5">
                Autour de Libourne, l&apos;hiver est rarement rude, mais il est long et humide. Les brouillards de la
                vallée de la Dordogne et de l&apos;Isle s&apos;attardent le matin, les parcelles sont souvent bordées de
                haies, de chênes ou de platanes, et beaucoup de terrasses sont adossées à la façade nord ou à
                l&apos;ombre d&apos;une dépendance.{' '}
                <strong className="text-primary font-semibold">
                  Ce sont exactement les conditions où une terrasse bois verdit et devient glissante.
                </strong>{' '}
                C&apos;est pour cela que nous abordons le sujet en artisans, pas en vendeurs de produit :
              </p>
              <ul className="space-y-3 mb-5">
                {[
                  ['Le diagnostic sur place', 'nous repérons les zones qui glissent, leur cause (ombre, feuilles, joints, écoulement) et vérifions l’état des lames et de la structure en dessous.'],
                  ['Le nettoyage adapté', 'brossage et rinçage qui respectent le bois, dégagement des joints, conseils d’entretien pour votre terrasse et votre jardin.'],
                  ['La reprise de lames', 'remplacement des lames tuilées ou abîmées, reprise de lambourdes, correction de l’écoulement de l’eau, ajout d’antidérapant sur les marches et les seuils.'],
                  ['La pose d’une terrasse neuve', 'quand la terrasse est en fin de vie, nous la reconcevons pour notre climat : structure ventilée, pente, choix de l’essence et des zones antidérapantes dès le plan.'],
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
                Découvrez notre approche des{' '}
                <a href="/terrasses-bois" className={lienInterne}>terrasses en bois sur mesure</a>, voyez comment nous
                traitons ces détails dans{' '}
                <a href="/realisations" className={lienInterne}>nos réalisations en Gironde</a>, ou décrivez-nous votre
                terrasse glissante via notre{' '}
                <a href="/contact" className={lienInterne}>page contact</a> : quelques photos des zones concernées nous
                permettent souvent d&apos;orienter le diagnostic avant de nous déplacer.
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
              Terrasse bois glissante : vos questions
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
              Une terrasse qui sèche est une terrasse qui accroche
            </h2>
            <p className="text-on-primary-container font-body-lg text-body-lg mb-10">
              Une terrasse en bois glissante en hiver n&apos;est pas condamnée : enlever le film vert sans abîmer le bois,
              ramasser les feuilles, rendre à l&apos;eau son chemin et sécuriser les marches suffisent dans la plupart des
              cas. Quand la même zone reverdit sans cesse, c&apos;est le dessous qu&apos;il faut regarder. C&apos;est ce
              diagnostic que nous menons chez L&apos;Esprit Bois, entreprise qualifiée Qualibat, à Libourne et dans toute
              la Gironde, de la reprise de quelques lames à la pose d&apos;une terrasse pensée pour nos hivers humides.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/terrasses-bois"
                className="bg-secondary text-primary px-8 py-5 rounded-xl font-label-md text-label-md hover:bg-secondary-fixed transition-all active:scale-95"
              >
                Parler de ma terrasse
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
