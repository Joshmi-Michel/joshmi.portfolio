# Architecture et direction visuelle

## Direction

Le projet reprend directement la référence visuelle de l’utilisateur : une interface de contact calme, compacte et lisible, sur fond bleu-vert sombre, avec panneau encadré et bouton jaune chaleureux.

- **Principes :** fidélité au formulaire fourni, contraste accessible, responsive sans surcharge, soumission avec retour d’état clair.
- **Palette :** bleu pétrole profond pour le fond et les champs ; blanc doux pour la lecture ; jaune chaud pour les astérisques et l’action principale.
- **Disposition :** carte unique de largeur limitée, en-tête puis champs en deux colonnes sur grand écran et une colonne sur téléphone.
- **Éléments distinctifs :** bordure bleu-gris discrète, champs sombres arrondis, bouton d’envoi jaune avec flèche.
- **Interactions :** mise au point visible, compteur en direct, validation native et état d’envoi/succès/erreur annoncé aux lecteurs d’écran.
- **Typographie :** pile système sans-serif, niveaux compacts et hiérarchie simple, comme le visuel fourni.

## Architecture technique

- `index.html`, `styles.css` et `app.js` forment l’interface statique, sans dépendance de compilation.
- `src/contact.js` contient la validation et le traitement partagés de l’API REST.
- `netlify/functions/contact.js` adapte ce traitement au contrat des fonctions Netlify.
- `netlify.toml` publie la racine statique et réécrit `/api/contact` vers la fonction.
- `server.js` sert l’interface et l’API partagée localement pour le développement et l’aperçu.
- Resend est appelé uniquement côté serveur avec les variables d’environnement Netlify ; aucun stockage de messages ni base de données n’est prévu.
