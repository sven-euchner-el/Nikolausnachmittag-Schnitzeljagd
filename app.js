// Logik der Schnitzeljagd. Inhalte stehen in stationen.js – hier muss
// normalerweise nichts geändert werden.

(function () {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const id = (params.get("s") || "").trim().toLowerCase();

  document.title = TITEL;

  if (!id) return zeigeStart();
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
      </div>`;
  }

  function zeigeUnbekannt() {
    app.innerHTML = `
      <h1>Hoppla</h1>
      <div class="karte">
        Diesen Code kennen wir nicht. Bitte scannt den QR-Code noch einmal.
      </div>`;
  }

  function zeigeStation(st) {
    app.innerHTML = `
      <div class="kopf">Station ${st.nr} von ${ANZAHL_STATIONEN}</div>
      <h1>${st.titel}</h1>
      <div class="karte raetsel"><h2>Wo geht es weiter?</h2>${st.text}</div>
      <div id="hinweise"></div>
      <div id="eingabe"></div>
      <div id="weiter"></div>`;

    baueHinweise(st);

    if (st.eingabe && st.eingabe.typ === "auswahl") baueAuswahl(st);
    else if (st.eingabe) baueEingabe(st);
    else zeigeWeiter(st);
  }

  function baueHinweise(st) {
    const liste = st.hinweise || [];
    if (!liste.length) return;

    const box = document.getElementById("hinweise");
    box.className = "karte";
    const ausgabe = document.createElement("div");
    const knopf = document.createElement("button");
    knopf.className = "sekundaer";
    box.append(knopf, ausgabe);

    let gezeigt = 0;
    const beschrifte = () => {
      knopf.textContent = liste.length === 1
        ? "Tipp anzeigen"
        : `Hinweis ${gezeigt + 1} von ${liste.length} anzeigen`;
    };
    beschrifte();

    knopf.addEventListener("click", () => {
      const p = document.createElement("p");
      p.className = "hinweis";
      p.innerHTML = liste[gezeigt];
      ausgabe.append(p);
      gezeigt++;
      if (gezeigt >= liste.length) knopf.remove();
      else beschrifte();
    });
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
      knopf.textContent = `${buchstabe}) ${text}`;
      knopf.addEventListener("click", async () => {
        const hash = await sha256(st.id + ":" + normalisiere(buchstabe));
        if (hash === st.eingabe.loesungHash) {
          meldung.className = "meldung ok";
          meldung.textContent = "Richtig!";
          knopf.classList.add("richtig");
          liste.querySelectorAll("button").forEach((b) => (b.disabled = true));
          zeigeWeiter(st);
        } else {
          meldung.className = "meldung err";
          meldung.textContent = "Leider falsch – versucht es noch einmal.";
          knopf.disabled = true;
        }
      });
      liste.append(knopf);
    });
  }

  function zeigeWeiter(st) {
    if (!st.weiter) return;
    const box = document.getElementById("weiter");
    box.className = "karte weiter";
    box.innerHTML = `<h2>Weiter geht's</h2>${st.weiter}`;
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }
})();
