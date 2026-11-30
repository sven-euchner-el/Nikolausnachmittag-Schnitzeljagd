// ============================================================
//  Inhalte der Schnitzeljagd  –  WORK IN PROGRESS
// ============================================================
//  Jede Station wird über ihren QR-Code aufgerufen:
//      https://sven-euchner-el.github.io/Nikolausnachmittag-Schnitzeljagd/?s=<id>
//
//  Felder:
//    id        – zufälliges Kürzel in der URL. NACH DEM DRUCKEN DER
//                QR-CODES NICHT MEHR ÄNDERN!
//    nr        – Anzeige "Station x von 6"
//    titel     – Überschrift
//    text      – Rätsel / Anweisung (HTML erlaubt, z. B. <b>, <br>)
//    hinweise  – optionale Tipps, werden einzeln per Knopf aufgedeckt
//    eingabe   – null = keine Eingabe nötig
//                sonst { label, typ: "number" | "text", loesungHash }
//                loesungHash erzeugen mit tools/hash.html
//    weiter    – wird angezeigt, wenn die Lösung stimmt
//                (bzw. sofort, wenn es keine Eingabe gibt)
//
//  Aktuell ist bei allen Stationen die Platzhalter-Lösung 1234 hinterlegt.
// ============================================================

const TITEL = "Schnitzeljagd";            // TODO: Name des Events
const ANZAHL_STATIONEN = 6;

const STATIONEN = [
  {
    id: "xy0t1g",
    nr: 1,
    titel: "Station 1 – Start",          // TODO
    text: "TODO: Begrüßung und erstes Rätsel.",
    hinweise: [
      "TODO: Hinweis 1",
      "TODO: Hinweis 2",
    ],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "447f61c9ad7a4cd4f87a7ff13fdeecfdc58f92aad2ead8167c76d5827deb86b1", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Wo hängt der nächste QR-Code?",
  },
  {
    id: "at9pzp",
    nr: 2,
    titel: "Station 2",                  // TODO
    text: "TODO: Rätsel / Anweisung.",
    hinweise: ["TODO: Hinweis 1"],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "6bf20e5f8b8c9afcb131265647a119067822adc5a9db556ef7f52928625ed2f1", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Wo hängt der nächste QR-Code?",
  },
  {
    id: "nwqm7m",
    nr: 3,
    titel: "Station 3",                  // TODO
    text: "TODO: Rätsel / Anweisung.",
    hinweise: ["TODO: Hinweis 1"],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "590515547751f7c48e961ceaca84f72323df885ebc92639d0f47d9acb3f46cc0", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Wo hängt der nächste QR-Code?",
  },
  {
    id: "n28azc",
    nr: 4,
    titel: "Station 4",                  // TODO
    text: "TODO: Rätsel / Anweisung.",
    hinweise: ["TODO: Hinweis 1"],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "240e2fdf7691fb3fa67147777cf80d9760faf535cb8ae78ac616bc2c19b6b2d7", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Wo hängt der nächste QR-Code?",
  },
  {
    id: "1ufqqk",
    nr: 5,
    titel: "Station 5",                  // TODO
    text: "TODO: Rätsel / Anweisung.",
    hinweise: ["TODO: Hinweis 1"],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "1f4ab9722d13d6912d437ea98026b7407190e0b1cb2d6af63cddefdb93f8fca6", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Wo hängt der nächste QR-Code?",
  },
  {
    id: "1zdk3r",
    nr: 6,
    titel: "Station 6 – Ziel",           // TODO
    text: "TODO: Letztes Rätsel.",
    hinweise: ["TODO: Hinweis 1"],
    eingabe: {
      label: "Eure Lösung (Zahl):",
      typ: "number",
      loesungHash: "9ffa4643310ad0e82f5285e615206cef1a27d87625cb19b69273960dc68982aa", // TODO (Platzhalter: 1234)
    },
    weiter: "TODO: Glückwunsch-Text / was am Ziel passiert.",
  },
];
