# Plan d'action — audit du 24/12/2026

Chaque action porte son indicateur de démenti : comment savoir qu'elle a échoué,
sans relancer un audit complet.

## Haute priorité

### 0. Combler le trou carport du Bassin — LE plus gros manque
≈ **1 220 impressions à zéro clic** sur « carport + La Teste / Arcachon / Bassin »,
dont « carport bois la teste de buch » à 620, deuxième requête du site. Les
trois autres offres du Bassin ont chacune leur page de 2 800 à 3 400 mots ; le
carport est le seul absent. Voir `ANALYSE-DES-TROUS-2026-12-24.md`.

⚠️ Zone légitime : un chantier est livré à La Teste-de-Buch (surélévation au
Pyla) et un à Lacanau. Mais aucun carport n'y est posé à ce jour : la page doit
le dire, comme les autres pages du Bassin le font déjà.

*Démenti :* si la page ne prend pas d'impressions propres en six semaines, la
demande n'était pas captable par une page dédiée.

### 0 bis. Étoffer /agence-la-teste-de-buch
**731 mots**, la page la plus mince du site hors pages légales, pour la grappe
qui pèse **4 949 impressions (24,6 % du volume)**. Ses voisines du Bassin font
2 031 à 3 411 mots. L'agence ouvre en janvier 2027 : la page sera la porte
d'entrée de la zone.


### 1. Pousser des liens du blog vers les pages commerciales
Le blog fait 49 % des clics et concentre l'autorité acquise. Les pages de zone
en reçoivent 6 à 15 liens. Depuis les quatre articles qui performent
(`ossature-bois-chantier-hiver-pluie`, `evacuation-eaux-pluviales-pergola-carport`,
`raccord-extension-ossature-bois-maison-existante`,
`toiture-extension-ossature-bois-toit-plat-ou-pente`), lier en contexte vers
`/constructeur-ossature-bois-gironde`, `/devis-extension` et `/carports`.

*Démenti :* si la position de ces pages ne gagne pas cinq places en six
semaines, le maillage n'était pas le frein.
*Indicateur :* position moyenne par page dans Search Console.

### 2. Écrire pour les problèmes, pas pour les gammes
Le motif gagnant est établi et mesuré : un problème de chantier précis fait 3 à
4,6 % de CTR, le site plafonne à 1 %. Poursuivre sur ce registre plutôt que sur
des guides de gamme.

*Démenti :* si les trois prochains articles « problème » restent sous 1 % de CTR
à huit semaines, le motif ne se généralise pas.

### 3. Étoffer les trois pages commerciales neuves
`/agence-la-teste-de-buch` (731 mots), `/garages-abris-jardin` (936),
`/reparation-pergola` (1 297). La dernière récolte déjà 126 impressions sur
« reparation pergola bioclimatique ».

*Démenti :* si leurs impressions stagnent six semaines après l'enrichissement,
le volume n'était pas lié à la profondeur.

## Priorité moyenne

### 4. ~~Sortir les polices du bruit d'indexation~~ — ABANDONNÉ
Vérification faite le 24/12 : la police d'icônes du site est un sous-ensemble de
64 glyphes, et une icône dont la police ne charge pas s'affiche **en toutes
lettres**. Bloquer les `.woff2` ferait voir à Google « blinds », « home_work »
et consorts en plein texte. Le gain était cosmétique, le risque réel.
**Ne pas faire.**

### 5. Installer une clé API Google
Sans elle, aucune donnée Core Web Vitals de terrain, et la note de performance
reste une estimation. Une clé PageSpeed/CrUX suffit.

## Ce qu'il ne faut PAS faire

- **Ne pas retirer le balisage FAQPage.** Il ne rapporte plus en SERP depuis le
  07/05/2026 mais reste lu par les moteurs IA.
- **Ne pas chasser « maison bois en kit » ni « préfabriquée ».** L'entreprise
  fait du sur-mesure : ces impressions gonflent le dénominateur du CTR sans
  pouvoir devenir des clients.
- **Ne pas retoucher les balises de `/carports`.** Elles ont fait leur travail :
  dix-sept fois plus d'impressions et onze places gagnées. Le frein restant est
  l'autorité, pas le on-page.
