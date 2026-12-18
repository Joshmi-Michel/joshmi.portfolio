# Exigences du formulaire de contact

- Reproduire en responsive le formulaire de référence : fond bleu-vert sombre, panneau encadré, accents jaunes, intitulés et textes français.
- Présenter les champs obligatoires nom, adresse e-mail, sujet et message ; limiter le message à 1 000 caractères et afficher un compteur.
- Valider les données dans le navigateur et à nouveau dans une API REST Node.js.
- Exposer l’API sous `POST /api/contact` et la déployer comme fonction Netlify.
- Envoyer les demandes validées à une adresse configurable, en utilisant Resend côté serveur ; ne jamais exposer de clé API dans le navigateur.
- Fournir une confirmation après remise réussie par le fournisseur, ainsi que des messages explicites en cas d’échec ou de configuration manquante.
- Inclure le code source et des instructions reproductibles pour lancer, tester et déployer le projet.

## Configuration requise pour l’envoi réel

Le destinataire, l’expéditeur vérifié et la clé API Resend ne sont pas fournis. Ils doivent être ajoutés aux variables d’environnement Netlify (`CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `RESEND_API_KEY`) avant que les messages puissent être transmis. Sans ces valeurs, l’interface reste utilisable mais l’API renvoie une erreur de configuration et ne prétend pas qu’un message a été envoyé.
