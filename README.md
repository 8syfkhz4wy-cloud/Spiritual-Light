# Spiritual Light

Annetts täglicher Begleiter fürs Android-Smartphone – eine installierbare Web-App (PWA) im hellen Boho-Stil.

## Rubriken

| Rubrik | Inhalt | Quelle |
| --- | --- | --- |
| **Spruch des Tages** | jeden Tag ein anderer spiritueller Spruch | `site/content.js` |
| **Tipp des Tages** | jeden Tag ein kleiner Impuls für Achtsamkeit und Wohlbefinden | `site/content.js` |
| **Gericht des Tages** | vegetarisches Rezept mit spiritueller Bedeutung; am Tag eines Jahreskreisfests, Vollmonds oder Neumonds das passende Gericht (jeweils nur an diesem einen Tag) | `site/content.js` |
| **Wetter** | aktuelles Wetter, die nächsten 24 Stunden, Tagesdetails (Regen, Wind, Luftdruck, Sonne) und 7-Tage-Vorhersage – Wetterkachel auf der Startseite antippen | live von [Open-Meteo](https://open-meteo.com/) |
| **Biowetter** | 8 Kategorien für den aktuellen Standort (sonst Jena): Kreislauf, Kopf & Migräne, Gelenke & Rheuma, Atemwege, Schlaf, Stimmung, Pollen, Sonne & Haut – dazu die Mondphase | live von [Open-Meteo](https://open-meteo.com/) |
| **News** | Deutschland (newslichter, SEIN, Yoga Aktuell, Spirit Online) und Jena & Thüringen | RSS, täglich aktualisiert |
| **Neue Bücher** | Neuerscheinungen zu Spiritualität, Esoterik und Achtsamkeit, mit Cover | Deutsche Nationalbibliothek, täglich aktualisiert |

Das Biowetter wird in der App aus aktuellen Wetter-, Luft- und Pollendaten berechnet. Es ist eine Orientierung und kein ärztlicher Rat.

## Farbwelt

Ganz unten auf der Startseite lässt sich die Farbwelt wählen: **Automatisch** (Standard, nach Tageszeit: tagsüber Salbei, 30 Minuten vor bis 30 Minuten nach Sonnenauf- und -untergang Dämmerung, nachts Abend – die Sonnenzeiten berechnet die App für den Standort; unter den Knöpfen steht, was gerade gilt und wann es wechselt), **Hell**, **Salbei** oder **Abend**. Die Wahl wird auf dem Handy gespeichert. Die Farben stehen als Variablen am Anfang von `site/styles.css`.

## Geburtstag

Am **13. November** feiert die App jedes Jahr Annetts Geburtstag: eigene Begrüßung, Geburtstagskarte mit Segenswunsch und Wunschkerze zum Antippen, schwebende Blüten, ein Geburtstagsspruch, ein Geburtstagsritual als Tipp und ein Geburtstagskuchen als Gericht des Tages. Texte und Datum stehen unter `BIRTHDAY` in `site/content.js`.

## Advent, Heilige Nacht und Rauhnächte

Vom **1. bis 24. Dezember** steht auf der Startseite jedes Jahr ein **Adventskalender** mit 24 Fenstern (bunt verteilt wie bei einem echten Kalender) und einem Adventskranz, dessen Kerzen an den Adventssonntagen nacheinander brennen. Jedes Fenster hat ein Thema, einen kurzen Text, einen Impuls für den Tag und einen Spruch; besondere Tage wie Barbaratag, Nikolaus, Luciatag und Wintersonnenwende haben eigene Fenster. Verpasste Fenster lassen sich nachholen, künftige bleiben zu. Über die Weihnachtstage (25. und 26. Dezember) bleibt der Kalender zum Nachlesen stehen.

Am **24. Dezember** öffnet sich das große Fenster **„Der Stern in dir“**: Jedes geöffnete Fenster ist ein Stern an einem Nachthimmel. Auf Knopfdruck versammeln sich alle Sterne zum Stern von Bethlehem über dem Stall, es schneit, und ein persönlicher Weihnachtsbrief an Annett erscheint. Er greift ihren Geburtstagswunsch auf und wie viele Fenster sie geöffnet hat.

Ab Heiligabend begleitet die App die **zwölf Rauhnächte** (24. Dezember bis 4. Januar) mit dem Ritual der **13 Wünsche**: Annett schreibt dreizehn Wünsche auf und versiegelt sie. In jeder Rauhnacht übergibt sie einen davon ungelesen (die App wählt ihn zufällig und lässt ihn verbrennen); jede Nacht steht für einen Monat des neuen Jahres. Verpasste Nächte lassen sich nachholen; angefangene Wünsche bleiben als Entwurf erhalten, falls die App zwischendurch geschlossen wird. Am 5. und 6. Januar öffnet sie den dreizehnten Wunsch – den, den sie sich selbst erfüllt. Die Wünsche bleiben nur auf dem Handy.

Texte stehen unter `ADVENT`, `CHRISTMAS` und `RAUHNAECHTE` in `site/content.js`, die Logik in `site/advent.js`.

## Silvester und Neujahr

Am **31. Dezember** steht ganz oben auf der Startseite ein Countdown bis Mitternacht (nach der Uhr des Handys). Punkt Mitternacht wechselt die App von selbst: Den ganzen **1. Januar** gibt es ein stilles Feuerwerk und einen philosophischen Neujahrsglückwunsch, am 2. Januar ist er wieder weg. Das wiederholt sich jedes Jahr. Texte stehen unter `NEW_YEAR` in `site/content.js`, die Logik in `site/newyear.js`.

## Standort

Beim ersten Öffnen fragt die App nach dem Standort. Wird er erlaubt, gelten Wetter und Biowetter für den Ort, an dem das Handy gerade ist (auf etwa 1 km gerundet; der Ortsname kommt von BigDataCloud). Ohne Freigabe gilt Jena. Die News-Rubrik „Jena & Thüringen“ bleibt immer regional. Die Freigabe lässt sich in den Handy-Einstellungen unter Apps bzw. Website-Einstellungen ändern.

## Aktualisierung

- **Wetter und Biowetter:** beim Öffnen der App und stündlich, solange sie offen ist. Ohne Netz zeigt die App den letzten Stand vom selben Tag.
- **Spruch, Tipp und Gericht:** wechseln um Mitternacht.
- **News, Bücher und Cover:** der Workflow holt sie zweimal täglich (geplant spätabends und nachts; GitHub startet geplante Läufe oft Stunden verspätet), speichert den neuen Stand in `site/data` und veröffentlicht die App. Die Cover landen nur in der veröffentlichten Seite (`site/covers` ist nicht im Repository).

## Veröffentlichen (einmalig)

1. Diesen Stand in den Branch `main` übernehmen.
2. Auf GitHub: **Settings → Pages → Build and deployment → Source: „GitHub Actions“** wählen.
3. Der Workflow „App aktualisieren und veröffentlichen“ läuft danach bei jeder Änderung und jeden Morgen automatisch. Die Adresse der App steht anschließend unter **Settings → Pages**.

## Auf dem Handy installieren

Die Adresse in Chrome auf dem Android-Handy öffnen → Menü (⋮) → **„App installieren“** bzw. **„Zum Startbildschirm hinzufügen“**. Danach startet Spiritual Light wie eine normale App mit eigenem Symbol und funktioniert auch ohne Netz mit dem zuletzt geladenen Stand.

## Anpassen

- **Sprüche und Tipps:** in `site/content.js` Zeilen ergänzen oder ändern.
- **News-Quellen und Suchbegriffe:** oben in `scripts/update-content.mjs`.
- **Name und Ort:** `NAME` und `PLACE` oben in `site/app.js`.
- **Farben:** die Variablen am Anfang von `site/styles.css`.
- **Lange Titel:** Bücher-, News- und Startseiten-Titel werden nach drei Zeilen mit „…“ gekürzt (`-webkit-line-clamp` in `site/styles.css`).

## Lokal ausprobieren

```bash
node scripts/update-content.mjs      # News und Bücher neu holen
cd site && python3 -m http.server 8000   # dann http://localhost:8000 öffnen
```

Die Schriften Cormorant Garamond und Nunito liegen unter der SIL Open Font License in `site/fonts`.
