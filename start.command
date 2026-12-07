#!/bin/sh
cd "$(dirname "$0")"
npm install
(sleep 4; open http://localhost:4321/parasites-yakutia/ 2>/dev/null || xdg-open http://localhost:4321/parasites-yakutia/) &
npm run dev
