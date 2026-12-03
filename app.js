// Logik der Schnitzeljagd. Inhalte stehen in stationen.js – hier muss
// normalerweise nichts geändert werden.

(function () {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const id = (params.get("s") || "").trim().toLowerCase();

  // Spielstand: { <id>: { versuche: ["A", "B"], geloest: true } }
  // Liegt nur im Browser des Handys und gilt für alle Tabs.
  const SPEICHER = "nikolaus-schnitzeljagd";
  let stand = {}; // Ersatz, falls der Browser nichts speichern darf

  document.title = TITEL;

  // Für die Orga: ?reset löscht den Spielstand auf diesem Handy.
  if (params.has("reset")) {
    try { localStorage.removeItem(SPEICHER); } catch (e) { /* egal */ }
  }

  if (!id) return zeigeStart();
  const seite = SEITEN.find((s) => s.id === id);
  if (seite) return zeigeSeite(seite);
  const station = STATIONEN.find((s) => s.id === id);
  if (!station) return zeigeUnbekannt();
  zeigeStation(station);

  // ---------------------------------------------------------

  function zeigeStart() {
    app.innerHTML = `
      <h1>${TITEL}</h1>
      <div class="karte">
        <!-- TODO: Begrüßungstext für Leute, die ohne QR-Code auf die Seite kommen -->
        Scannt den QR-Code an einer Station, um das Rätsel zu sehen.
      </div>
      <div id="punkte"></div>`;
    zeigePunkte();
    window.addEventListener("storage", () => zeigePunkte());
  }

  function zeigeUnbekannt() {
    app.innerHTML = `
      <h1>Hoppla</h1>
      <div class="karte">
        Diesen Code kennen wir nicht. Bitte scannt den QR-Code noch einmal.
      </div>`;
  }

  function zeigeSeite(s) {
    app.innerHTML = `
      <div class="kopf">${s.kopf}</div>
      <h1>${s.titel}</h1>
      <div class="karte text">${s.text}</div>
      ${s.raetsel ? `<div class="karte raetsel">${s.raetsel}</div>` : ""}
      <div id="hinweise"></div>
      <div id="punkte"></div>`;

    baueHinweise(s);

    if (s.punkte) {
      // Wie an der letzten Station: offene Fragen mit anzeigen.
      // Wer gar nicht mitgeraten hat, sieht keine Punkte.
      const anzeigen = () => {
        if (Object.keys(ladeStand()).length) zeigePunkte({ nr: ANZAHL_STATIONEN });
      };
      anzeigen();
      window.addEventListener("storage", anzeigen);
    }
  }

  function zeigeStation(st) {
    app.innerHTML = `
      <div class="kopf">Station ${st.nr} von ${ANZAHL_STATIONEN}</div>
      <h1>${st.titel}</h1>
      <div class="karte raetsel"><h2>Wo geht es weiter?</h2>${st.text}</div>
      <div id="hinweise"></div>
      <div id="eingabe"></div>
      <div id="weiter"></div>
      <div id="punkte"></div>`;

    baueHinweise(st);

    if (st.eingabe && st.eingabe.typ === "auswahl") baueAuswahl(st);
    else if (st.eingabe) baueEingabe(st);
    else zeigeWeiter(st);

    zeigePunkte(st);
  }

  // ---------------------------------------------------------
  // Punkte: 1 Punkt, wenn die Frage beim ersten Versuch richtig war

  function ladeStand() {
    try { stand = JSON.parse(localStorage.getItem(SPEICHER)) || {}; } catch (e) { /* stand behalten */ }
    return stand;
  }

  function speichereStand() {
    try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* nur in dieser Seite */ }
  }

  function zeigePunkte(st) {
    ladeStand();
    const box = document.getElementById("punkte");
    const fragen = STATIONEN.filter((s) => s.eingabe && s.eingabe.typ === "auswahl");
    const geloest = fragen.filter((s) => stand[s.id] && stand[s.id].geloest);
    const punkte = geloest.filter((s) => stand[s.id].versuche.length === 1).length;
    const offen = fragen.filter((s) => !geloest.includes(s));
    const platz = (s) => s.titel.split(" – ")[0];
    const fertig = offen.length === 0;

    const felder = fragen.map((s) => {
      const e = stand[s.id];
      const [klasse, zeichen] = !e || !e.geloest ? ["", "·"]
        : e.versuche.length === 1 ? ["punkt", "★"] : ["ohne", "✓"];
      return `<li class="${klasse}"><span>${zeichen}</span>${platz(s)}</li>`;
    }).join("");

    box.className = "karte punkte" + (fertig ? " fertig" : "");
    box.innerHTML = `
      <h2>${fertig ? "Geschafft! Euer Ergebnis" : "Eure Punkte"}</h2>
      <div class="zahl">${punkte} <small>von ${fragen.length}</small></div>
      <ul>${felder}</ul>
      <p>${fertig
        ? "Zeigt diese Seite vor und vergleicht eure Punkte mit den anderen!"
        : st && st.nr === ANZAHL_STATIONEN
          ? `Noch offen: ${offen.map(platz).join(", ")}`
          : "★ = beim ersten Versuch richtig"}</p>`;
  }

  // Erst der Tipp (was wird gesucht?), dann getrennt davon die Auflösung (wo ist es?)
  function baueHinweise(st) {
    const liste = st.hinweise || [];
    if (!liste.length && !st.ort) return;

    const box = document.getElementById("hinweise");
    box.className = "karte hinweise";

    liste.forEach((text, i) => {
      const nr = liste.length > 1 ? ` ${i + 1}` : "";
      baueAufdecker(box, `Tipp${nr} anzeigen`, text);
    });
    if (st.ort) baueAufdecker(box, "Auflösung: Ort anzeigen", `<b>Ort:</b> ${st.ort}`);
  }

  // Knopf, der beim Antippen durch den Text ersetzt wird
  function baueAufdecker(box, beschriftung, html) {
    const knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "sekundaer";
    knopf.textContent = beschriftung;
    knopf.addEventListener("click", () => {
      const p = document.createElement("p");
      p.className = "hinweis";
      p.innerHTML = html;
      knopf.replaceWith(p);
    });
    box.append(knopf);
  }

  function baueEingabe(st) {
    const box = document.getElementById("eingabe");
    box.className = "karte";
    box.innerHTML = `
      <form autocomplete="off">
        <label for="antwort">${st.eingabe.label}</label>
        <input id="antwort" name="antwort" type="text"
               inputmode="${st.eingabe.typ === "number" ? "numeric" : "text"}"
               required>
        <button type="submit">Prüfen</button>
        <div class="meldung" aria-live="polite"></div>
      </form>`;

    const form = box.querySelector("form");
    const feld = form.querySelector("input");
    const meldung = form.querySelector(".meldung");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const hash = await sha256(st.id + ":" + normalisiere(feld.value));
      if (hash === st.eingabe.loesungHash) {
        meldung.className = "meldung ok";
        meldung.textContent = "Richtig!";
        feld.disabled = true;
        form.querySelector("button").disabled = true;
        zeigeWeiter(st);
      } else {
        meldung.className = "meldung err";
        meldung.textContent = "Leider falsch – versucht es noch einmal.";
        feld.select();
      }
    });
  }

  function baueAuswahl(st) {
    const box = document.getElementById("eingabe");
    box.className = "karte";
    box.innerHTML = `
      <h2>SuPCIS-Frage für die Kollegen</h2>
      <p class="frage">${st.eingabe.label}</p>
      <div class="optionen"></div>
      <div class="meldung" aria-live="polite"></div>`;

    const liste = box.querySelector(".optionen");
    const meldung = box.querySelector(".meldung");

    st.eingabe.optionen.forEach((text, i) => {
      const buchstabe = "ABCDEFGH"[i];
      const knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "sekundaer option";
      knopf.dataset.buchstabe = buchstabe;
      knopf.textContent = `${buchstabe}) ${text}`;
      knopf.addEventListener("click", async () => {
        const hash = await sha256(st.id + ":" + normalisiere(buchstabe));
        // Frisch laden: Die Frage kann in einem anderen Tab beantwortet sein.
        ladeStand();
        const e = stand[st.id] || (stand[st.id] = { versuche: [], geloest: false });
        if (!e.geloest && !e.versuche.includes(buchstabe)) {
          e.versuche.push(buchstabe);
          e.geloest = hash === st.eingabe.loesungHash;
          speichereStand();
        }
        zeigeAntworten();
        zeigePunkte(st);
        if (e.geloest) zeigeWeiter(st);
      });
      liste.append(knopf);
    });

    function zeigeAntworten() {
      const e = ladeStand()[st.id] || { versuche: [], geloest: false };
      const letzte = e.versuche[e.versuche.length - 1];
      liste.querySelectorAll("button").forEach((b) => {
        b.disabled = e.geloest || e.versuche.includes(b.dataset.buchstabe);
        b.classList.toggle("richtig", e.geloest && b.dataset.buchstabe === letzte);
      });
      meldung.className = "meldung" + (e.geloest ? " ok" : letzte ? " err" : "");
      meldung.textContent = e.geloest
        ? (e.versuche.length === 1 ? "Richtig! Das gibt einen Punkt ★" : "Richtig! Punkte gibt es nur beim ersten Versuch.")
        : letzte ? "Leider falsch – versucht es noch einmal." : "";
    }

    zeigeAntworten();
    if ((stand[st.id] || {}).geloest) zeigeWeiter(st);
    window.addEventListener("storage", () => { zeigeAntworten(); zeigePunkte(st); });
  }

  function zeigeWeiter(st) {
    if (!st.weiter) return;
    const box = document.getElementById("weiter");
    box.className = "karte weiter";
    box.innerHTML = `<h2>Weiter geht's</h2>${st.weiter}`;
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }
})();
