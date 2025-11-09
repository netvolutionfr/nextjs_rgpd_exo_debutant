import { createTransport } from "nodemailer";

/**
 * TODO Étudiants — étapes à compléter dans ce handler :
 *  1) Valider l'input minimal : email non vide (+ optionnel fullname)
 *  2) Exiger le consentement explicite (marketingConsent === true)
 *  3) Minimiser : ne PAS inclure phone / birthdate dans l'email
 *  4) Envoyer l'email (ou SIMULER si le SMTP n'est pas configuré)
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, fullname, phone, birthdate, marketingConsent } = req.body || {};

    // TODO 1 — Validation minimale (débutant)

    // TODO 2 — Consentement explicite

    // TODO 3 — Minimisation : construire un "safePayload" avec le strict nécessaire

    // TODO 4 — Envoi (ou simulation)

    return res.status(200).json({ message: "À vous de jouer (complétez les TODO 1→4)!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erreur serveur" });
  }
}

/** Utilitaire d'envoi (SMTP facultatif) */
async function sendEmail(safePayload) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TARGET_EMAIL } = process.env;

  // Sans configuration SMTP : simulation (console.log) et retour false
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.log("[SIMULATION EMAIL] →", JSON.stringify(safePayload, null, 2));
    return false;
  }

  const transporter = createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const info = await transporter.sendMail({
    from: `"RGPD Démo" <${SMTP_USER}>`,
    to: TARGET_EMAIL || SMTP_USER,
    subject: "Nouveau consentement newsletter (démo)",
    text: [
      `Email: ${safePayload.email}`,
      `Nom: ${safePayload.fullname || "-"}`,
      `Consentement horodaté: ${safePayload.consentAt}`,
    ].join("\n"),
  });

  console.log("Email envoyé →", info.messageId);
  return true;
}
