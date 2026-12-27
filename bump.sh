#!/bin/sh
# Re-stamp cache-busting versions before each publish (run from anywhere)
V=$(date +%s); cd "$(dirname "$0")"
sed -i -E "s#(assets/(style.css|app.js))\?v=[0-9]+#\1?v=$V#g" index.html
sed -i -E "s#(\./(data|sheet|weekly|games|votes|pieces)\.js)\?v=[0-9]+#\1?v=$V#g" assets/app.js
find problems -name index.html -exec sed -i -E "s#(/assets/(style|problems|votes)\.(css|js))\?v=[0-9]+#\1?v=$V#g" {} +
