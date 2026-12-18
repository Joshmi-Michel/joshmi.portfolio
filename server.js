import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { handleContact } from './src/contact.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({ limit: '20kb' }));
app.use(express.static(fileURLToPath(new URL('./public', import.meta.url))));

app.post('/api/contact', async (req, res) => {
  const { status, body } = await handleContact(req.body);
  res.status(status).json(body);
});

app.all('/api/contact', (req, res) => {
  res.set('Allow', 'POST').status(405).json({ error: 'Méthode non autorisée.' });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: 'Requête invalide.' });
});

app.listen(PORT, () => console.log(`Serveur : http://localhost:${PORT}`));
