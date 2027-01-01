# Auf zwei Macs arbeiten

GitHub development ist der gemeinsame Arbeitsstand. Jeder Mac braucht einen eigenen lokalen Ordner und eine eigene .venv. Keine laufenden Git-Ordner per iCloud abgleichen. Die README beschreibt die ursprüngliche Struktur. Ihre Angaben zu fehlendem Hosting und Vorschau-Indexierung sind historisch. Netlify veröffentlicht dist aus main ohne Build-Befehl laut netlify.toml und geprüftem Produktionsdeploy.

## Zweiter Mac

Git, Python 3 und GitHub-Zugriff prüfen. In einem lokalen Elternordner mit freiem Zielnamen ausführen.

```sh
git clone --branch development https://github.com/knajue-code/hpu-hasimoto.git "Website Entwicklung HPU Mentoring"
cd "Website Entwicklung HPU Mentoring"
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -c 'import bs4, PIL'
git status -sb
```

Diesen Ordner in der App öffnen. Bei einem bereits vorhandenen Projekt zuerst vollständig außerhalb des Repositorys sichern. Ungesicherte Arbeit separat erhalten und bei Bedarf in einen neuen, freien Ordner klonen.

## Bei jedem Wechsel

Am bisherigen Mac erst testen und übergeben. Am nächsten Mac im Projektordner beginnen.

```sh
git fetch origin
git status -sb
```

Nur bei sauberem Arbeitsbaum und erfolgreichem Abruf fortfahren.

```sh
git switch development
git merge --ff-only origin/development
git rev-list --left-right --count HEAD...origin/development
```

Zwei Nullen bedeuten Gleichstand der Commits. Bei Abweichungen mit `git log --left-right --oneline HEAD...origin/development` beide Seiten prüfen. Keine Dateien überschreiben. Bei paralleler Arbeit getrennte Themenbranches von development verwenden und per Pull Request nach development zusammenführen.

## Vorschau und Test

```sh
.venv/bin/python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

[Startseite](http://127.0.0.1:8765/) und [Mentoring](http://127.0.0.1:8765/hpu-hashimoto-mentoring/) bei 375 und 1440 px prüfen. Menü, Links, Bilder und Tastaturfokus testen. Keine Anmeldungen oder Käufe auslösen. Mit Ctrl+C beenden. Netlify-Weiterleitungen gesondert prüfen.

source enthält Vorlagen und Nachweise, scripts die Generatoren. dist enthält auch handgepflegte Seiten, CSS, JS und Bilder. Niemals löschen. Für die Prüfung eine Kopie nutzen, weil verify.py source/verification.json schreibt.

```sh
testdir=$(mktemp -d) && cp -R source scripts dist "$testdir/" &&
.venv/bin/python "$testdir/scripts/verify.py"
```

Bei Generatoränderungen build.py nur in dieser Kopie ausführen, anschließend erneut prüfen und mit `diff -qr dist "$testdir/dist"` vergleichen. Nur beabsichtigte Änderungen übernehmen.

## Übergabe und Veröffentlichung

Mit `git diff` prüfen, gewünschte Dateien einzeln mit `git add -- DATEIPFAD` vormerken und `git diff --cached` auf Geheimnisse und unerwartete Änderungen kontrollieren. Auf development committen und mit `git push origin development` übertragen. Danach erneut abrufen, sauberen Status und zwei Nullen prüfen. Erst dann den Mac wechseln.

Nur nach ausdrücklicher Freigabe einen geprüften Pull Request von development nach main zusammenführen. Vorher Produktionsbranch und Änderungen kontrollieren. Ein Merge kann direkt live gehen. Anschließend Netlify-Commit und Live-Seiten prüfen. Keine manuelle Produktionsbereitstellung aus development.
