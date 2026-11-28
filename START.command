#!/bin/zsh
cd -- "${0:A:h}"
echo "JSincerely is ready at http://localhost:4173"
echo "Keep this window open while using the website. Press Control+C to stop."
open http://localhost:4173
python3 -m http.server 4173 --bind 127.0.0.1
