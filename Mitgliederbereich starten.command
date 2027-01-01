#!/bin/bash
cd "$(dirname "$0")" || exit 1
.venv/bin/python scripts/kurs_preview.py || read -r -p "Eingabetaste zum Schließen … "
