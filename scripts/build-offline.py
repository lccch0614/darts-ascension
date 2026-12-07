"""Bundle the game as a single HTML file for direct browser playback."""
import argparse
import base64
import json
import subprocess
from pathlib import Path

source = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("--esbuild", default="esbuild", help="path to the esbuild CLI")
parser.add_argument("--bundle-file", type=Path, help="use an existing esbuild IIFE bundle")
args = parser.parse_args()

def inline_asset(filename, media_type):
    encoded = base64.b64encode((source / "assets" / filename).read_bytes()).decode("ascii")
    return f"data:{media_type};base64,{encoded}"

if args.bundle_file:
    script = args.bundle_file.read_text()
else:
    script = subprocess.check_output(
        [args.esbuild, "js/ui.js", "--bundle", "--format=iife", "--target=safari16.4"],
        cwd=source,
        text=True,
    )

voice = {slug: inline_asset(f"{slug}.wav", "audio/wav") for slug in
         ["game-shot", "player-change", "victory", "defeat"]}
script = script.replace("fetch(`./assets/${slug}.wav`)", f"fetch(({json.dumps(voice)})[slug])")
if "fetch(`./assets/" in script or "data:audio/wav" not in script:
    raise ValueError("Voice assets are not embedded")

emblem = inline_asset("emblem.svg", "image/svg+xml")
script = script.replace("./assets/emblem.svg", emblem).replace("</script", "<\\/script")
style = (source / "style.css").read_text()
for filename in ["arena.jpg", "darts.jpg"]:
    style = style.replace(f"./assets/{filename}", inline_asset(filename, "image/jpeg"))

html = (source / "index.html").read_text()
html = html.replace("./assets/emblem.svg", emblem)
html = html.replace('<link rel="stylesheet" href="./style.css">', f"<style>\n{style}\n</style>")
html = html.replace('  <script type="module" src="./js/ui.js"></script>\n', "")
html = html.replace("</body>", f"<script>\n{script}\n</script>\n</body>")
args.output.write_text(html)
