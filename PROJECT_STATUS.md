# Projektstand am 01.01.2027

## Aktueller Abgleich

GitHub main und development standen vor dieser Dokumentationsänderung beide auf `866dd58`. Netlify meldete für hpu-hashimoto.de den produktiven Deploy von main mit diesem Commit. Zuletzt geändert wurde die Passwortanzeige im Mitgliederbereich. Frühere Freigaben gelten nur für die damaligen Änderungen.

Vor dem nächsten Gerätewechsel auf beiden Macs die Sicherung und den lokalen Git-Stand gemäß WORKFLOW.md prüfen. Die lokale Vorschau einschließlich Login benötigt Node 22+ und die separat verwalteten Geheimnisse. Der statische Server reicht für öffentliche Seiten. Die älteren Prüfberichte unten dokumentieren den jeweiligen damaligen Stand.

## Historischer Ausgangspunkt

Ausgangspunkt für development ist GitHub main bei `91945a4`. Der produktive Netlify-Deploy für hpu-hashimoto.de verwendet denselben Commit. Diese Einrichtung ändert ausschließlich Dokumentation.

## Letzte Arbeiten

Der letzte Website-Commit überarbeitete interne Links, Bildbeschreibungen und Überschriften. Betroffen waren unter anderem die 404-Seite und weitere Seiten in dist. [Änderungen ansehen](https://github.com/knajue-code/hpu-hasimoto/commit/91945a4173204307b68c94b026d95452e3b1d040).

Der erste Mac stand auf `541c080`, sieben Commits zurück. Gegenüber GitHub main wichen 13 Dateien ab, acht gab es nur lokal. Dazu gehören ältere Bestätigungs- und Angebotsseiten, Sitemap, Build- und Prüfskripte, Über-mich-Quelle, Textnachweise sowie lokale Klaro-, Consent- und Datenschutzarbeiten. Die vollständige Liste steht in vergleich.txt bei der privaten Sicherung. Nichts davon wurde in development übernommen.

## Nächste Schritte

1. Beide lokalen Arbeitskopien gemäß WORKFLOW.md mit GitHub abgleichen und die Python-Abhängigkeiten prüfen.
2. Die bestehende Prüfung meldet bei 22 HTML-Dateien, 94 Textblöcken und 31 Original-Assets zwei fehlende Textübereinstimmungen auf Startseite und Datenschutzseite. Quelle und sichtbaren Text vor einer Korrektur vergleichen. Es wurden keine fehlenden internen Ziele oder Assets gemeldet.
3. Lokale Entwürfe aus docs/consent-pruefung.md und docs/datenschutz-interne-pruefung.md in der Sicherung mit dem aktuellen Stand abgleichen. Nur einzeln geprüfte Änderungen übernehmen.
4. Vor Freigabe Navigation, mobile Darstellung, Einwilligung, Newsletter und Checkout ohne echte Transaktion testen.

## Mac-Programme am 01.01.2027

Website starten.command und Website beenden.command verwenden scripts/mac.py und die jeweilige .venv. Beim Start das Terminalfenster offen lassen. Zum Hochladen Diff und Binärdateien prüfen, JA eingeben und Änderung beschreiben. Bei Abbruch bleiben Dateien lokal. Bereits vorgemerkte Dateien separat prüfen. Erst nach bestätigtem Gleichstand den Mac wechseln.

Getestet mit zwei temporären Git-Kopien einschließlich Fast-Forward, Abbruch, Upload und divergierenden Commits. Python 3.9.6, Beautiful Soup 4.15.0 und Pillow 11.3.0 auf Mac 2 geprüft. Portbindung und Browserstart nur simuliert, da die Sitzung lokale Server blockiert. Keine Änderung an dist.

## Mitgliederbereich · 01.01.2027 · lokal auf development

- Grundlage 6d4c1aa. HEAD und development über GitHub-Schnittstelle identisch, lokaler Arbeitsbaum zu Beginn sauber. Nach Rücksprache mit diesem Ersatzabgleich fortgesetzt, weil die Umgebung FETCH_HEAD und Netzwerkzugriff für Git sperrt. Kein Push oder Deploy.
- 16 bestehende Footer und Vorlage ergänzt. /mitgliederbereich/ mit Login, Übersicht, Kursmenü und 20 Lektionen einschließlich Jodtest unter Boni. Texte teilweise neu formuliert, Bilder aus der Website. 13 Video- und 20 PDF-IDs im Servermodul, nicht im statischen HTML. Die Drive-Links selbst sind für jeden mit dem Link lesbar. Keine Entspannungsreise oder Breathwork-Medien in der freigegebenen Auswahl. Beide Lektionen enthalten Hinweise.
- Lokal per Doppelklick auf „Mitgliederbereich starten.command“ mit freiem Loopback-Port. Benötigt .venv und Node 22+ (hier über die ChatGPT-App). Die reguläre Vorschau unterstützt den Kurs nach Neustart ebenfalls. Reiner statischer HTTP-Server unterstützt den Login nicht. Passwort auf diesem Mac in ignorierter .env.members, niemals einchecken. Vor einem späteren Netlify-Test MEMBERS_PASSWORD als geheime Functions-Variable im passenden Kontext setzen. Ausschließlich dist veröffentlichen, keine Geheimnisse ins Repository.
- Geprüft: node --env-file=.env.members scripts/test-mitglieder.mjs, lokaler Python-Adapter mit simulierten Anfragen, 33 Drive-Lesefreigaben, alle Footer, git diff --check. Browser: Login und Layouttest mit Beispieldaten bei 375 und 1440 px. Kein vollständiger Browsertest mit Server (Portbindung in Arbeitsumgebung blockiert), kein Netlify-Test. Vor Freigabe echte Anmeldung, Videowiedergabe, PDF-Downloads, Datenschutz und fehlende Medien prüfen. scripts/verify.py meldet zwei Textabweichungen in unveränderten Hauptinhalten der Startseite und Datenschutzseite.

### Nachprüfung Mitgliederbereich
- Porträt vollständig sichtbar, Bonuskarte und alle sieben Bonuslektionen ohne Bilder. Browserprüfung mit realem lokalem Login erfolgreich. Der Histamintest behält den Videoplayer.
- Google Drive zeigte bei mehreren Videos vorübergehende Verarbeitungsfehler. Spätere Wiedergabe u. a. für Modul 1, 2 und 5 bestätigt. Neu laden und Drive-Direktansicht ergänzt. Keine Garantie für störungsfreie Wiedergabe aller Videos oder unangemeldete Nutzer. Keine Änderung der Downloadsperren.

### Bonus Entspannungsreise
Beide Fassungen von Rebecka Eckert integriert. Linkfreigabe als Betrachter mit gesperrtem Download und Kopieren für Kommentatoren und Betrachter. Beide Videos lokal in Chrome angespielt, Umschaltung und Direktlinks geprüft. Insgesamt 15 Videos, 20 PDFs, 20 Lektionen. Breathwork bleibt offen. GitHub development und HEAD per Schnittstelle abgeglichen (6d4c1aa), kein Deploy.

### Minikurs Breathwork
Ablefy-Lektion 5483010 lokal mit Originaltext, Hinweis, Vorstellung, Yagna-Link und fünf Wistia-Hochformatplayern übernommen. Start und Pause aller fünf in Chrome geprüft. Keine eigene Videokopie, Verfügbarkeit hängt vom bisherigen Wistia-Hosting ab. Vor Ablösung von Ablefy sichern. HEAD und GitHub development direkt abgeglichen, git fetch lokal blockiert. Kein Deploy.

### Abgleich mit Ablefy – 19 Lektionen
Alle angezeigten Kapitelüberschriften und Beschreibungen in Chrome gegen Ablefy geprüft (Leerraum normalisiert). Produkte ohne Zusatzbeschreibung. Workbook zusätzlich in Modul 1. Jodtest aus dem Kurs entfernt, Drive-Dateien unverändert. 17 verschiedene PDFs. Separate Drive-Links unter den Videos entfernt. Downloads für beide Entspannungsreisen in Drive erlaubt, Downloadziel beim Wechsel beider Versionen geprüft, keine vollständigen Dateien heruntergeladen. Tests für Login und Kursdaten bestanden. GitHub development und HEAD per Schnittstelle identisch, lokaler Fetch weiterhin gesperrt. Kein Deploy.

### Produktionsvorbereitung Mitgliederbereich
- Öffentliches Repository. Die Kursdaten unter netlify/course/content.mjs sind verschlüsselt. Lokale Originaltexte in .env.course.mjs und Zugangsdaten in .env.members niemals einchecken. Für den zweiten Mac separat sicher übertragen. Änderungen am Original anschließend mit Node 22+ per node --env-file=.env.members scripts/pack-course.mjs verpacken und mit node --env-file=.env.members scripts/test-mitglieder.mjs prüfen.
- Der Server benötigt COURSE_KEY und MEMBERS_PASSWORD. Abgleich des entschlüsselten Kurses mit der lokalen Quelle, Login und Sitzungsprüfung erfolgreich. Produktionsfreigabe erteilt, Deploymentstatus in Netlify prüfen.

### Passwortfeld
Augensymbol mit dynamischer Beschriftung für Screenreader und 44 px Bedienfläche. Lokaler Dateibaum vor Änderung identisch mit GitHub fdd55c6, direkter Git-Abruf weiterhin eingeschränkt.
