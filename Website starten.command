#!/bin/bash
cd "$(dirname "$0")" || exit 1
.venv/bin/python scripts/mac.py starten
result=$?
if [ "$result" != 0 ]; then
  echo "Vorgang angehalten. Bitte die Meldung oben prüfen."
  read -r -p "Eingabetaste zum Schließen … "
fi
exit "$result"
