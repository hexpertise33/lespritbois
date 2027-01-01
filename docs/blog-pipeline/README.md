# Pipeline éditorial — Blog L'Esprit Bois

Mémoire de la routine de publication (**un article tous les deux jours**, voir
le test de cadence juste en dessous).

---

## 🛑 À LIRE AVANT TOUTE RÉDACTION — le test de cadence

**Cadence depuis le 24/08/2026 : un article tous les deux jours.** La tâche
planifiée se déclenche tous les jours à 8h ; c'est ce test, et lui seul, qui
décide si elle publie. Il n'y a plus de jour « avec créneau » ni de jour « sans
créneau », plus de mardi ni de vendredi à retenir.

Cherche dans **tout** `lib/data/blog.ts` — pas seulement la première entrée :

1. Une entrée porte-t-elle la date d'**aujourd'hui** ?
2. Une entrée porte-t-elle la date d'**hier** ?

**Une seule réponse « oui » suffit à tout arrêter : ne publie rien**, signale-le
dans le résumé et arrête-toi là. Pas de veille, pas de rédaction, pas de build,
pas de deploy.

**Deux réponses « non » : publie un article, daté d'aujourd'hui.**

⚠️ **Ne teste pas seulement la première entrée du tableau.** C'était la règle
écrite après le double déclenchement du 10/08, et elle s'est révélée
insuffisante : dès qu'un article était écrit en avance, la première entrée
portait une date future et le test échouait. C'est la présence d'une entrée à la
bonne date, **n'importe où** dans le tableau, qui compte — pas sa position.

ℹ️ Le test se rattrape tout seul : si une exécution saute, deux jours passent
sans article et la suivante publie. Inutile de rattraper à la main, et
**interdit de rattraper en publiant deux articles d'un coup**.

ℹ️ **Pour repasser à un article par jour**, il suffit de supprimer la question 2
(« une entrée porte-t-elle la date d'hier ? »), ici et dans le SKILL.md de la
tâche. Rien d'autre ne change.


---

## 🛑 JAMAIS D'ARTICLE EN AVANCE — un run = un article daté du jour

Règle posée par David le 22/08/2026. Elle prime sur la réserve, sur l'alternance
des matières et sur toute envie de prendre de l'avance.

- **L'article publié porte toujours la date du jour même.** Jamais une date
  future, même si la réserve est pleine, même si le sujet du lendemain semble
  prêt, même si le run tombe tard le soir.
- **Un run = au plus un article.** Ne sers jamais les créneaux suivants
  « pendant qu'on y est ».
- **La veille ne publie rien.** Elle écrit ses propositions dans
  `docs/blog-pipeline/AAAA-MM-JJ.md` et passe les lignes du tableau « Sujets » au
  statut `proposé`. Elle ne crée aucune page `app/blog/<slug>/`, n'ajoute aucune
  entrée dans `lib/data/blog.ts`, ne build pas, ne pousse pas, ne déploie pas.
- **Réserve vide ≠ écrire en avance.** Le run du jour fait sa veille, **puis**
  rédige et publie **le seul article du jour** à partir d'un des angles trouvés.
  Les autres angles restent en réserve pour les jours suivants.

Pourquoi : l'écriture en avance est la cause de toute la confusion des 12–15/08
puis des 19–23/08. Dès qu'une entrée porte une date future, la tête du tableau
ment sur l'état du jour, les runs planifiés ne savent plus s'ils doivent publier,
et le contrôle « créneau déjà servi » a dû être réécrit deux fois. Le seul état
sain est : **une entrée par jour, écrite le jour même**.

Seule exception : une demande explicite de David dans la conversation (« écris
aussi l'article de demain »). Elle ne se déduit jamais du contexte, d'une réserve
confortable ni d'un run qui a du temps devant lui.

---

## Routine planifiée — un article tous les deux jours

Depuis le 26/07/2026, le blog fonctionne en **auto-publication sans relecture**.
Tâche planifiée locale `article-quotidien-lespritbois` : elle choisit un sujet
neuf dans la sémantique **bois et aluminium** de l'entreprise (élargie le
29/07/2026), rédige, illustre, **maille rétroactivement depuis deux articles
voisins**, build, commit, push ET déploie en prod (`npm run deploy`), vérifie le
HTTP 200, puis passe le sujet à `publié` ci-dessous. Gérable depuis la section
« Scheduled » de l'app.

⚙️ **Cadence : un article tous les deux jours, depuis le 24/08/2026** — cron
`0 8 * * *` (déclenchement quotidien), la publication étant filtrée par le test
de tête de fichier. Cette formulation remplace le cron `0 8 * * 2,5` (mardi et
vendredi) posé le 22/08, qui donnait le bon volume mais obligeait à raisonner
sur le jour de la semaine : les notes « prochain créneau » du présent fichier
s'en sont retrouvées en contradiction avec le cron dès le 23/08. Motif du
changement : lisibilité, pas volume — deux articles par semaine et un article
tous les deux jours sont des rythmes voisins.

La décision de ralentir, elle, date du 22/08 et tient toujours. Elle a été prise
sur l'audit SEO du jour, qui a constaté **20 articles publiés en 23 jours et
aucune page commerciale créée** sur la même période : 33 guides pour 5 pages de
gamme.

Les trois motifs, dans l'ordre :

1. **Le maillage ne suivait pas.** Les articles récents recevaient 2 à 3 liens
   internes contextuels, contre 19 à 45 pour les pages de gamme. Publier plus
   vite qu'on ne maille produit des pages quasi orphelines. D'où l'étape 4 bis
   de la routine : deux liens rétroactifs posés depuis des articles voisins,
   dans le même commit que l'article.
2. **Le retour commercial est indirect.** Un lecteur de guide est à deux clics
   de `/contact`. Le temps libéré va aux pages de gamme et aux pages de zone.
3. **Le rythme est un signal.** 3 500 mots par jour pour un artisan seul
   correspond au profil décrit par Google sous *scaled content abuse*. Le
   contenu est sourcé et honnête ; la cadence, elle, se lit dans le sitemap.

S'y ajoute un quatrième motif, apparu depuis : **la réserve de sujets est vide
et les créneaux saturent** (terrasse clos à cinq articles, carport à quatre). Un
rythme quotidien force à inventer un angle chaque jour, au risque que deux
articles se cannibalisent.

⚠️ **Ne pas compenser en publiant deux articles d'un coup.** Un run = au plus un
article. La règle « jamais d'article en avance » du 22/08 reste entière : une
réserve pleine n'autorise ni à prendre de l'avance, ni à rattraper.

L'ancienne veille bihebdomadaire `veille-blog-lespritbois` (Temps 1 sans
publication) est **désactivée** : l'auto-publication la remplace, la veille
étant faite par le run lui-même quand la réserve est vide.

## Workflow (mode automatique)

Un seul temps, entièrement automatique (routine `article-quotidien-lespritbois`) :
choix du sujet (réserve ci-dessous → sinon veille web pour un angle neuf, en
recoupant `lib/data/blog.ts` pour éviter les doublons) → rédaction
(`redacteur-bois`) → images (`iconographe-bois`) → maillage rétroactif → `npm run
build` → commit + push → `npm run deploy` → contrôle HTTP 200 → **signalement aux
moteurs (étape 8 bis)** → sujet marqué `publié`.

### Signalement aux moteurs — les deux gestes de l'étape 8 bis

**1. Ping IndexNow** (Bing, Yandex, Naver — clé déposée dans
`public/a0b43b04a9254681af50f9e95240c80b.txt`) :

```
curl -s -o /dev/null -w "%{http_code}\n" "https://api.indexnow.org/indexnow?url=https://lesprit-bois.fr/blog/<slug>&key=a0b43b04a9254681af50f9e95240c80b"
```

**2. Demande d'indexation Google Search Console** — exigence posée par David le
**25/08/2026** : chaque article part en demande d'indexation dès sa mise en
ligne. ⚠️ Google **n'utilise pas IndexNow** : le geste 1 ne dispense pas du 2.

Trois faits à connaître avant de chercher à l'automatiser autrement :

- **Aucune API ne fait ce geste.** L'API Indexing de Google est officiellement
  réservée aux pages `JobPosting` et `BroadcastEvent` — pas aux articles.
- **Le ping sitemap `google.com/ping?sitemap=` est mort** : Google l'a supprimé
  en 2023. L'appeler ne fait rien du tout.
- Le seul chemin réel est **l'interface Search Console**, pilotée par les outils
  Chrome sur le navigateur de David, où `sasecotoit@gmail.com` est connecté.

✅ **Accès autorisé en permanence.** David a donné l'accès en conversation le
**25/08/2026** : la routine ouvre Search Console dans son Chrome et clique
« Demander une indexation » **sans redemander la permission** à chaque run.
Portée strictement limitée à ce geste, sur les URL de `lesprit-bois.fr` : pas de
suppression d'URL, pas de modification des paramètres ni des utilisateurs de la
propriété, pas de sitemap redéclaré, aucune action sur un autre site ni ailleurs
dans le compte Google, et jamais de saisie de mot de passe.

C'est donc une étape **best-effort et non bloquante** : l'article est déjà en
ligne et vérifié en 200 quand elle s'exécute. Les échecs attendus — **quota
Search Console atteint** (constaté le 22/08 : l'interface a cessé d'accepter les
saisies après 4 URL), Chrome fermé, session expirée, interface modifiée — se
consignent dans le résumé et ici, et David reprend la main en trente secondes.
Ne jamais redéployer pour ça, ne jamais déclarer une demande faite sans avoir vu
la confirmation à l'écran.

📌 **`RESOURCE_ID` Search Console : `https://lesprit-bois.fr/`.** ⚠️ **Corrigé le
01/09/2026 — la valeur notée le 25/08 était fausse.** Le README indiquait
`sc-domain:lesprit-bois.fr` et décrivait une propriété de type domaine : cette
propriété **n'existe pas**, et toute adresse la portant renvoie « Désolé, vous
n'avez pas accès à cette propriété ». La propriété réelle est de type **préfixe
d'URL**, `https://lesprit-bois.fr/`, qui s'encode `https%3A%2F%2Flesprit-bois.fr%2F`
dans une query string.

⚠️ **Deuxième piège, à connaître avant de retenter : le compte.** Chrome ouvre
Search Console sur `dbertrand33570@gmail.com` (`/u/0/`), **qui n'a aucun accès à
la propriété**. Le compte propriétaire est `sasecotoit@gmail.com`, en **`/u/1/`**.
Un run qui oublie le préfixe verra le même écran de refus que s'il s'était trompé
de `resource_id`, et conclura à tort que l'accès est perdu. **Ne jamais rejouer
une authentification pour ça** : la session est déjà ouverte, il suffit du bon
préfixe. `&authuser=sasecotoit@gmail.com` marche aussi et redirige vers `/u/1/`.

✅ **L'adresse qui marche, à recopier telle quelle :**

```
https://search.google.com/search-console?resource_id=https%3A%2F%2Flesprit-bois.fr%2F&authuser=sasecotoit@gmail.com
```

⚠️ **19/12/2026 : `/u/1/` ne pointe plus vers `sasecotoit@gmail.com`** (écran
« Désolé, vous n'avez pas accès », autre compte connecté). Le compte est passé en
`/u/8/`, et son rang peut encore changer. Passer **toujours** par
`&authuser=sasecotoit@gmail.com`, qui redirige vers le bon rang, plutôt que par
un `/u/N/` codé en dur. Dans les consignes plus bas, lire `/u/1/` comme « le rang
de sasecotoit ».

**Run du 19/12/2026 : publié après validation de David.** Brouillon du 16/12
(`fenetre-baie-extension-ossature-bois-pose`) repris, redaté au 19/12, phrase
« nous n'en vendons pas » retirée (le magasin vend de l'aluminium). Commit
`c42e299`, version Cloudflare `885bdfd4-4195-482c-9d69-0a614a3e6649`, 200 × 3,
IndexNow 200, **« Indexation demandée » vue à l'écran**. Cover = chantier maison
de Génissac déjà vu dans le corps de cinq pages (pas de recadrage possible avec
`image-blog.sh`, qui n'accepte qu'une URL), figure 3 Pexels 34075580. Liens
rétroactifs depuis `isolation-ossature-bois-entre-montants` et
`hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire`. **Prochain créneau :
aluminium.**

⚠️ **L'inspection d'URL ne se construit pas à la main.** Passer l'URL de la page
dans `&id=` renvoie un 404 : vérifié le 25/08, puis **re-vérifié le 01/09 avec le
`resource_id` corrigé**, pour écarter l'hypothèse que le 404 venait seulement de
la mauvaise propriété. Ce n'était pas le cas : le 404 persiste. Le paramètre `id`
de la page d'inspection est un identifiant opaque attribué par Google
(`&id=XnVnLzmJbCU5yCpIu_XZyA`), pas l'URL encodée. **Ne pas refaire cet essai.**
Le chemin qui marche :

1. ouvrir `https://search.google.com/u/1/search-console?resource_id=https%3A%2F%2Flesprit-bois.fr%2F` ;
2. cliquer le champ « Inspecter n'importe quelle URL » tout en haut, saisir
   l'URL complète et valider par Entrée. Viser le champ aux coordonnées plutôt
   que par référence d'élément, la saisie ne prend pas toujours autrement ;
3. attendre l'inspection, puis cliquer « Demander une indexation » ;
4. Google lance d'abord un test de l'URL active, qui dure une trentaine de
   secondes. La confirmation « Indexation demandée, cette URL a été ajoutée à
   une file d'attente d'exploration prioritaire » n'arrive qu'après. Ne rien
   déclarer avant de l'avoir vue.

Renvoyer plusieurs fois la même URL ne sert à rien : Google précise que cela ne
modifie ni sa priorité ni sa position dans la file.

Le rapport des sitemaps se lit à la même adresse racine, utile pour vérifier que
Google a relu le fichier après une mise en ligne :

```
https://search.google.com/u/1/search-console/sitemaps?resource_id=https%3A%2F%2Flesprit-bois.fr%2F
```

État relevé le 01/09/2026 : `/sitemap.xml`, envoyé le 02/08/2026, **relu le
01/09/2026**, « Opération effectuée », **57 pages découvertes**, 0 vidéo. Le
sitemap est donc bien déclaré sur la bonne propriété et Google le relit : la
correction du `RESOURCE_ID` ne remet pas en cause les relevés de trafic et
d'indexation notés en août, qui portaient déjà sur cette propriété.

État constaté le 25/08/2026 : sitemap envoyé le 02/08/2026, relu le 25/08/2026,
« Opération effectuée », 53 URL découvertes, 38 pages indexées. Aucune exclusion
pour robots.txt ni pour balise `noindex`.

Garde-fous automatiques (pas de relecture humaine) : build bloquant, vérification
200 après deploy, anti-doublon de slug/angle et de cover, prudence factuelle
(aucun décret/seuil/chiffre inventé — source vérifiée ou formulation prudente).

Publication manuelle ponctuelle toujours possible via `/rediger-article`.
Voir la charte : `docs/blog-pipeline/ligne-editoriale.md`.

✅ **Article du 25/08 : maillage rétroactif rattrapé et indexation demandée.**
Deux sessions ont travaillé le même créneau en parallèle ce soir-là. La première
a écrit, illustré, buildé, déployé et vérifié `comparer-devis-pergola-postes-prix`
(commits `95e0be2` et `4c1a332`) — travail complet, sauf **l'étape 4 bis, qui a
été sautée** : l'article n'avait aucun lien entrant contextuel, seulement
l'index `/blog`. Rattrapé en `1ecbd71` par deux liens posés dans le fil du texte
depuis `pergola-bois-ou-bioclimatique` et `pergola-bioclimatique-aluminium-guide`,
aux deux endroits où ces articles parlent déjà de budget et de contenu de devis.
Vérifié en prod après deploy (version `89bafa1c`) : les trois URL en 200, et le
lien entrant présent dans le HTML servi.

Trois légendes ont aussi été corrigées au passage, l'iconographe ayant relu les
photos en zoom : l'appui « coulé » sous la terrasse, le « chéneau périphérique »
et le débord de toit qui aurait fixé la hauteur sous poutre — **aucune des trois
n'est lisible sur l'image**. Remplacées par ce que la photo montre vraiment.
C'est le même contrôle qui avait été demandé en août sur les légendes mensongères.

**Indexation (première application de l'étape 8 bis)** : IndexNow **200**, et
**demande d'indexation Search Console confirmée à l'écran** (« Indexation
demandée · Cette URL a été ajoutée à une file d'attente d'exploration
prioritaire »), via `sc-domain:lesprit-bois.fr`. ⚠️ **Le lien profond vers
l'inspection d'URL ne fonctionne pas** (`/search-console/inspect?resource_id=…&id=…`
renvoie un 404 Google) : passer par
`https://search.google.com/search-console?resource_id=sc-domain:lesprit-bois.fr`
puis coller l'URL dans la barre d'inspection en haut. À corriger dans les runs
suivants plutôt que de refaire l'essai.

ℹ️ Relevé au passage dans l'inspection, **sans gravité mais à surveiller** : la
page était déjà « Explorée, actuellement non indexée » (exploration du 25/08 à
21:03:44), avec « Aucun sitemap référent détecté » et « Aucune page d'origine
détectée ». C'est le comportement normal d'une page de deux heures, dont le
sitemap n'a pas encore été relu et qui n'avait alors aucun lien entrant — ce que
l'étape 4 bis vient précisément de corriger. À revérifier dans quelques jours.

⚠️→✅ **Bug hors périmètre, signalé par l'iconographe, CORRIGÉ le soir même** :
le logo `publisher` du JSON-LD pointait vers
`/images/source-adefrance/logo2026.png`, **qui n'existe pas sur le disque**, dans
**34 fichiers de `app/`**, avec des dimensions inventées par-dessus (350 × 150).
C'était une image cassée pour Google sur tout le blog. Corrigé par le commit
`291ef96` du 25/08 à 21h37 : chemin remplacé par `/icon-512.png`, la marque déjà
servie à la racine, avec ses dimensions réelles de 512 × 512, et aucun fichier
nouveau à déployer. Le gabarit `carport-bois-guide` faisant partie des fichiers
corrigés, les articles suivants héritent du bon chemin. Revérifié le 31/08 :
aucune occurrence de `logo2026` ne subsiste, et l'URL répond 200 en production.
**Ne pas reproposer cette correction.**

**03/09/2026 — run bloqué par le test de cadence, angle alu préparé pour le
04/09.** Le run planifié du 03/09 s'est arrêté sans rien publier : `lib/data/blog.ts`
ne porte aucune entrée du 03/09, mais bien une du **02/09** (« hier »). Comportement
voulu, rien à corriger. David a demandé dans la foulée de **préparer l'angle
aluminium du prochain créneau et de le mettre en réserve**, celle-ci étant vide
depuis le 01/09.

🎯 ✅ **PUBLIÉ le 04/09/2026** (statut `publié`, cette proposition n'est plus
en réserve) **: l'aluminium en bord de Bassin d'Arcachon.**

> Compte rendu du run en fin de section, sous « Run du 04/09/2026 ». La
> réserve est de nouveau **vide** : le prochain run devra faire sa veille.

| | |
|---|---|
| **Slug** | `pergola-aluminium-bord-de-mer-bassin-arcachon` |
| **Titre SEO** | « Aluminium et air salin : bien choisir au Bassin d'Arcachon » (58 caractères, dans la fenêtre 30–65) |
| **Mot-clé principal** | pergola aluminium bord de mer |
| **Secondaires** | air salin et embruns · thermolaquage Qualimarine · aluminium Bassin d'Arcachon · pergola littoral Gironde · corrosion galvanique visserie |
| **Matière** | aluminium — l'alternance est respectée (31/08 alu, 02/09 bois, 04/09 alu) |
| **Ville SEO** | Libourne, avec ancrage explicite Bassin d'Arcachon |

**Pourquoi cet angle et pas un autre.** La réserve alu ne proposait plus que
« clôture aluminium vs bois », largement consommé depuis par
`cloture-aluminium-lames-occultantes-guide` et
`garde-corps-terrasse-aluminium-ou-bois`. Trois raisons de retenir le littoral :

1. **Il sert une zone qu'on veut développer.** Le site a déjà quatre pages
   Arcachon (`/bassin-arcachon`, `/pergola-bassin-arcachon`,
   `/terrasse-bois-bassin-arcachon`, `/extension-ossature-bois-bassin-arcachon`)
   et le blog ne leur envoie presque rien. C'est le premier article qui aurait
   une raison honnête de pointer vers `/pergola-bassin-arcachon`.
2. **Le sujet est vierge et le besoin est réel.** L'air salin n'apparaît nulle
   part comme sujet : une seule mention dans l'article garanties, deux dans
   l'article entretien. C'est pourtant la première question d'un client du
   Bassin, et elle se joue **au devis**, pas à l'entretien.
3. **Il reste dans l'offre.** Pergolas et carports sont sur nos pages services.
   Contrairement au portail alu, écarté le 12/08 pour cette raison exacte, on ne
   promet rien qu'on ne pose pas.

**Plan pressenti (6 `<h2>`)** — à confirmer par le rédacteur :

1. Ce que l'air salin fait réellement à un profilé thermolaqué
2. À quelle distance de l'eau la question se pose vraiment (Arès, Andernos, Le Teich, La Teste : le Bassin n'est pas une zone homogène)
3. Ce qu'il faut exiger au devis : laquage, prétraitement, label du laqueur
4. Le détail qui décide : visserie et couples de métaux
5. L'entretien littoral, et en quoi il diffère de notre routine d'automne
6. Vent et exposition : ce que le Bassin ajoute au sel

⚠️ **Garde-fous propres à ce sujet — à relire avant d'écrire.**

- **Ne pas refaire l'exposé des labels.** `choisir-teinte-ral-aluminium` explique
  déjà Qualicoat et Qualimarine (8 occurrences). Le nouvel article les **cite et
  renvoie** vers lui ; il traite l'implantation, pas le nuancier.
- **Ne pas refaire la routine d'entretien.**
  `entretien-aluminium-pergola-veranda-revision-automne` tient le geste courant.
  Ici, uniquement **ce que le littoral change** (fréquence, rinçage à l'eau
  claire, points de rétention du sel).
- **Qualicoat et Qualimarine sont des labels du laqueur, pas nos certifications.**
  Même règle que PEFC et CTB B+ : on écrit « profilés laqués sous label
  Qualimarine », jamais « nous sommes certifiés Qualimarine ».
- 🚫 **Chiffres à NE PAS reprendre.** La veille les a fait remonter, mais ils
  viennent de blogs commerciaux, sans source primaire : « 80 microns minimum »,
  « 20 à 30 ans de résistance », « agression saline jusqu'à 20 km, 50 km en
  atmosphère humide », « quatre nettoyages par an ». À traiter **qualitativement**
  (« plus près de l'eau, plus souvent »), ou pas du tout. Rappel de la règle :
  épaisseurs, Uw/Ug, durées de garantie, DTU et normes exigent une source
  primaire vérifiée.
- ✅ **Sources vérifiées le 03/09, réutilisables telles quelles** : Qualimarine
  est un label **français délivré par l'ADAL**, organisme accrédité **COFRAC**
  (ISO/CEI 17065), là où **Qualicoat est international** ; il vise les
  menuiseries thermolaquées exposées aux **atmosphères sévères** (bord de mer,
  zones industrielles polluées) ; il repose sur un **prétraitement chimique
  renforcé** avant laquage, qui élimine la couche superficielle du profilé ; il
  est né à la suite de la vague de sinistres en zone littorale **à partir de
  1996**. Références : [qualimarine.fr](https://www.qualimarine.fr/),
  [ADAL](https://www.adal-aluminium.fr/thermolaquage-qualimarine/),
  [Profils Systèmes](https://www.profils-systemes.com/design-couleurs-labels/labels-garanties-de-laquage-des-profiles/label-qualimarine).
- ⚠️ **Visserie inox A2/A4 et corrosion galvanique** : le principe (éviter le
  couple aluminium / acier zingué, qui finit en coulures de rouille sur le
  profilé) est solide, mais **la source est un blog**. Soit le rédacteur trouve
  une source primaire, soit il l'écrit comme une **pratique de pose** de
  l'entreprise, sans norme ni référence chiffrée.

**Maillage (étape 4 bis) — les deux liens rétroactifs sont déjà repérés** :
depuis `choisir-teinte-ral-aluminium`, au passage sur Qualimarine, et depuis
`entretien-aluminium-pergola-veranda-revision-automne`, là où il évoque le bord
de mer. Les deux phrases existent déjà, il n'y aura pas de paragraphe à
fabriquer. Sortants : `/pergola-bassin-arcachon` et `/bassin-arcachon`.

**Images** : `source-adefrance/Pergolas-aluminium-Libourne-1..9.webp` en priorité.
⚠️ Aucune fausse géolocalisation : ce sont des chantiers de Libourne et de sa
région, **pas des chantiers du Bassin**. Les légendes doivent rester exactes, la
règle « Bassin d'Arcachon : zone ouverte sans chantier livré » vaut aussi pour
l'iconographie. Vérifier que la COVER retenue n'est pas déjà la cover d'un autre
article alu.

**Run du 26/09/2026 : publié, indexation demandée, réserve alu intacte (reste E).**
Test de cadence passé : aucune entrée du 26/09 ni du 25/09, la plus récente
étant le 24/09 (alu). L'alternance appelait le bois : veille courte, **angle E
laissé en réserve** pour le prochain créneau alu (il reste le seul angle en
réserve).

Publié : `ossature-bois-risque-incendie-gironde`, « Ossature bois et incendie en
Gironde : ce qui protège vraiment » (title). Trou mesuré avant d'écrire :
« incendie » et « feux » n'apparaissaient dans **aucun** des 46 articles.
Commit `8c9bdf7`, version Cloudflare `8a44f643-03c9-4795-a72a-a0f4ff53b0be`,
**200 confirmé trois fois** (article, deux articles maillés, accueil, /blog),
six images en 200, `datePublished` servi = `2026-09-26`, présent dans le sitemap,
les deux liens rétroactifs vérifiés dans le HTML servi : depuis
`abri-buches-bois-stockage-sechage` (le tas de bûches contre la façade, réserve
de combustible en lisière de pins) et `termites-gironde-ouvrage-bois-prevention`
(dernier paragraphe, principes de conception). IndexNow **200**. Search Console :
**« Indexation demandée » vue à l'écran** (même mode d'emploi, `/u/1/`, clic
champ en haut aux coordonnées).

**Sources vérifiées, réutilisables** (gironde.gouv.fr, page OLD) : OLD dans les
bois, forêts et landes de plus de 0,5 ha et une bande de 200 m autour ; 50 m
autour des constructions et 6 m de part et d'autre des voies privées ; en zone U,
tout le terrain ; le propriétaire de la construction débroussaille même chez le
voisin (accord valable 3 ans) ; arbres à moins de 3 m des constructions coupés,
aucune branche à moins de 2,5 m du sol ; **arrêté préfectoral du 17/10/2025** ;
contravention jusqu'à 1 500 €, franchise d'assurance majorée jusqu'à 5 000 €.
Côté feu : bois massif D-s2,d0 par défaut (sous conditions d'épaisseur et de
densité), vitesse de carbonisation écrite « moins d'un millimètre par minute »,
sans valeur précise. PPRIF cité prudemment, sans commune.

**Images** : cover = chantier maison `source-adefrance/IMG-20240712-WA0032.webp`
(extension bardée, baie coulissante noire ; reflet du photographe dans la vitre,
à remplacer si une meilleure photo arrive), figures maison déjà vues ailleurs
(isolant fibre, pare-pluie et tasseaux, extension douglas), deux Pexels
(29510796 bois carbonisé, 18508968 maison sous les pins, non géolocalisée).
Aucune photo ne montre une grille de pied de bardage : la légende décrit la lame
d'air ouverte sans prétendre montrer la grille. **Aucun chantier maison n'est
présenté comme en lisière de forêt.**

ℹ️ Deploy fait depuis un worktree à `origin/main` (avec `npm ci` réel, pas de
symlink), parce que le commit local `65dce83` (réalisation Saint-Martin-du-Bois,
ex-`7c19465`) est **toujours non poussé** : il n'est ni publié ni déployé, c'est
à David de décider.

**Run du 24/09/2026 : publié, indexation demandée, angle D consommé (reste E).**
Test de cadence passé : aucune entrée du 24/09 ni du 23/09, la plus récente
étant le 19/09. Alternance respectée (19/09 bois → 24/09 alu). Publié :
`remplacer-veranda-ancienne-aluminium-renovation`, « Remplacer une vieille
véranda par de l'aluminium en Gironde » (title). Commit `b9d60e7`, version
Cloudflare `94cccc99-393a-42d6-b9c8-e5a360fc0c3c`, **200 confirmé trois fois**,
six images en 200, `datePublished` servi = `2026-09-24`, présent dans le
sitemap, deux liens rétroactifs vérifiés dans le HTML servi (depuis
`veranda-aluminium-isolation-urbanisme-budget`, passage sur la condensation des
anciennes vérandas, et `renover-terrasse-bois-existante`, passage « à
l'identique » des formalités). IndexNow **200**. Search Console : **« Indexation
demandée » vue à l'écran** (même mode d'emploi, `/u/1/`, clic champ en haut).

**Sources vérifiées, réutilisables** : repérage amiante avant travaux (RAT)
obligatoire depuis le 19/07/2019 pour le donneur d'ordre, **particulier compris**
(arrêté du 16 juillet 2019, art. R4412-97 code du travail, décret n° 2017-899),
norme NF X 46-020, sanction jusqu'à 9 000 € ; formulé « maison construite avant
1997 ». Réfection à l'identique vs modification de l'aspect extérieur → DP
(R*421-17, fiche F17578). Aucun prix, Uw, garantie ni DTU.

**Images** : 3 recadrages inédits du chantier pergola alu de
Saint-Pey-de-Castets (originaux `contenu-source/pergola photo/WhatsApp…`,
même jardin que `realisations/*`), 3 photos Pexels (cover 7061662, 35600234,
20280067). L'entreprise n'a **aucune photo de véranda** : les figures maison sont
légendées « pergola ». À combler si un chantier véranda est photographié.

⚠️ **Incident de deploy (~5 min de 500 en prod, résolu).** Un commit local non
poussé du 20/09 (`7c19465`, réalisation Saint-Martin-du-Bois) traînait sur
`main` ; pour ne pas le publier à la place de David, le deploy a été fait depuis
un worktree à `origin/main` + l'article. Premier `npm run deploy` avec
`node_modules` **symlinké** vers le dépôt : bundle cassé, 500 stable y compris
sur workers.dev. Rollback sur `48d442f6`, puis `npm ci` réel dans le worktree,
`opennextjs-cloudflare upload`, preview testée 3 × 200, promotion. **Ne jamais
symlinker node_modules pour un build OpenNext.** `7c19465` reste **non poussé et
non déployé** : à David de décider.

**Run du 19/09/2026 : publié, indexation demandée, réserve alu intacte (D et E).**
Test de cadence passé : aucune entrée du 19/09 ni du 18/09 dans `lib/data/blog.ts`,
la plus récente étant le 14/09. Cinq jours sans article, la routine s'est
rattrapée toute seule comme prévu.

**Pourquoi un sujet bois, réserve non servie.** Les 13/09 et 14/09 étaient tous
deux aluminium, et la réserve ne contient plus que des angles alu (D et E).
L'alternance appelait le bois : veille courte, réserve **laissée intacte**, même
décision qu'au run du 11/09. D et E restent disponibles pour les prochains
créneaux alu.

Publié : `sol-argileux-gironde-etude-de-sol-extension`, « Sol argileux en
Gironde : l'étude de sol avant de construire ». Commit `041ba3d`, deploy version
`48d442f6-645d-4b13-aad5-b733c1ae0d09`, **200 confirmé trois fois**, cinq images
vérifiées en 200, `datePublished` servi = `2026-09-19`, présence dans
`/sitemap.xml` vérifiée, et les deux liens rétroactifs vérifiés présents dans le
HTML servi.

**Le trou était franc, et mesuré avant d'écrire.** Sur les 43 articles en ligne,
« géotechnique » n'apparaissait **nulle part**, « étude de sol » dans deux
fichiers seulement, et « retrait-gonflement » dans quatre, toujours en mention
d'une ligne (« l'argile du Libournais commande les fondations ») jamais
développée. C'est pourtant la première question structurelle en Gironde, et le
sujet sert `/constructions-bois` et `/constructeur-ossature-bois-gironde`.

**Base réglementaire vérifiée sur sources primaires, réutilisable telle quelle.**
⚠️ Piège évité : les articles **R112-5 à R112-10 du CCH, que renvoient encore
beaucoup de blogs et de résultats de recherche, ont été abrogés** par le décret
n° 2021-872 du 30 juin 2021 (recodification). La numérotation en vigueur est
**R132-3 à R132-8**, section « Prévention des risques liés aux sols argileux ».
Ne jamais citer la numérotation en R112.

- **R132-3** : quatre catégories d'exposition (forte, moyenne, faible,
  résiduelle) ; **seules « moyenne » et « forte »** déclenchent les obligations.
- **R132-4** : contenu de l'étude géotechnique **préalable** (celle du vendeur
  d'un terrain non bâti constructible, dite G1).
- **R132-5** : **étude géotechnique de conception** (dite G2), qui fixe les
  prescriptions constructives adaptées au sol et au projet.
- **R132-6**, cité entre guillemets dans l'article : « La durée de validité de
  l'étude géotechnique préalable [...] est de trente ans si aucun remaniement du
  sol n'a été effectué. »
- ⭐ **R132-7**, le cœur de l'article : les extensions échappent aux obligations
  « sous réserve que la superficie du projet soit inférieure à 20 m2 **et** que
  la nouvelle construction soit désolidarisée du bâtiment existant ». **Les deux
  conditions sont cumulatives** : une extension accolée n'est jamais exclue, même
  petite. À ne pas confondre avec les 20 m² de l'urbanisme, qui sont un tout
  autre seuil ; l'article le dit explicitement et lie vers
  `autorisation-urbanisme-abri-carport-pergola-2026`.
- **R132-8** : techniques particulières de construction, à défaut d'étude.
- **Arrêté du 9 janvier 2026** : met à jour la carte des zones exposées,
  applicable aux promesses de vente et contrats de construction **conclus à
  compter du 1er juillet 2026**, donc déjà en vigueur. C'est l'élément
  d'actualité. Confirmé par le Cerema. Amont : loi ELAN art. 68, décret
  n° 2019-495 du 22 mai 2019, arrêté du 22 juillet 2020.

Trois liens externes, un par ressource :
[ecologie.gouv.fr](https://www.ecologie.gouv.fr/politiques-publiques/retrait-gonflement-argiles-construction),
[Légifrance, section R132-3 à R132-8](https://www.legifrance.gouv.fr/codes/id/LEGISCTA000043818703/2021-07-01),
[Géorisques](https://www.georisques.gouv.fr/).

🚫 **Aucun pourcentage, aucun chiffre girondin.** Les « 55 % du territoire »,
« 61,5 % des maisons individuelles » et « 4 000 communes reclassées » circulent
partout mais **la page du Cerema n'en donne aucun** : écartés. Même chose pour la
part exposée de la Gironde et le nombre de communes en catastrophe naturelle,
qui ne viennent que de blogs commerciaux. L'article traite l'ampleur
qualitativement et **renvoie le lecteur à la vérification de sa propre adresse
sur Géorisques**, seule réponse honnête. Aucune profondeur de fondation, aucune
section, aucune distance aux arbres, aucun prix (budget renvoyé vers
`extension-ossature-bois-prix-m2`).

**Posture tenue : l'étude de sol n'est pas notre métier.** C'est un bureau
d'études géotechnique, tiers indépendant, qui la réalise et qui tranche ; nous
construisons avec ses prescriptions. Même posture que l'article surélévation.
Aucun type de fondation n'est promis avant étude : la section 6 présente
l'éventail comme des réponses que l'étude choisit.

✅ **Iconographie : cinq photos maison, zéro banque d'images, zéro IA.** Le fonds
`chantiers/` a fourni de quoi illustrer entièrement un sujet ossature bois, rien
n'a été pris dans `source-adefrance/` (dossier hétérogène). La COVER est un
**recadrage inédit** (1200 × 646) de
`chantiers/extension-ossature-bois-bardage-douglas-maison-pierre-gironde.webp`,
déposé sous le dossier du slug : l'original correspondait exactement au cadrage
voulu mais était **déjà servi six fois** dans le corps d'autres pages, le score
le plus haut du fonds. Contrôle anti-doublon étendu du 11/09 appliqué. Aucune
commune n'est citée dans les légendes, seulement « en Gironde », faute de
confirmation sur ces lots.

ℹ️ **Deux légendes réécrites** par l'iconographe : elles décrivaient des
dispositifs invisibles sur la photo. Et le cadrage « murs en atelier ou au
levage » n'existe pas dans le fonds, remplacé par le volume accolé fermé sous
pare-pluie. C'est la leçon du 13/09, à nouveau vérifiée : **demander des cadrages,
pas des dispositifs précis.**

⚠️ **Écart de brief à noter** : le brief annonçait 6 emplacements image, le
rédacteur n'en avait posé que 5 (1 COVER + 4 figures). Les 5 sont résolus, aucun
marqueur ne subsiste, mais le compte annoncé au sous-agent suivant doit être
relu plutôt que recopié du brief.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**« Indexation demandée » vue à l'écran**, avec le message « Cette URL a été
ajoutée à une file d'attente d'exploration prioritaire ». Mode d'emploi inchangé
et toujours valable : `/u/1/` + `resource_id=https%3A%2F%2Flesprit-bois.fr%2F`,
clic dans le champ d'inspection **à x ≈ 460, y ≈ 20 dans un cadre 1568 × 676**,
saisie, Entrée, une vingtaine de secondes d'inspection, puis « DEMANDER UNE
INDEXATION » **à x ≈ 1090, y ≈ 234**, et une trentaine de secondes avant la
confirmation. L'inspection a renvoyé « Cette URL n'a pas été indexée par
Google », « Aucun sitemap référent détecté », « Aucune page d'origine
détectée » : comportement normal d'une page d'une heure.

**Run du 14/09/2026 : publié HORS CADENCE sur demande explicite, réserve entamée (C consommé).**
⚠️ **Le test de cadence n'est pas passé, et c'est assumé.** `lib/data/blog.ts`
portait une entrée du 13/09, donc la question 2 du test répondait « oui » : le run
planifié du matin s'est arrêté sans rien publier, correctement. David a ensuite
demandé en conversation, explicitement, de publier l'angle C dans la foulée. C'est
la seule dérogation prévue, et elle ne se déduit jamais du contexte. Conséquence
assumée : deux articles sur deux jours consécutifs (13/09 et 14/09), ce que la
cadence d'un jour sur deux cherche précisément à éviter depuis l'audit du 22/08.
**L'article porte bien la date du jour, 2026-09-14 : aucune date future.**

Publié : `poser-pergola-aluminium-terrasse-bois-existante`, « Poser une pergola
aluminium sur une terrasse en bois existante ». Commit `3f56e0b`, deploy version
`37dd1a6d-65dc-4163-adf4-79bebbad1f33`, **200 confirmé trois fois**, cinq images
vérifiées en 200, `datePublished` servi = `2026-09-14`, présence dans
`/sitemap.xml` vérifiée, et les deux liens rétroactifs vérifiés présents dans le
HTML servi. IndexNow **200**. Search Console : **« Indexation demandée » vue à
l'écran**, propriété `https://lesprit-bois.fr/` sur `/u/1/`.

**Aucune valeur chiffrée, deux sources.** Le brief interdisait toute dimension de
platine, charge admissible, section normative, profondeur de massif et tout prix
(renvoi vers `comparer-devis-pergola-postes-prix` pour le budget). Tenu : l'article
reste qualitatif de bout en bout. Deux liens seulement, pris dans la liste vérifiée
de `ligne-editoriale.md` : CSTB (règles de l'art) et FCBA (durabilité du bois de
coupe).

✅ **Iconographie : la réserve alu n'était pas si épuisée qu'annoncé le 13/09.**
L'alerte du 13/09 visait les `source-adefrance/Pergolas-aluminium-*` (visuels
fournisseur LI-SU filigranés, ou pergolas sur terrasse carrelée). Mais le dossier
`realisations/` contenait encore une photo « pergola alu au-dessus d'un platelage
bois » jamais utilisée en cover :
`realisations/terrasse-bois-pergola-aluminium-libourne-7.webp`. Zéro banque
d'images, zéro IA, cinq photos maison dont trois recadrages déposés sous
`public/images/blog/<slug>/`. ⚠️ Cette cover apparaît en revanche dans le **corps**
de `/pergolas`, `/realisations`, `lib/data/zones.ts` et de trois articles alu :
réutilisation en corps, jamais en cover, ce qui reste conforme.

ℹ️ **Le sitemap n'est PAS à compléter à la main pour un article.** Le rédacteur a
signalé l'inverse en fin de mission : c'est faux et il ne faut pas le refaire.
`app/sitemap.xml/route.ts` importe `articles` depuis `lib/data/blog.ts` et génère
les entrées `/blog/<slug>` automatiquement. La liste en dur ne concerne que les
pages statiques hors blog. Vérifié sur le build et sur le sitemap servi en prod.

ℹ️ **Deux corrections de gabarit à connaître.** Le rédacteur avait remplacé
`key={img.src}` par `key={i}` dans `DuoFigure`, parce que deux marqueurs
`__IMAGE_A_SOURCER__` identiques provoquent une collision de clés React tant que
les vraies images ne sont pas posées ; l'iconographe l'a bien remis en
`key={img.src}` après sourcing. Et l'insertion de l'entrée `blog.ts` par script a
d'abord écrit des échappements `\u00e0` littéraux, valides en TypeScript mais
incohérents avec le reste du fichier : reconvertis en caractères accentués réels.

**Run du 13/09/2026 : publié, indexation demandée, réserve entamée (B consommé).**
Test de cadence passé : aucune entrée du 13/09 ni du 12/09 dans `lib/data/blog.ts`
(la plus récente était le 11/09). Le 11/09 étant un sujet bois, l'alternance
appelait l'aluminium : la réserve a été servie dans l'ordre de priorité, angle B.

Publié : `evacuation-eaux-pluviales-pergola-carport`, « Où part l'eau de votre
pergola ? L'évacuation des eaux pluviales ». Commit `4d46a14`, deploy version
`6d761bbd-a437-453e-8988-db66267c7f40`, **200 confirmé trois fois**, sept images
vérifiées en 200, `datePublished` servi = `2026-09-13`, présence dans
`/sitemap.xml` vérifiée, et les deux liens rétroactifs vérifiés présents dans le
HTML servi.

**Trois sources primaires, aucune valeur chiffrée.** Le brief prévenait que le
point sensible était le droit de l'écoulement entre voisins : vérifié avant
d'écrire, et réduit à trois textes, chacun lié à sa page Légifrance.

- **Article 640 du code civil** : les fonds inférieurs reçoivent les eaux qui
  découlent **naturellement, sans que la main de l'homme y ait contribué** ; le
  propriétaire supérieur **ne peut rien faire qui aggrave la servitude**.
  [LEGIARTI000006429847](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006429847).
  C'est le pivot de l'article : une couverture neuve qui concentre l'eau, c'est
  précisément de la main de l'homme.
- **Article 681 du code civil**, texte exact vérifié par WebFetch (version en
  vigueur depuis 1804), citable entre guillemets : « Tout propriétaire doit
  établir des toits de manière que les eaux pluviales s'écoulent sur son terrain
  ou sur la voie publique ; il ne peut les faire verser sur le fonds de son
  voisin. »
  [LEGIARTI000006430256](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006430256).
- **Article L2224-10 du CGCT** (zonage pluvial) : les communes ou leurs EPCI
  délimitent, après enquête publique, des zones où des mesures doivent être
  prises pour **limiter l'imperméabilisation des sols** et maîtriser le débit et
  l'écoulement des eaux pluviales.
  [LEGIARTI000046783819](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046783819).
  Conclusion tenue dans l'article : ça se vérifie **en mairie, commune par
  commune**, jamais par généralisation depuis Libourne.

🚫 **Aucun débit, section de descente, volume de cuve, surface de rétention,
coefficient de ruissellement, pluviométrie ni prix.** Même ligne que le 11/09 sur
les isolants : c'est un sujet où la tentation du chiffre est forte et où le
qualitatif suffit.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**demande d'indexation confirmée à l'écran** (« Indexation demandée · Cette URL a
été ajoutée à une file d'attente d'exploration prioritaire »). Le mode d'emploi
tient toujours : `/u/1/` + `resource_id=https%3A%2F%2Flesprit-bois.fr%2F`, clic
dans le champ d'inspection **à x ≈ 440, y ≈ 20 dans un cadre 1523 × 784**,
saisie, Entrée, dix secondes d'inspection, puis « Demander une indexation » **à
x ≈ 1040, y ≈ 226**, et une trentaine de secondes avant la confirmation.
L'inspection a renvoyé « Cette URL n'a pas été indexée par Google », « Aucun
sitemap référent détecté », « Aucune page d'origine détectée » : comportement
normal d'une page d'une heure, identique à tous les relevés depuis le 25/08.

⚠️ **Iconographie : la réserve de photos alu est épuisée.** Trois recadrages
inédits ont été produits dans
`public/images/blog/evacuation-eaux-pluviales-pergola-carport/` à partir de
`pergola-terrasse-bois-libourne-2/3/4.webp`, trois photos Pexels libres de droits
comblent le reste (réseau en tranchée, fût de récupération, flaque stagnante),
et la figure 5 est un **visuel fournisseur LI-SU** (`Carport-aluminium-Libourne-2.webp`),
légendé **sans commune ni « nos chantiers »** puisque ce n'est pas un chantier de
l'entreprise. 📌 **Constat à retenir : il ne reste plus aucune photo de chantier
aluminium inutilisée hors covers déjà prises.** Le prochain article alu devra
repartir sur des recadrages ou sur du libre de droits, à moins que les lots de
`contenu-source/` non traités ne soient dépouillés d'ici là.

ℹ️ **Le contrôle anti-doublon de cover a servi, dans sa version renforcée du
11/09.** La photo maison la plus évidente (`pergola-terrasse-bois-libourne-2.webp`)
n'était la cover d'aucun article mais était **déjà servie dans trois pages** :
c'est donc un recadrage paysage inédit (900 × 720) qui fait la cover. Le contrôle
étendu aux `src` du corps des pages, décidé après l'incident du 11/09, est
désormais appliqué.

⚠️ **Six légendes sur sept ont été réécrites par l'iconographe**, plus que
d'habitude : le brief demandait des dispositifs (chéneau en gros plan, dauphin,
regard ouvert, cuve avec trop-plein, affouillement au pied d'un poteau) qu'**aucune
photo disponible ne montre**. Les légendes décrivent donc ce qui se voit, et la
figure du pied de poteau, qui montre le poteau s'arrêtant au ras du platelage,
sert finalement mieux la thèse de l'article que le gros plan demandé. 📌 Leçon
pour les briefs suivants : demander des cadrages plutôt que des dispositifs
précis quand le fonds photo est contraint.

**Run du 11/09/2026 : publié, indexation demandée, réserve alu intacte (B à E).**
Test de cadence passé : aucune entrée du 11/09 ni du 10/09 dans `lib/data/blog.ts`
(la plus récente était le 09/09). La réserve ne contenait que des angles
**aluminium** alors que l'alternance appelait un sujet **bois** (06/09 bois,
09/09 alu) : veille web courte pour trouver l'angle, réserve laissée intacte.

Publié : `isolation-ossature-bois-entre-montants`, « Isolation d'une ossature
bois : quel isolant entre les montants ? ». Commit `5e0e7d5`, deploy version
`64ed46b3-855f-4192-9d67-0b15566f04d5`, **200 confirmé trois fois**, six images
vérifiées en 200, `datePublished` servi = `2026-09-11`, présence dans
`/sitemap.xml` vérifiée, et les deux liens rétroactifs vérifiés présents dans le
HTML servi.

**Pourquoi ce sujet.** Trou franc, mesuré avant d'écrire : **« laine de bois » et
« ouate de cellulose » n'apparaissaient nulle part sur les 40 articles**, alors
que l'isolant est la première question posée après le devis d'ossature, et que
la demande réelle en Gironde est l'ossature bois. Le sujet sert
`/constructions-bois` et `/constructeur-ossature-bois-gironde`, et il se branche
proprement sur l'article du 02/09 : l'isolation est exactement ce qui se joue au
moment du hors d'air.

**Trois faits sourcés portent l'article, réutilisables tels quels.**

- ⭐ **Le NF DTU 31.2 ne couvre pas encore les isolants à base de fibres de bois.**
  Le CSTB écrit : « Une révision du NF DTU 31.2 est en cours. Elle concerne la
  possibilité d'y introduire les isolants à base de fibres de bois », révision
  initiée après une décision de la CCFAT de faire passer dans le domaine
  traditionnel les panneaux et rouleaux de fibres de bois pour l'ITI de murs de
  locaux chauffés à faible et moyenne hygrométrie. En attendant, ces isolants
  relèvent d'un **Avis Technique ou d'un DTA**. Source :
  [CSTB, révision des NF DTU 27.1 et 31.2](https://www.cstb.fr/toutes-les-actualites/revision-nf-dtu-27-1-31-2).
  C'est le point contre-intuitif de l'article (« maison bois » ≠ « isolant bois
  d'office »), traité sans faire le procès de la fibre de bois : un isolant sous
  Avis Technique se pose très bien, c'est un document à demander au devis.
  ⚠️ **Fait daté** : la révision étant en cours, à revérifier avant de le
  réutiliser dans un futur article.
- **RE2020 et extensions** : applicable aux permis et déclarations préalables
  déposés depuis le **1er janvier 2022** pour une extension de maison
  individuelle de surface de référence **≥ 80 m²**, et depuis le **1er janvier
  2023** aux **autres extensions de bâtiments résidentiels**. Source :
  [portail RT-RE bâtiment, champ et calendrier d'application](https://rt-re-batiment.developpement-durable.gouv.fr/champ-et-calendrier-d-application-a1222.html).
  ⚠️ L'article **ne détaille aucun indicateur** (Bbio, Ic construction, DH) et ne
  donne aucun seuil de performance : le cas particulier est renvoyé au service
  urbanisme et au bureau d'études thermiques. Ne pas aller plus loin sans source.
- **Continuité du frein-vapeur et de l'étanchéité à l'air** : fiches pathologie
  de l'[AQC sur les défauts d'étanchéité à l'air](https://qualiteconstruction.com/ressource/fiches-pathologie-batiment/defauts-etancheite-air/)
  et sur les [désordres structurels des ossatures en bois](https://qualiteconstruction.com/ressource/fiches-pathologie-batiment/desordres-structurels-ossatures-bois/).

🚫 **Aucune valeur R, lambda, épaisseur, Sd, déphasage, densité, Q4 ni prix
d'isolant.** Tout le comparatif laine minérale / fibre de bois / ouate est
qualitatif. C'est le sujet où la tentation du chiffre est la plus forte de tout
le blog : les runs suivants doivent tenir la même ligne.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**demande d'indexation confirmée à l'écran** (« Indexation demandée · Cette URL a
été ajoutée à une file d'attente d'exploration prioritaire »). Le mode d'emploi
du 01/09 avec les coordonnées du 04/09 fonctionne toujours tel quel : `/u/1/` +
`resource_id=https%3A%2F%2Flesprit-bois.fr%2F`, clic dans le champ d'inspection à
**x ≈ 450, y ≈ 20 dans un cadre 1568 × 723**, deux secondes d'attente, saisie,
Entrée, puis « Demander une indexation » **à x ≈ 1090, y ≈ 234** dans le même
cadre. Compter une trentaine de secondes entre le clic et la confirmation.
L'inspection a renvoyé « Cette URL n'a pas été indexée par Google », « Aucun
sitemap référent détecté », « Aucune page d'origine détectée » : comportement
normal d'une page d'une heure, identique aux relevés du 25/08 au 09/09.

**Iconographie : cinq visuels maison sur six, et une permutation de cover
décidée après coup.** Deux recadrages inédits ont été produits dans
`public/images/blog/isolation-ossature-bois-entre-montants/`, dont un tiré de
`contenu-source/photos-chantiers-non-publiees/` (jamais servi sur le site
jusqu'ici). La sixième figure est une photo Pexels libre de droits pour la laine
minérale, légendée « Photo d'illustration », sans commune ni « nos chantiers ».

⚠️ **Permutation de cover, à retenir comme contrôle.** L'iconographe avait retenu
`/images/ossature-bois-isolation-fibre-gironde.webp` en cover : inédite comme
cover au sens strict du contrôle (aucun `image:` de `blog.ts`), mais **déjà
présente dans le corps de six pages du site**, dont trois articles de blog et
`/constructions-bois`. Elle montre par ailleurs des caissons **vides**, ce que
l'iconographe a correctement relevé en zoom. La cover est donc le recadrage
`isolant-entre-montants-ossature-bois-chantier.webp` (1120 × 840), qui montre
réellement l'isolant en place, et l'image des caissons ouverts est descendue en
figure 1 avec une légende reformulée. 📌 **Le contrôle anti-doublon de cover
gagnerait à regarder aussi les `src` du corps des pages, pas seulement les
`image:` de `blog.ts`.**

⚠️ Deux légendes ont encore été réécrites par l'iconographe pour ne décrire que
ce qui se voit, même contrôle que les 25/08, 02/09 et 09/09 : le matériau de
remplissage de la figure 1 n'est pas identifiable (la légende parle du
remplissage, pas de la famille d'isolant), et la membrane de la figure 5 porte
la mention lisible « membrane d'étanchéité à l'air », donc un **pare-vapeur** et
non un frein-vapeur hygrovariable : la légende le dit ainsi.

ℹ️ **Écart de route relevé par le rédacteur** : `/extensions` **n'existe pas**
dans le dépôt, contrairement à ce que la consigne de la routine laissait croire.
Les cibles réelles sont `/constructions-bois` et
`/constructeur-ossature-bois-gironde`. À ne plus demander.

~~**Réserve après ce run : B, C, D et E, inchangées**~~ → **B consommé le
13/09/2026**, ~~restent C, D et E~~ → **C consommé le 14/09/2026.** Restent
**D et E** (remplacement de véranda, délais de chantier alu), toutes deux
aluminium : le prochain créneau devra intercaler un sujet bois trouvé en veille.

**Run du 09/09/2026 : publié, indexation demandée, réserve entamée (A consommé).**
Test de cadence passé : aucune entrée du 09/09 ni du 08/09 dans `lib/data/blog.ts`
(la plus récente était le 06/09). Le créneau du 08/09 annoncé par le run du 06/09
n'a pas été servi : conformément à la règle, **rien n'a été rattrapé en double**,
le run du jour a simplement publié un article daté du jour. La réserve ayant été
rechargée le 06/09, **aucune veille web n'a été nécessaire** : l'angle A a été
pris tel quel, plan et garde-fous compris.

Publié : `couverture-pergola-carport-toiture-materiaux`, « Quelle couverture
choisir pour une pergola ou un carport aluminium ? ». Commit `c0dbd7c`, deploy
version `45e1013f-e2d5-4e01-bd52-886bd7eedb28`, **200 confirmé trois fois**, six
images vérifiées en 200, `datePublished` servi = `2026-09-09`, présence dans
`/sitemap.xml` vérifiée, et les deux liens rétroactifs vérifiés présents dans le
HTML servi. Alternance respectée : 04/09 alu, 06/09 bois, 09/09 alu.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**demande d'indexation confirmée à l'écran** (« Indexation demandée · Cette URL a
été ajoutée à une file d'attente d'exploration prioritaire »). Le mode d'emploi
du 01/09 fonctionne tel qu'il est écrit, coordonnées comprises : `/u/1/` +
`resource_id=https%3A%2F%2Flesprit-bois.fr%2F`, clic dans le champ d'inspection à
**x ≈ 450, y ≈ 20 dans un cadre 1568 × 723**, deux secondes d'attente, saisie,
Entrée. L'inspection a renvoyé « Cette URL n'a pas été indexée par Google », avec
« Aucun sitemap référent détecté » et « Aucune page d'origine détectée » :
comportement normal d'une page d'une heure, identique aux relevés du 25/08, du
04/09 et du 06/09.

**Iconographie : deux photos de banque assumées, et pourquoi.** Quatre des six
figures viennent de chantiers maison (`realisations/` et `source-adefrance/`).
Les deux autres ont été téléchargées sous licence Pexels dans
`public/images/blog/couverture-pergola-carport-toiture-materiaux/` : **nous
n'avons aucune couverture en verre feuilleté ni aucune tôle nervurée en
archive**, et illustrer la section « verre » avec une plaque translucide de
chantier aurait été un faux. Ni géolocalisation, ni « nos ouvrages » dans ces
deux légendes. La série fournisseur `Pergolas-aluminium-Libourne-1..9` n'a pas
été touchée, conformément à la note du 04/09, et les quatre
`Carport-aluminium-Libourne-*` ont été **ouverts un par un puis écartés** : `-1`
est dominé par un bardage bois, `-2` est flou et sa toiture opaque, `-3` a une
sous-face opaque, `-4` est la scène méditerranéenne déjà consommée en cover.

⚠️ **Deux légendes réécrites par rapport aux intentions du rédacteur**, même
contrôle que le 25/08 et le 02/09 : le « chéneau intégré » de la figure 1 n'est
pas visible sur la photo (le dépôt n'a toujours aucun gros plan de quincaillerie,
constat répété depuis le 15/08), et rien ne permet d'affirmer qu'il y a une âme
isolante derrière la sous-face opaque du duo. Les légendes ne décrivent donc que
ce qui se voit.

⚠️ **COVER portrait, cas nouveau à connaître** :
`realisations/pergola-aluminium-terrasse-bois-libourne-5.webp` fait **825 × 1100**.
C'est sans effet sur le rendu (le hero comme la carte d'index sont en
`object-cover` sur un conteneur à hauteur fixe), mais les `imageLargeur` /
`imageHauteur` de `blog.ts` doivent bien porter les dimensions réelles, pas le
1200 × 900 par défaut.

**Réserve restante : B, C, D et E** (eaux pluviales de pergola, pose sur terrasse
bois existante, remplacement de véranda, délais de chantier). Toutes alu : le
prochain créneau devrait intercaler un sujet bois, trouvé en veille.

**Run du 06/09/2026 : publié, indexation demandée, réserve toujours vide.**
Test de cadence passé : aucune entrée du 06/09 ni du 05/09 dans `lib/data/blog.ts`
(la plus récente était le 04/09). La réserve étant vide, veille web courte pour
choisir l'angle, puis publication de `garage-ossature-bois-permis-dalle-budget`,
« Garage en ossature bois : ce qu'on déclare, ce qu'on paie, ce qu'on prévoit ».
Alternance respectée : 02/09 bois, 04/09 alu, 06/09 bois.

Commit `41d135b`, deploy version `3cec17d0-212a-4627-9d9a-454f2a91ae70`,
**200 confirmé trois fois**, six images vérifiées en 200, `datePublished` servi
= `2026-09-06`, présence dans `/sitemap.xml` vérifiée, et les deux liens
rétroactifs vérifiés présents dans le HTML servi.

**Pourquoi ce sujet.** Le créneau carport est clos à quatre articles et le
créneau terrasse à cinq, mais le **garage fermé** n'avait jamais été traité :
c'est un ouvrage distinct du carport, pas un carport avec des murs. Trois points
sourcés portent l'article, et ils sont réutilisables :

- **L'article R111-22 du code de l'urbanisme déduit du calcul de la surface de
  plancher « les surfaces de plancher aménagées en vue du stationnement des
  véhicules motorisés ou non, y compris les rampes d'accès et les aires de
  manœuvres ».** Un garage ne crée donc quasiment pas de surface de plancher,
  mais il crée bien de l'emprise au sol, et c'est elle qui déclenche
  l'autorisation. Point non évident, vérifié sur Légifrance.
- **Un garage détaché n'est pas exonéré de taxe d'aménagement.** L'exonération de
  plein droit (art. 1635 quater D du CGI, 11°) ne vise que les surfaces de
  stationnement « strictement comprises ou intégrées dans la projection verticale
  de l'emprise du bâtiment » ; le BOFiP exclut explicitement les « garages
  autonomes » et « garages boxes ». Vérifié sur bofip.impots.gouv.fr
  (BOI-IF-TU-10-20-30-170).
- **Valeurs 2026 vérifiées, seules autorisées** : valeur forfaitaire de la surface
  de construction **892 €/m² hors Île-de-France**, exonération de plein droit
  **≤ 5 m²**, emplacement de stationnement extérieur **2 928 €/emplacement**.
  ⚠️ L'article **ne tranche pas** quelle assiette exacte s'applique à un garage
  détaché (au m² clos et couvert, ou au forfait par emplacement) : le texte
  renvoie à des modalités réglementaires, et le calcul est renvoyé au service
  urbanisme et au simulateur des taxes d'urbanisme d'impots.gouv.fr. **Ne pas
  trancher ce point dans un futur article sans source nouvelle.**

Dalle, ossature et couverture traités qualitativement : aucune épaisseur, aucun
dosage béton, aucune section de ferraillage, aucune règle NF C 15-100 chiffrée.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**demande d'indexation confirmée à l'écran** (« Indexation demandée · Cette URL a
été ajoutée à une file d'attente d'exploration prioritaire »). Le mode d'emploi
du 01/09 et la précision de coordonnées du 04/09 fonctionnent tels quels :
`/u/1/` + `resource_id=https%3A%2F%2Flesprit-bois.fr%2F`, puis **clic dans le
champ d'inspection à x ≈ 450, y ≈ 20 dans un cadre 1568 × 700**, saisie et
Entrée. L'inspection a renvoyé « Cette URL n'a pas été indexée par Google », avec
« Aucun sitemap référent détecté » et « Aucune page d'origine détectée » :
comportement normal d'une page d'une heure, identique aux relevés du 25/08 et du
04/09.

ℹ️ **Iconographie : la réserve alu signalée le 04/09 n'a pas été entamée**, le
sujet étant bois. Les six visuels viennent tous de chantiers maison
(`chantiers/` et `source-adefrance/`), sans téléchargement ni IA. Un recadrage
paysage 880 × 700 du levage sur dalle a été produit et déposé sous
`public/images/blog/garage-ossature-bois-permis-dalle-budget/` : l'original
portrait 880 × 1100 occupait plus de 1000 px de haut en pleine largeur.
⚠️ **Le dépôt ne contient aucune photo de garage** : pas de porte sectionnelle,
pas d'intérieur équipé, pas de dalle en cours de coulage. Les légendes le disent
pour ce que les photos sont (une annexe autonome, une extension, un carport) et
n'affirment rien d'invisible. C'est le sujet qui gagnerait le plus à être
re-illustré si David a un chantier de garage en archive.

~~**La réserve reste vide** : le prochain run devra faire sa veille web. Le créneau
suivant tombe le 08/09 (le 07/09 s'arrêtera, une entrée portant la date d'hier).~~
→ Réserve rechargée le 06/09 par cinq angles alu. **Le créneau du 08/09 n'a pas
été servi** ; le run suivant a publié le 09/09 (voir « Run du 09/09/2026 »).

**Run du 04/09/2026 : publié, indexation demandée, réserve de nouveau vide.**
Test de cadence passé sans ambiguïté : aucune entrée du 04/09 ni du 03/09 dans
`lib/data/blog.ts` (la plus récente était le 02/09). Publication de
`pergola-aluminium-bord-de-mer-bassin-arcachon`, sur l'angle mis en réserve la
veille, sans veille web supplémentaire : la proposition du 03/09 était complète,
plan et garde-fous compris.

Commit `fa80e05`, deploy version `e8da4bea-6b58-49d9-8f2c-d9b006d89f4a`,
**200 confirmé trois fois**, six images vérifiées en 200, `datePublished` servi
= `2026-09-04`, présence dans `/sitemap.xml` vérifiée. Alternance respectée :
31/08 alu, 02/09 bois, 04/09 alu.

**Étape 8 bis, les deux gestes ont abouti.** IndexNow : **200**. Search Console :
**demande d'indexation confirmée à l'écran** (« Indexation demandée · Cette URL a
été ajoutée à une file d'attente d'exploration prioritaire »). Le mode d'emploi
corrigé le 01/09 fonctionne tel qu'il est écrit : `/u/1/` + `resource_id=`
`https%3A%2F%2Flesprit-bois.fr%2F`, puis saisie dans le champ d'inspection en
haut. **Une précision à ajouter pour les runs suivants : viser le champ à
x ≈ 450, y ≈ 20 dans un cadre 1568 × 734.** Un premier clic à x ≈ 700 tombe à
droite du champ, la frappe part dans le vide et rien ne le signale. L'inspection
a renvoyé « Cette URL n'a pas été indexée par Google », avec « Aucun sitemap
référent détecté » et « Aucune page d'origine détectée » : comportement normal
d'une page d'une heure, identique au relevé du 25/08.

**Iconographie : les séries `Pergolas-aluminium-Libourne-*` ont été écartées**,
contrairement à ce que la proposition du 03/09 recommandait. Le réaudit visuel du
12/08 classe les neuf fichiers comme visuels fournisseur LI-SU, dont une scène
méditerranéenne : inutilisables dès qu'une légende parle de « nos ouvrages » ou
de Gironde. Les cinq figures viennent donc de `realisations/` (chantiers réels de
Saint-Pey-de-Castets) et la COVER de
`source-adefrance/construction-pool-house-aluminium-libourne-3.webp`, non
géolocalisée faute de commune confirmée. ⚠️ **À retenir pour la prochaine
proposition alu :** ne plus orienter l'iconographe vers `Pergolas-aluminium-*`.

⚠️ **Réserve d'iconographie à surveiller** : quatre des cinq figures viennent du
même chantier. La banque de photos alu réellement utilisable est étroite, et
l'iconographe estime qu'elle sera épuisée en trois articles alu de plus. Il
manque en particulier tout gros plan de visserie, de platine ou de boulonnerie.

**La réserve est de nouveau vide** : le prochain run devra faire sa veille web.

**Créneau du 02/09/2026 servi D'AVANCE, le 01/09 — dérogation explicite de
David.** ⚠️ C'est le seul cas où le garde-fou « jamais d'article en avance »
cède, et il faut que ce soit écrit noir sur blanc : David a demandé en
conversation, le 01/09, « publie l'article de demain maintenant ». La règle
prévoit exactement cette exception, et rappelle qu'elle **ne se déduit jamais du
contexte** : ni d'une réserve confortable, ni d'un run qui a du temps devant lui.
**Sans cette phrase de David, ce run n'aurait rien publié**, le test de cadence
bloquant le 01/09 (article daté du 31/08, donc « hier »).

Date retenue : **2026-09-02**, pas le 01/09. C'est « l'article de demain » qui
était demandé, et cette date préserve la cadence d'un jour sur deux (31/08 puis
02/09). Le dater du jour aurait collé deux articles. Le test de cadence du run
planifié du 02/09 trouvera cette entrée comme datée d'aujourd'hui et **ne
republiera pas** : c'est le comportement voulu, et c'est précisément pourquoi le
test cherche la date **n'importe où** dans le tableau plutôt qu'en première
position.

Publié : `hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire`. Commit
`cbe60db`, deploy version `94d5186c-a55c-4cbf-b6a2-6e1413900cfd`, **200 confirmé
trois fois**, cinq images vérifiées en 200, `datePublished` servi = `2026-09-02`.
Alternance respectée : 31/08 aluminium, 02/09 bois. ~~**La réserve est maintenant
vide**~~ : c'était la dernière proposition de la veille du 27/08. → **Regarnie le
03/09** par l'angle « aluminium en bord de Bassin » (note en tête de section).

Thèse : hors d'eau hors d'air n'est pas un niveau de finition mais une
**frontière contractuelle**. L'expression revient dix fois sur
`/constructions-bois` et n'était expliquée nulle part sur le blog, alors que
c'est la question du premier rendez-vous.

Prudence factuelle : trois liens externes, tous en liste blanche et vers trois
fiches différentes (F2034 garanties, FCBA durabilité, F1986 permis). **Aucun
pourcentage de second œuvre**, c'est le chiffre que tout le monde invente. Aucun
seuil RE2020, aucun DTU, aucun décret. Limite de métier posée : électricité et
gaz relèvent de professionnels qualifiés, la dommages-ouvrage se vérifie **avant**
de décider de faire soi-même. La section 5 renvoie l'exposé des trois garanties
à l'article du 31/08 au lieu de le refaire.

Images : cinq photos de chantier ossature bois du dépôt, aucun téléchargement.
Cover inédite `chantiers/ossature-bois-interieur-douglas-porte-vitree-gironde.webp`
(1200 × 900), qui montre littéralement l'état hors d'air. ⚠️ **Écart assumé sur
la figure 4, à retenir** : le pignon prévu par la veille
(`ossature-bois-pignon-bardage-douglas-acheve-gironde.webp`) a été écarté parce
que sa baie est **encore fermée par la membrane** et que deux échelles sont
appuyées en façade : l'ouvrage n'y est pas hors d'air, et la légende attendue
aurait été fausse. Remplacé par
`chantiers/ossature-bois-bardage-douglas-facade-tuiles-gironde.webp`. Deux autres
légendes reformulées pour ne décrire que ce que la photo montre. Aucune commune
écrite : les fichiers de `chantiers/` ne figurent pas dans la table des communes
réelles.

Maillage rétroactif (étape 4 bis) : deux liens contextuels dans le fil du texte,
depuis `extension-ossature-bois-prix-m2` (là où le prix au m² annonce inclure le
second œuvre courant) et `surelevation-ossature-bois-maison` (là où l'article
annonce son périmètre de livraison). 📌 **Les FAQ n'ont pas été touchées, et ne
doivent pas l'être** : leur texte est jumelé au JSON-LD `FAQPage`, et y glisser
un lien désaligne les deux. Poser les liens rétroactifs dans le corps.

**Indexation : IndexNow 200, et demande Search Console ✅ FAITE**, confirmation
relevée à l'écran (« Indexation demandée · Cette URL a été ajoutée à une file
d'attente d'exploration prioritaire »), avec l'adresse corrigée le matin même.
Deux notes de manipulation : **la première saisie dans la barre d'inspection ne
prend pas** si l'on tape juste après le chargement — cliquer le champ, attendre
deux secondes, taper, puis Entrée dans un appel séparé. Et le clic sur
« Demander une indexation » déclenche un **test de l'URL active d'une bonne
minute** (« Ce processus peut durer une minute ou deux ») : attendre la bannière
verte, ne rien conclure avant.

**Créneau du 31/08/2026 servi — la proposition A du 27/08 consommée.** Test de
cadence passé : aucune entrée au 31/08 ni au 30/08 dans `lib/data/blog.ts`, la
dernière datant du 27/08. ⚠️ Le **créneau du 29/08 n'a pas été servi** : la
veille du 27/08 avait laissé sa proposition A prête et datée « 2026-08-29 », mais
aucun run n'a publié ce jour-là. Conformément à la règle, **rien n'a été rattrapé
en double** : le run du jour a simplement pris la proposition A et l'a datée du
**31/08**, date du jour. La ligne du tableau « Sujets » a été redatée en
conséquence.

Publié : `garanties-sav-pergola-veranda-aluminium`, « Dans huit ans, qui répare
votre pergola ? Garanties, pièces détachées et SAV ». Alternance respectée :
27/08 bois (surélévation), 31/08 aluminium. Commit `8f2ac83`, deploy version
`95dfe8f1-44c0-41ff-9856-9e2aa696b2af`, **200 confirmé trois fois** sur
`https://lesprit-bois.fr/blog/garanties-sav-pergola-veranda-aluminium`, et les
cinq images vérifiées en 200 sur le domaine.

Thèse : ce qui tombe en panne sur une pergola en aluminium, ce n'est jamais la
structure mais le moteur, un capteur, un vérin de lames ou un store zip. Ce sont
des **éléments d'équipement dissociables**, donc du ressort de la garantie de bon
fonctionnement de **deux ans**, pas de la décennale de dix ans mise en avant sur
les plaquettes. Angle d'**après-signature**, complémentaire de l'article du 25/08
sur les devis, qui est celui d'avant-signature.

**Prudence factuelle, resserrée sur ce sujet.** Seule source chiffrée citée,
revérifiée ce jour : `entreprendre.service-public.gouv.fr/vosdroits/F2034`
(parfait achèvement 1 an, bon fonctionnement 2 ans sur les éléments d'équipement
dissociables, décennale 10 ans sur la solidité ou l'impropriété à destination,
et seuls les travaux déclarés au contrat d'assurance du constructeur sont
couverts). Aucune durée de garantie commerciale chiffrée : les « 25 ans de
laquage » et les « 5 ans de mécanismes » sont des arguments de poseurs qu'aucune
source primaire n'étaye. Aucune qualification juridique tranchée non plus :
l'article écrit noir sur blanc qu'il ne dira jamais « votre pergola est couverte
par la décennale », cela relève du cas d'espèce et du juge. Aucun article du code
civil, aucun DTU, aucune norme, aucun Uw, aucun prix de pièce ni de déplacement.
**À conserver comme modèle pour tout sujet garanties.**

Images : cinq visuels aluminium déjà au dépôt, aucun téléchargement. Cover
inédite `realisations/pergola-aluminium-toit-polycarbonate-libourne-6.webp`
(825 × 1100). Trois arbitrages de l'iconographe, tous dans le sens du contrôle
des 25 et 27/08 sur les légendes : `terrasse-bois-pergola-aluminium-libourne-7`
écartée de la figure 1 (elle **ne montre aucune lame**, la légende prévue aurait
décrit un organe absent), `Carport-aluminium-Libourne-1` écarté (bardage bois
dominant, sujet non alu) et `-2` écarté (piqué faible). Constat utile pour la
suite : **aucune photo maison ne montre de pergola bioclimatique à lames
orientables** — les huit clichés `realisations/` sont des toitures polycarbonate
ou verre. D'où le recours au visuel fournisseur, en légende produit neutre, dès
qu'une figure doit montrer des lames.

Maillage rétroactif (étape 4 bis) : deux liens contextuels posés dans le fil du
texte, depuis `comparer-devis-pergola-postes-prix` (à la fin des six questions à
poser avant de signer, comme septième question d'après-signature) et
`pergola-bioclimatique-aluminium-guide` (là où il conseille de garder le coffret
moteur accessible).

🔎 **Voies d'accès à Search Console : les trois testées le 31/08, les trois
fermées.** À lire avant de retenter, pour ne pas refaire le tour.

| Voie | État constaté le 31/08 |
|---|---|
| Extension **Claude in Chrome** | non connectée (4 tentatives). C'est la voie normale, celle qui a marché le 25/08. |
| Pont **Control Chrome** | `open_url` fonctionne (Chrome s'ouvre au bon endroit), mais `execute_javascript` et `get_page_content` répondent « Chrome is not running » : le réglage **Présentation ▸ Développeur ▸ Autoriser JavaScript depuis les Apple Events** est désactivé dans Chrome. |
| **computer-use** | refusé par conception : un navigateur ne peut être accordé qu'en **lecture seule**, donc voir l'écran oui, cliquer et taper non. |

⚠️ **Le lien profond d'inspection est bien mort, re-testé ce jour, ne pas
réessayer.** `/search-console/inspect?resource_id=…&id=…` renvoie un **404
Google** (titre de page « Error 404 (Introuvable) »), et la variante sans `id`,
`/search-console/inspect?resource_id=…`, **redirige vers la vue d'ensemble**.
Aucune des deux n'ouvre l'outil d'inspection. Le seul chemin reste : ouvrir
`https://search.google.com/search-console?resource_id=sc-domain:lesprit-bois.fr`
puis **coller l'URL dans la barre d'inspection en haut**.

👉 **Pour rendre l'étape 8 bis automatisable de nouveau**, une seule des deux
suffit : reconnecter l'extension Claude in Chrome (panneau latéral de Chrome,
même compte que l'app), ou cocher *Autoriser JavaScript depuis les Apple Events*
dans le menu Développeur de Chrome. Sans l'une des deux, tous les runs planifiés
échoueront sur cette étape et l'article restera à signaler à la main.

**Indexation : IndexNow 200 le 31/08. Demande Search Console ✅ FAITE le
01/09/2026**, au lendemain, l'extension Claude in Chrome n'ayant pas été
joignable pendant le run lui-même. Confirmation relevée à l'écran : « **Indexation
demandée · Cette URL a été ajoutée à une file d'attente d'exploration
prioritaire** ». État constaté juste avant la demande : « Cette URL n'a pas été
indexée par Google », « Aucun sitemap référent détecté », « Aucune page d'origine
détectée » — normal pour une page d'un jour, dont le sitemap n'avait pas encore
été relu et dont les deux liens entrants de l'étape 4 bis vivent sur des pages
que Google n'a pas ré-explorées.

📌 **C'est ce rattrapage qui a mis au jour le mauvais `RESOURCE_ID` du README**
(voir le bloc corrigé plus haut) : la première tentative du 01/09 a échoué sur un
« Désolé, vous n'avez pas accès à cette propriété », d'abord parce que Chrome
était sur `dbertrand33570@gmail.com`, puis parce que `sc-domain:lesprit-bois.fr`
n'existe pas. Les deux corrections sont désormais écrites en tête de section.
**Leçon** : un écran de refus d'accès ne veut pas dire que l'autorisation est
perdue, il veut d'abord dire qu'on frappe à la mauvaise porte.

**Réserve après ce run : une proposition** ~~qui tient le prochain créneau~~ →
**consommée dès le 01/09** (voir la note du 02/09 ci-dessus) : la proposition B
du 27/08, `hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire`, a été publiée
d'avance sur demande de David. **La réserve est donc vide.** La meilleure piste
suivante reste **la maison en A**, repérée le 27/08 et jamais traitée.

✅ **Logo `publisher` : rien à corriger, l'alerte était périmée.** Le résumé de
ce run l'avait d'abord annoncée « toujours ouverte » : c'était faux, la note du
25/08 avait simplement été recopiée sans être revérifiée. Le bug a été corrigé
**le soir même de son signalement**, par le commit `291ef96`. Vérifié aujourd'hui
sur trois plans : les **36** blocs `logo:` de `app/` et `lib/` pointent tous vers
`https://lesprit-bois.fr/icon-512.png` (aucune occurrence de `logo2026` ne
subsiste nulle part) ; le fichier `public/icon-512.png` fait bien **512 × 512**,
donc les dimensions déclarées sont exactes ; et l'URL répond **200** en
`image/png` en production, JSON-LD servi à l'appui. Audit complémentaire refait
au passage : les **83 chemins d'images littéraux** de `app/`, `lib/` et
`components/` existent tous sur disque, **aucun manquant**.

📌 **Leçon de méthode, à appliquer aux prochains runs** : une alerte trouvée dans
le README est datée, pas vivante. Avant de la recopier dans une nouvelle note,
la revérifier sur le code, sinon on la fait vivre indéfiniment. La règle mémoire
« si une note nomme un fichier ou un drapeau, vérifier qu'il existe encore »
s'applique aussi aux bugs qu'elle signale.

**Créneau du 27/08/2026 servi — réserve vide, sujet trouvé hors réserve.** La
veille du 24/08 notait « B tient le 27/08 », mais B (comparatif de devis de
pergola) avait été **promue au 25/08** après le retrait de la proposition A par
David : la réserve était donc **vide** ce matin, à l'exception de la cuisine
d'été (hors saison, programmée février-mars) et des aides financières (bloquée
sur sourcing). Test de cadence passé : aucune entrée au 27/08 ni au 26/08, la
dernière datant du 25/08.

Le sujet a été trouvé **dans l'offre plutôt que par veille web** : la
**surélévation à ossature bois**, publiée sous `surelevation-ossature-bois-maison`.
`/constructions-bois` lui consacre un bloc dédié et une question de FAQ depuis
toujours, et **aucun des 36 articles ne la traitait**. Elle ne cannibalise ni
`extension-ossature-bois-prix-m2` (agrandissement au sol) ni
`veranda-ou-extension-ossature-bois` (choix de la matière) : le mot-clé est
vertical, et c'est l'existant qui commande. Elle tombe en plein dans ce que
l'audit du 22/08 désigne comme la demande réelle, l'ossature bois en Gironde.

Thèse : une surélévation ne se décide pas sur la surface qu'on veut gagner mais
sur ce que la maison peut porter, l'étude de structure tranchant avant le premier
dessin ; second axe, on ouvre la toiture, donc la mise hors d'eau commande le
calendrier. Sept sections : surélever ou s'étendre au sol, ce que l'existant doit
porter, pourquoi l'ossature bois, urbanisme et hauteur du PLU, dépose de toiture
et mise hors d'eau, escalier/réseaux/raccords, budget et déroulé en Gironde.

Prudence factuelle : deux sources vérifiées le jour même, service-public.gouv.fr
**F36777** (DP jusqu'à 40 m² en zone U dotée d'un PLU, 20 m² sinon, permis
au-delà, permis dès 20 m² créés si le total dépasse 150 m², architecte au-delà de
150 m² de surface de plancher totale après travaux) et **F23263** (taxe
d'aménagement 2026 : 892 €/m² hors IDF, 1 011 € en IDF, abattement de 50 % sur
les 100 premiers m² d'une résidence principale, exonération ≤ 5 m²). Aucune
hauteur de PLU chiffrée, renvoi mairie. Aucun poids au m², aucune charge
admissible, aucun ratio béton/bois, aucun DTU, aucun Eurocode, aucun décret,
aucun seuil RE2020, aucun délai d'instruction chiffré. Limite de métier posée
noir sur blanc : l'étude de structure est l'affaire d'un bureau d'études.

⚠️ **Un chiffre inventé a été retiré avant le build.** Le rédacteur avait écrit
qu'une surélévation revient « couramment de 10 à 30 % de plus » qu'une extension
au sol, présenté comme constaté sur nos chantiers 2026, **et l'a signalé lui-même
comme une inférence sans donnée interne**. Les trois occurrences (JSON-LD FAQ,
FAQ visible, corps) ont été remplacées par une formulation qualitative. À retenir :
la réserve spontanée d'un sous-agent sur un chiffre est un signal, pas une
formalité.

✅ **Images : cinq vraies photos de chantier, zéro téléchargement.** Le lot
`public/images/chantiers/` (8 photos d'ossature bois girondines) n'avait jamais
servi de cover à un article. Cover inédite :
`chantiers/ossature-bois-couverture-tuiles-posee-gironde.webp` (1200 × 900).
⚠️ **Le dépôt n'a aucune photo de surélévation réelle, ni de levage à la grue** :
les cinq visuels montrent des constructions et une extension. L'iconographe a
réécrit l'`alt` du hero et les quatre légendes du squelette, qui décrivaient des
scènes inexistantes (jonction arase/lisse basse, mur levé à la grue, mise hors
d'eau). Chaque légende dit désormais ce que l'image montre, puis le principe
transposable, sans jamais présenter une construction neuve comme une
surélévation. Même contrôle que le 25/08.

**Maillage rétroactif (étape 4 bis) fait dans le même commit** : un lien depuis
`extension-ossature-bois-prix-m2`, à l'endroit où l'article dit que le PLU peut
durcir emprise et gabarits, et un depuis `veranda-ou-extension-ossature-bois`, à
l'endroit où il explique qu'on ne laisse jamais la maison ouverte aux
intempéries. Les deux liens ont été **vérifiés présents dans le HTML servi** en
prod, pas seulement dans le source.

Build normal dans `~/Projets/lespritbois` (64 pages), version `1e40e63b`.
**Trois salves de curl en 200 d'emblée, aucun 404**, et les cinq images en 200.
IndexNow **200**. **Demande d'indexation Search Console confirmée à l'écran**
(« Indexation demandée · Cette URL a été ajoutée à une file d'attente
d'exploration prioritaire »), sans quota atteint.

📌 **Le lien profond d'inspection marche, à condition de ne pas le fabriquer.**
Confirmation de la note du 25/08 : on ouvre
`https://search.google.com/search-console?resource_id=sc-domain:lesprit-bois.fr`,
on clique le champ d'inspection en haut **aux coordonnées** (~458, 20), on saisit
l'URL et on valide. Google réécrit alors l'adresse avec son `id` opaque à lui.
L'inspection a répondu en une quinzaine de secondes, et la confirmation
d'indexation en une trentaine après le clic.

ℹ️ Relevé au passage, **normal pour une page d'une heure** : « Cette URL n'a pas
été indexée », « Aucun sitemap référent détecté », « Aucune page d'origine
détectée ». C'est le même constat qu'au 25/08 ; les deux liens de l'étape 4 bis
sont précisément là pour y remédier.

➡️ **Prochain créneau : le 29/08** (test de cadence : le 28/08 doit s'arrêter,
une entrée portant la date d'hier). ⚠️ **La réserve est vide** : il ne reste que
la **cuisine d'été** (hors saison, à sortir en février-mars) et les **aides
financières véranda/pergola** (bloquée faute de source primaire, à ne pas rouvrir
sans). Une **veille web est obligatoire au prochain run**, comme le prévoyait
déjà la note du 24/08. Après deux articles bois (23/08 claustra, 27/08
surélévation) encadrant un sujet pergola, l'alternance appelle plutôt un sujet
**aluminium**.

## Sujets en réserve prioritaires

Toute la réserve **bois** a été consommée au 29/07/2026 : dernier sujet
prioritaire (bardage) publié le 28/07 sous `bardage-bois-facade-essences-pose`,
dernière idée (filière bois local) le 29/07 sous
`bois-local-pin-maritime-douglas-gironde`.

La réserve a été **rechargée le 29/07/2026 avec les sujets aluminium** (carport,
pergola bioclimatique, véranda, extension, protections solaires) : voir « Idées
de sujets en réserve » plus bas. C'est là que doivent piocher les prochains
articles.

✅ **Seconde recharge aluminium le 06/09/2026, à la demande de David** : cinq
angles neufs au statut `proposé` (couverture de toiture, évacuation des eaux
pluviales, pose sur terrasse bois existante, remplacement d'une véranda
ancienne, délais de fabrication et de pose). Ils sont détaillés, avec plan,
mots-clés, garde-fous anti-doublon et liens d'étape 4 bis, **en tête de la
section « Idées de sujets en réserve »**. Le prochain run n'a donc pas à faire
de veille web : il prend le premier angle disponible et le date du jour même.

✅ **Panne iCloud RÉSOLUE le 13/08/2026 — le dépôt a déménagé.** Le dossier de
travail est désormais **`~/Projets/lespritbois`**, hors iCloud. `npm run build`
y passe en **17 s**, contre un figeage indéfini auparavant. Le contournement
`/tmp/iso` décrit ci-dessous **n'a plus lieu d'être** ; il est conservé pour
mémoire. ⚠️ Un simple `mv` depuis l'ancien emplacement s'est bloqué (la panne
empêchait sa propre correction) : le déménagement s'est fait par `git clone`
depuis GitHub, en recopiant à la main le non-versionné (`lesprit-bois.fr-audit/`,
`.claude/settings.local.json`) puis `npm install` + `npm approve-scripts` paquet
par paquet. L'ancien dossier `~/Documents/projet/lespritbois` reste sur le disque
en secours, à supprimer par David quand il le jugera bon.

⚠️ **Historique de la panne (04/08/2026), conservé pour comprendre les incidents
passés.** Le dépôt était dans `~/Documents/projet`, **synchronisé par iCloud
Drive**. Depuis un `CKUnderlyingErrorContainerReset` du 02/08 à 22h06, le démon
`fileproviderd` est bloqué en attente ininterruptible et `brctl status` montre un
backlog en `pending-scan` sous `/Documents/projet` (17 tentatives). Conséquence :
toute **création massive de fichiers** dans le dépôt est paralysée — `next build`
reste indéfiniment sur « Creating an optimized production build », sans jamais
échouer ni rendre la main. L'I/O brut est pourtant sain (8 Go/s) : seul le
parcours/écriture en masse via iCloud est touché. C'est la vraie cause du blocage
du 03/08, longtemps attribué à tort à un « souci d'environnement local » vague.

**Contournement qui fonctionne** : cloner le dépôt hors iCloud (`/tmp` n'est
pas synchronisé), committer/pousser normalement depuis le dépôt réel (les
opérations git restent rapides, seule la création massive de fichiers via
`next build`/`opennextjs-cloudflare` est touchée), puis builder **et déployer**
depuis la copie hors iCloud :

```
git clone --no-hardlinks --local . /tmp/iso
cd /tmp/iso && npm install && npm run build && npm run deploy
```

⚠️ **Incident du 04/08/2026 — NE PAS symlinker `node_modules`.** La première
version de ce contournement liait `node_modules` du dépôt réel
(`ln -sfn "$PWD/node_modules" /tmp/iso/node_modules`) au lieu d'un vrai
`npm install`. Le build passait, mais le Worker déployé plantait en 500 sur
**tout le site** (accueil et articles existants inclus) avec l'erreur `Dynamic
require of "/.next/server/middleware-manifest.json" is not supported` :
Next.js résout sa racine de projet via `node_modules`, et un symlink pointant
hors de `/tmp/iso` casse cette résolution dans le bundle Worker. Correction
appliquée en urgence : `rm` le symlink, `npm install` (+ `npm approve-scripts`
pour esbuild/sharp/workerd, bloqués par défaut) puis rebuild/redeploy réels
depuis `/tmp/iso` — site rétabli en quelques minutes. **Toujours faire un vrai
`npm install` dans le clone**, jamais de symlink vers le `node_modules` du
dépôt réel.

Correctif durable à faire côté machine (nécessite David) : relancer la
synchronisation iCloud, ou sortir `projet/` de `~/Documents` pour l'isoler
d'iCloud. Tant que ce n'est pas fait, le contournement ci-dessus reste requis.

⚠️ **Sessions concurrentes — le point le plus dangereux.** Le 04/08, une
exécution restée vivante depuis le 03/08 relançait des
`rm -rf .next && npm run build` en parallèle : deux builds qui se détruisent
mutuellement le `.next`. Vérifier `pgrep -f "next build"` avant de conclure, et
ne pas tuer les processus d'une autre session en boucle — c'est sans effet, elle
respawn. Surtout : **cette autre session déploie aussi en production**. Elle a
mis en ligne la version `8b1d1ec1` (04/08 06:36 UTC) par-dessus un rollback, et
le site répondait 500. Avant de conclure quoi que ce soit sur l'état de la prod,
vérifier quelle version est réellement déployée :
`npx wrangler deployments status`.

⚠️ **Distinguer un 500 transitoire d'un site réellement cassé.** Après *tout*
changement de version, les premières requêtes sur les routes ISR (`/`,
`/sitemap.xml`, `/rss.xml`, les articles) renvoient des 500 le temps que le cache
se repeuple, puis passent à 200 en ~30 s. Ne pas conclure sur une seule salve de
`curl` : **re-tester 3 fois espacées**. Le vrai symptôme du worker cassé
(symlink `node_modules`, ci-dessus) est différent — un 500 **stable**, sur
toutes les routes, y compris l'URL `*.workers.dev` directe.

✅ **Valider une version sans exposer le trafic.** Plutôt que `npm run deploy`
qui promeut directement, préférer en environnement dégradé :

```
cd /tmp/iso && npx opennextjs-cloudflare build && npx opennextjs-cloudflare upload
# tester la « Version Preview URL » renvoyée, puis seulement :
npx wrangler versions deploy <version-id>@100% --yes
```

C'est ce qui a permis, le 04/08, de confirmer la version saine avant de la
mettre en ligne, et de sortir de l'alternance rollback / redeploy à l'aveugle.

**Prochain créneau (06/08/2026)** : le 05/08 a consommé la piste **rénovation
d'une terrasse existante** sous `renover-terrasse-bois-existante` (bois ; thèse :
le grisaillement est esthétique et réversible, c'est l'état de la sous-face qui
décide entre poncer, remplacer les lames et tout déposer — diagnostic en trois
gestes, dégrisage/ponçage/saturateur dans l'ordre, remplacement lame par lame,
quatre scénarios de budget 15 → 150 €/m² posé). Le build est repassé normalement
dans le dépôt réel ce jour-là : le blocage iCloud décrit plus bas ne s'est pas
manifesté, le contournement `/tmp/iso` n'a pas été nécessaire (le vérifier au cas
par cas plutôt que de l'appliquer d'office). ⚠️ Le créneau **terrasse est
désormais saturé à cinq articles** : des pistes terrasse identifiées, seule la
**terrasse surélevée avec garde-corps** reste, et elle est déjà partiellement
traitée par l'article garde-corps du 04/08 — considérer le sujet terrasse comme
clos sauf angle radicalement neuf.

**Créneau précédent (07/08/2026)** : le 06/08 a consommé le sujet imposé **teinte
RAL de l'aluminium** sous `choisir-teinte-ral-aluminium` (thèse : la teinte se
joue sur la finition, l'exposition et l'accord aux menuiseries existantes plus
que sur le code lui-même ; le RAL 7016 anthracite est le réflexe majoritaire,
pas toujours le bon). Le build est repassé normalement dans le dépôt réel — le
blocage iCloud décrit plus bas ne s'est pas manifesté, le contournement
`/tmp/iso` n'a pas été nécessaire (continuer à le vérifier au cas par cas).
Après un article bois (05/08) puis un article alu (06/08), le prochain peut
repartir sur le **bois**, ou piocher dans les idées alu encore libres :
brise-soleil orientables et protections solaires (angle saisonnier été,
cohérent début août), entretien d'une pergola / véranda alu, clôture alu vs bois
(limite séparative, occultation, portail assorti), véranda ou extension ossature
bois (angle décision). ⚠️ La réserve alu se vide : après ces quatre idées, il
faudra repasser par une veille web. Le créneau **terrasse reste clos** (cinq
articles).

**Prochain créneau (16/08/2026)** : ⚠️ **les créneaux du 12/08, 13/08, 14/08 ET
15/08 sont tous servis**, les quatre articles ayant été écrits en avance dans la
journée du 12/08. Les runs planifiés du 13, 14 et 15/08 ne doivent **rien
publier** — le test de tête de fichier doit les arrêter.

Le 15/08 a consommé la **proposition A** de la veille du 12/08 sous
`entretien-aluminium-pergola-veranda-revision-automne` (aluminium pur ; thèse :
un ouvrage en alu ne s'entretient pas vraiment, il se surveille — le
thermolaquage ne demande qu'un lavage à l'eau savonneuse, et ce qui lâche ce sont
les évacuations bouchées, les joints fatigués et la motorisation que personne n'a
jamais regardée ; la seule intervention qui compte avant l'hiver est de dégager
les chéneaux avant la chute des feuilles). Sept sections : ce que l'alu demande
vraiment, laver sans décaper, évacuations d'eau, organes mobiles (lames, stores
zip, coulissants), motorisation et capteurs, joints et raccord à la maison,
calendrier de révision. **Solde la dernière idée de la réserve aluminium**,
enfin resserrée sur l'entretien pur : les produits pergola et véranda ne sont pas
refaits, l'article y renvoie.

Prudence factuelle : aucune durée de garantie, aucun label chiffré
(Qualicoat/Qualimarine en mention qualitative), aucune épaisseur de poudre, aucun
DTU, aucune norme, aucune fréquence normative — les rythmes sont donnés comme
**nos habitudes de chantier**, avec un paragraphe qui le dit explicitement. Aucun
produit d'entretien commercial nommé. Limite de métier posée noir sur blanc
(moteur, coffret, câblage → installateur ou électricien qualifié), comme
l'article termites le fait pour le curatif. **Aucun lien externe** : aucune source
de la liste blanche n'étayait le propos, et rien n'a été inventé.

✅ **Le pari « images » de la veille a payé** : les 5 visuels sont de vraies photos
de chantier **déjà présentes au dépôt** (`realisations/pergola-aluminium-*` et
`terrasse-bois-pergola-aluminium-libourne-7`, chantier de Saint-Pey-de-Castets),
sans un seul téléchargement ni aucune recherche web — donc sans le risque qui
avait fait échouer deux lancements d'iconographe le 13/08. Cover inédite :
`realisations/pergola-aluminium-terrasse-bois-libourne-1.webp`, seule photo alu
en paysage 16:9 du lot. Les 4 autres sont en portrait 825 × 1100 : l'article a
donc des figures hautes, format déjà employé ailleurs, sans blocage.

✅ **Provenance des visuels `source-adefrance/Pergolas-aluminium-*` — réaudit fait
le 12/08/2026, point clos.** Les 9 images ont été regardées une par une. Le logo
« LI-SU DES TEMPS » est incrusté sur **`-1`, `-2`, `-6` et `-7`** — l'audit du
01/08 ne signalait que `-1`, et le contrôle en passant de l'iconographe disait
`-1`/`-2`/`-6` : les deux étaient incomplets. Les cinq fichiers sans logo
appartiennent à la même série, font **tous exactement 768 × 512** comme ceux à
logo, et `-5` montre un paysage qui n'est pas girondin (maison blanche, vue sur
collines, transats). **Conclusion : traiter les 9 comme des visuels fournisseur.**
Ils restent utilisables comme illustration de **produit** ; ils ne doivent jamais
figurer dans une galerie ou une légende revendiquant un chantier, « nos
réalisations », Libourne ou la Gironde.

Deux galeries les présentaient comme des réalisations et ont été corrigées
(commit `bbc2bfa`, déployé et vérifié) : `/pergolas`, section « Pergolas
réalisées à Libourne et en Gironde » (`-8` et `-5` remplacés), et
`/devis-pergola`, section « Nos dernières réalisations » (`-8` remplacé) — par de
vraies photos du chantier de Saint-Pey-de-Castets. Aucun article de blog n'était
en faute : toutes les légendes de la série y sont neutres, sans commune ni
mention « nos chantiers ». Détail complet dans la mémoire
`images-source-adefrance-provenance`.

Build passé normalement dans le dépôt réel, sans contournement `/tmp/iso`. Après
deploy : **12 requêtes en 200 d'emblée sur les deux hôtes, aucun 404** — c'est la
première fois depuis le 07/08 que le repeuplement du cache edge ne se manifeste
pas. Version `89708b62` confirmée à 100 %, IndexNow pingué (200).

**Créneau précédent (15/08/2026)** : ⚠️ Les créneaux du 12/08, 13/08 **et 14/08**
sont tous servis, les trois articles ayant été écrits en avance.

📌 **Veille du 12/08/2026 faite pour ce créneau** —
`docs/blog-pipeline/2026-08-12.md`, 2 propositions au statut `proposé` :
**(A, recommandée)** « La révision d'avant-automne des ouvrages en aluminium »
(`entretien-aluminium-pergola-veranda-revision-automne`), qui solde enfin la
dernière idée de la réserve alu, resserrée sur l'**entretien pur** ; saisonnière
(la révision se fait avant la chute des feuilles), et surtout **la seule dont les
5-6 images sont toutes disponibles en interne** — zéro dépendance à Pexels, alors
que les deux derniers articles ont buté là-dessus. **(B)** « Bureau de jardin en
bois » (`bureau-jardin-bois-studio-reglementation-budget`), sujet de rentrée
jamais traité et pourtant dans notre offre (`/constructions-bois` cite « bureau
de jardin ») ; son apport neuf est la **taxe d'aménagement**, absente de tout le
blog — valeurs 2026 vérifiées sur service-public F23263 (892 €/m² hors IDF,
1 011 €/m² IDF depuis le 01/01/2026, exonération ≤ 5 m², et une **pergola non
close n'est pas taxable quelle que soit sa surface**).

⚠️ **Portail aluminium écarté, et c'est délibéré.** La veille web en faisait le
meilleur créneau alu de 2026, mais **le portail n'est pas dans notre offre** :
les pages services listent terrasses, pool houses, plage de piscine, abris de
jardin, cuisines d'été, claustras/bardages, carports, pergolas et constructions
bois. Ne pas le proposer tant que David n'a pas confirmé que nous en posons.

⚠️ **Nouveau faux ami réglementaire — ne pas le rattacher à une maison
individuelle.** Le **décret n° 2026-674 du 27 juillet 2026** modifie
l'article R. 421-19 sur les **lotissements** (voies et équipements communs à
plusieurs lots à bâtir). Il ne concerne pas un abri, un carport ni une annexe sur
parcelle privée. Même piège que le décret n° 2026-16 tranché le 28/07.

ℹ️ **Réserve après cette veille** : A ayant été publiée le 15/08, il reste **B**
(bureau de jardin en bois, sujet de **rentrée** — à écrire début septembre, son
apport neuf étant la **taxe d'aménagement**, absente de tout le blog) et l'idée
**cuisine d'été** repérée au passage — explicitement dans l'offre
(`/amenagement-exterieur`), jamais traitée, mais à programmer vers
**février-mars** (saison mal placée en août). Après B, la réserve retombe à cette
seule idée hors saison : **reprogrammer une veille d'ici deux à trois semaines**.

**État avant la veille** : la réserve était **vide**, les quatre propositions du
10/08 étant toutes publiées.

Le 14/08 a consommé la **proposition D**, dernière de la réserve, sous
`abri-buches-bois-stockage-sechage` (bois ; thèse : un abri à bûches ne protège
pas le bois de l'eau, il le fait sécher — c'est la ventilation qui fait passer
la bûche sous le seuil d'humidité utile, pas la couverture, et un abri fermé sur
ses quatre côtés fait pourrir le bois). Sept sections : ce que l'abri doit faire,
le seuil d'humidité, les cinq règles de conception (toit débordant, côtés
ajourés, pile surélevée, orientation au vent, profondeur limitée),
dimensionnement sur deux campagnes de séchage, adossé/autoportant/intégré au
carport, implantation loin du mur de la maison (pont vers l'article termites),
kit ou sur-mesure et budget. **Rédigé et publié le 12/08 au soir**, à la demande
de David (« écris quand même l'article du 14/08 maintenant »), après que le run
planifié du 12/08 se soit arrêté sans rien publier.

Prudence factuelle : les **seuls** chiffres extérieurs sont les trois données
ADEME vérifiées en veille (humidité < 23 %, séchage 18 mois minimum après la
coupe, stockage aéré sans contact avec le sol), citées avec leur lien. **Aucune**
conversion stère / m³ apparent / consommation annuelle, aucun prix du bois de
chauffage, aucun rendement de poêle, aucune durée de vie chiffrée de l'abri
(traitée par trois choix de conception), aucun seuil d'urbanisme re-détaillé
(renvoi à l'article dédié). Le budget est une fourchette volontairement large
« constatée sur nos propres chantiers en 2026 ». Deux liens externes seulement :
ADEME et FCBA (qualitatif, sur la durabilité des essences).

Images : le dépôt n'a **aucune** photo d'abri à bûches (confirmé) — cover et deux
figures en libre de droits (Pexels 2890, 97259, 13922054, licence Pexels,
**sans aucune géolocalisation**), plus deux vraies photos de chantier girondines
sur des principes transposables (carport bois en appentis pour la structure
adossée, plancher sur plots pour la surélévation), légendées comme telles sans
laisser croire qu'il s'agit d'abris à bûches. L'iconographe n'a pas trouvé de
détail « poteau sur sabot » exploitable en interne et a préféré la photo de plots
réglables plutôt qu'une image de banque faussement présentée comme un chantier —
même arbitrage que le 13/08.

Build passé normalement dans le dépôt réel, sans recourir au contournement
`/tmp/iso`. Après deploy : **un seul 404 isolé** sur le domaine au premier essai
puis 9 requêtes consécutives en 200 sur les deux hôtes, version `ee3e8e96`
confirmée à 100 %, IndexNow pingué (200). Comportement de cache edge habituel.

➡️ **Les runs planifiés du 13/08 et du 14/08 ne doivent rien publier** : leurs
créneaux sont servis, le test de tête de fichier doit les arrêter.

**Créneau précédent (14/08/2026)** : ⚠️ **les créneaux du 12/08 ET du 13/08 sont
déjà servis** — voir le bloc en tête de fichier. Dans la soirée du 11/08, David a
demandé successivement l'article termites « pour demain » puis l'article clôture
alu « pour le 13 » : les deux ont été rédigés, illustrés, buildés, déployés et
vérifiés en 200 le 11/08 au soir. **Les runs planifiés du 12/08 et du 13/08 ne
doivent donc rien publier.** Le prochain article à produire est celui du
**14/08**.

Le 13/08 a consommé la **proposition B** sous
`cloture-aluminium-lames-occultantes-guide` (aluminium pur ; thèse : une clôture
alu se choisit sur son taux d'occultation et sa prise au vent, pas sur son profil
— c'est ce couple qui décide de la hauteur tenable, du nombre de poteaux et du
scellement). Angle resserré comme exigé : la réglementation renvoie à
`cloture-brise-vue-bois-guide` sans re-chiffrer, le comparatif matière à
`garde-corps-terrasse-aluminium-ou-bois` sans le refaire, le nuancier à
`choisir-teinte-ral-aluminium`. Aucune classe de vent, aucun DTU, aucun Eurocode,
aucune hauteur réglementaire, aucune profondeur de scellement normative ; un seul
lien externe (service-public F17578).

⚠️ **Constat images à retenir : Pexels n'a pas de clôture aluminium exploitable.**
Le dépôt n'en a aucune non plus (confirmé). Deux lancements successifs de
l'iconographe sont morts sur erreur API après avoir tourné en rond sur la
recherche d'images, sans rien écrire — le sourcing a fini par être fait à la
main. Ce qui existe d'utilisable sur Pexels : des lames métalliques à contre-jour
(photo 29674354), un barreaudage noir en enfilade (33903903), une clôture
métallique occultante entre piliers (12191313). En revanche **rien d'honnête sur
le pied de poteau/scellement ni sur la clôture en pente** : ces motifs ne
renvoient que des clôtures rurales en bois ou du barbelé, hors sujet sur un
article alu. Le visuel « pente » a donc été **supprimé** plutôt que forcé —
l'article tient à cinq images, dans la fourchette de la charte. À refaire pareil
la prochaine fois : mieux vaut une image de moins qu'une image fausse.

⚠️ Un `git push` a échoué en cours de route (« remote end hung up »), **alors que
le deploy, lui, était déjà parti** : la prod avait l'article mais pas le remote.
Le push a été relancé et rattrapé. À surveiller : chaîner push et deploy avec
`|` puis `&&` masque l'échec du push (le code de retour est celui de `tail`).
Vérifier `git rev-parse HEAD` contre `origin/main` après publication.

**Réserve après ce créneau** : ⚠️ **D a été consommée le 14/08** (voir plus
haut). Les quatre propositions de `docs/blog-pipeline/2026-08-10.md` sont donc
toutes publiées. Il ne subsiste que l'idée « **entretien pergola / véranda alu** »
(à resserrer sur l'entretien pur, les deux produits étant déjà couverts) — une
seule idée pour un seul créneau. **Veille web obligatoire dès le prochain
article.**

**Créneau précédent (13/08/2026)** : ⚠️ **le créneau du 12/08 était déjà servi.**
David a demandé le 11/08 en fin de journée d'écrire « l'article termites pour
demain » : la **proposition C** a donc été rédigée, illustrée, buildée, poussée et
déployée le 11/08 au soir, **datée du 12/08**, sous
`termites-gironde-ouvrage-bois-prevention` (bois ; thèse : les termites ne
s'attaquent pas au bois parce qu'il est en bois, mais parce qu'il est humide, au
contact du sol et jamais ventilé — trois défauts de pose qu'on voit plus souvent
que des essences mal choisies). Point de vue du **constructeur, pas de
l'applicateur** : la limite de métier est dite explicitement dans l'article (pas
de curatif, renvoi à un professionnel certifié et à un diagnostiqueur accrédité
Cofrac). Sept sections : ce qui attire vraiment les termites, contact bois-sol,
ventilation de sous-face, réservoirs de cellulose au jardin, essences/classes
d'emploi/traitements, obligations légales, règles de pose en Gironde.

➡️ **Conséquence pour le run planifié du 12/08 à 8h : il ne doit rien publier.**
Une entrée de `lib/data/blog.ts` porte déjà la date du 12/08 et l'URL
répond 200 — c'est exactement le cas prévu par la règle du double déclenchement
consignée pour le 10/08. Le run doit le constater et s'arrêter. Le prochain
article à produire est donc celui du **13/08**.

✅ **Constaté le 12/08/2026 à 8h33 : le run planifié s'est bien arrêté sans rien
publier.** Le test de tête de fichier a fonctionné tel que corrigé le 11/08 : la
recherche porte sur **toute** la table (l'entrée du 12/08 est en 2ᵉ position,
derrière celle du 13/08, écrite en avance), et
`https://lesprit-bois.fr/blog/termites-gironde-ouvrage-bois-prevention` a
répondu 200 sur trois salves. Le prochain créneau à produire reste le **14/08**
(sujet pressenti : **D**, abri à bûches), le 13/08 étant lui aussi déjà servi.

✅ **Point réglementaire levé (celui que la veille avait laissé ouvert).** La date
de l'arrêté préfectoral girondin est désormais **vérifiée à la source**, sur le
site des services de l'État en Gironde : arrêté du **12 février 2001** instituant
une zone de surveillance et de lutte contre les termites, et **département
déclaré « totalement termité »** — toute la Gironde, pas seulement certaines
communes. C'est l'ancrage local le plus fort dont dispose le blog, réutilisable.
Il n'existe **pas** d'arrêté préfectoral mérules en Gironde. Autres faits
vérifiés et utilisés : information obligatoire de la mairie dès détection, état
relatif à la présence de termites valable **6 mois** et réalisé par une personne
certifiée par un organisme accrédité **Cofrac**, bois de démolition contaminés
incinérés sur place ou traités avant transport. Références citées en numérotation
actuelle — **L. 126-4 à L. 126-6, L. 126-24 et L. 126-25, R. 126-2 à R. 126-4,
R. 131-1 à R. 131-3** — jamais en L. 133-x. Aucun taux d'infestation, coût de
traitement, durée de garantie, DTU ni nom de produit dans l'article.

Le dépôt réel était **de nouveau bloqué par iCloud** ce 11/08 au soir (deuxième
fois dans la même journée, `.next` sans aucune écriture, log vide) : contournement
`/tmp/iso` appliqué d'emblée pour le build et le deploy. Après deploy, un **seul
404 isolé** sur `*.workers.dev` au premier essai puis 5 salves toutes en 200 sur
les deux hôtes, version `f8953da8` confirmée à 100 %, IndexNow pingué.

**Réserve après ce créneau** : il reste **D** (abri à bûches, saisonnier —
créneau ouvert jusqu'à début octobre, le plus sûr à écrire, trois chiffres ADEME
vérifiés) et **B** (clôture aluminium, repli alu), détaillées dans
`docs/blog-pipeline/2026-08-10.md`, plus l'idée « entretien pergola/véranda alu ».
Après un article bois le 12/08, le **13/08 devrait repartir sur l'aluminium** →
B. Puis D avant fin septembre. Ensuite, **veille web obligatoire**.

**Créneau précédent (12/08/2026)** : le 11/08 a consommé la **proposition A** de la
veille du 10/08 sous `aluminium-ecologique-recyclage-bas-carbone` (aluminium pur ;
thèse : l'aluminium neuf coûte cher en énergie, le recyclé beaucoup moins, et la
filière française bascule en 2026 — mais cela n'en fait pas l'égal du bois sur le
carbone : on choisit une matière là où elle dure le plus longtemps sans être
remplacée, pas pour son étiquette). Sept sections : réponse en une minute,
primaire vs recyclé, filière française 2026, comparaison bois/alu sur quatre
critères, notre position d'artisan qui pose les deux, questions à poser à son
installateur, arbitrage par ouvrage en Gironde.

⚠️ **Le « 95 % d'énergie économisée par le recyclage » est un faux ami — point
tranché, ne pas rouvrir.** La veille du 10/08 l'avait laissé « non vérifié ». La
vérification du 11/08 le tranche : le chiffre figure bien sur une page ADEME
(`infos.ademe.fr`, mars 2026) mais la phrase « leur recyclage permet de diminuer
de 95 % l'énergie requise par rapport à une production primaire » porte sur les
**superalliages** (base nickel, cobalt, titane), **pas sur l'aluminium**. Ne
jamais l'attribuer à l'alu. L'article s'en tient à une formulation qualitative
(« une fraction de l'énergie nécessaire à l'électrolyse de la bauxite »), sans
pourcentage ni lien.

Tous les chiffres de filière sont attribués nommément au **SNFA**, sur deux
sources vérifiées (`bati.zepros.fr` du 04/02/2026 et `batiactu.com` du
30/01/2026) : 96 % des menuiseries en fin de vie collectées, 200 000 t/an de
capacité visée dès 2026, 100 % des menuiseries déposées d'ici 2030, Coralium
(40 000 t à horizon 2027) et Aluminium Group Solution (80 000 t/an),
éco-modulation AGEC à partir de 40 % de recyclé, Alu+C− à partir de 30 % pour les
fenêtres, mention RSE des labels `fenêtrealu`/`façadealu` annoncée pour juin 2026.
Aucun kg CO₂/kg, aucun Uw, aucun DTU, aucun seuil RE2020 chiffré (RE2020 citée
qualitativement).

⚠️ **Le blocage iCloud s'est manifesté ce 11/08, pour la première fois depuis le
04/08.** `npm run build` dans le dépôt réel est resté 10 minutes sur « Creating an
optimized production build » sans écrire une seule fois dans `.next`, avec un
backlog `brctl` confirmé sous `/Documents/projet`. Le contournement documenté plus
bas a fonctionné intégralement : clone `/tmp/iso`, **vrai `npm install`** (plus
`npm approve-scripts esbuild fsevents sharp workerd`, nécessaire et à faire paquet
par paquet — `--allow-scripts-pending` est interactif et ne passe pas en tâche
planifiée), build, puis `npm run deploy` depuis le clone. Les fichiers non encore
committés doivent être **copiés à la main dans le clone** (`git clone` ne prend
que le committé). Continuer à tester le dépôt réel d'abord : le blocage est
intermittent.

Après le deploy, un **seul 404 isolé** sur l'URL `*.workers.dev` au premier essai,
puis 7 salves consécutives toutes en 200 sur les deux hôtes, version `67a533e0`
confirmée à 100 %. Comportement normal de repeuplement du cache edge.

**Réserve après ce créneau** : il reste les propositions **C** (termites en
Gironde, la meilleure), **D** (abri à bûches, saisonnier — créneau ouvert
jusqu'à début octobre) et **B** (clôture aluminium, repli alu), toutes détaillées
dans `docs/blog-pipeline/2026-08-10.md`, plus l'idée « entretien pergola/véranda
alu ». Ordre suggéré : **C → D avant fin septembre → B**. Après quoi, veille web
obligatoire.

**Créneau précédent (11/08/2026)** : le 10/08 a consommé l'idée alu **brise-soleil
orientables et protections solaires** sous
`protection-solaire-brise-soleil-orientable` (aluminium pur ; thèse : une
protection n'est efficace que posée **dehors, avant le vitrage**, un store
intérieur ne gérant qu'une chaleur déjà entrée — et c'est l'**orientation de la
façade** qui décide, pas le catalogue : lame horizontale ou casquette au sud où
le soleil d'été est haut, toile verticale ou volet à l'ouest où il arrive
rasant en fin de journée). Sept sections : protection extérieure vs intérieure,
lecture de la façade, brise-soleil orientable, store screen à zip, brise-soleil
fixe et casquette, vent/automatismes/entretien, budget et arbitrage avec la
pergola bioclimatique.

⚠️ **Le créneau du 09/08 n'a pas produit d'article** (dernier commit du 08/08,
aucune trace d'exécution) : l'article du 10/08 est le suivant dans l'ordre, pas
un rattrapage du 09.

Prudence factuelle : **aucun** facteur solaire (Sw/Fc), seuil degrés-heures (DH)
ni classe de vent NF EN 13561 cité. Vérification faite, la page officielle
RE2020 d'ecologie.gouv.fr **ne détaille pas l'indicateur DH** (elle parle
seulement d'« une garantie de confort en cas de forte chaleur ») : les seuils
350/1250 DH ne circulent que sur des sources secondaires — ne pas les citer.
Trois sources vérifiées seulement : ADEME canicule
(`agirpourlatransition.ademe.fr/particuliers/proteger-sante/periode-canicule/canicule-comment-garder-logement-frais`),
RE2020 (qualitatif) et déclaration préalable. Les deux seuls chiffres de
l'article sont des fourchettes de prix explicitement données comme « constatées
sur nos propres chantiers en 2026 ».

Le build est repassé normalement dans le dépôt réel, sans recourir au
contournement `/tmp/iso` (continuer à le vérifier au cas par cas). ⚠️ Encore des
**404 alternés** sur la première salve de `curl`, en alternance entre le domaine
et l'URL `*.workers.dev`, puis 8 requêtes consécutives toutes en 200 et
`npx wrangler deployments status` confirmant la version `6e672860` à 100 % :
repeuplement du cache edge, comme les 07/08 et 08/08. C'est désormais le
comportement normal après chaque deploy — ne pas redéployer au premier 404.

⚠️ **Double déclenchement de la tâche planifiée le 10/08/2026 — aucun second
article publié.** La tâche `article-quotidien-lespritbois` (cron `0 8 * * *`)
s'est déclenchée une seconde fois à **19h54**, alors que l'article du jour
(`protection-solaire-brise-soleil-orientable`) était déjà
publié, déployé et vérifié en 200 à 19h01, et que la veille venait d'être
committée à 19h50. Vraisemblablement un rattrapage d'occurrence manquée après
réveil de la machine (le créneau de 8h n'a pas tourné à l'heure ce jour-là).
**Décision prise : ne rien publier.** Le quota est d'un article par jour, celui
du 10/08 existe et répond 200 ; publier la proposition A le soir même aurait
créé deux articles datés du 10/08, laissé le 11/08 vide et consommé la réserve
d'un cran pour rien. La proposition A reste donc **le sujet du créneau du
11/08**. Règle pour les prochaines exécutions : voir le bloc « **Le créneau
est-il déjà servi ?** » en tête de ce fichier. ⚠️ La règle écrite ici le 10/08
(« vérifier la date de la **première** entrée de `lib/data/blog.ts` ») a été
**corrigée le 11/08** : elle ne tient pas dès qu'un article est écrit à l'avance,
puisque la première entrée porte alors une date future. C'est la présence d'une
entrée **à la date du jour, n'importe où dans le tableau**, avec une URL en 200,
qui doit arrêter la tâche.

📌 **Veille alu du 10/08/2026 faite pour ce créneau** —
`docs/blog-pipeline/2026-08-10.md`, 2 propositions au statut `proposé` :
**(A, recommandée) « L'aluminium est-il écologique ? »**
(`aluminium-ecologique-recyclage-bas-carbone`), angle d'actualité appuyé sur
l'annonce SNFA du 04/02/2026 d'une filière française de recyclage des
menuiseries alu — chiffres vérifiés par WebFetch mais **à attribuer nommément au
SNFA**, et le « 95 % d'énergie économisée » **non vérifié**, à confirmer ou à
formuler qualitativement ; **(B, repli)** « Clôture en aluminium »
(`cloture-aluminium-lames-occultantes-guide`), la dernière idée de réserve,
recentrée sur occultation / prise au vent / raccord au portail pour ne pas
refaire `cloture-brise-vue-bois-guide` ni le comparatif matière du garde-corps.

📌 **Veille bois du 10/08/2026, même fichier** — la réserve bois était vide,
elle est rechargée avec deux angles neufs, tous deux appuyés sur des sources
institutionnelles **vérifiées par WebFetch** :
**(C, la meilleure des quatre) « Termites en Gironde »**
(`termites-gironde-ouvrage-bois-prevention`) — point de vue du constructeur, pas
de l'applicateur : contact bois-sol, ventilation de sous-face et réservoirs
(bûches, souches) plutôt que l'essence ; obligations légales confirmées sur
ecologie.gouv.fr avec les articles **L. 126-4 à L. 126-6, L. 126-24/25 et
R. 126-2 à R. 126-4** du CCH (numérotation actuelle — ne pas citer les anciens
L. 133-x). ⚠️ **La date de l'arrêté préfectoral girondin n'est pas vérifiée**
(les dates qui circulent viennent de sites commerciaux) : la vérifier sur
`gironde.gouv.fr` ou rester qualitatif, en renvoyant à la cartographie Cerema.
**(D, saisonnier)** « Abri à bûches »
(`abri-buches-bois-stockage-sechage`) — créneau « commande du bois pour l'hiver »
ouvert jusqu'à début octobre ; trois chiffres ADEME vérifiés (humidité < 23 %,
séchage 18 mois minimum, stockage aéré sans contact avec le sol) et rien d'autre
à sourcer : c'est le sujet le plus sûr à écrire des quatre.

Ordre suggéré : **A (11/08) → C → D avant fin septembre → B** en bouche-trou alu.

⚠️ **La réserve alu est presque vide** : il ne reste que **deux** idées —
entretien d'une pergola / véranda alu (à resserrer sur l'entretien pur, les deux
produits étant déjà couverts) et clôture alu vs bois, désormais formalisée en
proposition B. Créneaux **terrasse et carport clos**. Une fois les quatre
propositions du 10/08 consommées, la réserve retombe à la seule idée
« entretien pergola/véranda alu » : **reprogrammer une veille dans deux à trois
semaines**.

**Créneau précédent (09/08/2026)** : le 08/08 a consommé le sujet imposé
**carport, angle dimensionnement** sous `dimensions-carport-taille-hauteur`
(transverse bois + alu ; thèse : la cote qui rate un carport n'est pas la
longueur mais la hauteur libre sous traverse et le dégagement des portières —
mesurer son véhicule réel, accessoires montés et rétroviseurs dépliés, avant de
choisir un kit). Sept sections : cotes réelles vs kits standards, hauteur libre,
largeur et portières, trois programmes de trame (1 voiture / 2 voitures /
voiture + rangement), portée et position des poteaux, implantation et manœuvre
depuis la rue, pente et débord de toit. L'angle de repli « carport et voiture
électrique » (borne de recharge, cheminement, toiture photovoltaïque) **n'a pas
été utilisé et reste disponible**.

Chiffres extérieurs volontairement limités à deux sources vérifiées : la
**NF P 91-100** (place de 2,50 × 5 m, allée 5 m, champ d'application = parcs
accessibles au public, VL < 3,5 t et < 1,90 m — présentée explicitement comme
**non applicable** à un carport privé) et les cotes constructeur de deux SUV
compacts 2026 (Peugeot 3008, Renault Austral), dont la **largeur rétroviseurs
dépliés de 2,08 à 2,11 m**, qui est le vrai argument de l'article. Toutes les
autres cotes sont données comme ordres de grandeur constatés sur nos chantiers,
jamais comme une norme. Urbanisme non re-détaillé : renvoi à l'article dédié.

Le build est repassé normalement dans le dépôt réel, sans recourir au
contournement `/tmp/iso` (continuer à le vérifier au cas par cas). ⚠️ Des **404
alternés** sont apparus sur la première salve de `curl`, en alternance entre le
domaine et l'URL `*.workers.dev` ; 16 requêtes consécutives ensuite ont toutes
répondu 200 sur les deux hôtes, et `npx wrangler deployments status` confirmait
déjà la bonne version (`1cf980a5`) à 100 %. C'est encore le repeuplement du
cache edge, pas un worker cassé — même conclusion que le 07/08.

⚠️ Le créneau **carport est désormais saturé à quatre articles** : guide bois,
comparatif bois/alu, urbanisme, dimensionnement. Sauf angle radicalement neuf
(la voiture électrique reste le seul identifié), le considérer comme clos, comme
la terrasse.

Après un alu (06/08), un mixte à dominante bois (07/08) et un transverse (08/08),
le prochain devrait repartir sur l'**aluminium pur**. Les **trois dernières**
idées alu de la réserve sont encore libres : brise-soleil orientables et
protections solaires (angle saisonnier été, toujours pertinent mi-août),
entretien d'une pergola / véranda alu (à resserrer sur l'entretien pur), clôture
alu vs bois (limite séparative, occultation, portail assorti). Après elles,
**veille web obligatoire**. Créneaux **terrasse et carport clos**.

**Créneau du 08/08/2026 — SUJET ALORS IMPOSÉ PAR DAVID le 07/08 : le
carport** (désormais publié, voir ci-dessus). Consigne directe, elle primait sur
la réserve et sur l'alternance des matières.

⚠️ Le carport est notre créneau le plus saturé : **trois** articles le couvrent
déjà — `carport-bois-guide` (guide produit bois : adossé/autoportant, essences,
toiture, entretien), `carport-aluminium-ou-bois-comparatif` (comparatif matière,
budgets, entretien sur 15-20 ans — **interdiction formelle de le refaire**) et
`autorisation-urbanisme-abri-carport-pergola-2026` (seuils d'urbanisme, emprise
au sol, CERFA). Il faut donc un angle **franchement neuf**, comme le prévoit
déjà la réserve : « usage, dimensionnement, motorisation d'accès ».

**Angle retenu : le dimensionnement.** Titre de travail « Quelle taille pour un
carport ? Dimensions, hauteur et implantation pour bien garer sa voiture », slug
proposé `dimensions-carport-taille-hauteur`. Thèse : la cote qui rate un carport
n'est presque jamais la longueur, c'est la **hauteur libre sous traverse** et la
**place de manœuvre pour ouvrir les portières** — un carport aux bonnes cotes sur
le papier devient inutilisable dès qu'on y met un SUV, un coffre de toit ou un
utilitaire. Sujet **transverse bois + alu** (les deux guides mono-matière
existent déjà, celui-ci les chapeaute et y renvoie en maillage interne). Plan
possible : les cotes réelles d'un véhicule d'aujourd'hui vs les kits standards ;
hauteur libre (SUV, coffre de toit, galerie, van aménagé) ; largeur et
dégagement des portières ; carport une voiture / deux voitures / voiture +
rangement ; portée et poteaux — là où l'alu permet de supprimer le poteau
central et où le bois impose une trame ; implantation, sens d'accès et manœuvre
depuis la rue ; pente, évacuation des eaux et débord de toit.

⚠️ Prudence factuelle : **ne citer aucune dimension normative, aucun DTU ni
aucune règle de PLU chiffrée sans source vérifiée par WebSearch.** Les cotes de
véhicules et les emprises de manœuvre doivent être données comme **ordres de
grandeur constatés sur nos chantiers**, jamais comme une norme. Pour l'urbanisme,
renvoyer à l'article existant plutôt que de re-détailler les seuils.

**Angle de repli** si le dimensionnement se révèle trop proche de
`carport-bois-guide` à la lecture : le **carport et la voiture électrique**
(borne de recharge sous carport, cheminement électrique, toiture photovoltaïque)
— angle 2026 réellement neuf, mais qui exige des sources vérifiées sur la partie
électrique ; à défaut, formulation qualitative et renvoi à un électricien
qualifié.

**Images** : covers carport déjà prises, à ne plus réutiliser en cover —
`Carport-aluminium-Libourne-4`, `Carport-bois-Libourne-1`,
`Carport-bois-Libourne-3` et, depuis le 08/08, **`Carport-bois-Libourne-6`**.
Restent libres en cover : `Carport-bois-Libourne-2`, `-5`,
`Carport-aluminium-Libourne-1`, `-2`, `-3`, `carport-accueil.webp` et
`carport-bois-libourne.webp`.

⚠️ Constat de l'iconographe (08/08/2026), à retenir : `Carport-aluminium-Libourne-1`
à `-4` et `carport-accueil.webp` **ne sont pas des chantiers de l'entreprise**
mais des visuels du fournisseur LI-SU DES TEMPS, malgré leur nom de fichier —
donc pas de « nos chantiers », « Libourne » ni « Gironde » dans leur `alt`/
`caption`. Les photos **bois** sont, elles, de vrais chantiers, mais leurs
communes réelles ne sont pas Libourne (Arveyres, Capian,
Lugon-et-l'Île-du-Carnay, Saint-Denis-de-Pile). Voir aussi
`carport-accueil.webp` = même scène recadrée que `Carport-aluminium-Libourne-4`,
et seul fichier du lot en 768 × 512 (les autres font 1200 × 646).

Les trois idées alu libres (brise-soleil et protections solaires, entretien
pergola/véranda alu, clôture alu vs bois) sont **décalées d'un cran**, pas
annulées.

**Créneau initialement prévu pour le 08/08/2026** (remplacé par la consigne
ci-dessus) : le 07/08 a consommé l'idée **véranda ou
extension ossature bois** sous `veranda-ou-extension-ossature-bois` (comparatif
mixte de décision — voir le détail dans la réserve plus bas). Le build est
repassé normalement dans le dépôt réel, sans recourir au contournement
`/tmp/iso` (continuer à le vérifier au cas par cas). ⚠️ Une **404 isolée** est
apparue à la deuxième des trois salves de `curl` juste après le deploy, puis
8 essais consécutifs sur le domaine **et** sur l'URL `*.workers.dev` ont tous
répondu 200 : c'est bien le repeuplement du cache edge décrit plus bas, pas un
worker cassé. Confirmation utile : re-tester en série plutôt que de redéployer
au premier 404.
Après un article bois (05/08), un alu (06/08) et un mixte à dominante bois
(07/08), le prochain devrait repartir sur l'**aluminium pur**. Idées alu encore
libres : brise-soleil orientables et protections solaires (angle saisonnier
été, toujours pertinent mi-août), entretien d'une pergola / véranda alu
(à resserrer sur l'entretien pur), clôture alu vs bois (limite séparative,
occultation, portail assorti). ⚠️ Ce sont les **trois dernières** idées de la
réserve : après elles, veille web obligatoire. Le créneau **terrasse reste
clos** (cinq articles).

**Créneau précédent (06/08/2026)** — sujet alors imposé par David le 05/08 :
la teinte RAL de l'aluminium, désormais publiée. Cadrage qui avait été retenu :
nuancier RAL et lecture d'un code, thermolaquage (poudre polyester, qualité de
préparation et d'accrochage), finitions **mat / satiné / sablé / texturé**,
teintes qui vieillissent bien face au soleil girondin et à la poussière, teintes
foncées et dilatation/chaleur en plein sud, accord avec un bâti girondin (pierre
blonde, tuile canal, menuiseries existantes), bicoloration intérieur/extérieur,
raccord de teinte entre pergola, carport, garde-corps et menuiseries, retouches
et réparabilité d'un profilé rayé. Vocabulaire alu strict (profilés, alliages,
thermolaquage, RAL) — pas de classes d'emploi ni d'autoclave.
⚠️ Prudence : **ne citer aucune durée de garantie de thermolaquage, aucun label
(type Qualicoat/Qualimarine) ni aucune épaisseur de poudre sans source vérifiée
par WebSearch** ; à défaut, formulation qualitative. Photos maison à privilégier :
`source-adefrance/Pergolas-aluminium-Libourne-1..9.webp` et
`Carport-aluminium-Libourne-1..4.webp` (cover inédite obligatoire — les n° 3 et 4
sont déjà des covers). Attention à ne pas refaire
`pergola-bioclimatique-aluminium-guide`, qui aborde déjà brièvement thermolaquage
et RAL : rester sur le **choix de la teinte**, pas sur le produit.

Idées alu restées libres après ce créneau : brise-soleil orientables et
protections solaires, entretien pergola/véranda alu, clôture alu vs bois (limite
séparative, occultation, portail assorti), véranda ou extension ossature bois
(angle décision).

**Créneau précédent (05/08/2026)** : le 04/08 a consommé la moitié « garde-corps »
de l'idée « garde-corps et clôture aluminium vs bois », publiée sous
`garde-corps-terrasse-aluminium-ou-bois` (alu dominant, comparatif de décision :
norme NF P01-012 révisée le 22/11/2024, remplissages verre/barreaudage/câbles,
entretien et coût sur quinze ans, budget au mètre linéaire, ancrage — article
rédigé le 03/08 mais publié le 04/08, un souci d'environnement local ayant
bloqué le build la veille, cf. note plus bas). La **clôture aluminium vs bois**
(limite séparative, occultation, portail assorti) reste libre et distincte.
Après deux articles à dominante alu et bois alternés, le prochain peut repartir
sur le **bois** (terrasse surélevée avec garde-corps désormais partiellement
traitée — préférer la rénovation d'une terrasse existante) ou sur les idées alu
encore libres : teinte RAL, brise-soleil orientables et protections solaires,
entretien pergola/véranda alu, véranda ou extension ossature bois (angle
décision).

**Créneau précédent (03-04/08/2026)** : le 02/08 a consommé la piste « terrasse
autour d'une piscine » sous `plage-piscine-bois-essences-pose` (bois, angle
trouvé hors réserve : contraintes propres au bord d'un bassin — alternance
mouillé/sec et UV plutôt que le chlore, antidérapance pieds nus et lame
brossée vs rainurée, raccord aux margelles, trappes de visite au-dessus des
pièces techniques, inox A4 en piscine au sel, sécurité du bassin, budget
2026). Deux articles bois d'affilée (01/08 et 02/08) : le prochain devrait
**revenir à l'aluminium**. Idées alu encore libres : teinte RAL, brise-soleil
orientables et protections solaires, garde-corps alu vs bois, entretien
pergola/véranda alu, véranda ou extension ossature bois (angle décision).
Dernières publications : 29/07 bois (filière locale), 30/07 alu (pergola
bioclimatique), 31/07 mixte (comparatif carports), 01/08 bois (structure
terrasse) **et** 01/08 alu (véranda — deux articles ce jour-là, l'article
terrasse ayant été publié par le créneau précédent), 02/08 bois (plage de
piscine).

⚠️ Attention doublon terrasse : **cinq** articles terrasse coexistent désormais —
`renover-terrasse-bois-existante` (05/08 : diagnostic sous-face, dégrisage et
ponçage, remplacement des lames, budget de la réfection) et
`plage-piscine-bois-essences-pose` (bord de bassin : humidité cyclique,
antidérapance, margelles, trappes, inox A4) s'ajoutent aux trois ci-dessous. Des
trois pistes terrasse encore libres, il ne reste que la terrasse surélevée avec
garde-corps — elle-même partiellement traitée par l'article garde-corps du 04/08.
Les trois autres :
`quel-bois-pour-terrasse-exterieure` (essences, classes d'emploi, budget),
`proteger-terrasse-bois-canicule-entretien-ete` (entretien de surface) et
`terrasse-bois-structure-plots-lambourdes` (sous-face : supports, lambourdes,
ventilation, drainage, fixations). Le créneau terrasse est saturé : tout
nouveau sujet terrasse devra trouver un angle vraiment distinct
(terrasse autour d'une piscine, terrasse surélevée avec garde-corps,
rénovation d'une terrasse existante).

**Point réglementaire tranché le 28/07/2026 (à ne pas rouvrir).** L'accroche
« bardage bois × RE2020 » qui figurait ici s'appuyait sur un décret n° 2026-16
supposé encadrer le bardage : c'est un faux rattachement. Vérification faite,
le décret n° 2026-16 du 15 janvier 2026 existe bien (Légifrance,
JORFTEXT000053378848) mais il élargit le périmètre de la **RE2020 à treize
catégories de bâtiments tertiaires et industriels**, pour les permis déposés à
compter du 1er mai 2026. Il **ne concerne pas** le bardage d'une maison
individuelle. L'article publié ne cite donc aucun décret ; il s'appuie sur le
**NF DTU 41.2** et sur les règles de déclaration préalable.

✅ **Constaté le 23/08/2026 à 16h31 : le run planifié s'est arrêté sans rien
publier.** Le test de tête de fichier a joué correctement : `lib/data/blog.ts`
porte bien une entrée à la date du jour (`claustra-bois-separation-jardin`, en
1ʳᵉ position) et `https://lesprit-bois.fr/blog/claustra-bois-separation-jardin`
a répondu **200 sur trois salves espacées**. Le créneau du 23/08 étant servi par
la republication du claustra faite plus tôt dans la journée, publier un second
article aurait créé deux entrées à la même date. Aucune veille n'a été lancée :
elle appartient au run qui produira réellement l'article suivant.

⚠️ **Deux points à trancher par David, relevés au passage.** (1) Ce run s'est
déclenché un **dimanche**, alors que le cron a été ramené le 22/08 à `0 8 * * 2,5`
(mardi et vendredi) — c'est probablement un rattrapage d'occurrence, mais la
tâche planifiée mérite d'être revérifiée dans la section « Scheduled ».
(2) La note ci-dessous annonce le prochain article pour le **24/08**, qui est un
**lundi** : avec la cadence à deux articles par semaine, le prochain créneau
cohérent est le **mardi 25/08**. La date retenue reste à confirmer.

✅ **Les deux points ont été tranchés par David le 24/08/2026 : passage à un
article tous les deux jours, cron quotidien.** Sa réponse — « on ne comprend
pas » — visait la lisibilité du calendrier, pas le volume. Le calendrier
hebdomadaire disparaît donc au profit d'un test à deux dates (aujourd'hui /
hier), et le cron repasse à `0 8 * * *` : la question « quel jour sommes-nous »
ne se pose plus, ni pour la tâche ni pour nous. Voir le bloc de tête.

📌 **Veille du 24/08/2026 faite à la demande de David** —
`docs/blog-pipeline/2026-08-24.md`, 2 propositions au statut `proposé`, écrites
après que la republication du claustra ait vidé la réserve.
~~**(A)** « Éclairer sa terrasse et sa pergola »
(`eclairage-exterieur-terrasse-pergola`)~~ → **écartée par David le 25/08**, voir
plus bas. La fiche reste dans `2026-08-24.md` pour mémoire ; ne pas la ressortir.
**(B, retenue pour le 25/08)** « Comparer trois devis de pergola »
(`comparer-devis-pergola-postes-prix`) : le poste absent est presque toujours le
support. Proposition la plus utile commercialement (elle alimente
`/devis-pergola`), et la plus sûre côté images — zéro téléchargement.
⚠️ Aucune fourchette de prix de la veille n'est citable : elles viennent toutes
de comparateurs commerciaux. Seules nos fourchettes « constatées sur nos
chantiers » ont droit de cité.

🛑 **La proposition A (éclairage extérieur) est ÉCARTÉE — David, 25/08/2026.**
Elle était recommandée pour le créneau du jour ; il n'en veut pas. **Ne pas la
reproposer**, sous cet angle ni sous un autre, sauf si David rouvre lui-même le
sujet. Elle rejoint la liste des sujets refusés malgré un bon potentiel de
recherche : portail aluminium (12/08) et terrasse composite (21/08). Le réflexe
à garder de ces trois cas : un sujet peut être bien référençable, saisonnier et
même mentionné sur le site, et rester un mauvais sujet pour l'entreprise.

ℹ️ **Réserve après cette veille** : **B passe au 25/08** (le créneau du jour).
Restent ensuite **cuisine d'été** (dans l'offre mais hors saison, à programmer
février-mars) et **les aides financières véranda/pergola** (écartée faute de
source primaire — rien d'explicite sur service-public.fr ni anah.fr, tout le
reste vient de poseurs). Autrement dit la réserve est **vide dès que B sera
publiée** : nouvelle veille nécessaire pour le créneau suivant.

✅ **Republication du claustra le 23/08/2026, à la date du jour.** David :
« publie l'article du 23 demain avec le claustra ». Restauration des fichiers
depuis `17d5a1d` (`git checkout 17d5a1d -- app/blog/... public/images/blog/...`)
puis réinsertion de l'entrée en tête de `blog.ts`. **Aucune date n'a eu besoin
d'être retouchée** : l'article portait déjà le 23/08 dans `blog.ts`, dans le hero
et dans le JSON-LD — il est donc publié le jour même de sa date, conformément à
la nouvelle règle. Le cycle dépublication → republication le bon jour a donc
fonctionné exactement comme prévu, et sert de mode d'emploi si le cas se
represente.

✅ **Dépublication de l'article du 23/08, décidée par David le 22/08/2026.**
`claustra-bois-separation-jardin` avait été écrit **le 21/08 à 12h28**, soit deux
jours en avance, en même temps que ceux du 21 et du 22. Pour repartir propre en
même temps que la nouvelle règle « jamais d'article en avance » (voir le bloc en
tête de fichier), il a été **retiré de la production** : `git revert 17d5a1d`
(page, entrée `blog.ts` et les 3 photos du dossier dédié), build, deploy, URL
vérifiée en 404. La page n'aura été en ligne qu'environ 24 h.

➡️ **Le sujet claustra n'est pas perdu et n'est pas écarté** : il repasse au
statut `réserve`. Son texte intégral, ses images et son maillage sont récupérables
tels quels dans le commit `17d5a1d` (`git show 17d5a1d`, ou
`git revert 17d5a1d` pour le remettre). **Le republier un jour donné, avec la date
de ce jour-là**, suffit — il ne reste plus qu'à rafraîchir la date dans
`blog.ts`, dans le hero et dans le JSON-LD (`datePublished`/`dateModified`).

**État des créneaux** : le 19, 20, 21 et 22/08 sont servis et le restent. Le
**23/08 est de nouveau libre**, mais ne le sers pas d'avance — il sera produit le
23/08, par le run du jour. Le prochain article à produire est donc celui du
**23/08**, et le claustra en est le candidat naturel.

**Créneau du 23/08/2026 — servi d'avance le 19/08.** La **proposition D** a été
publiée sous `claustra-bois-separation-jardin` (bois ; thèse : un claustra n'est
pas une clôture courte — posé à l'intérieur de la parcelle, il ne borne aucune
limite et échappe aux contraintes de la clôture séparative ; et **on ne masque pas
une vue, on masque un axe de regard**, donc l'ouvrage juste est presque toujours
plus court et plus bas qu'on ne l'imagine). Couvre enfin la ligne « Claustras &
bardages » de `/amenagement-exterieur`, explicitement dans l'offre et restée sans
article.

Frontière avec `cloture-brise-vue-bois-guide` posée dès la section 1 : aucun seuil
de hauteur re-chiffré, renvoi à l'article dédié et à la mairie. ⚠️ **Jamais
« sans formalité »** — la formulation retenue rappelle qu'un passage en mairie
reste le bon réflexe dès qu'on prend de la hauteur ou en secteur protégé. Le
**« 30 % d'ajour » est cité pour être démenti** : ce n'est pas une norme,
l'occultation tient à une géométrie (épaisseur des lames, distance, angle de
regard), pas à un ratio. Aucun DTU, aucune classe de vent, aucune profondeur de
scellement.

⚠️ **Piège d'iconographie inédit, à retenir : une image peut contredire la thèse
sans rien dire de faux.** Le dossier `blog/cloture-brise-vue-bois-guide/` contient
cinq visuels bois parfaitement réutilisables sur le papier — mais quatre se
lisent comme des **clôtures de limite** (mitoyenneté visible, linéaire continu,
alignement de rue), or l'article démontre justement qu'un claustra n'en est pas
une. L'iconographe les a **ouverts un par un** et écartés, ne retenant que la
claire-voie dressée devant un mur, sans limite visible, qui fait la cover.
Généralisable : quand un article repose sur une distinction, vérifier que
**chaque image la respecte**, pas seulement qu'elle montre la bonne matière.

Après deploy : **16 requêtes en 200 d'emblée**, aucun 404 — deuxième fois
seulement depuis le 07/08. Version `fa5e839b` à 100 %, IndexNow pingué.

**Créneau du 22/08/2026 — servi d'avance le 19/08.** La **proposition C** a été
publiée sous `traiter-bois-exterieur-avant-hiver` (bois ; thèse : il reste
quelques semaines pour traiter ses bois, après quoi le produit reste en surface
et part au premier hiver — et **on ne traite pas pour la couleur, on traite pour
l'eau**). Sept sections, dont un **tableau par ouvrage** en section 4 qui porte
tout l'angle.

✅ **Comment il échappe au créneau terrasse clos** — méthode réutilisable : il ne
s'adresse pas au propriétaire de terrasse mais au **propriétaire d'ouvrages
bois**, et le dit dès le chapô (« ce guide ne parle pas que de terrasse »).
Terrasse, bardage, clôture, carport et abri n'ont ni la même cause de
dégradation, ni le même geste, ni le même rythme. Différence explicite posée avec
`proteger-terrasse-bois-canicule-entretien-ete` : l'un protège du soleil en pleine
saison, celui-ci prépare à l'eau et au froid.

⚠️ **Prudence : aucune température, aucun délai, aucun taux d'humidité.** Les
plages qui circulent (« 10 à 25 °C », « 15 à 25 °C », « pas de pluie sous 48 h »)
viennent **uniquement de fabricants et de revendeurs**, et **se contredisent entre
elles** — preuve qu'aucune n'est normative. La fenêtre est décrite comme un
**régime météo**, jamais comme une date. Aucune marque, aucun rendement au m²,
aucune durée de tenue, aucune classe d'emploi chiffrée ; le nettoyeur haute
pression est condamné sans citer de pression. Un seul lien externe (FCBA,
qualitatif).

Images : cinq visuels, **zéro téléchargement** — carport de
Lugon-et-l'Île-du-Carnay en cover, bardage douglas « en Gironde » sans commune,
pieds de poteaux de Capian, plus deux photos de banque déjà au dépôt et
référencées en place depuis les dossiers d'autres articles, sans duplication ni
géolocalisation. Après deploy : 404 alternés sur les deux premières salves, puis
10 requêtes consécutives en 200. Version `15e6fbd8` à 100 %, IndexNow pingué.

➡️ **Il reste la proposition D** : « Claustra en bois »
(`claustra-bois-separation-jardin`), qui couvre enfin la ligne « Claustras &
bardages » de `/amenagement-exterieur`. C'est le sujet du **23/08**. Après elle,
réserve vide et **veille obligatoire**.

📌 **Seconde veille du 19/08/2026, pour le créneau du 22/08** — même fichier
`docs/blog-pipeline/2026-08-19.md`, section « Seconde veille ». 2 propositions au
statut `proposé`. **(C, recommandée)** « Traiter ses bois avant l'hiver »
(`traiter-bois-exterieur-avant-hiver`) — la fenêtre de traitement se ferme
réellement dans quelques semaines, et les 5 images existent toutes en interne.
Son angle contourne proprement le créneau terrasse clos : il balaie **tous les
ouvrages bois** (terrasse, bardage, clôture, carport, abri), pas la seule
terrasse — à dire explicitement dans le chapô. **(D)** « Claustra en bois »
(`claustra-bois-separation-jardin`), qui couvre enfin une ligne explicite de
l'offre (`/amenagement-exterieur` liste « Claustras & bardages ») restée sans
article.

⚠️ **Constat de fond : la veine aluminium est épuisée.** Neuf articles la
couvrent — produit, comparatifs, teinte, protection solaire, entretien, clôture,
recyclage, fermeture. **Aucun angle alu neuf n'est identifiable** sans apport
extérieur : un produit que l'entreprise se mettrait à poser, ou des photos de
chantier sur un motif non couvert. Les deux propositions ci-dessus sont donc
toutes deux **bois**, ce qui déroge à l'alternance : c'est assumé, mieux vaut
cela qu'un dixième article alu redondant.

🚨 **Troisième occurrence du même piège réglementaire en trois semaines.** La
veille fait remonter une **réglementation incendie propre à la construction
bois** (publication progressive annoncée d'ici fin 2026) et un projet de **cadre
unifié** pour la construction bois. **Ne les rattacher à aucun de nos sujets** :
ces textes visent des bâtiments, pour l'essentiel collectifs et tertiaires, pas
une terrasse ni un carport de particulier. Même faux rattachement que le décret
n° 2026-16 (RE2020 tertiaire, 28/07) et le décret n° 2026-674 (lotissements,
19/08). La tentation est manifestement récurrente ; la règle ne bouge pas.

⚠️ **Second sujet écarté, à trancher par David : terrasse bois ou composite.**
C'est le comparatif le plus demandé du créneau et il manque au blog, mais le mot
« composite » **n'apparaît dans aucune page service** — seulement au détour de
trois articles. Même situation que le portail aluminium écarté le 12/08 : ne pas
écrire sur un matériau que l'entreprise ne pose pas. À rouvrir si David confirme.

🛑 **RÉSERVE VIDE au 21/08/2026 — veille obligatoire avant le prochain article.**
Les créneaux du 19, 20 **et 21/08** sont tous servis, les deux derniers écrits en
avance le 19/08. Les runs planifiés du 20 et du 21 ne doivent **rien publier** :
le test de tête de fichier doit les arrêter. Le prochain article à produire est
celui du **22/08**, et il n'y a plus aucun sujet en réserve — seulement l'idée
**cuisine d'été**, dans l'offre mais hors saison (à programmer février-mars).

**Créneau du 21/08/2026 — servi d'avance le 19/08.** La **proposition A** a été
publiée sous `fermer-pergola-bioclimatique-hiver-rideau-verre` (aluminium pur ;
thèse assumée : fermer une pergola prolonge la saison mais **ne fabrique pas une
véranda** — sans isolation, on gagne un abri hors vent et hors pluie, pas une
pièce chauffée, et si la pièce doit vivre en février il faut le dire au client
plutôt que lui vendre une fermeture qui décevra). Sept sections, différenciation
explicite avec `protection-solaire-brise-soleil-orientable` : même quincaillerie,
cahier des charges opposé — l'un arrête le soleil l'été, l'autre ferme contre le
vent et la pluie.

✅ **Apport neuf, absent de toutes les pages commerciales du créneau** : fermer
rend l'ouvrage potentiellement **clos et couvert**, le critère qui déclenche la
**taxe d'aménagement** — une pergola non close y échappe quelle que soit sa
surface (service-public F23263). Aucun seuil re-chiffré : renvoi aux articles
urbanisme et bureau de jardin, et conseil de passage en mairie.

Prudence : **aucune épaisseur de verre** (les « 10 ou 12 mm de verre trempé » qui
circulent viennent de sites commerciaux, pas d'une source normative), aucun
Uw/Ug, aucune classe de vent, aucun DTU, aucune garantie, aucune puissance de
chauffage d'appoint. Condensation traitée qualitativement.

⚠️ **Le visuel « rideau de verre » a été supprimé faute d'image honnête** — et
c'est gênant, puisque c'est le motif du titre. L'iconographe a cherché sur Pexels
(*glass curtain terrace*, *enclosed patio*, *frameless glass doors*, *glazed
balcony*, *glass pergola*, *sliding glass wall*) et sur Openverse : rien
d'exploitable, uniquement des vérandas américaines à ossature bois, des
intérieurs ou des façades d'immeubles. Illustrer un sujet alu par une structure
bois aurait menti sur la matière — même arbitrage que le 13/08. **Le dépôt gagne
à recevoir une photo de chantier de pergola alu avec vitrage coulissant** : c'est
le seul motif de l'article qu'il ne couvre pas. Une figure de compensation a été
ajoutée après la section 1, l'article tient donc à 6 visuels.

Après deploy : un **404 sur la première salve** (les deux hôtes simultanément)
puis 10 requêtes consécutives en 200. Version `0997fc7e` à 100 %, IndexNow
pingué.

**Créneau du 20/08/2026 — servi d'avance le 19/08.** David a choisi la
**proposition B** plutôt que la A recommandée : publiée sous
`carport-voiture-electrique-borne-recharge` (transverse bois + alu ; thèse : le
carport est le meilleur endroit pour recharger, à condition d'y penser avant de
couler les plots — ce qui coûte cher après coup n'est jamais la borne, c'est la
tranchée à rouvrir). Point de vue du **constructeur** : fourreaux et réservations
posés pendant le chantier, limite de métier dite explicitement, l'électricité
renvoyée à un électricien qualifié. Apport transverse : sur beaucoup de carports
aluminium, l'évacuation des eaux descend **dans les poteaux** — percer un
profilé, c'est percer une descente d'eau. Le **créneau carport est maintenant
clos à cinq articles**, plus aucun angle vierge identifié.

✅ **Le fait qui justifiait le sujet, vérifié et publié correctement** : le crédit
d'impôt pour une borne de recharge est **supprimé pour les dépenses payées à
partir du 1ᵉʳ janvier 2026** (service-public F35578, cité littéralement). Les
75 % plafonnés à 500 € par système pilotable sont rattachés au passé. **Aucun
taux de TVA n'est cité** : la page BOFiP du taux réduit en rénovation énergétique
(BOI-TVA-LIQ-30-20-95) ne traite pas des bornes, et l'article dit explicitement
pourquoi il s'abstient — formulation à reprendre quand une source manque.
**Aucune obligation IRVE affirmée** : la fiche officielle ne l'exige pas.
Photovoltaïque traité en **structure** seulement, sans kWc ni rendement.

➡️ **Il reste la proposition A**, non consommée : « Fermer sa pergola
bioclimatique pour l'hiver » (`fermer-pergola-bioclimatique-hiver-rideau-verre`),
aluminium pur, saisonnière et à jouer **avant l'automne** — c'est le sujet du
21/08. Après elle, la réserve retombe à la seule idée « cuisine d'été »
(février-mars) : **veille à reprogrammer**.

📌 **Veille du 19/08/2026 faite pour le créneau du 20/08** —
`docs/blog-pipeline/2026-08-19.md`, 2 propositions au statut `proposé`, écrites
après que le bureau de jardin ait consommé la dernière de la réserve.
**(A, recommandée)** « Fermer sa pergola bioclimatique pour l'hiver »
(`fermer-pergola-bioclimatique-hiver-rideau-verre`) — aluminium pur, saisonnier
(la fermeture se pose avant l'automne), 4 à 5 images sur 6 disponibles en
interne. Thèse tranchée : fermer une pergola prolonge la saison mais **ne
fabrique pas une véranda**. Apport neuf : fermer rend l'ouvrage potentiellement
**clos et couvert**, donc taxable — le critère que l'article du 19/08 vient
d'établir et de sourcer. **(B)** « Carport et voiture électrique »
(`carport-voiture-electrique-borne-recharge`), dernier angle vierge du créneau
carport, réservé depuis le 08/08.

🚨 **Fait vérifié à ne pas rater sur B — et c'est un piège actif.** Le **crédit
d'impôt pour l'installation d'une borne de recharge est SUPPRIMÉ pour les
dépenses payées à partir du 1ᵉʳ janvier 2026** (citation littérale de
service-public **F35578**). Il valait 75 %, plafonné à 500 € par système
pilotable, sur des dépenses facturées et payées avant le 31/12/2025. **Tout le
web l'annonce encore comme en vigueur** : ne jamais recopier ce montant depuis
une page commerciale. Même famille d'erreur que le « 95 % d'énergie économisée »
de l'aluminium, tranché le 11/08. ⚠️ Ne pas affirmer non plus l'**obligation
IRVE** : la page service-public consultée ne l'exige pas explicitement, elle
parle de l'entreprise qui fournit l'équipement ou de son sous-traitant.

### ⚠️ Trou de publication du 16 au 18/08/2026 — la tâche s'est arrêtée en silence

Constaté le 19/08 : **aucun article les 16, 17 et 18/08**. Le dernier publié
était celui du 15/08 (écrit en avance le 13). La tâche `article-quotidien-lespritbois`
était pourtant **active**, et le planificateur enregistrait bien un déclenchement
chaque matin.

Ce qui a été établi : dernière exécution ayant laissé une trace le **15/08 à
12h50**, dans l'**ancien** dossier `~/Documents/projet/lespritbois` — ce jour-là
elle a d'ailleurs correctement refusé de publier, le créneau étant déjà servi.
Depuis, **aucune session n'a jamais tourné dans `~/Projets/lespritbois`** : le
dossier de transcriptions de ce chemin n'a pas bougé depuis sa création le 14/08.
Les déclenchements des 16 au 19 n'ont produit aucune session exploitable.

Cause probable : la tâche a été créée quand le dépôt vivait sous `~/Documents`,
et le planificateur ne permet pas de changer le dossier de démarrage enregistré —
seulement les instructions. Une **étape 0** a donc été ajoutée en tête du SKILL.md,
qui force `cd /Users/bertranddavid/Projets/lespritbois` et interdit explicitement
l'ancien chemin. À surveiller : si le 20/08 ne sort pas non plus, le problème est
ailleurs que dans le prompt.

**Décision prise sur le rattrapage : ne pas antidater.** Les 16-18 restent vides.
Trois articles publiés le même jour avec des dates passées se voient plus qu'un
trou de trois jours, et cela aurait vidé la réserve d'un coup. Le 19/08 a été
publié normalement.

⚠️ **Le vrai défaut : rien n'alerte quand la routine ne produit rien.** Quatre
jours ont passé sans que personne le voie. Activer `notifyOnCompletion` sur la
tâche **depuis une session normale** (impossible depuis une exécution planifiée,
qui ne peut pas s'abonner à ses propres notifications) : l'absence de notification
devient alors le signal.

## Sujets

Statuts : `idée` · `proposé` · `publié` · `écarté`.

| Date       | Statut  | Titre                                                    | Slug                              |
|------------|---------|----------------------------------------------------------|-----------------------------------|
| 2026-07-09 | publié  | Pergola bois ou pergola bioclimatique : comment choisir ?| pergola-bois-ou-bioclimatique     |
| 2026-07-09 | publié  | Carport en bois : bien le choisir et l'intégrer          | carport-bois-guide                |
| 2026-07-09 | publié  | Quel bois choisir pour une terrasse extérieure ?         | quel-bois-pour-terrasse-exterieure|
| 2026-07-11 | publié  | Abri, carport, pergola : quelle autorisation en 2026 ?   | autorisation-urbanisme-abri-carport-pergola-2026 |
| 2026-07-20 | publié  | Protéger sa terrasse en bois de la canicule (été)        | proteger-terrasse-bois-canicule-entretien-ete |
| 2026-07-16 | publié  | Pool-house en bois : réglementation, usages et budget 2026 | pool-house-bois-guide           |
| 2026-07-16 | écarté  | Bardage bois en 2026 : essences, tendances et RE2020 (angle RE2020 infondé) | bardage-bois-re2020-tendances |
| 2026-07-29 | publié  | Bois local en Gironde : pin maritime, douglas et châtaignier, que vaut la filière Nouvelle-Aquitaine ? | bois-local-pin-maritime-douglas-gironde |
| 2026-07-28 | publié  | Bardage bois en façade : quelle essence, quelle pose et quel budget en 2026 ? | bardage-bois-facade-essences-pose |
| 2026-07-26 | publié  | Poulailler en bois : réglementation 2026, bien-être et implantation | poulailler-bois-reglementation-implantation |
| 2026-07-21 | publié  | Clôture et brise-vue en bois : essence, hauteur autorisée et budget 2026 | cloture-brise-vue-bois-guide |
| 2026-07-23 | publié  | Abri de jardin en bois : kit ou sur-mesure ? Le comparatif honnête       | abri-jardin-bois-kit-ou-sur-mesure |
| 2026-07-23 | publié  | Extension en ossature bois : prix au m², délais et avantages en 2026     | extension-ossature-bois-prix-m2   |
| 2026-07-30 | publié  | Pergola bioclimatique en aluminium : lames orientables, motorisation et budget en 2026 | pergola-bioclimatique-aluminium-guide |
| 2026-07-31 | publié  | Carport aluminium ou carport bois : le comparatif de décision (budget, entretien, style) | carport-aluminium-ou-bois-comparatif |
| 2026-08-01 | publié  | Structure d'une terrasse en bois : plots, lambourdes et ventilation | terrasse-bois-structure-plots-lambourdes |
| 2026-08-01 | publié  | Véranda en aluminium : isolation, urbanisme et budget en Gironde | veranda-aluminium-isolation-urbanisme-budget |
| 2026-08-02 | publié  | Plage de piscine en bois : essence, pose et budget autour d'un bassin | plage-piscine-bois-essences-pose |
| 2026-08-04 | publié  | Garde-corps de terrasse : aluminium ou bois ? Sécurité, entretien et budget en Gironde | garde-corps-terrasse-aluminium-ou-bois |
| 2026-08-05 | publié  | Rénover une terrasse en bois : poncer, changer les lames ou tout refaire ? | renover-terrasse-bois-existante |
| 2026-08-06 | publié  | Choisir la teinte RAL de son aluminium : nuancier, finitions et teintes qui vieillissent bien en Gironde | choisir-teinte-ral-aluminium |
| 2026-08-07 | publié  | Véranda ou extension en ossature bois : que choisir pour agrandir sa maison en Gironde ? | veranda-ou-extension-ossature-bois |
| 2026-08-08 | publié  | Quelle taille pour un carport ? Dimensions, hauteur et implantation pour bien garer sa voiture | dimensions-carport-taille-hauteur |
| 2026-08-10 | publié  | Brise-soleil orientable ou store extérieur : quelle protection solaire pour vos baies vitrées en Gironde ? | protection-solaire-brise-soleil-orientable |
| 2026-08-11 | publié  | L'aluminium est-il écologique ? Recyclage, bas carbone et ce que ça change face au bois en 2026 | aluminium-ecologique-recyclage-bas-carbone |
| 2026-08-13 | publié  | Clôture en aluminium : lames occultantes, limite séparative et raccord au portail | cloture-aluminium-lames-occultantes-guide |
| 2026-08-12 | publié  | Termites en Gironde : comment concevoir un ouvrage en bois qui ne leur offre pas le couvert | termites-gironde-ouvrage-bois-prevention |
| 2026-08-14 | publié  | Abri à bûches en bois : bien stocker son bois de chauffage avant l'hiver (et le faire sécher pour de bon) | abri-buches-bois-stockage-sechage |
| 2026-08-15 | publié  | Entretenir sa pergola, sa véranda et ses menuiseries en aluminium : la révision d'avant-automne | entretien-aluminium-pergola-veranda-revision-automne |
| 2026-08-19 | publié  | Bureau de jardin en bois : autorisation, isolation et budget d'une vraie pièce en plus dans le jardin | bureau-jardin-bois-studio-reglementation-budget |
| 2026-08-21 | publié  | Fermer sa pergola bioclimatique pour l'hiver : rideaux de verre, stores et ce que ça change vraiment | fermer-pergola-bioclimatique-hiver-rideau-verre |
| 2026-08-22 | publié  | Traiter ses bois avant l'hiver : la dernière fenêtre de l'année, et ce qu'on traite vraiment | traiter-bois-exterieur-avant-hiver |
| 2026-08-23 | publié  | Claustra en bois : cacher un vis-à-vis, un local technique ou un coin de terrasse sans construire une clôture | claustra-bois-separation-jardin |
| 2026-08-25 | écarté  | Éclairer sa terrasse et sa pergola (refusé par David le 25/08, ne pas reproposer) | eclairage-exterieur-terrasse-pergola |
| 2026-08-25 | publié  | Trois devis de pergola, trois prix : les postes qui expliquent vraiment l'écart | comparer-devis-pergola-postes-prix |
| 2026-08-20 | publié  | Carport et voiture électrique : borne de recharge, cheminement électrique et toiture photovoltaïque | carport-voiture-electrique-borne-recharge |
| 2026-08-27 | publié  | Surélever sa maison en ossature bois : ce que l'existant doit pouvoir porter | surelevation-ossature-bois-maison |
| 2026-08-31 | publié  | Dans huit ans, qui répare votre pergola ? Garanties, pièces détachées et SAV | garanties-sav-pergola-veranda-aluminium |
| 2026-09-02 | publié  | « Livré hors d'eau hors d'air » : ce que vous recevez, et ce qu'il vous reste à faire | hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire |
| 2026-09-04 | publié  | Aluminium en bord de mer : bien choisir sa pergola au Bassin d'Arcachon | pergola-aluminium-bord-de-mer-bassin-arcachon |
| 2026-09-04 | proposé | Aluminium et air salin : bien choisir au Bassin d'Arcachon | pergola-aluminium-bord-de-mer-bassin-arcachon |
| 2026-09-06 | publié  | Garage en ossature bois : ce qu'on déclare, ce qu'on paie, ce qu'on prévoit | garage-ossature-bois-permis-dalle-budget |
| 2026-09-09 | publié  | Quelle couverture choisir pour une pergola ou un carport aluminium ? | couverture-pergola-carport-toiture-materiaux |
| 2026-09-11 | publié  | Isolation d'une ossature bois : quel isolant entre les montants ? | isolation-ossature-bois-entre-montants |
| 2026-09-13 | publié  | Où part l'eau de votre pergola ? L'évacuation des eaux pluviales | evacuation-eaux-pluviales-pergola-carport |
| 2026-09-14 | publié  | Poser une pergola aluminium sur une terrasse en bois existante | poser-pergola-aluminium-terrasse-bois-existante |
| 2026-09-19 | publié  | Sol argileux en Gironde : l'étude de sol avant de construire une extension | sol-argileux-gironde-etude-de-sol-extension |
| 2026-09-24 | publié  | Remplacer une véranda ancienne par de l'aluminium : ce qu'on garde, ce qui part | remplacer-veranda-ancienne-aluminium-renovation |
| 2026-09-26 | publié  | Une maison en ossature bois brûle-t-elle plus vite ? Ce que le risque incendie change en Gironde | ossature-bois-risque-incendie-gironde |
| 2026-09-29 | publié  | Pergola aluminium : la pose prend deux jours, alors où passent les semaines ? | delai-chantier-pergola-aluminium-fabrication-pose |
| 2026-10-01 | publié  | Construire en ossature bois en automne et en hiver : ce que la pluie fait vraiment au chantier | ossature-bois-chantier-hiver-pluie |
| 2026-10-05 | publié  | Pergola et carport aluminium face aux tempêtes : ce qui les fait tenir, et les bons réflexes en Gironde | pergola-aluminium-tempete-vent |
| 2026-10-13 | publié  | Pergola en bois : l'essence, les sections et les pieds de poteaux qui la font durer | pergola-bois-essence-sections-poteaux |
| 2026-10-17 | publié  | Pergola aluminium adossée : ce que votre façade doit pouvoir porter | fixer-pergola-aluminium-facade |
| 2026-10-19 | publié  | Sur quoi poser un abri de jardin en bois : dalle, plots, longrines ou vis de fondation ? | fondation-abri-jardin-bois-dalle-plots |
| 2026-10-24 | publié  | Condensation dans une véranda en hiver : d'où vient la buée, et quand c'est la structure qui parle | condensation-veranda-aluminium-hiver |
| 2026-11-01 | publié  | Extension en ossature bois : le raccord avec la maison, là où tout se joue | raccord-extension-ossature-bois-maison-existante |
| 2026-11-03 | publié  | Poser une véranda sur sa terrasse existante : ce que le sol doit valoir avant l'aluminium | veranda-sur-terrasse-existante-dalle |
| 2026-11-05 | publié  | Rénover un bardage bois abîmé : nettoyer, changer des lames ou tout refaire ? | renover-bardage-bois-facade |
| 2026-11-07 | publié  | Store banne ou pergola bioclimatique : ce qu'on gagne vraiment à remplacer la toile par des lames | store-banne-ou-pergola-bioclimatique |
| 2026-11-09 | publié  | Extension en ossature bois : toit plat, monopente ou deux pentes ? | toiture-extension-ossature-bois-toit-plat-ou-pente |
| 2026-11-22 | publié  | Une pergola devant la baie vitrée : la maison sera-t-elle plus sombre en hiver ? | pergola-baie-vitree-lumiere-hiver |
| 2026-11-26 | publié  | Extension bois dans le Libournais : ce que le nouveau PLUi change à votre projet | plui-libournais-extension-bois |
| 2026-11-30 | publié  | Pergola bioclimatique et gel : pourquoi vos lames bougent seules, et pourquoi ne pas les forcer | pergola-bioclimatique-gel-neige-lames |
| 2026-12-06 | publié  | Extension en ossature bois : est-ce que ça résonne ? Ce qui fait le vrai confort acoustique | extension-ossature-bois-bruit-acoustique |
| 2026-12-08 | publié  | Pergola bioclimatique en kit ou sur mesure : ce que le prix affiché ne dit pas | pergola-bioclimatique-kit-ou-sur-mesure |
| 2026-12-10 | publié  | Humidité dans un abri de jardin en bois : d'où vient la condensation, et comment l'éviter | humidite-condensation-abri-jardin-bois |
| 2026-12-13 | publié  | Pergola bioclimatique qui fuit : d'où vient l'eau, et ce qui se règle sans tout changer | pergola-bioclimatique-fuite-eau-lames |
| 2026-12-17 | publié  | Terrasse en bois glissante en hiver : d'où ça vient, et ce qui marche vraiment | terrasse-bois-glissante-hiver |
| 2026-12-19 | publié  | Fenêtres et baies d'une extension en ossature bois : où les poser dans le mur, et comment les rendre étanches | fenetre-baie-extension-ossature-bois-pose |
| 2026-12-24 | publié  | Changer la toiture d'une véranda sans changer la véranda : quand c'est possible, et ce qu'il faut vérifier avant | changer-toiture-veranda-polycarbonate-panneaux |
| 2026-12-28 | publié  | Agrandir sa maison en zone inondable à Libourne : ce que le PPRI permet, et comment construire en bois | extension-bois-zone-inondable-libourne |
| 2026-12-30 | publié  | Pergola ou véranda aluminium près d'un monument historique : ce que l'ABF regarde, de Libourne à Saint-Émilion | pergola-veranda-aluminium-abf-monument-historique |
| 2027-01-01 | publié  | Extension en ossature bois : dalle béton ou plancher bois sur vide sanitaire ? | plancher-bois-ou-dalle-extension-ossature-bois |

**Run du 01/01/2027 : publié après validation de David.** Commit `9baa535`, version Cloudflare
`19887cca`, **200 confirmé trois fois**, deux liens rétroactifs vérifiés en ligne. **IndexNow 200.
Search Console : « Indexation demandée » vue à l'écran** (`/u/8/`). ⚠️ `publier-article.sh` attend
les articles maillés sous forme de **chemins** (`app/blog/<slug>/page.tsx`), pas de slugs : un
premier lancement a échoué avant tout commit pour cette raison. Test de cadence passé
(dernière entrée 30/12, aluminium), donc sujet **bois**. Réserve vide, trou trouvé par
recoupement : « vide sanitaire » n'apparaissait qu'en mentions ponctuelles dans trois articles.
Sources lues : fiche A.2 SMABTP/FFB du baromètre 2025 (ventilation 1/150e, 0,30 m, position des
ouvertures), résumé CODIFAB/FCBA 2026 (**résumé seul**), page termites du ministère (mise à jour
du 10/04/2026). ⚠️ Non lus : NF DTU 31.2 et 51.3, cités à travers la fiche ; Légifrance en 403.
Les préférences par type de terrain sont un raisonnement d'artisan, à confirmer par David.
Maillage 4 bis : `extension-bois-zone-inondable-libourne` et
`sol-argileux-gironde-etude-de-sol-extension`. Images : quatre photos maison, dont la cover
(880 x 1100, portrait, déjà en galerie de `/devis-extension`), et un solivage Unsplash
5TpEd8uTtsU (Troy Allen). **Aucune photo maison de plancher bois sur vide sanitaire** : à
photographier. ⚠️ Session démarrée dans l'ancienne copie iCloud : un changement de dossier du
projet règle les demandes d'autorisation en série. Prochain article : **aluminium**.

**Run du 30/12/2026 : publié après validation de David.** Commit `51def70`, version Cloudflare
`a15c12e0`, **200 confirmé trois fois**. **IndexNow 200. Search Console : « Indexation demandée »
vue à l'écran** (`/u/8/`). ⚠️ Session démarrée dans l'ancienne copie iCloud du dépôt : les règles
`npm run build` et `git …` ne s'y appliquent pas, d'où des demandes d'autorisation en série. Dans
ce cas, faire d'abord un `cd` seul vers le bon dépôt, puis les commandes de la liste à l'identique.
La page `/verandas` existe : cible à privilégier pour les sujets véranda.
Test de cadence passé (dernière entrée 28/12, bois), donc sujet **aluminium**. Réserve vide,
trou trouvé par recoupement : l'ABF n'avait qu'une section générale dans le guide urbanisme.
Sources lues : ministère de la Culture (abords, délais), UDAP de la Gironde, fiche vérandas
UDAP 14, fiche piscines UDAP Auvergne-Rhône-Alpes, règlement de l'AVAP du Grand
Saint-Émilionnais (modification du 28/03/2019, article 2.4.4 vérandas : kit exclu, moins d'un
tiers de la façade principale, bois ou métal peint ; « pergola » absent du texte).
⚠️ Non confirmé : version de l'AVAP en vigueur en 2026 ; règlement du SPR de Libourne non lu ;
recours transféré au préfet de département depuis le 29/07/2026 selon un seul cabinet d'avocats
(décret n° 2026-674, article 13), d'où la formule « le préfet désigné dans la décision ».
Silence de l'ABF : non traité. Maillage 4 bis : `autorisation-urbanisme-abri-carport-pergola-2026`
(section ABF) et `veranda-aluminium-isolation-urbanisme-budget` (urbanisme). Images : cover
Saint-Émilion Pexels 39727046 (Sergei Gussev), façade Pexels 34828573, dessin Pexels 17077378,
deux photos maison de Saint-Pey-de-Castets. **Aucune photo maison de véranda ni de chantier en
secteur protégé** : à photographier. Prochain article : **bois**.

**Run du 28/12/2026 : publié après validation de David (article préparé le 26/12, redaté).**
Commit `c0cb886`, version Cloudflare `e38813ac`, **200 confirmé trois fois**, images, sitemap
et deux liens rétroactifs vérifiés en ligne. **IndexNow 200. Search Console : « Indexation
demandée » vue à l'écran** (`/u/8/`). Sujet **bois**.
Règlement du PPRI du Libournais et plaquette AQC (mars 2024) relus en texte intégral le
28/12 : citations confirmées. Corrigé : trois attributions au CEPRI non vérifiées (la
plaquette est de l'AQC seule), et ajout de l'interdiction de principe des constructions
nouvelles en zone rouge. Approbation au 16/06/2003 confirmée ; une stratégie locale de 2017
recommandait la révision des PPRI en aval de Libourne, aucun nouveau texte trouvé. ⚠️ Le
règlement de 2003 classe la zone des Pradasses aux Billaux en « blanche hachurée de rouge ».
Maillage 4 bis : `plui-libournais-extension-bois` et `surelevation-ossature-bois-maison`.
Images : cover, clôture et prairie dans le dossier du slug (provenance exacte non consignée par
le run du 26/12), plus deux photos maison. Prochain article : **aluminium**.

**Run du 23/12/2026, publié le 24/12 (redaté au 24/12 par le run du 24/12, sans rédiger
d'autre article).** Commit `99c4274`, poussé et déployé par une **autre session** : au
« oui » de David dans la session de préparation, le travail était déjà fait. Vérifié
ensuite : **200** sur l'article et les deux articles maillés, `datePublished` servi =
`2026-12-24`. **Search Console : « La page est indexée » vue à l'écran**, aucune nouvelle
demande envoyée. IndexNow : résultat non connu de cette session. Test de cadence :
dernière entrée 19/12, rien depuis. Les 17/12 et 19/12 étant bois, sujet **aluminium** ;
réserve vide, trou identifié par recoupement (toiture de véranda seule, alors que le
remplacement complet, la condensation et les couvertures de pergola sont déjà traités).
Aucun prix, aucune épaisseur, aucune charge, aucune pente, aucun DTU. Maillage 4 bis :
liens depuis `condensation-veranda-aluminium-hiver` (vieille toiture en polycarbonate) et
`remplacer-veranda-ancienne-aluminium-renovation` (signes de fin de vie). Images : cover
Unsplash (Annie Spratt, véranda à profilés d'aspect bois, sans doute PVC), plaques
alvéolaires neuves Pixabay (falconsoft), intérieur Pexels 31267704 (Alexander F Ungerer),
deux photos chantier maison Saint-Pey-de-Castets (pergola, légendées comme telle, déjà
servies dans l'article sur le remplacement). **Aucune photo maison de véranda ni de
polycarbonate jauni** : à photographier. La session a démarré dans l'ancienne copie
iCloud du dépôt, d'où un build lancé avec `--prefix`. Prochain article : **bois**.

**Run du 15/12/2026, publié le 17/12 après validation de David (redaté au 17/12).**
Commit `7c1d04e`, poussé et déployé par une **autre session** à partir des fichiers
préparés par ce run : la session de préparation n'a pas lancé `publier-article.sh`,
le travail était déjà fait à son « oui ». **200 confirmé trois fois** (article, et les
deux articles maillés), `datePublished` servi = `2026-12-17`. **IndexNow 200. Search
Console : « Indexation demandée » vue à l'écran** (`/u/3/`, vue d'ensemble puis champ
d'inspection en haut). Test de cadence sur la version commitée : dernière entrée 13/12.
Le 13/12 étant alu, sujet **bois** ; réserve vide, trou mesuré (« glissant » absent des
66 articles). Source unique : fiche CODIFAB du 24/12/2024, étude FCBA de novembre 2024
financée par le CODIFAB et France Bois Forêt (classement de glissance identique pour
les lames lisses, rainurées ou bombées, en pin, chêne et ipé, selon NF EN 16165 ;
meilleur classement pour les lames à inserts résine). L'étude ne traite pas des mousses :
le lien avec l'encrassement est écrit comme un raisonnement d'artisan. Aucun code PN/PC,
aucun prix, aucune marque, aucun biocide. Maillage 4 bis : liens depuis
`plage-piscine-bois-essences-pose` (passage antidérapance) et
`traiter-bois-exterieur-avant-hiver` (« dépôts verts »). Images : cover Pexels 19202489
(Lora Rikky, ponton moussu, non géolocalisée), Pexels 9996209 (Nika Alekseeva, feuilles
mortes), deux photos maison (plage ipé de Moulon, marche de terrasse en pin « en
Gironde »). **Aucune photo de brosse sur une lame mouillée** : figure retirée, à
photographier. Prochain article : **aluminium**.

**Run du 13/12/2026 : publié après validation de David.** Commit `24df37b`, version
Cloudflare `ea71fca4`, **200 confirmé trois fois**. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/3/`, vue d'ensemble puis champ
d'inspection en haut). Page reprise de la préparation du 12/12, non commitée. Test de
cadence sur la version commitée : dernière entrée 10/12, rien le 12 ni le 13. Page
redatée au 13/12 (hero, JSON-LD, entrée `blog.ts`, qui manquait). Sujet **alu**
après l'abri bois du 10/12. Aucun chiffre, aucune durée de garantie, aucun DTU.
Maillage 4 bis : liens depuis `evacuation-eaux-pluviales-pergola-carport` (chéneau
qui déborde) et `entretien-aluminium-pergola-veranda-revision-automne` (infiltration
ou condensation). Images : cover Unsplash Tile Merchant Ireland (recadrage inédit),
sous-face de lames Wikimedia CC BY-SA 4.0 (AgostiniJulien), gouttière Unsplash
(MChe Lee), condensation Pexels (jaralol), deux photos chantier maison
Saint-Pey-de-Castets (toiture fixe, légendées comme telles). **Aucune photo maison de
lames orientables qui gouttent** : à photographier.

**Run du 10/12/2026 : publié après validation de David.** Commit `8dddad2`, version
Cloudflare `6680cc75`, **200 confirmé trois fois**. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/3/`, vue d'ensemble puis champ
d'inspection en haut). Test de cadence passé sur la version commitée (dernière
entrée : 08/12). Le 08/12 étant alu, sujet **bois** : condensation dans un abri de
jardin, trou mesuré (aucun article abri ne parlait de condensation). Sources : FFB
(bac acier sur local mal isolé) et fiche AQC C07 (condensation en sous-face des
couvertures métalliques) ; aucun chiffre, aucune pente, aucun DTU, aucun prix.
Maillage 4 bis : liens depuis `fondation-abri-jardin-bois-dalle-plots` (« le bois ne
supporte pas de rester humide ») et `abri-jardin-bois-kit-ou-sur-mesure` (« les
hivers sont humides »). Images : cover Pexels 14660992 (abri moussu dans le
brouillard, non géolocalisé), figure bac acier = chantier maison
`garages-abris/couverture-bac-acier-pose-2.webp` légendé « en Gironde » (la page
gamme le situe à La Teste, non attesté), trois Pexels (27421510, 15023592,
32936636). **Aucune photo de gouttes sous une tôle d'abri** : à photographier chez
un client cet hiver. Prochain article : **aluminium**.

**Run du 08/12/2026 : publié après validation de David.** Commit `2c4212d`, version
Cloudflare `ba8aa8e7`, **200 confirmé trois fois**. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/3/`, vue d'ensemble puis champ
d'inspection en haut). Test de cadence passé sur la version commitée (dernière
entrée : 06/12). Article préparé par le run de 8h et resté en attente ; repris tel
quel le soir (déjà daté du 08/12) et validé dans une seconde session. Le 06/12 étant
bois, sujet **aluminium**. Aucun prix, aucune durée de garantie, aucun DTU :
formulation qualitative. Maillage 4 bis : liens depuis `comparer-devis-pergola-postes-prix`
et `pergola-bioclimatique-aluminium-guide`. Images : cover et pied de poteau Unsplash
(Tile Merchant Ireland, probablement la même prise de vue), deux Pexels (notice de
montage, lames en contre-plongée), une photo chantier maison (Saint-Pey-de-Castets).
Prochain article : **bois** (deux alu sur les trois dernières publications).

**Run du 06/12/2026 : publié après validation de David.** Commit `3373349`, version
Cloudflare `6488187e`, **200 confirmé trois fois**. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/3/` fonctionne toujours ; le lien direct
`/u/3/search-console/inspect?...` renvoie un 404 Google, passer par la vue d'ensemble
puis le champ d'inspection en haut). Test de cadence
passé sur la version commitée (dernière entrée : 30/11). Brouillon rédigé le 02/12, resté
non commité sans images, repris et redaté au 06/12 (`blog.ts`, hero, JSON-LD). Le 30/11
étant aluminium, sujet **bois**. Sources : ADEME (principe masse-ressort-masse) et
CODIFAB/FCBA (bruits d'impact en basses fréquences sur planchers bois légers) ; aucun
chiffre de performance, aucun seuil ; réglementation acoustique formulée prudemment
(attestation hors maison individuelle isolée). Maillage 4 bis : liens depuis
`surelevation-ossature-bois-maison` (plancher haut devenu plancher bas du nouvel étage) et
`isolation-ossature-bois-entre-montants` (« ce qui les sépare vraiment », la densité).
Images : cover chantier maison (extension bardage douglas, déjà employée en figure
ailleurs mais cover d'aucun article), trois figures chantiers maison (Saint-Martin-du-Bois,
solivage d'extension de plain-pied, surélévation du Pyla), une Pexels 7587867 (chambre,
sans géolocalisation). **Aucune photo de fibre de bois entre montants ni de plancher
d'étage en chantier** : à photographier. Prochain article : **aluminium**.

**Run du 28/11/2026, publié le 30/11 après validation de David (redaté au 30/11).** Commit
`e6157f4`, version Cloudflare `cc7a96d3`, **200 confirmé trois fois**. **IndexNow 200.
Search Console : « Indexation demandée » vue à l'écran.** ⚠️ **Le compte qui a accès
à la propriété est désormais `/u/3/`, plus `/u/1/`** : `/u/0/`, `/u/1/` et `/u/2/`
renvoient « vous n'avez pas accès à cette propriété » (autres comptes Google du
Chrome). URL qui marche au 30/11 :
`https://search.google.com/u/3/search-console?resource_id=https%3A%2F%2Flesprit-bois.fr%2F`,
puis clic dans le champ d'inspection en haut. Si `/u/3/` échoue à son tour, essayer
les indices suivants avant de conclure à une perte d'accès. Test de cadence
passé sur la version commitée (dernière entrée : 26/11). Le 26/11 étant bois, sujet
aluminium : seul angle de la réserve (proposé le 22/11), réserve de nouveau **vide**.
Sources : guide d'entretien Akena (lames verticales par neige et gel, aucune manœuvre
sous 3 °C) et notice Profils Systèmes 414PE (antigel intégré, lames à 90° sous 5 °C,
capteur externe de température), chiffres attribués à chaque fabricant, aucun prix.
Maillage 4 bis : liens depuis `entretien-aluminium-pergola-veranda-revision-automne`
(paragraphe « Les lames orientables ») et `fermer-pergola-bioclimatique-hiver-rideau-verre`
(« Ce qu'on gagne vraiment »). Images : cover et figures 1 à 3 Pexels (15008617,
36225111, 15673839, 35382726), phénomène sur du métal, légendées « pas une pergola » ;
figure 4 chantier maison de Saint-Pey-de-Castets (toiture en panneaux, pas de lames).
**Aucune photo de pergola à lames sous le givre ou la neige** : à photographier chez
un client cet hiver. Prochain article : **bois**.

**Run du 26/11/2026 : publié par une autre session.** Commit `42b250b` (26/11, 08:17),
article préparé le 22/11 et redaté au 26/11. Pendant ce temps, la session planifiée
du 26/11 l'avait repris en parallèle pour le faire relire à David : deux sessions sur
le même brouillon, sans conflit puisque leur contenu était identique. **200 confirmé
le 27/11. IndexNow 200 (27/11). Search Console le 27/11 : « Cette URL est sur
Google », page déjà indexée**, donc aucune nouvelle demande d'indexation.
Maillage 4 bis : liens depuis `autorisation-urbanisme-abri-carport-pergola-2026` et
`bardage-bois-facade-essences-pose`. Prochain article : **aluminium** (la réserve
contient « Pergola bioclimatique et gel », au statut `proposé`). Prochain créneau
possible : le 28/11.

**Run du 22/11/2026 : publié après validation de David.** Commit `12b1ecb`,
version Cloudflare `a914f15a`, **200 confirmé trois fois**. **IndexNow 200, Search
Console : « Indexation demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut).
Test de cadence passé sur la version commitée (dernière entrée : 09/11). Article
préparé le 18/11, resté non validé, repris et redaté au 22/11 dans `blog.ts`, le hero
et le JSON-LD. Maillage 4 bis : liens depuis
`couverture-pergola-carport-toiture-materiaux` et `store-banne-ou-pergola-bioclimatique`,
vérifiés dans le HTML servi. Hauteurs solaires calculées (22° et 69° à Libourne), aucun
prix ni seuil. Images : cover Pexels 7587884, une figure Pexels, une Wikimedia CC BY-SA
4.0 (Belgacem-eljia, crédit en légende), deux photos du chantier de Saint-Pey-de-Castets,
un visuel fournisseur LI-SU. Prochain article : **bois**.

**Run du 09/11/2026 : publié sans relecture préalable, sur instruction explicite de
David en conversation** (« débrouille-toi tout seul jusqu'à la fin », redit deux fois).
Commit `05f2d7e`, **200 confirmé trois fois**, **IndexNow 200, Search Console :
« Indexation demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut).
Test de cadence passé sur la version commitée (aucune entrée du 09/11 ni du 08/11).
Le 07/11 étant alu, sujet bois. Réserve vide : angle trouvé par recoupement, la forme
du toit d'une extension n'étant évoquée qu'en une ligne (garage, véranda ou extension)
et le raccord de toit plat traité seulement côté mur dans l'article du 01/11.
Sources : NF DTU 43.4 (toitures inaccessibles uniquement, toiture chaude ou froide,
page FFB « Toitures terrasses bois ») ; L111-16 / L111-17 du code de l'urbanisme
(rapport du 120e Congrès des notaires). Aucune pente, épaisseur, durée ni prix.
Maillage 4 bis : liens depuis `veranda-ou-extension-ossature-bois` (« grande liberté
de toiture ») et `garage-ossature-bois-permis-dalle-budget` (« toit plat ou
monopente »). Images : 100 % photos maison ; cover = recadrage inédit de
`garages-abris/toit-plat-etancheite-membrane-1.webp` (Saint-André-de-Cubzac, commune
déjà attestée sur `/garages-abris-jardin`). ⚠️ La figure monopente
(`source-adefrance/aggrandissement-accueil.webp`) ne fait que 768 px ; aucune photo
maison d'une extension à deux pentes : la figure 4 montre la reprise de couverture
de Génissac. Prochain article : **aluminium**.

**Run du 07/11/2026 : publié après validation de David.** Commit `94682e4`,
version Cloudflare `3e0df18a`, **200 confirmé trois fois**. **IndexNow 200. Search
Console : « Indexation demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut). Test de cadence
passé sur la version commitée (aucune entrée du 07/11 ni du 06/11). Le 05/11 étant
bois, sujet aluminium. Réserve vide : angle trouvé par recoupement, aucun article ne
comparant store banne et pergola bioclimatique (seules mentions : une ligne du guide
canicule et une du guide bioclimatique). Sources : NF EN 13561 (classes de résistance
au vent 0 à 3, sans vitesse chiffrée), R*421-17 / F17578 pour la déclaration
préalable du store banne. Aucun prix ni seuil. Le texte ne dit pas si nous vendons
des stores bannes. Maillage 4 bis : liens depuis `proteger-terrasse-bois-canicule-entretien-ete`
(« il se rentre au vent ») et `pergola-bioclimatique-aluminium-guide` (pergola à toile,
« sa toile vieillit »). Images : cover Pexels 33993508 (terrasse de restaurant, sans
lieu), store banne Unsplash EhFVTo6r9Yk, contre-plongée Wikimedia CC BY-SA 4.0
(AgostiniJulien, crédit en légende), deux visuels fabricant LI-SU, un détail du
chantier de Saint-Pey-de-Castets (toiture en panneaux). **Aucune photo maison de
pergola bioclimatique à lames** : à photographier sur un prochain chantier.
Prochain article : **bois**.

**Run du 05/11/2026 : publié après validation de David.** Commit `dcf1595`,
version Cloudflare `0f767f03`, **200 confirmé trois fois**. **IndexNow 200. Search
Console : « Indexation demandée » vue à l'écran** (`/u/1/`, loupe en haut). Test de cadence
passé sur la version commitée (aucune entrée du 05/11 ni du 04/11). Le 03/11 étant
alu, sujet bois. Réserve vide : angle trouvé par recoupement, aucun article ne
traitant la rénovation d'un bardage existant (`bardage-bois-facade-essences-pose`
couvre la pose neuve, `traiter-bois-exterieur-avant-hiver` les produits). Seule
source : R*421-17 / F17578, sans chiffre. Maillage 4 bis : liens depuis
`bardage-bois-facade-essences-pose` (« Un bardage gris n'est pas un bardage
abîmé ») et `traiter-bois-exterieur-avant-hiver` (points singuliers du bardage).
Images : cover et figures 1 à 3 Pexels (16218524, 38071063, 20015796, 35651411),
figure 4 Flickr NPS CC BY 2.0 (bardeaux, crédit en légende), figure 5 chantier
maison (pare-pluie, commune inconnue). **Aucune photo maison de bardage abîmé** :
à photographier sur un prochain chantier de rénovation. Prochain article : **alu**.

**Run du 03/11/2026 : publié après validation de David.** Images : cover et vue
intérieure de véranda en libre de droits (Unsplash, profilés blancs, matière non
affirmée), aucune photo maison de véranda disponible. Commit `b88c871`, version
Cloudflare `64a0aa79`, **200 confirmé trois fois**, images et deux articles maillés
en 200. **IndexNow 200. Search Console : « Indexation demandée » vue à l'écran**
(`/u/1/`, champ d'inspection en haut). Prochain article : **bois**. Test de cadence
passé sur la version commitée (aucune entrée du 03/11 ni du 02/11). Le 01/11 étant
bois, sujet aluminium. Réserve vide : angle trouvé par recoupement, le sol sous une
véranda neuve n'étant traité que pour le remplacement d'une ancienne véranda.
Maillage 4 bis : liens depuis `veranda-aluminium-isolation-urbanisme-budget`
(« Reste le support ») et `remplacer-veranda-ancienne-aluminium-renovation`
(« Reposer sur une dalle qu'on n'a pas coulée »). Seule source : taxe d'aménagement
(economie.gouv.fr, F23263), sans montant. Aucune épaisseur, charge, DTU ni prix.

**Run du 01/11/2026 : publié après validation de David.** Reprise du brouillon
préparé le 31/10, redaté au 01/11. 200 aux trois contrôles, IndexNow 200, indexation
Search Console demandée (confirmation vue à l'écran). ⚠️ Toujours non vérifié : la
localisation en Gironde des photos Etienne citée dans les `alt` de cet article.

**Run du 31/10/2026 et nouvelle règle de validation unique.** Aucun article du 25
au 30/10 : le planificateur a refusé la tâche (`global_limit`, 3 places occupées
par des sessions restées ouvertes), visible dans `~/Library/Logs/Claude/main*.log`.
David a demandé le 31/10 une seule validation par article : la routine prépare tout
sans rien commiter, présente l'article, et son « oui » lance
`scripts/publier-article.sh`. Détail en tête du SKILL.md de la tâche. Sans réserve,
angle trouvé par recoupement, 100 % photos maison (Cluzeau et Etienne). ⚠️ Les photos
Etienne ne sont pas localisées : le lot contient une photo située à Clérac
(Charente-Maritime), alors que des fichiers Etienne en ligne portent `-gironde`.
Prochain article : **aluminium**.

**Run du 24/10/2026 : publié après reprise d'un brouillon cassé, indexation demandée.**
Le run automatique du 22-23/10 a rédigé `condensation-veranda-aluminium-hiver`
(page datée du 22/10, 7 marqueurs `__IMAGE_A_SOURCER__`, deux liens rétroactifs
posés mais non commités) puis s'est arrêté sans images ni entrée `blog.ts`, en
laissant une **erreur de syntaxe** (apostrophe de « d'appoint » dans une chaîne
entre apostrophes, ligne 450) qui faisait échouer `tsc`, `npm run build` et
`npm run deploy` depuis ce dépôt. Corrigé le 24/10 sans toucher au texte, puis
publié à la main sur demande de David via `/rediger-article`, daté du 24/10.

Publié : title « Condensation dans la véranda en hiver : causes et remèdes », H1
« Condensation dans une véranda en hiver : d'où vient la buée, et quand c'est la
structure qui parle ». Thèse : on lit où apparaît l'eau ; usage et ventilation se
corrigent sans travaux, pont thermique, simple vitrage ou vieux polycarbonate non.
Aucun seuil réglementaire cité, donc pas de lien de source. Commit `2fd19af`,
version Cloudflare `23e67768`, **200 confirmé trois fois**, sept images en 200,
`datePublished` servi = `2026-10-24`, présent dans le sitemap et sur /blog.
Maillage 4 bis : liens depuis `veranda-aluminium-isolation-urbanisme-budget`
(« sujette à la condensation dès qu'elle est chauffée ») et
`remplacer-veranda-ancienne-aluminium-renovation` (« lire où apparaît la
condensation »), vérifiés dans le HTML servi. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/1/`).

**Images** : six libres de droits (cinq Pexels, une Wikimedia Commons CC BY-SA 3.0
de Michiel1972, crédit en légende à conserver) et une seule photo de chantier,
le raccord de la pergola de Saint-Pey-de-Castets. Cover = serre embuée Pexels,
alt prudent (« pièce vitrée à profilés métalliques »). **Aucune photo maison de
véranda embuée** : à prendre cet hiver pour remplacer la cover.

ℹ️ **Prochain run** : dernier article alu (24/10) ; le suivant devrait être **bois**.
⚠️ Leçon : un run qui s'interrompt après la rédaction laisse un brouillon non
commité qui casse le build de tout le monde. Lancer `npx tsc --noEmit -p .`
juste après l'étape de rédaction.

**Run du 19/10/2026 : publié, indexation demandée, réserve toujours VIDE.**
Test de cadence passé : aucune entrée du 19/10 ni du 18/10, la plus récente étant
le 17/10 (alu). Réserve vide, l'alternance appelait le bois : angle trouvé par
recoupement. Le support d'un abri n'était traité qu'en un conseil d'une ligne dans
`abri-jardin-bois-kit-ou-sur-mesure` (« dalle ou plots drainés ») ; aucun article ne
comparait dalle, plots/longrines et vis de fondation.

Publié : `fondation-abri-jardin-bois-dalle-plots`, title « Fondation d'abri de
jardin bois : dalle ou plots ? Gironde » (58 caractères), H1 « Sur quoi poser un abri
de jardin en bois : dalle, plots, longrines ou vis de fondation ? ». Thèse : ce qui
use un abri, c'est le bas des parois resté humide, pas l'essence ; dalle si l'abri
devient une pièce, plots et longrines sur lit drainé par défaut, vis en pente ou
sol argileux, jamais à même la terre. Aucune profondeur, épaisseur, charge ni prix
cités. Commit `74ca161`, version Cloudflare `c26b58b8`, **200 confirmé trois fois**
(article, deux articles maillés, /blog, accueil), six images en 200,
`datePublished` servi = `2026-10-19`, présent dans le sitemap. Maillage 4 bis :
liens depuis `abri-jardin-bois-kit-ou-sur-mesure` (conseil « dalle ou plots
drainés ») et `bureau-jardin-bois-studio-reglementation-budget` (« fondations
modestes »), vérifiés dans le HTML servi. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut).

**Sources vérifiées** : seuils abri 5 m² / 20 m² (DP) et relèvement possible en zone
U, formulés prudemment avec renvoi à service-public F17578 ; taxe d'aménagement sans
taux (F23263). Une dalle ne dispense d'aucune formalité (analyse d'avocats).

**Images** : cover et une figure = studio de jardin de Saint-Martin-du-Bois
(`/images/realisations/studio-jardin-ossature-bois-saint-martin-du-bois-2.webp` et
`-5.webp`) ; dalle = photo du garage déjà publiée ; trois Wikimedia Commons CC BY-SA
(abri à même le sol, Philip Halling ; vis de fondation, Sandra Thornton ; solives
sur base, Guywall), crédit en légende. **Aucune photo maison d'un abri de jardin ni
de ses plots** : à photographier sur un prochain chantier.

ℹ️ **Prochain run** : réserve vide, veille obligatoire ; le 19/10 étant bois, le
suivant devrait prendre un sujet **aluminium**. Prochain créneau possible : le 21/10.

**Run du 17/10/2026 : publié, indexation demandée, réserve toujours VIDE.**
Test de cadence passé : aucune entrée du 17/10 ni du 16/10, la plus récente étant
le 13/10 (bois). Réserve vide, l'alternance appelait l'aluminium : angle trouvé par
recoupement. La fixation en façade d'une pergola adossée n'était traitée qu'en une
ou deux phrases (tempête, devis, guide bioclimatique) ; les cas isolation par
l'extérieur et ossature bois ne l'étaient pas du tout.

Publié : `fixer-pergola-aluminium-facade`, title « Fixer une pergola alu sur la
façade : le guide Gironde » (54 caractères), H1 « Pergola aluminium adossée : ce que
votre façade doit pouvoir porter ». Thèse : ce n'est pas la pergola qui décide de la
fixation, c'est le mur ; quand il ne porte pas, des poteaux côté façade. Aucune
charge, cote de cheville, épaisseur d'isolant ni numéro d'avis technique cités.
Commit `0b04d18`, version Cloudflare `6eb79e89`, **200 confirmé trois fois**
(article, deux articles maillés, /blog, accueil), six images en 200,
`datePublished` servi = `2026-10-17`, présent dans le sitemap. Maillage 4 bis :
liens depuis `pergola-aluminium-tempete-vent` (paragraphe adossée / autoportée) et
`comparer-devis-pergola-postes-prix` (paragraphe « raccord à la façade »), vérifiés
dans le HTML servi. **IndexNow 200. Search Console : « Indexation demandée » vue à
l'écran** (`/u/1/`, champ d'inspection en haut, sans souci).

**Sources vérifiées, réutilisables** : rupteurs de pont thermique pour charges
lourdes à travers une ITE (entretoise + tige composite + scellement chimique,
posables avant ou après l'ITE, sous ATex CSTB, fiche Batiproduits IT-Fix) ;
scellement chimique en matériau creux avec tamis, résine vinylester en extérieur
(fiches fabricants de chevilles). Les valeurs de charge de ces fiches ne sont pas à
citer.

**Images** : cover et deux figures = recadrages inédits de photos du chantier de
Saint-Pey-de-Castets (originaux `contenu-source/pergola photo/WhatsApp Image
2026-07-03 at 12.11.53 (1)`, `12.11.54 (2)`, `12.12.18`) ; profilé de tête = visuel
fournisseur LI-SU `Pergolas-aluminium-Libourne-8.webp`, sans commune ; trois
Wikimedia Commons **CC BY-SA 3.0** (moellons, Coyau ; brique alvéolaire, Kozuch ;
ITE, Handwerker), crédit en légende. Aucune photo maison d'un profilé de tête fixé
au mur : à photographier sur un prochain chantier.

ℹ️ **Prochain run** : réserve vide, veille obligatoire ; le 17/10 étant alu, le
suivant devrait prendre un sujet **bois**. Prochain créneau possible : le 19/10.

**Run du 13/10/2026 : publié, indexation Search Console NON demandée, réserve toujours VIDE.**
Test de cadence passé : aucune entrée du 13/10 ni du 12/10, la plus récente étant
le 05/10 (alu). Aucun article entre le 06 et le 12/10 (runs non déclenchés ou sans
publication). Réserve vide, l'alternance appelait le bois : angle trouvé par
recoupement, le blog n'ayant aucun guide de conception de pergola **bois** (seul le
comparatif `pergola-bois-ou-bioclimatique` traite le sujet, sous l'angle du choix de
matière).

Publié : `pergola-bois-essence-sections-poteaux`, title « Pergola bois en Gironde :
essence, sections et pieds de poteaux » (63 caractères). Thèse : une pergola bois
vieillit mal par ses pieds de poteaux, ses sections trop justes et son bois de bout
exposé, bien plus que par son essence. Aucune section, portée ni garde au sol
chiffrée. Commit `0e16a08`, version Cloudflare `357c07e7`, **200 confirmé trois
fois** (article, deux articles maillés, /blog, accueil), six images en 200,
`datePublished` servi = `2026-10-13`, présent dans le sitemap. Maillage 4 bis :
liens depuis `pergola-bois-ou-bioclimatique` (paragraphe « quelle différence de
fond ») et `traiter-bois-exterieur-avant-hiver` (carport, pergola et abri « bien
conçus »), vérifiés dans le HTML servi. **IndexNow 200.**

⚠️ **Search Console : demande d'indexation NON faite.** L'extension Claude in Chrome
ne répondait pas (« Claude in Chrome is not connected », deux essais) : Chrome fermé
ou Mac en veille au moment du run. À faire à la main : inspecter
`https://lesprit-bois.fr/blog/pergola-bois-essence-sections-poteaux` sur
`https://search.google.com/u/1/search-console?resource_id=https%3A%2F%2Flesprit-bois.fr%2F`
puis « Demander une indexation ».

**Sources vérifiées, réutilisables** : fiche produit BMR de France Bois Forêt (2 à 5
lamelles collées, section max 280 × 280 mm, employé à la place du massif de forte
section pour limiter fentes et déformations) ; fiche pathologie AQC C03 sur le
lamellé-collé (fentes des essences à fort retrait tangentiel exposées à la chaleur).
⚠️ La garde au sol d'un pied de poteau n'a trouvé qu'une source commerciale
(Hornbach, 10 cm) : ne pas la citer comme une règle.

**Images** : cover = recadrage paysage (1100 × 592) de la pergola bois d'Arveyres
(`/images/pergola-bois-massif-terrasse.webp`, photo déjà employée sur l'accueil et
dans le comparatif, mais fichier de cover inédit) ; détail des têtes de poteaux
recadré de la même photo (540 px de large, un peu doux) ; pergola d'exposition du
dépôt des Billaux (`source-adefrance/Pergolas-bois-Libourne.webp`, pieds métalliques
sur plots béton) ; gerces : Unsplash Fvtoe4S4Fzw (Mohamed B.) ; lamellé-collé :
Wikimedia Commons « Laminated wood.jpg » (メルビル, **CC BY-SA 3.0**) ; allée de
pergola fleurie : Pexels 36410012 (Gene Samit). Aucune photo d'un poteau scellé et
pourri : à photographier sur un prochain chantier de rénovation.

ℹ️ **Prochain run** : réserve vide, veille obligatoire ; le 13/10 étant bois, le
suivant devrait prendre un sujet **aluminium**. Prochain créneau possible : le 15/10.

**Run du 05/10/2026 : publié, indexation demandée, réserve toujours VIDE.**
Test de cadence passé : aucune entrée du 05/10 ni du 04/10, la plus récente étant
le 01/10 (bois). Pas de trace d'article entre le 02 et le 04/10 (runs sans
publication ou non déclenchés). Réserve vide, l'alternance appelait l'aluminium :
angle saisonnier trouvé par recoupement, le mot « tempête » n'apparaissant dans
aucun article (le vent n'était traité qu'en passant dans le guide bioclimatique,
la pose sur terrasse bois et la clôture alu).

Publié : `pergola-aluminium-tempete-vent`, title « Pergola aluminium et tempête en
Gironde : ce qui la fait tenir ». Thèse : une pergola alu bien conçue cède par ses
points faibles (ancrage, ce qui fait voile, automatisme sans courant), pas par ses
profilés. Commit `cfbb5cd`, version Cloudflare `60eeb5dc`, **200 confirmé trois
fois** (article, deux articles maillés, /blog, accueil), sept images en 200,
`datePublished` servi = `2026-10-05`, présent dans le sitemap. Maillage 4 bis :
liens depuis `poser-pergola-aluminium-terrasse-bois-existante` (paragraphe sur
l'arrachement et les rafales) et `pergola-bioclimatique-aluminium-guide` (« Reste
la tenue au vent »), vérifiés dans le HTML servi. **IndexNow 200. Search Console :
« Indexation demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut).

**Sources vérifiées, réutilisables** : ANIL, « Les assurances liées aux
intempéries » : garantie tempête dans la multirisque habitation (Code des
assurances L122-7), déclaration sous **cinq jours ouvrés** après constatation,
attestation météo ou autres bâtiments de bonne construction endommagés dans un
rayon de 5 km, vérandas, stores et aménagements extérieurs souvent exclus.
Eurocode 1 vent (NF EN 1991-1-4) : quatre zones en métropole. ⚠️ **La zone de la
Gironde n'a pas été vérifiée** : ne pas la citer sans source.

**Images** : cover = recadrage paysage (1200 × 646, légèrement agrandi) de la
pergola alu de Saint-Pey-de-Castets (`pergola-terrasse-bois-libourne-2.webp`) ;
store zip maison de Saint-Pey-de-Castets ; trois visuels fournisseur LI-SU
(`Pergolas-aluminium-Libourne-3/4/8`, `Carport-aluminium-Libourne-3`), sans
géolocalisation ; arbre brisé Pexels 38468405 (David Kanigan, licence Pexels),
présenté comme scène générique. Aucune photo de platine de pied de poteau alu
disponible : à photographier sur un prochain chantier.

ℹ️ **Prochain run** : réserve vide, veille obligatoire ; le 05/10 étant alu, le
suivant devrait prendre un sujet **bois**. Prochain créneau possible : le 07/10.

**Run du 01/10/2026 : publié, indexation demandée, réserve toujours VIDE.**
Test de cadence passé : aucune entrée du 01/10 ni du 30/09, la plus récente étant
le 29/09 (alu). Réserve vide, l'alternance appelait le bois : veille courte, angle
saisonnier jamais traité (aucun article ne parlait du chantier d'ossature sous la
pluie ; la surélévation n'y consacrait que deux lignes).

Publié : `ossature-bois-chantier-hiver-pluie`, « Ossature bois en hiver : la pluie
abîme-t-elle le chantier ? » (title, 60 caractères). Thèse : la pluie mouille, elle
n'abîme pas ; le risque est de refermer la paroi côté intérieur sur un bois ou un
isolant humide. Commit `10c1fc6`, version Cloudflare `c7e5f9c2`, **200 confirmé
trois fois** (article, deux articles maillés, /blog, accueil), six images en 200,
`datePublished` servi = `2026-10-01`, présent dans le sitemap. Maillage 4 bis :
liens depuis `surelevation-ossature-bois-maison` (« on ne surélève pas en hiver »)
et `hors-eau-hors-air-ossature-bois-ce-qui-reste-a-faire` (« travailler à l'abri »),
vérifiés dans le HTML servi. **IndexNow 200. Search Console : « Indexation
demandée » vue à l'écran** (`/u/1/`, champ d'inspection en haut, sans souci).

**Sources vérifiées, réutilisables** : guide UICB/AQC « Construction bois et gestion
de l'humidité en phase chantier » (v1 du 24/04/2020), qui cite le NF DTU 31.1 P1-1 :
humidité des éléments d'ossature ≤ 18 % à l'assemblage, écart max 4 % entre deux
éléments ; risque fongique au-delà de 20 % sur une longue durée. Béton : précautions
dès 5 °C ambiant ou chute prévue sous 5 °C dans les 24 h (Heidelberg Materials).

**Images** : cover et deux figures = photos de chantier maison inédites tirées de
`contenu-source/photos-chantiers-non-publiees/` (**communes inconnues**, aucune
localisation écrite ; à demander à David pour gagner un signal local), dalle de
Génissac recadrée, extension toit plat déjà dans `public/images/chantiers/`, et un
humidimètre Wikimedia Commons (Hrco, **CC BY-SA 4.0**, crédit dans la légende).

ℹ️ **Prochain run** : la réserve est vide, veille obligatoire ; le 01/10 étant bois,
le suivant devrait prendre un sujet **aluminium**.

## Idées de sujets en réserve

✅ ~~**Brouillon bois prêt à reprendre (16/12/2026)**~~ : « Fenêtres et baies
d'une extension en ossature bois », repris par le run du 19/12/2026 et publié
sous `fenetre-baie-extension-ossature-bois-pose`. Le dossier `brouillons/` peut
être supprimé. ⚠️ Deux articles bois d'affilée (17/12 terrasse, 19/12 ossature) :
**le prochain créneau doit être aluminium**.

**Élargissement du 29/07/2026 — l'aluminium entre dans la routine.** Le magasin
vend et pose le bois **et** l'aluminium (les pages `/pergolas` et `/carports` le
disent déjà largement). Le blog couvre donc les deux matières. Voir la section
« Thèmes » et « Comparatifs bois / aluminium » de `ligne-editoriale.md`.

✅ **Réserve rechargée le 06/09/2026 : cinq angles aluminium, statut `proposé`.**
La réserve était vide depuis la publication du bord de Bassin le 04/09 ; le run
du 06/09 a dû faire sa propre veille et a publié
`garage-ossature-bois-permis-dalle-budget`. Les cinq angles ci-dessous ont été
recoupés un par un avec `lib/data/blog.ts` (39 articles) **et** avec le texte des
articles alu déjà en ligne : aucun ne recouvre un sujet publié. Ils sont classés
par priorité. **Ils ne sont pas datés** : chaque run prend le premier disponible
et le date du jour même, jamais en avance (voir la règle en tête de fichier).

⚠️ **Correction d'une note périmée plus bas dans cette section.** Le paragraphe
carport affirme encore que la « voiture électrique sous carport » est un angle
vierge : c'est faux depuis le **20/08/2026**, il a été publié sous
`carport-voiture-electrique-borne-recharge` (fourreaux et réservations, place de
la borne selon la trappe, couverture photovoltaïque, limite avec le métier
d'électricien, aide fiscale supprimée au 01/01/2026). Le créneau carport reste
donc clos, et **la motorisation d'accès n'est plus un angle utile** puisque le
portail est hors offre (note du 12/08). Ne pas repartir de cette note.

### ~~A. Quelle couverture pour une pergola ou un carport aluminium ?~~ ✅ PUBLIÉ le 09/09/2026

> Consommé par le run du 09/09 sous le slug prévu,
> `couverture-pergola-carport-toiture-materiaux`. Statut `publié`, cet angle
> n'est plus en réserve. Compte rendu du run en tête de fichier. Restent B, C,
> D et E, mais **penser à intercaler un sujet bois** au prochain créneau :
> 04/09 alu, 06/09 bois, 09/09 alu.

**Le trou le plus net de la réserve alu.** Le mot « polycarbonate » n'apparaît
aujourd'hui dans tout le blog que dans des **noms de fichiers d'images** : le
choix du matériau de toiture n'est traité nulle part, alors que c'est la
première question posée en magasin après la teinte.

- **Thèse à tenir** : on ne choisit pas une couverture sur son prix mais sur ce
  qu'on veut en dessous. Lames orientables si l'usage change dans la journée,
  verre si la pièce doit rester lumineuse toute l'année, polycarbonate si
  l'ouvrage abrite une voiture et pas des gens, panneau sandwich isolé si on
  cherche l'ombre fraîche et le silence.
- **Plan pressenti** : ce que chaque matériau laisse passer (lumière, chaleur,
  bruit de pluie) · lames orientables · verre feuilleté · polycarbonate
  alvéolaire · panneau sandwich isolé · tôle nervurée · nettoyage et
  vieillissement de chacun · le tableau de décision par usage.
- **Slug proposé** : `couverture-pergola-carport-toiture-materiaux`
- **Mots-clés** : couverture pergola aluminium · toiture carport polycarbonate ·
  verre ou polycarbonate pergola · pergola Libourne · carport Gironde
- **Garde-fous anti-doublon** : `pergola-bioclimatique-aluminium-guide` traite
  déjà les lames orientables comme **produit** — ici elles ne sont qu'une option
  de couverture parmi cinq, à traiter en quelques lignes avec un lien vers le
  guide. Ne pas refaire la protection solaire
  (`protection-solaire-brise-soleil-orientable`) ni la fermeture d'hiver
  (`fermer-pergola-bioclimatique-hiver-rideau-verre`).
- **Prudence factuelle** : aucun facteur solaire, aucun coefficient thermique,
  aucune épaisseur normative, aucune classe de résistance à la grêle sans source
  vérifiée. Le comparatif se tient très bien en qualitatif.
- **Étape 4 bis** : liens depuis `pergola-bioclimatique-aluminium-guide` et
  `comparer-devis-pergola-postes-prix`.

### ~~B. Où part l'eau de votre pergola ?~~ ✅ PUBLIÉ le 13/09/2026

> Consommé par le run du 13/09 sous le slug prévu,
> `evacuation-eaux-pluviales-pergola-carport`. Statut `publié`, cet angle n'est
> plus en réserve. Compte rendu du run en tête de fichier. **Restent C, D et E**,
> toutes aluminium : le prochain créneau devra intercaler un sujet bois trouvé en
> veille (11/09 bois, 13/09 alu).

**Angle jamais traité, et pourtant systématique en rendez-vous.** Une pergola à
toiture fermée transforme une surface perméable en surface ruisselante, et
l'eau tombe forcément quelque part. `comparer-devis-pergola-postes-prix`
mentionne l'évacuation comme **ligne de devis** ; personne n'a écrit où l'eau va.

- **Thèse à tenir** : le poteau à descente intégrée n'est pas une solution
  d'évacuation, c'est un début de tuyau. La question est ce qui se passe au pied
  du poteau.
- **Plan pressenti** : ce que change une toiture fermée sur le ruissellement ·
  poteaux à descente intégrée et leurs limites · les trois destinations
  possibles (réseau, infiltration à la parcelle, récupération) · le voisin et
  l'écoulement · ce que le PLU impose parfois sur la gestion à la parcelle · les
  erreurs qui se voient au bout d'un hiver · ce qu'on écrit au devis.
- **Slug proposé** : `evacuation-eaux-pluviales-pergola-carport`
- **Mots-clés** : évacuation eaux pluviales pergola · descente intégrée poteau ·
  gestion eaux pluviales parcelle · pergola Libourne · Gironde
- **Prudence factuelle — le point sensible de cet angle.** L'écoulement des eaux
  entre fonds voisins relève du code civil (article 640 souvent cité) : **à
  vérifier par WebSearch avant d'écrire**, et à formuler prudemment. Aucun débit,
  aucun dimensionnement de descente, aucune surface de rétention chiffrée sans
  source. Le PLU varie d'une commune à l'autre : renvoyer en mairie, ne jamais
  généraliser depuis Libourne.
- **Étape 4 bis** : liens depuis `comparer-devis-pergola-postes-prix` et
  `carport-aluminium-ou-bois-comparatif`.

### ~~C. Poser une pergola aluminium sur une terrasse en bois existante~~ ✅ PUBLIÉ le 14/09/2026

> Consommé par le run du 14/09 sous le slug prévu,
> `poser-pergola-aluminium-terrasse-bois-existante`. Statut `publié`, cet angle
> n'est plus en réserve. ⚠️ Publié **hors cadence**, sur demande explicite de
> David en conversation : le 13/09 portait déjà un article, le test d'un jour sur
> deux aurait normalement bloqué le run. Compte rendu en tête de fichier.
> **Restent D et E**, toutes deux aluminium.


**Le seul sujet où nos deux matières se croisent physiquement**, et le cas le
plus fréquent chez nos clients : la terrasse est déjà là, la pergola vient
après. Aucun article ne le traite ; `terrasse-bois-structure-plots-lambourdes`
construit la terrasse, il ne pose rien dessus.

- **Thèse à tenir** : on ne pose jamais une pergola *sur* une terrasse bois. On
  la pose *à travers* : les platines descendent chercher un appui dur, et le
  platelage est traversé, jamais chargé.
- **Plan pressenti** : pourquoi une lambourde ne reprend pas une descente de
  charge · aller chercher le sol dur (plot béton dédié, massif, dalle
  existante) · traverser le platelage proprement et refaire l'étanchéité du
  perçage · le cas de la terrasse sur plots réglables · le cas de la terrasse
  surélevée sur pilotis · ce qu'on refuse de faire et pourquoi · ce que ça
  change au planning quand la terrasse est neuve.
- **Slug proposé** : `poser-pergola-aluminium-terrasse-bois-existante`
- **Mots-clés** : pergola sur terrasse bois · ancrage pergola aluminium ·
  platine pergola terrasse · pergola Libourne · terrasse Gironde
- **Garde-fous anti-doublon** : `comparer-devis-pergola-postes-prix` parle déjà
  du support comme **poste de prix** (« dalle, massifs, reprise d'appui sur une
  terrasse existante ») et prévient qu'on ignore l'épaisseur d'une dalle
  existante. Cet article-ci est **technique de pose**, pas budget : renvoyer sur
  le devis pour les prix plutôt que de les rejouer.
- **Étape 4 bis** : liens depuis `terrasse-bois-structure-plots-lambourdes` et
  `comparer-devis-pergola-postes-prix`.

### ~~D. Remplacer une véranda ou une pergola vieillissante par de l'aluminium~~ ✅ PUBLIÉ le 24/09/2026

> Consommé par le run du 24/09 sous le slug prévu,
> `remplacer-veranda-ancienne-aluminium-renovation`. Statut `publié`, cet angle
> n'est plus en réserve. Compte rendu en tête de fichier. **Reste E** (délai
> d'un chantier alu). Le prochain créneau devrait être bois (24/09 alu).

**Pendant alu de `renover-terrasse-bois-existante`**, qui n'a pas d'équivalent
côté aluminium. Marché réel : les vérandas posées dans les années 1990 arrivent
en fin de vie en Gironde.

- **Thèse à tenir** : la valeur d'une rénovation se joue sur ce qu'on garde. La
  dalle et le muret d'allège survivent presque toujours ; la structure et
  l'étanchéité, presque jamais.
- **Plan pressenti** : les signes qu'une véranda est en fin de vie · ce qui se
  garde et ce qui part · la dépose, sujet à part entière · le raccord à la
  façade, point faible numéro un · reposer sur une dalle qu'on n'a pas coulée ·
  urbanisme d'une réfection à l'identique et cas où l'aspect change · le budget
  face à celui d'un ouvrage neuf.
- **Slug proposé** : `remplacer-veranda-ancienne-aluminium-renovation`
- **Mots-clés** : remplacer une véranda · rénovation véranda aluminium · dépose
  ancienne véranda · véranda Libourne · Gironde
- **Prudence factuelle** : une toiture de véranda ancienne peut comporter des
  matériaux qui relèvent d'une dépose réglementée (fibrociment). **Ne rien
  affirmer sans WebSearch** et rester au niveau « faire identifier avant de
  déposer, ce n'est pas un chantier de bricolage ». Côté urbanisme, ne pas
  rejouer les seuils de `veranda-aluminium-isolation-urbanisme-budget` : lier.
- **Étape 4 bis** : liens depuis `veranda-aluminium-isolation-urbanisme-budget`
  et `renover-terrasse-bois-existante`.

### ~~E. Combien de temps prend un chantier aluminium, et où passe le délai~~ ✅ PUBLIÉ le 29/09/2026

> Consommé par le run du 29/09 sous le slug prévu,
> `delai-chantier-pergola-aluminium-fabrication-pose`. Statut `publié`. **La
> réserve est de nouveau VIDE** : le prochain run (01/10 au plus tôt) devra faire
> sa veille web, et devrait prendre un sujet **bois** (29/09 alu).
>
> Compte rendu du run du 29/09 : le run du 28/09 n'a rien publié (aucune entrée
> datée du 28/09 ; pas de trace de ce run). Article rédigé sans aucun délai de
> fabrication chiffré (« plusieurs semaines, écrit sur notre devis ») ; seuls
> chiffres : Montussan 2 jours de pose, Saint-Pey-de-Castets 3 jours, DP instruite
> en 1 mois (2 en secteur protégé), affichage et recours des tiers de 2 mois
> (service-public F17578). Cover : `source-adefrance/construction-pool-house-aluminium-libourne.webp`
> (Montussan, 768 × 512, un peu juste pour un hero). Images du corps : deux Pexels
> (thermolaquage en cabine, massif béton), `construction-pool-house-aluminium-libourne-3.webp`
> (bicoloration, sans commune : sa voisine `-4` porte un filigrane LI-SU, donc
> possible visuel fournisseur), et `pergola-terrasse-bois-libourne-4.webp` (pose en
> cours, « en Gironde »). Maillage 4 bis : liens depuis
> `comparer-devis-pergola-postes-prix` (phrase sur le délai d'une teinte hors
> gamme) et `garanties-sav-pergola-veranda-aluminium` (paragraphe sur la
> réception). Prod : 200 (version Cloudflare `ec1bf2f7`), liens entrants présents
> dans le HTML servi, présent dans le sitemap. **IndexNow 200. Search Console :
> « Indexation demandée » confirmée à l'écran** (u/1, propriété
> `https://lesprit-bois.fr/`, chemin champ d'inspection en haut, sans souci).

**Angle « coulisses » que le blog n'a jamais pris**, alors que la question tombe
à chaque devis signé. Utile aussi en réassurance : il montre qu'on maîtrise une
chaîne d'atelier.

- **Thèse à tenir** : la pose se compte en jours, le délai en semaines. Ce qui
  fait attendre un client n'est presque jamais le chantier, c'est la fabrication
  sur mesure et le passage au thermolaquage.
- **Plan pressenti** : les étapes entre la signature et la pose · pourquoi une
  teinte hors stock rallonge · ce qui se prépare pendant l'attente (support,
  fourreaux, terrassement) · le jour de la pose, heure par heure · ce qui décale
  vraiment un chantier (relevé faux, accès, météo, autorisation en retard) · ce
  qu'on s'engage à écrire dans le planning.
- **Slug proposé** : `delai-chantier-pergola-aluminium-fabrication-pose`
- **Mots-clés** : délai pose pergola aluminium · délai fabrication véranda ·
  déroulé chantier pergola · Libourne · Gironde
- **Prudence factuelle** : ne donner que **nos** délais, présentés comme les
  nôtres et comme des ordres de grandeur. Aucun délai « du marché », aucune
  durée de thermolaquage industrielle, aucun engagement contractuel chiffré.
- **Étape 4 bis** : liens depuis `comparer-devis-pergola-postes-prix` et
  `garanties-sav-pergola-veranda-aluminium`.

**Après ces cinq angles**, la réserve alu retombe à zéro et le run suivant
reprendra la veille web. Penser aussi à l'alternance des matières : cinq angles
alu d'affilée déséquilibreraient le blog, il faut intercaler des sujets bois
trouvés en veille, comme l'a fait le run du 06/09.

~~🎯 **En réserve, statut `proposé` (03/09/2026), pour le créneau du 04/09 :
l'aluminium en bord de Bassin d'Arcachon**~~ → **consommé le 04/09/2026** sous
`pergola-aluminium-bord-de-mer-bassin-arcachon`. Slug
`pergola-aluminium-bord-de-mer-bassin-arcachon`. Le brief
complet (plan, mots-clés, sources vérifiées, chiffres interdits, liens de
l'étape 4 bis) est dans la note du 03/09, en tête de section — **la lire avant
d'écrire**, elle contient les garde-fous anti-doublon avec
`choisir-teinte-ral-aluminium` et
`entretien-aluminium-pergola-veranda-revision-automne`.

Réserve aluminium et mixte (le sujet « pergola bioclimatique aluminium » a été
consommé le 30/07/2026 sous `pergola-bioclimatique-aluminium-guide` : angle
produit, il couvre déjà lames orientables, motorisation/capteurs, thermolaquage
et teinte RAL, stores zip et entretien alu — ne pas le refaire, et éviter un
doublon avec l'idée « entretien pergola / véranda alu » ci-dessous, qu'il faudra
recentrer sur la véranda) :

- ~~**Carport aluminium ou carport bois** : le comparatif de décision~~ →
  consommé le 31/07/2026 sous `carport-aluminium-ou-bois-comparatif` (portées et
  structure, thermolaquage/RAL, entretien sur 15-20 ans, budgets posés 2026,
  évacuation des eaux, verdict par profil). Ne pas refaire de comparatif carport
  bois/alu. L'angle de rechange **dimensionnement** a lui aussi été consommé le
  08/08/2026 sous `dimensions-carport-taille-hauteur` (hauteur libre sous
  traverse, dégagement des portières, trames selon le programme, portée et
  position des poteaux, implantation et manœuvre, pente et débord). Le créneau
  carport est **clos à quatre articles**. ⚠️ Cette note listait encore deux
  angles « vierges » : ils ne le sont plus. ~~**Voiture électrique sous
  carport**~~ → consommé le **20/08/2026** sous
  `carport-voiture-electrique-borne-recharge` (fourreaux et réservations posés
  pendant le chantier, place de la borne selon la trappe et le sens de
  stationnement, ce qu'impose une couverture photovoltaïque, limite avec le
  métier d'électricien, aide fiscale supprimée au 01/01/2026).
  ~~**Motorisation d'accès**~~ → sans objet : le portail est **hors offre**
  (note du 12/08). Le créneau carport est donc **entièrement clos** : ne pas y
  chercher d'angle, la réserve alu du 06/09 est en tête de section.
- ~~**Véranda aluminium** : usages, isolation, urbanisme et budget~~ → consommé
  le 01/08/2026 sous `veranda-aluminium-isolation-urbanisme-budget` (rupture de
  pont thermique et vitrages, toiture et surchauffe d'été, étanchéité et
  raccord à la maison, statut chauffée/espace tampon, seuils d'urbanisme,
  budget posé 2026). Aucun coefficient Uw ni seuil thermique cité : la
  distinction chauffée-communicante / espace tampon est traitée
  qualitativement, avec renvoi mairie + bureau d'études.
- ~~**Véranda ou extension ossature bois** : que choisir pour agrandir ?~~ →
  consommé le 07/08/2026 sous `veranda-ou-extension-ossature-bois` (thèse : la
  question n'est pas le matériau mais l'usage de la pièce — surface vitrée
  voulue et heures d'occupation quotidienne ; véranda alu pour la lumière et le
  jardin d'hiver, ossature bois dès que la pièce doit vivre à l'identique en
  février et en août ; solution mixte extension bois + grande baie alu présentée
  comme vrai troisième choix). Seuils d'urbanisme vérifiés (DP jusqu'à 40 m² en
  zone U dotée d'un PLU, 20 m² sinon, permis au-delà, architecte obligatoire
  au-delà de 150 m² de surface de plancher totale — sources service-public
  F36777 et F17578). RE2020 traitée qualitativement, sans seuil chiffré ni
  décret : c'est le **statut** (espace tampon non chauffé vs extension chauffée
  communicante) qui décide, pas la matière. Ne pas refaire de sujet
  « agrandir : véranda ou extension ».
- ~~**Entretien d'une pergola / véranda aluminium** : thermolaquage, joints,
  motorisation — le pendant alu de nos articles d'entretien bois.~~ → consommé le
  **15/08/2026** sous `entretien-aluminium-pergola-veranda-revision-automne`. Ne
  pas refaire de sujet « entretenir son alu ».
- ~~**Choisir la teinte de son aluminium** : nuancier RAL, mat/sablé, teintes qui
  vieillissent bien, accord avec une maison girondine~~ → consommé le 06/08/2026
  sous `choisir-teinte-ral-aluminium` (lecture d'un code RAL Classic, ce
  qu'encadrent le thermolaquage et les labels Qualicoat/Qualimarine, finitions
  mat/satiné/sablé, teintes qui pardonnent la poussière girondine, teinte foncée
  plein sud et effet bilame, accord au bâti — pierre blonde et tuile canal —,
  bicoloration, raccord entre ouvrages posés à des dates différentes, retouche
  d'un profilé rayé). Aucune épaisseur de poudre, durée de garantie ni
  température citée : seuls les chiffres du nuancier RAL Classic, vérifiés par
  WebSearch. Ne pas refaire de sujet « couleur de l'alu ».
- ~~**Brise-soleil orientables et protections solaires** : alu, stores, et le
  couple pergola + occultation, angle saisonnier été.~~ → consommé le 10/08/2026
  sous `protection-solaire-brise-soleil-orientable` (protection extérieure vs
  store intérieur, choix par orientation de façade, brise-soleil orientable,
  store screen à zip, brise-soleil fixe et casquette, tenue au vent et
  automatismes, entretien des profilés thermolaqués, budgets 2026 « nos
  chantiers », arbitrage avec la pergola bioclimatique). Aucun facteur solaire,
  seuil DH ni classe de vent cité. Ne pas refaire de sujet « protéger ses baies
  du soleil ».
- ~~**Clôture aluminium vs bois** : durabilité, entretien, coût dans le temps
  (distinct de `cloture-brise-vue-bois-guide`).~~ → **épuisé** : le volet clôture a
  été consommé le **13/08/2026** sous `cloture-aluminium-lames-occultantes-guide`,
  et le portail assorti reste hors offre (voir la note du 12/08). ⚠️ Le volet **garde-corps** de
  cette idée a été consommé le 03/08/2026 sous
  `garde-corps-terrasse-aluminium-ou-bois` (sécurité d'un plancher surélevé,
  norme NF P01-012 révisée, remplissages, entretien sur quinze ans, ancrage) :
  un futur sujet clôture doit rester sur la limite séparative, l'occultation et
  le portail assorti, sans refaire le comparatif matière déjà tranché.

Idées bois consommées (déjà publiées) : entretien terrasse, poulailler,
bardage, pool-house, abri de jardin kit vs sur-mesure, extension ossature bois,
filière bois local (douglas / pin maritime), structure de terrasse (plots,
lambourdes, ventilation — angle trouvé hors réserve le 01/08/2026, la réserve
bois étant vide), plage de piscine en bois (angle hors réserve du 02/08/2026),
rénovation d'une terrasse existante (05/08/2026 — dernière piste terrasse de la
liste, hormis la terrasse surélevée).

ℹ️ Constat de l'iconographe (02/08/2026) : `/images/terrasse-bois-piscine-exemple-opt.webp`
n'est pas une photo de chantier maison mais la photo Pexels n° 19135424. Elle
est aujourd'hui utilisée comme s'il s'agissait d'une réalisation sur
`/amenagement-exterieur` et `/blog/pool-house-bois-guide` — à faire vérifier
par David avant de la présenter comme une preuve de chantier.

Quand cette réserve sera à son tour épuisée : veille web (WebSearch) pour un
angle neuf, bois ou alu, en recoupant `lib/data/blog.ts`.
