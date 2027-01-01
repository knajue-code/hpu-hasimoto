# Projektstand am 01.01.2027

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
