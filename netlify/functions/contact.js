const nodemailer = require("nodemailer");

function json(statusCode, payload) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  };
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Méthode non autorisée." });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Données du formulaire invalides." });
  }

  const name = clean(body.name);
  const email = clean(body.email);
  const subject = clean(body.subject);
  const message = clean(body.message);
  const website = clean(body.website);

  // Champ honeypot : ignorer les bots qui le remplissent.
  if (website) return json(200, { success: true, message: "Votre message a bien été envoyé." });

  if (!name || name.length > 100) {
    return json(400, { error: "Le nom est obligatoire (100 caractères maximum)." });
  }
  if (!validEmail(email)) {
    return json(400, { error: "Veuillez saisir une adresse e-mail valide." });
  }
  if (!subject || subject.length > 150 || /[\r\n]/.test(subject)) {
    return json(400, { error: "Le sujet est obligatoire (150 caractères maximum)." });
  }
  if (!message || message.length > 1000) {
    return json(400, { error: "Le message est obligatoire (1 000 caractères maximum)." });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_FROM) {
    console.error("Variables SMTP manquantes dans la configuration Netlify.");
    return json(503, { error: "Le service d’envoi n’est pas configuré." });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: MAIL_FROM,
      to: process.env.MAIL_TO || "joshmi.michel@outlook.fr",
      replyTo: { name, address: email },
      subject: `Formulaire de contact — ${subject}`,
      text: `Nom : ${name}\nE-mail : ${email}\nSujet : ${subject}\n\nMessage :\n${message}`,
    });
    return json(200, { success: true, message: "Votre message a bien été envoyé." });
  } catch (error) {
    console.error("Échec de l’envoi SMTP :", error.message);
    return json(500, { error: "L’e-mail n’a pas pu être envoyé. Réessayez plus tard." });
  }
};
