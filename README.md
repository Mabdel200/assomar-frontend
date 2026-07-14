# ASSOMAR BUSINESS — Site web (React)

Site vitrine + boutique d'ASSOMAR BUSINESS, construit en React (Vite) pour préparer
la partie back-office (gestion de la boutique, des réalisations, etc.) connectée
à une API Laravel.

## Démarrer le projet

```bash
npm install
npm run dev       # démarre le serveur de développement (http://localhost:5173)
npm run build     # build de production dans /dist
npm run preview   # prévisualise le build de production
```

## Structure

```
src/
  api/            → clients Axios prêts à être branchés sur l'API Laravel
    client.js     → instance axios (base URL + token Bearer automatique)
    auth.js       → login/logout (POST /api/login)
    products.js   → récupération des produits boutique (GET /api/products)
    contact.js    → envoi du formulaire de contact (POST /api/contact)
  components/     → composants réutilisables (Navbar, Footer, cartes, etc.)
  data/           → données statiques utilisées tant que le backend n'est pas branché
                    (produits boutique, projets réalisations)
  pages/          → une page par route (Accueil, À Propos, Services, Réalisations,
                    Boutique, Contact, Connexion, 404)
  styles/         → global.css — le design system complet (variables de couleurs,
                    typographies, composants UI)
```

## Brancher le backend Laravel

1. Copier `.env.example` en `.env` et renseigner l'URL de l'API :
   ```
   VITE_API_URL=https://api.assomarbusiness.com/api
   ```
2. Le fichier `src/api/client.js` attache automatiquement le token
   d'authentification (stocké dans `localStorage` sous la clé `assomar_token`)
   à chaque requête — compatible avec Laravel Sanctum.
3. Pages déjà préparées pour consommer l'API réelle :
   - **Boutique** (`src/pages/Boutique.jsx`) appelle `fetchProducts()` — bascule
     automatiquement sur les données mockées de `src/data/products.js` si l'API
     n'est pas encore disponible.
   - **Contact** (`src/pages/Contact.jsx`) appelle `sendContactMessage()`.
   - **Connexion** (`src/pages/Login.jsx`) appelle `login()` — une fois le token
     reçu, redirigez vers le futur tableau de bord admin (`navigate('/admin')`,
     commenté dans le code).
4. Le bouton **"Se connecter"** dans le menu (`/connexion`) constitue le point
   d'entrée réservé aux admins. Il ne reste qu'à créer les routes/pages
   `/admin/*` (protégées par le token) quand le back-office sera prêt.

## Design system

Toutes les couleurs, polices et composants (cartes, boutons, accordéon, grilles
produits, bandeaux statistiques...) sont définis une fois dans
`src/styles/global.css` via des variables CSS (`--violet`, `--teal`, `--amber`,
`--rose`, `--blue`, `--green`, etc.), réutilisées dans toutes les pages pour
garder une identité visuelle cohérente.

## Déploiement

Le build (`npm run build`) génère un dossier `dist/` statique, déployable sur
n'importe quel hébergeur (Netlify, Vercel, Nginx...). Pensez à configurer les
rewrites pour le routing côté client (React Router) :

- **Nginx** : `try_files $uri /index.html;`
- **Netlify/Vercel** : gèrent cela automatiquement pour les projets Vite/SPA.
