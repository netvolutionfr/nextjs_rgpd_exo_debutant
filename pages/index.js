import { useState } from "react";

/**
 * ⚠️ Anti-exemples RGPD (volontaires, à corriger par les étudiants) :
 *  - Champ "phone" marqué required alors qu'inutile pour une newsletter
 *  - Champ "birthdate" demandé alors qu'inutile
 *  - Case "marketingConsent" PRÉ-COCHÉE (illégal en RGPD)
 *  - Pas de lien vers politique de confidentialité
 */
export default function Home() {
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    // Normaliser le booléen du consentement (présent => "on" | absent => undefined)
    const consent = !!form.marketingConsent.checked;

    setStatus("⏳ Envoi...");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, marketingConsent: consent }),
      });
      const json = await res.json();
      setStatus(res.ok ? `✅ ${json.message}` : `❌ ${json.error || "Erreur"}`);
    } catch (err) {
      setStatus("❌ Erreur réseau");
    }
  }

  return (
    <main style={{ maxWidth: 560, margin: "40px auto", fontFamily: "system-ui, sans-serif" }}>
      <h1>Inscription newsletter (démo)</h1>
      <p style={{ color: "#666" }}>But pédagogique : compléter la route API Node.js</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Adresse email (obligatoire)<br />
            <input name="email" type="email" required placeholder="nom@exemple.fr" />
          </label>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Nom complet (optionnel)<br />
            <input name="fullname" type="text" placeholder="Ada Lovelace" />
          </label>
        </div>

        {/* Anti‑exemples */}
        <div style={{ marginBottom: 12 }}>
          <label>Téléphone<br />
            <input name="phone" type="tel" required placeholder="06 01 02 03 04" />
          </label>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Date de naissance<br />
            <input name="birthdate" type="date" />
          </label>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>
            <input name="marketingConsent" type="checkbox" defaultChecked />
            J’accepte de recevoir la newsletter.
          </label>
        </div>

        <button type="submit">S’inscrire</button>
      </form>

      {status && <p style={{ marginTop: 16 }}>{status}</p>}

      <hr style={{ margin: "24px 0" }} />
      <p style={{ fontSize: 14, color: "#888" }}>
        Exercice : en API, exiger le consentement explicite, minimiser les données transmises.
      </p>
    </main>
  );
}
