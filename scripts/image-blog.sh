#!/usr/bin/env bash
# Télécharge une image libre de droits pour un article et la convertit en webp
# de 1200 px de large, dans public/images/blog/<slug>/<nom>.webp.
# Un seul geste autorisable une fois pour toutes, au lieu de curl + sips + ls.
#
#   scripts/image-blog.sh <slug> <nom-sans-extension> <url-de-l-image>
set -euo pipefail

REPO=/Users/bertranddavid/Projets/lespritbois

slug=${1:?slug manquant}
nom=${2:?nom de fichier manquant}
url=${3:?url manquante}

[[ "$slug" =~ ^[a-z0-9-]+$ ]] || { echo "Slug invalide : $slug" >&2; exit 1; }
[[ "$nom" =~ ^[a-z0-9-]+$ ]] || { echo "Nom invalide : $nom" >&2; exit 1; }
[[ "$url" =~ ^https:// ]] || { echo "URL non https : $url" >&2; exit 1; }

dossier="$REPO/public/images/blog/$slug"
mkdir -p "$dossier"
tmp=$(mktemp -t image-blog)
vide=""
trap 'rm -f "$tmp"; [ -n "$vide" ] && rmdir "$vide"' EXIT

curl -sSL -A "Mozilla/5.0" -m 60 -o "$tmp" "$url"
# sips ne sait pas écrire le webp : conversion par Pillow (installé).
# Lancé depuis un dossier vide : Pillow est dans le site utilisateur, donc pas de -I.
vide=$(mktemp -d)
(cd "$vide" && python3 - "$tmp" "$dossier/$nom.webp") <<'PY'
import sys
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
if im.width > 1200:
    im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
im.save(dst, "WEBP", quality=80, method=6)
print(f"Dimensions : {im.width} x {im.height}")
PY

taille=$(stat -f %z "$dossier/$nom.webp")
echo "Image : $dossier/$nom.webp ($taille octets)"
if [ "$taille" -gt 300000 ]; then
  echo "Attention : plus de 300 Ko" >&2
fi
