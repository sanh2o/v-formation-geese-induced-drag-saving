#!/usr/bin/env python3
"""Generate web/data/study.json for v-formation-geese-induced-drag-saving."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 416,
    "slug": "v-formation-geese-induced-drag-saving",
    "title": "Why Geese Fly in a V-Formation",
    "question": "How much farther can a flock of 25 Canada geese fly simply by surfing each other’s wingtip vortices?",
    "parent": "ApronSim",
    "section": "V",
    "section_name": "Wild animal, insect & biomechanical engineering",
    "places": [
      "CA",
      "US",
      "EU",
      "IN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "flocks": [
    1,
    3,
    5,
    9,
    15,
    25,
    45
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
