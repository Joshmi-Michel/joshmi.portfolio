# Formulaire de contact — Parlons de votre projet

Formulaire responsive en français inspiré de la capture fournie, avec API REST Node.js et fonction serverless Netlify. Le projet ne nécessite pas de framework ni de base de données.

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

Après avoir ajouté ou modifié ces variables, relancez un déploiement. Le champ `reply_to` du courriel est l’adresse du visiteur, afin que vous puissiez lui répondre directement.

## Déployer sur Netlify

1. Décompressez l’archive et ouvrez un terminal à la racine du projet.
2. Connectez-vous au compte Netlify auquel vous souhaitez rattacher le site :

   ```bash
   npx netlify-cli@latest login
   ```

3. Créez ou liez le site Netlify :

   ```bash
   npx netlify-cli@latest init
   ```

   Suivez les choix proposés par la CLI. Le fichier `netlify.toml` configure `public/` comme dossier du site et `netlify/functions/` comme dossier des fonctions.

4. Déployez le site et l’API :

   ```bash
   npx netlify-cli@latest deploy --prod
   ```

5. Ajoutez les trois variables Resend dans les paramètres Netlify, puis redéployez.
6. Vérifiez la page du site et envoyez un message de test. Tant que les variables d’envoi ne sont pas renseignées ou que l’expéditeur Resend n’est pas vérifié, le formulaire retournera une erreur explicite.

La CLI Netlify télécharge ses outils à la première utilisation ; aucune dépendance applicative n’est requise par le projet.

## API

`POST /api/contact` attend un corps JSON de la forme :

```json
{
  "name": "Alex Martin",
  "email": "alex@example.com",
  "subject": "Création d’un site web",
  "message": "Parlons de mon projet."
}
```

Réponses principales : `200` après acceptation par Resend, `400` en cas de données invalides, `405` pour une méthode autre que POST, `413` pour un corps trop volumineux, `415` si le contenu n’est pas JSON, `502` en cas d’échec du fournisseur, et `503` lorsque la configuration e-mail manque. Un champ piège invisible filtre les soumissions automatisées évidentes ; pour une diffusion publique à fort trafic, ajoutez une protection anti-abus ou un service de limitation de débit.

## Contenu

- `public/index.html`, `public/styles.css`, `public/app.js` : formulaire et comportement navigateur.
- `src/contact.js` : validation et traitement REST partagés.
- `netlify/functions/contact.js` : adaptateur de fonction Netlify.
- `server.js` : serveur local sans dépendances.
- `netlify.toml` : publication statique et route `/api/contact`.
- `test/contact.test.js` : tests Node.js natifs.
