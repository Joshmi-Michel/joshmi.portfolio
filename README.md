##API:  RESEND / DEEPL Translate

## Démarrer en local

Prérequis : Node.js 18 ou plus récent.

```bash
npm start
```

Ouvrez ensuite `http://localhost:3000`. Pour lancer les tests unitaires :

```bash
npm test
```

L’API locale est disponible sur `POST http://localhost:3000/api/contact`. Tant que les variables d’e-mail ne sont pas configurées, une soumission valide retourne intentionnellement `503` au lieu d’afficher un faux succès.

## Activer l’envoi réel des e-mails

L’envoi utilise l’API de [Resend](https://resend.com/) depuis la fonction Node.js. Il vous faut une clé API Resend, un domaine d’expédition vérifié chez Resend et l’adresse de réception souhaitée. Le destinataire et les identifiants ne sont pas inclus dans cette archive.

Dans les paramètres de votre site Netlify, ajoutez les trois variables d’environnement suivantes :

| Variable | Valeur |
| --- | --- |
| `RESEND_API_KEY` | La clé API Resend (secrète, ne pas publier) |
| `CONTACT_TO_EMAIL` | L’adresse qui recevra les demandes |
| `CONTACT_FROM_EMAIL` | Le nom et l’adresse d’expédition sur le domaine vérifié, par exemple `Formulaire <contact@votre-domaine.fr>` |

ue et route `/api/contact`.
- `test/contact.test.js` : tests Node.js natifs.
