# Verbindliche Regeln für HPU & Hashimoto Mentoring

- Vor Arbeitsbeginn GitHub mit `git fetch origin` prüfen und `git status -sb` lesen. Ohne erfolgreichen Abgleich keine Bearbeitung beginnen.
- Standardmäßig auf `development` arbeiten. Bei sauberem Arbeitsbaum vor Änderungen auf diesen Branch wechseln und mit `git merge --ff-only origin/development` synchronisieren. Bei lokalen Commits zuerst die Unterschiede prüfen.
- Ungesicherte Arbeit niemals überschreiben. Bei Konflikten stoppen, betroffene Dateien und beide Versionsstände nennen und die Lösung abstimmen. Kein erzwungener Push.
- Corporate Design gemäß DESIGN_SYSTEM.md, bestehende Funktionen und Verlinkungen erhalten. Neue Seiten für Desktop und Mobilgeräte responsiv gestalten.
- `dist/` enthält direkt gepflegte Dateien. Niemals löschen oder blind neu erzeugen. Generatoren nur in einer separaten Kopie testen.
- Vor Übergabe lokal testen, eine lokale Vorschau gemäß WORKFLOW.md ermöglichen, Fehler und Testgrenzen berichten und PROJECT_STATUS.md aktualisieren.
- Nur geprüfte Dateien übernehmen. Keine Zugangsdaten, Geheimnisse, lokalen Umgebungen oder Sicherungen in Git speichern.
- Niemals ohne ausdrückliche Freigabe des Auftraggebers auf `main` veröffentlichen, dorthin mergen oder die Live-Website bereitstellen.
