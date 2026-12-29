// Logique partagée par server.js (local) et la fonction Netlify (production)
import { Resend } from 'resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RULES = {
  name:    { label: 'Le nom',     min: 2,  max: 80 },
  email:   { label: "L'e-mail",   min: 5,  max: 254 },
  subject: { label: 'Le sujet',   min: 3,  max: 150 },
  message: { label: 'Le message', min: 10, max: 1000 },
};

export async function handleContact(body) {
    
  if (!body || typeof body !== 'object') {
    return { status: 400, body: { error: 'Requête invalide.' } };
  }
  // Champ piège anti-spam : un humain ne le remplit jamais
  if (body.website) return { status: 200, body: { success: true } };

  const data = {};
  const errors = {};
  for (const [key, { label, min, max }] of Object.entries(RULES)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    if (value.length < min || value.length > max) {
      errors[key] = `${label} doit contenir entre ${min} et ${max} caractères.`;
    }
    data[key] = value;
  }
  if (!errors.email && !EMAIL_RE.test(data.email)) {
    errors.email = 'Adresse e-mail invalide.';
  }
  if (Object.keys(errors).length) {
    return { status: 422, body: { error: 'Vérifiez les champs du formulaire.', errors } };
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('Variables d’environnement manquantes');
    return { status: 500, body: { error: 'Le service est mal configuré.' } };
  }
  console.log("===== DIAGNOSTIC CONTACT =====");
    console.log(
      "RESEND_API_KEY :",
      RESEND_API_KEY ? "OK" : "MANQUANTE"
    );
    console.log(
      "CONTACT_TO_EMAIL :",
      CONTACT_TO_EMAIL ? "OK" : "MANQUANTE"
    );
console.log(
  "CONTACT_FROM_EMAIL :",
  CONTACT_FROM_EMAIL ? "OK" : "MANQUANTE"
);
console.log("==============================");

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: data.email,
      subject: `[Portfolio Joshmi M.] ${data.subject.replace(/[\r\n]+/g, ' ')}`,
      text: `Nom : ${data.name}\nE-mail : ${data.email}\n\n${data.message}`,
    });
    if (error) throw error;
    return { status: 200, body: { success: true } };
  } catch (err) {
    console.error('Erreur Resend :', err);
    return { status: 502, body: { error: "L'envoi a échoué. Réessayez plus tard." } };
  }
}
