# Schnitzeljagd

Statische Website für eine Schnitzeljagd mit 6 Stationen. Jede Station hat
einen QR-Code, der die Seite mit dem Rätsel öffnet. Kein Server, keine
Datenbank. Der Punktestand liegt nur im Browser des jeweiligen Handys.

## Struktur

```
schnitzeljagd/
├── index.html        Einzige Seite – zeigt je nach ?s=<id> die passende Station
├── stationen.js      ★ Inhalte: Rätsel, Hinweise, Lösungs-Hashes  (hier arbeiten)
├── app.js            Logik (Station anzeigen, Hinweise, Lösung prüfen)
├── helfer.js         Hash-Funktion + Normalisierung der Eingabe
├── style.css         Aussehen
├── tools/
│   └── hash.html     Orga-Werkzeug: Lösung → Hash für stationen.js
└── .nojekyll         Sagt GitHub Pages: Dateien unverändert ausliefern
```

## Stationen & URLs

| Platz | ID       | URL (nach Veröffentlichung) |
|-------|----------|-----------------------------|
| Start | `k7w3pe` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=k7w3pe` |
| WL-01 | `1zdk3r` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=1zdk3r` |
| WL-02 | `at9pzp` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=at9pzp` |
| WL-03 | `nwqm7m` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=nwqm7m` |
| WL-04 | `n28azc` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=n28azc` |
| WL-05 | `1ufqqk` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=1ufqqk` |
| WL-06 | `xy0t1g` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=xy0t1g` |
| Ziel  | `z4hm9u` | `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=z4hm9u` |

> ⚠️ Die IDs stecken in den QR-Codes. Nach dem Drucken nicht mehr ändern.
> Texte, Hinweise und Lösungen dürfen jederzeit geändert werden.

## Inhalte bearbeiten

Start- und Zieltext stehen in `stationen.js` unter `SEITEN`, die sechs
Stationen unter `STATIONEN`.

1. In `stationen.js` Titel, Text, Hinweise, `ort` und `weiter`-Text eintragen.
   `hinweise` verrät, was gesucht wird, `ort`, wo es steht.
2. Lösung festlegen: `tools/hash.html` öffnen, Station wählen, Lösung
   eingeben, Hash kopieren und bei `loesungHash` einfügen.
   Groß-/Kleinschreibung und Leerzeichen am Rand sind egal.
3. Station ohne Eingabe: `eingabe: null` setzen – dann wird der
   `weiter`-Text sofort angezeigt.

Das Rätsel (`text`) ist sofort sichtbar. Die SuPCIS-Frage darunter ist
freiwillig und schaltet nichts frei (`weiter: null`). Bei Auswahlfragen
(`typ: "auswahl"`) ist die Lösung der Buchstabe, z. B. `B`.

## Punkte

Für jede SuPCIS-Frage, die beim ersten Versuch richtig ist, gibt es einen
Punkt. Sind alle Fragen beantwortet, erscheint das Ergebnis zum Vorzeigen.
Spielstand auf einem Handy löschen (z. B. nach dem Testlauf):
`https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?reset`

## Lokal testen

```bash
cd schnitzeljagd && python3 -m http.server 8000
```

Dann `http://localhost:8000/?s=xy0t1g` öffnen.
(Über `localhost` statt `file://` öffnen – die Hash-Funktion des Browsers
braucht einen „sicheren Kontext“.)

## Veröffentlichen (GitHub Pages)

1. Repository auf GitHub anlegen (öffentlich) und Dateien pushen.
2. *Settings → Pages → Source:* „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Nach ~1 Minute ist die Seite unter `https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/` erreichbar.

## TODO

- [ ] Titel / Farben / evtl. Logo
- [ ] QR-Codes drucken und aufhängen
- [ ] Testlauf mit dem Handy vor Ort
