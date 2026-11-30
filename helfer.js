// Gemeinsame Hilfsfunktionen für app.js und tools/hash.html.

// Eingaben vergleichbar machen: Leerzeichen, Groß-/Kleinschreibung egal.
function normalisiere(s) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

async function sha256(text) {
  const daten = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", daten);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
