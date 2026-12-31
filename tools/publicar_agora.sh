#!/bin/sh
# Copia docs/ a un checkout de auparrino/agora, el repo que GitHub Pages
# publica en https://auparrino.github.io/agora/.  No commitea ni pushea.
#   sh tools/publicar_agora.sh ../agora
set -eu
aca=$(cd "$(dirname "$0")/.." && pwd)
dest=$(cd "${1:?falta la carpeta del checkout de agora}" && pwd)
if [ ! -d "$dest/.git" ] || [ ! -f "$dest/.nojekyll" ]; then
  echo "$dest no parece el checkout de agora" >&2
  exit 1
fi
# lo que publica docs/, exacto; README.md y .nojekyll son del otro repo
for x in css fonts icons js lang index.html manifest.webmanifest sw.js; do
  rm -rf "${dest:?}/$x"
  cp -R "$aca/docs/$x" "$dest/$x"
done
echo "Copiado Ágora $(sed -n 's/.*"version": "\(.*\)".*/\1/p' "$aca/package.json") a $dest"
