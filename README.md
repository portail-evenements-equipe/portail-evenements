# Portail des événements

Une application responsive en français pour découvrir des événements et s’y
inscrire. L’interface React récupère les événements auprès d’une API Azure
Functions v4.

## Structure du projet

- `src/` : interface React, composants et styles CSS.
- `src/events.js` : petit jeu de données conservé pour le test existant.
- `api/src/functions/` : fonctions HTTP pour les événements et les inscriptions.
- `api/src/data/events.js` : événements proposés et logique de filtrage.
- `api/src/validation.js` : validation pure des inscriptions.
- `public/staticwebapp.config.json` : configuration Azure Static Web Apps.

Les inscriptions sont validées puis confirmées par l’API, mais ne sont pas
enregistrées : le projet n’utilise ni base de données ni autre ressource Azure.
Les données d’événements sont également définies en mémoire dans le code.

## Lancement en local

Prérequis : Node.js 20 ou plus récent et Azure Functions Core Tools v4.

Dans un premier terminal, à la racine du projet :

```sh
npm install
npm run dev
```

Dans un second terminal, démarrez l’API :

```sh
cd api
npm install
```

Créez le fichier de configuration local à partir du modèle :

```powershell
Copy-Item local.settings.example.json local.settings.json
```

Sous macOS, Linux ou Git Bash, utilisez
`cp local.settings.example.json local.settings.json`. Puis démarrez l’API :

```sh
npm start
```

Vite transmet automatiquement les requêtes `/api` à Azure Functions sur
`http://localhost:7071`. L’interface est accessible à l’adresse indiquée par
Vite, habituellement `http://localhost:5173`.

L’API expose `GET /api/events` (filtres facultatifs `q` et `categorie`),
`GET /api/events/{id}` et `POST /api/registrations` avec un corps JSON contenant
`eventId`, `nom` et `email`.

## Vérifications

À la racine du projet :

```sh
npm test
npm run lint
npm run build
```

## Déploiement

Déployez le dépôt avec Azure Static Web Apps. Lors de la création de la
ressource, configurez **App location** sur `/`, **Api location** sur `api` et
**Output location** sur `dist`. Azure peut générer le workflow GitHub Actions
nécessaire. La configuration `public/staticwebapp.config.json` active le
fallback vers `index.html` et sélectionne le runtime API Node.js 20.

## Test de pr�visualisation Azure
Cette modification permet de v�rifier le d�ploiement automatique lors d'une Pull Request.
