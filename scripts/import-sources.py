#!/usr/bin/env python3
"""Copy canvas sources into src/pages and rewrite inter-page links."""

from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
BASE = MANIFEST["base"]
ID_TO_PAGE = {page["id"]: page for page in MANIFEST["pages"]}
CANVAS_RE = re.compile(
    r"https://cursor\.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/([0-9a-f-]+)"
)

FANFIC_SRC = Path("/tmp/zips/fanfic/sources/fanfic")
SHUKU_SRC = Path("/tmp/zips/52shuku/sources/52shuku")


def page_href(page: dict) -> str:
    return f"{BASE}{page['folder']}/{page['slug']}/"


def rewrite_links(text: str) -> str:
    def repl(match: re.Match[str]) -> str:
        page = ID_TO_PAGE.get(match.group(1))
        if not page:
            return match.group(0)
        return page_href(page)

    text = CANVAS_RE.sub(repl, text)
    text = text.replace(' target="_top"', "")
    text = text.replace(" target='_top'", "")
    return text


def strip_saki_covers(text: str) -> str:
    text = re.sub(
        r"const COVERS: string\[] = \[.*?\];\n",
        "",
        text,
        count=1,
        flags=re.S,
    )
    old_cover = '''function Cover({ b, big }: { b: Book; big?: boolean }) {
  if (b.cover) {
    return (
      <div className={"bk-cover bk-real" + (big ? " big" : "")} style={{ position: "relative" }}>
        <img src={b.cover} alt={"Sampul " + b.ti} loading="lazy" className="bk-cimg" />
        <div className="bk-cg bk-cgimg">{b.done ? "Selesai" : "Berlanjut"}</div>
      </div>
    );
  }
  const p = PALETTE[b.c];
  return (
    <div className={"bk-cover bk-txt" + (big ? " big" : "")} style={{ borderTopColor: p.bg }}>
      <div className="bk-tpair" style={{ color: p.bg }}>{b.rels[0] || ""}</div>
      <div className="bk-tti" style={{ fontSize: big ? coverFont(b.ti) + 3 : coverFont(b.ti) - 1 }}>{b.ti}</div>
      <div className="bk-tta">{b.a}</div>
      <div className="bk-tst" style={{ background: p.bg }}>{b.done ? "Selesai" : "Berlanjut"}</div>
    </div>
  );
}'''
    new_cover = '''function Cover({ b, big }: { b: Book; big?: boolean }) {
  const p = PALETTE[b.c];
  return (
    <div className={"bk-cover bk-txt" + (big ? " big" : "")} style={{ borderTopColor: p.bg }}>
      <div className="bk-tpair" style={{ color: p.bg }}>{b.rels[0] || ""}</div>
      <div className="bk-tti" style={{ fontSize: big ? coverFont(b.ti) + 3 : coverFont(b.ti) - 1 }}>{b.ti}</div>
      <div className="bk-tta">{b.a}</div>
      <div className="bk-tst" style={{ background: p.bg }}>{b.done ? "Selesai" : "Berlanjut"}</div>
    </div>
  );
}'''
    if old_cover not in text:
        raise SystemExit("Saki Cover() block not found")
    text = text.replace(old_cover, new_cover, 1)
    if "data:image" in text or "<img " in text:
        raise SystemExit("Saki still contains cover images")
    text = text.replace(
        'const SCAN_TXT = "10 sampul asli ditampilkan; fanfic tanpa sampul asli ditampilkan sebagai kartu teks.";',
        'const SCAN_TXT = "Semua fanfic ditampilkan sebagai kartu teks.";',
    )
    return text


def copy_group(src_dir: Path, folder: str) -> None:
    dest = ROOT / "src" / "pages" / folder
    dest.mkdir(parents=True, exist_ok=True)
    for src in sorted(src_dir.glob("*.canvas.tsx")):
        text = src.read_text(encoding="utf-8")
        if src.name == "saki.canvas.tsx":
            text = strip_saki_covers(text)
        text = rewrite_links(text)
        (dest / src.name).write_text(text, encoding="utf-8")
        print(f"wrote {folder}/{src.name} ({len(text)} bytes)")


def main() -> None:
    if not FANFIC_SRC.exists() or not SHUKU_SRC.exists():
        raise SystemExit("Extracted zip sources not found under /tmp/zips")
    copy_group(FANFIC_SRC, "fanfic")
    copy_group(SHUKU_SRC, "52shuku")
    leftover = []
    for path in (ROOT / "src" / "pages").rglob("*.canvas.tsx"):
        body = path.read_text(encoding="utf-8")
        if "cursor.com/canvas/" in body:
            leftover.append(str(path))
        if 'target="_top"' in body:
            leftover.append(f"{path} still has target=_top")
    if leftover:
        raise SystemExit("Rewrite incomplete:\n" + "\n".join(leftover))
    print("import complete")


if __name__ == "__main__":
    main()
