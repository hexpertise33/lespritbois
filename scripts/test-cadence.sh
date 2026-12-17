#!/usr/bin/env bash
# Premier geste de la routine d'articles : dit en une fois s'il faut publier
# aujourd'hui, et s'il existe un article préparé non commité à reprendre.
# Lecture seule : ne modifie rien.
#
#   scripts/test-cadence.sh
set -euo pipefail

cd /Users/bertranddavid/Projets/lespritbois

aujourdhui=$(date +%Y-%m-%d)
hier=$(date -v-1d +%Y-%m-%d)
blog=$(git show HEAD:lib/data/blog.ts)

echo "Aujourd'hui : $aujourdhui, hier : $hier"
echo "Dernière date commitée : $(grep -oE "date: '[0-9-]+'" <<<"$blog" | head -1)"

if grep -qE "date: '($aujourdhui|$hier)'" <<<"$blog"; then
  echo "VERDICT : NE PAS PUBLIER (un article commité porte la date d'aujourd'hui ou d'hier)"
else
  echo "VERDICT : PUBLIER un article daté du $aujourdhui"
fi

echo "--- Articles préparés non commités (à reprendre en priorité) :"
git status --short app/blog lib/data/blog.ts public/images/blog docs/blog-pipeline || true

echo "--- Builds ou déploiements en cours (autre session ?) :"
pgrep -fl "next build|opennextjs|wrangler|publier-article" || echo "aucun"
