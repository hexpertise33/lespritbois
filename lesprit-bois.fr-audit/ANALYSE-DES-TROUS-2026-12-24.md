# Analyse des trous — demande mesurée contre pages existantes

Source : Search Console, 90 jours (23/09 → 22/12/2026), 144 requêtes à plus fort
volume, soit **20 116 impressions**. Toutes ces requêtes sont à **zéro clic**,
sauf mention contraire.

## Les grappes de demande

| Grappe | Impressions | Part | Page dédiée ? |
|---|---|---|---|
| Carport, toutes communes | 5 273 | 26,2 % | `/carports` (Gironde seulement) |
| **La Teste-de-Buch / Pyla** | **4 949** | **24,6 %** | `/agence-la-teste-de-buch`, 731 mots |
| Bassin hors La Teste (Arcachon, Gujan, Biganos, Andernos, Cap Ferret, Mios…) | 3 797 | 18,9 % | 4 pages de zone |
| Terrasse bois | 3 594 | 17,9 % | `/terrasses-bois`, `/terrasse-bois-bassin-arcachon` |
| Maison / ossature / extension bois | 2 269 | 11,3 % | `/constructeur-ossature-bois-gironde` |
| Bordeaux métropole | 1 871 | 9,3 % | `/amenagement-exterieur-bordeaux-metropole` |
| **Réparation / dépannage de pergola** | **1 043** | **5,2 %** | `/reparation-pergola`, 1 297 mots |
| Libourne / Les Billaux | 1 003 | 5,0 % | pages principales |
| Brise-soleil / protection solaire | 526 | 2,6 % | un article de blog |

Le Bassin, La Teste comprise, pèse **43 % du volume mesuré**. L'agence y ouvre
en janvier 2027.

## Trou n° 1 : aucune page carport pour le Bassin

C'est le manque le plus net du site.

| Requête | Impressions |
|---|---|
| carport bois la teste de buch | **620** |
| carport la teste de buch | 137 |
| carport bois bassin arcachon | 112 |
| carport aluminium la teste de buch | 76 |
| carport bois arcachon | 70 |
| carport moderne la teste de buch | 64 |
| carport doubles la teste de buch | 45 |
| carport individuel la teste de buch | 41 |
| autres variantes (pvc, camping-car, gujan, andernos…) | ~55 |

**Total ≈ 1 220 impressions, zéro clic, aucune page dédiée.** `/carports` existe
mais vise la Gironde : son titre, réaligné le 11/09, dit « en Gironde ».

Le Bassin a pourtant ses trois autres offres traitées — pergola, terrasse,
extension — chacune avec sa page de 2 800 à 3 400 mots. Le carport est le seul
absent, et c'est la deuxième requête du site en volume.

## Trou n° 2 : la page de La Teste est la plus mince du site

`/agence-la-teste-de-buch` : **731 mots**, le minimum du site hors pages légales,
pour la grappe qui pèse 4 949 impressions. Son titre, « Agence La Teste-de-Buch :
pergola, terrasse, bois », couvre trois offres en quarante-huit caractères.

Les pages de zone du Bassin qui l'entourent font 2 031 à 3 411 mots.

## Trou n° 3 : la réparation de pergola ignore Bordeaux

`/reparation-pergola`, 1 297 mots, créée le 20/10 sur ces mêmes données.

| Requête | Impressions |
|---|---|
| reparation pergola bioclimatique gironde | 215 |
| reparation pergola gironde | 204 |
| reparation pergola | 151 |
| reparation pergola bioclimatique | 126 (1 clic) |
| reparation pergola bioclimatique bordeaux | 101 |
| dépannage pergola bordeaux | 63 |
| reparation pergola bordeaux | 55 |
| problème étanchéité / panne / pergola bioclimatique problème | 65 |

**Bordeaux pesait 219 impressions sans figurer ni au titre ni à la description.**
Corrigé le 24/12 : le titre devient « Réparation de pergola bioclimatique :
Gironde et Bordeaux ». La page reste mince.

## Sujets d'articles « problème » avec demande mesurée

Le registre qui marche, confirmé par les 3 à 4,6 % de CTR des quatre meilleurs
articles. Ces requêtes ont de la demande et aucune page dédiée :

| Sujet | Requêtes | Impressions |
|---|---|---|
| Évacuation d'eau et neige sur pergola bioclimatique | pergola bioclimatique evacuation eau (66), pergola bioclimatique neige (66), pergola avec récupération eau de pluie (57), récupérateur eau carport (13), carport toit plat evacuation eau (13) | **215** |
| Étude de sol en terrain argileux | etude de sols argileux pessac (77), etude de sols argileux bordeaux (59), etude de sol argileux (25) | **161** |
| Toit plat en ossature bois | toit plat ossature bois (87), ossature bois toit plat (21), charpente toit plat ossature bois (11), extension ossature bois toit plat (12) | **131** |
| Raccord de toiture entre existant et extension | toit en pente ou à pignon (45), raccord toiture extension (32), jonction entre maison et extension (14), jonction toit plat et toit en pente (10), extension avec reprise de toiture (16) | **117** |
| Fondation sans béton / terrasse et abri | fondation terrasse bois (55), fondation abri de jardin (37), fondation sans béton construction bois (14), terrasse fondation (9) | **115** |
| Pare-pluie et protection de l'ossature | pare pluie ossature bois (21), ossature bois contre mur existant (22, 1 clic) | **43** |

Les trois premiers prolongent directement les articles qui performent déjà.

## Une anomalie à surveiller

**« vite-un-chantier.fr drainage bois » : 489 impressions.** Une requête de
navigation vers un autre site, sur laquelle lesprit-bois.fr apparaît. Trois
autres du même genre : « renovation-magazine.fr bruit bois » (25),
« journal-bricolage.fr charpente alu » (13), « renovationpro360.fr bois bruits »
(11). À vérifier : contenu syndiqué, site qui reprend vos textes, ou simple
confusion de Google.

## Ce qui n'a pas été fait, et pourquoi

Le plan du 24/12 proposait de bloquer les `.woff2` dans robots.txt pour nettoyer
le compteur de pages non indexées. **Abandonné après vérification** : la police
d'icônes du site est un sous-ensemble de 64 glyphes, et une icône dont la police
ne charge pas s'affiche en toutes lettres. Bloquer les polices ferait donc voir
à Google « blinds », « home_work » et consorts en plein texte. Le gain était
cosmétique, le risque réel.
