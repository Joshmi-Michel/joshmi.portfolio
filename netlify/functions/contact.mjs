import { handleContact } from '../../src/contact.js';

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Méthode non autorisée.' }, { status: 405, headers: { Allow: 'POST' } });
  }
  let payload;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ error: 'JSON invalide.' }, { status: 400 });
  }
  const { status, body } = await handleContact(payload);
  return Response.json(body, { status });
};

export const config = {
  path: '/api/contact',
  // 5 requêtes par minute et par visiteur
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
