P=https://huggingface.co/datasets/hanshuo123i/polyhaven-textures-1k/resolve/main
for t in "$@"; do (curl -s "https://huggingface.co/api/datasets/hanshuo123i/polyhaven-textures-1k/tree/main/$t" > tx/$t.json; for k in diff nor_gl rough; do f=$(python3 -c "
import json
d=[x['path'] for x in json.load(open('tx/$t.json')) if '_$k' in x['path'] or ('$k'=='diff' and '_col' in x['path'])]; print(next((p for p in d if p.endswith('.jpg')),''))"); [ -n "$f" ] && curl -sL "$P/$f" -o tx/${t}_$k.jpg; done) & done; wait
