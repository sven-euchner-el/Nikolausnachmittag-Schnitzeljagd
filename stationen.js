// ============================================================
//  Inhalte der Schnitzeljagd  –  6 Lagerplätze WL-01 bis WL-06
// ============================================================
//  Jede Station wird über ihren QR-Code aufgerufen:
//      https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=<id>
//
//  Felder:
//    id        – zufälliges Kürzel in der URL. NACH DEM DRUCKEN DER
//                QR-CODES NICHT MEHR ÄNDERN!
//    nr        – Anzeige "Station x von 6"
//    titel     – Überschrift
//    text      – Rätsel zum nächsten Platz, sofort sichtbar (HTML erlaubt)
//    hinweise  – optionale Tipps, werden einzeln per Knopf aufgedeckt
//    ort       – wo der nächste Platz ist; eigener Knopf „Auflösung: Ort anzeigen“
//    eingabe   – null = keine Eingabe nötig
//                sonst { label, typ: "number" | "text", loesungHash }
//                oder  { label, typ: "auswahl", optionen: [...], loesungHash }
//                (freiwillige SuPCIS-Frage unter dem Rätsel, Antwortknöpfe
//                A, B, C …; Lösung ist der Buchstabe)
//                loesungHash erzeugen mit tools/hash.html
//    weiter    – null = nichts; sonst Text, der erscheint, wenn die Lösung stimmt
//                (bzw. sofort, wenn es keine Eingabe gibt)
// ============================================================

const TITEL = "Schnitzeljagd";            // TODO: Name des Events
const ANZAHL_STATIONEN = 6;

const STATIONEN = [
  {
    id: "1zdk3r",
    nr: 1,
    titel: "WL-01 – Tischtennisplatte",
    text: "„Jacke, Mütze, Schal und Schuh – hier hängt alles, mit Nummer dazu.“",
    hinweise: ["Garderobe"],
    ort: "1. OG Mitte",
    eingabe: {
      label: "Der Ball wechselt die Seite. Wie heißt es, wenn Ware von einem Lagerplatz auf einen anderen im selben Lager wandert?",
      typ: "auswahl",
      optionen: [
        "Umlagerung",
        "Versand",
        "Retoure",
      ],
      loesungHash: "536aea613d553b6dad32791766278d0f46f3c9b05a7348b3fb3da26764e401ef",
    },
    weiter: null,
  },
  {
    id: "at9pzp",
    nr: 2,
    titel: "WL-02 – Garderobe",
    text: "„Dünn und rund und süß gefüllt – hier wird der Wichtelhunger gestillt.“",
    hinweise: ["Crêpe-Stand"],
    ort: "1. OG Küche",
    eingabe: {
      label: "Wie die Garderobenmarke: Mit welcher Nummer erkennt SuPCIS eine Palette oder einen Behälter?",
      typ: "auswahl",
      optionen: [
        "LE-Nummer (Ladeeinheit)",
        "Postleitzahl",
        "Seriennummer",
      ],
      loesungHash: "695ccf5d39f885ef7ba6ad35d106dfc7cd3d61c5b7770994e153bebca13cba58",
    },
    weiter: null,
  },
  {
    id: "nwqm7m",
    nr: 3,
    titel: "WL-03 – Crêpe-Stand",
    text: "„Heiß und süß, mit Zimt und Duft – hier steigt Punschdampf in die Luft.“",
    hinweise: ["Punsch-Bar"],
    ort: "2. OG Mitte",
    eingabe: {
      label: "Hier wird eine Bestellung zubereitet. Wie heißt das Zusammenstellen eines Auftrags im Lager?",
      typ: "auswahl",
      optionen: [
        "Kommissionierung",
        "Inventur",
        "Umlagerung",
      ],
      loesungHash: "97d06c54e85130783ed205377c727c4b51801cd4c02b2f3d61971eceaba725a4",
    },
    weiter: null,
  },
  {
    id: "n28azc",
    nr: 4,
    titel: "WL-04 – Bar mit Punsch",
    text: "„Wo Würfel rollen und Kinder lachen, kann man die tollsten Spiele machen.“",
    hinweise: ["Spieleecke"],
    ort: "EG Eingang Spieleecke",
    eingabe: {
      label: "Bevor die Kanne leer ist, wird nachgefüllt. Wie heißt das in SuPCIS für einen Entnahmeplatz?",
      typ: "auswahl",
      optionen: [
        "Retoure",
        "Nachschub",
        "Versand",
      ],
      loesungHash: "9e81906674ccf3e1e73f478a204ed1c41f55e4be151f0507e5107c165e4c3692",
    },
    weiter: null,
  },
  {
    id: "1ufqqk",
    nr: 5,
    titel: "WL-05 – Spieleecke",
    text: "„Roter Mantel, Rauschebart – wer hat hier Geschenke für euch aufgespart?“",
    hinweise: ["Weihnachtsmann neben dem großen Weihnachtsbaum"],
    ort: "Haupteingang",
    eingabe: {
      label: "Nach dem Spiel werden die Steine gezählt. Wie heißt das Zählen des echten Bestands im Lager?",
      typ: "auswahl",
      optionen: [
        "Kommissionierung",
        "Wareneingang",
        "Inventur",
      ],
      loesungHash: "12a501e8a164a3814155a801afaad604ed1d142718b6df3663e3b55c3c99a66e",
    },
    weiter: null,
  },
  {
    id: "xy0t1g",
    nr: 6,
    titel: "WL-06 – Weihnachtsmann",
    text: "„Treppe hoch, wo alles begann – dort packt ihr euren Karton, na dann!“",
    hinweise: ["Packplatz"],
    ort: "1. OG",
    eingabe: {
      label: "Woran erkennt SuPCIS jeden Lagerplatz eindeutig?",
      typ: "auswahl",
      optionen: [
        "An seiner Farbe",
        "An Koordinaten wie Bereich, Gasse, Regal, Fach",
        "Am Namen des Lageristen",
      ],
      loesungHash: "14e60fb279051bb7ab5ff176f83350e6a036f61a3e182e9ddb9fa9c63ab7dbcf",
    },
    weiter: null,
  },
];

// ============================================================
//  Start- und Zielseite (ohne SuPCIS-Frage)
//    raetsel / hinweise / ort – optional, wie bei den Stationen
//    punkte             – true = Ergebnis der SuPCIS-Fragen anzeigen
// ============================================================

const SEITEN = [
  {
    id: "k7w3pe",
    kopf: "Start",
    titel: "Hilfe, Chaos im Weihnachtslager!",
    text: `
      <p>Liebe Wichtel, der Weihnachtsmann hat ein großes Problem: In seinem Lager ist alles durcheinandergeraten. Süßigkeiten und Spielsachen liegen überall im Haus verstreut, und bald ist Weihnachten! Er braucht dringend Hilfe von echten Logistik-Profis. Könnt ihr seinen Auftrag kommissionieren?</p>
      <h2>So geht’s</h2>
      <ol>
        <li>Jedes Wichtel-Team braucht einen Erwachsenen, am besten jemanden, der sich hier im Haus ein bisschen auskennt.</li>
        <li>Ein Handy mit QR-Scanner (Kamera) muss dabei sein, denn an jeder Station wartet ein QR-Code.</li>
        <li>Nehmt euch einen Karton und klebt euren Beleg drauf.</li>
        <li>Daneben liegen die Packlisten: <b>Jedes Kind nimmt sich eine eigene.</b> Darauf steht, wie viel es an jeder Station holen muss. Nehmt genau so viel, wie draufsteht, zählt nach und hakt ab.</li>
        <li>An jeder Station verrät euch ein Rätsel, wo es weitergeht.</li>
        <li>Für die Erwachsenen gibt es nebenbei an jeder Station eine kleine SuPCIS-Frage. Mitraten ist freiwillig.</li>
      </ol>`,
    raetsel: "<h2>Euer erstes Rätsel</h2>„Runter geht’s die Treppe, das ist nicht schwer – pling, plong, dort fliegt ein Ball hin und her!“<p><b>Los geht’s, Wichtel!</b></p>",
    hinweise: ["Tischtennisplatte"],
    ort: "EG",
    punkte: false,
  },
  {
    id: "z4hm9u",
    kopf: "Ziel",
    titel: "Auftrag ausgeliefert!",
    text: `
      <p>Geschafft! Dank euch ist im Lager des Weihnachtsmanns wieder Ordnung. Alles ist gezählt, gepackt und bereit für Weihnachten.</p>
      <p>Der Weihnachtsmann hat sich euren Karton genau angeschaut und ist begeistert: Kein Teil fehlt, nichts ist doppelt. So gute Wichtel hatte er lange nicht! Deshalb hat er im System etwas geändert:</p>
      <p class="adresse">Lieferadresse geändert<br><b>Empfänger: euer Team</b></p>
      <p>Dieses Paket gehört euch, ihr dürft es mit nach Hause nehmen.</p>
      <p>Danke für eure Hilfe und frohe Weihnachten!<br><b>Euer Weihnachtsmann</b></p>`,
    punkte: true,
  },
];
