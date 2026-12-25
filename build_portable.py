"""Pack the offline assets and produce the complete portable document."""
from pathlib import Path
import base64
import json
import re

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
MIME = {".webp": "image/webp", ".woff": "font/woff", ".ttf": "font/ttf", ".mp3": "audio/mpeg"}


def data_uri(path):
    return "data:" + MIME[path.suffix] + ";base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def main():
    media = {p.name: data_uri(p) for p in sorted(ASSETS.iterdir()) if p.suffix in {".webp", ".mp3"}}
    assert len(media) == 79, "Expected 38 images and 41 sound files."
    (ROOT / "src/media.js").write_text("window.embedded=" + json.dumps(media) + ";",encoding="utf-8")
    css = re.sub(r'url\("([^"]+)"\)', lambda m: 'url("' + data_uri(ROOT / m[1]) + '")',read("style.css"))
    template = read("index.html").replace('<link rel="stylesheet" href="style.css">', '<style>'+css+'</style>')
    notices = "\n".join(p.read_text(encoding="utf-8") for p in sorted((ROOT/"licenses").glob("*.txt")))
    template = template.replace("</body>", "<!--\n"+notices.replace("--","- -")+"\n-->\n</body>")
    def inline(match):
        script = read(match[1]).replace("</script", "<\\/script")
        return "<script>\n" + script + "\n</script>"
    result = re.sub(r'<script src="([^"]+)"></script>', inline, template)
    (ROOT / "Museum_Offline.html").write_text(result,encoding="utf-8")


if __name__ == "__main__":
    main()
