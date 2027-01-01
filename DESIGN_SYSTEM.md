# Gestaltung der Website

Maßgeblich sind `dist/style.css`, `dist/site-design.css` und `dist/assets/fonts.css`. Für Sonderseiten zusätzlich die eingebundenen seitenbezogenen Regeln prüfen.

| Element | Bestehende Gestaltung |
| --- | --- |
| Text und Linien | Navy #0b3c63, Trennlinien in Navy mit 16 % Deckkraft |
| Akzente | Weinrot #99484f für Aktionen, Rosé #c8847a für Fokus, Weiß als Grundfläche |
| Typografie | Lato 18 px mit Zeilenhöhe 1,65 für Fließtext, Marcellus 400 mit Zeilenhöhe 1,17 für Überschriften |
| Überschriften | H1 von 2,5 bis 4,5 rem, H2 von 2 bis 3,15 rem, jeweils fließend skalierend |
| Inhaltsbereich | Auf regulären redaktionellen Seiten maximal 1160 px breit, vertikal 64 px Innenabstand je Seite |
| Karten | Zweispaltiges Raster mit 22 px Abstand, Hintergrund #fcf8f7, Rand #ead5d1, Radius 14 px und innen 30 px |
| Aktionen | .button und .nav-cta mit weißer PT Serif auf Weinrot, 18 px, mindestens 52 px hoch, 15 × 30 px Innenabstand und pillenförmigem Rand |

## Neue Seiten

Den Header einer vergleichbaren Seite einschließlich Menüschalter und app.js übernehmen. Die Desktop-Navigation nutzt im redaktionellen Layout 22 px Abstand. Aktive Links mit aria-current kennzeichnen. Auf kleinen Bildschirmen öffnet die Klasse .open das vertikale Menü. Die Übergänge um 1000 und 760 px testen.

Bilder proportional skalieren und sinnvolle Alternativtexte setzen. Bei Tastaturbedienung den sichtbaren Fokus erhalten. Raster mobil einspaltig prüfen. Sonderregeln der Balance-Seiten auf deren Geltungsbereich beschränken.
