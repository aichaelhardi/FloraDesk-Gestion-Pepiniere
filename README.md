# FloraDesk – Application de gestion de pépinière

## 1. Présentation du projet

**FloraDesk** est une application web de gestion d'inventaire destinée aux pépinières spécialisées dans les plantes ornementales, aromatiques et fruitières.

Ce projet a été réalisé dans le cadre de la formation **YouCode – Safi**. Il répond à un besoin concret : faciliter la gestion quotidienne d'une pépinière en remplaçant le suivi manuel des plantes et des stocks sur papier par une application web simple, pratique et responsive.

FloraDesk permet de centraliser les informations des plantes, de suivre les quantités disponibles, de détecter les stocks critiques et de consulter les conditions météorologiques selon la ville sélectionnée.

## 2. Présentation du brief et objectifs

Le brief consiste à développer une application web de gestion de stock pour une pépinière proposant différentes catégories de plantes.

L'application doit permettre de :

- Afficher les plantes à partir d'un fichier de données JSON.
- Ajouter, modifier et supprimer des plantes.
- Suivre les quantités disponibles et détecter les stocks critiques.
- Afficher des indicateurs statistiques sur l'inventaire.
- Rechercher, filtrer et trier les plantes.
- Consulter les informations météorologiques d'une ville sélectionnée.
- Proposer une interface claire, intuitive et adaptée aux différents écrans.

## 3. Fonctionnalités principales

### 3.1. Tableau de bord

Le tableau de bord présente une vue globale de l'activité de la pépinière à travers quatre indicateurs :

- **Total des références :** nombre de plantes différentes enregistrées.
- **Quantité totale :** nombre total d'unités disponibles en stock.
- **Valeur financière :** valeur totale du stock calculée en dirhams (DH).
- **Stock faible :** nombre de plantes dont la quantité atteint ou passe sous leur seuil d'alerte.

Les calculs sont réalisés dynamiquement à partir des données des plantes grâce aux méthodes JavaScript `length`, `reduce()` et `filter()`.

### 3.2. Gestion de l'inventaire (CRUD)

L'application permet de gérer les informations des plantes à travers les quatre opérations CRUD :

- **Create (Ajouter) :** un formulaire permet d'enregistrer une nouvelle plante.
- **Read (Afficher) :** les plantes sont chargées depuis le fichier `plants.json` et affichées sous forme de cartes.
- **Update (Modifier) :** un formulaire prérempli permet de modifier les informations d'une plante sélectionnée.
- **Delete (Supprimer) :** l'utilisateur peut supprimer une plante après confirmation.

Chaque plante possède plusieurs informations : nom, nom scientifique, catégorie, quantité, prix, exposition, fréquence d'arrosage, seuil d'alerte et image.

### 3.3. Validation des formulaires

Des contrôles sont réalisés avant l'enregistrement des informations afin de limiter les erreurs de saisie.

La validation utilise notamment :

- Les expressions régulières (Regex) pour contrôler les noms.
- La vérification des champs obligatoires.
- Le contrôle des valeurs numériques, notamment le prix, la quantité et le seuil d'alerte.
- L'affichage de messages d'erreur à proximité des champs concernés.

### 3.4. Gestion des stocks critiques

FloraDesk permet d'identifier rapidement les plantes qui nécessitent un réapprovisionnement.

Pour chaque plante, une quantité minimale est définie à travers son seuil d'alerte.

Lorsqu'une quantité disponible est inférieure ou égale à ce seuil, la plante est considérée comme étant en stock critique.

Cette fonctionnalité facilite le suivi des stocks et permet d'anticiper les besoins de réapprovisionnement.

### 3.5. Recherche, filtrage et tri

Pour faciliter la consultation de l'inventaire, plusieurs outils sont disponibles :

- **Recherche :** rechercher une plante par son nom commun ou scientifique.
- **Filtrage :** afficher les plantes selon leur catégorie.
- **Tri par nom :** ordre alphabétique croissant (A-Z) ou décroissant (Z-A).
- **Tri par prix :** prix croissant ou décroissant.
- **Tri par quantité :** stock croissant ou décroissant.

Ces fonctionnalités utilisent les méthodes JavaScript `filter()` et `sort()`.

### 3.6. Module météo

FloraDesk intègre un module météo permettant de consulter les conditions météorologiques selon la ville sélectionnée par l'utilisateur.

Cette fonctionnalité a été réalisée avec l'API publique **Open-Meteo**, qui propose des données météorologiques au format JSON.

#### Fonctionnement du module météo

La récupération des données se déroule en deux étapes :

**Étape 1 : Recherche des coordonnées géographiques**

L'utilisateur sélectionne une ville dans une liste déroulante. Par défaut, la ville sélectionnée est Safi.

Le nom de la ville est envoyé à l'API Geocoding d'Open-Meteo.

Cette API permet de retrouver les informations géographiques de la ville, notamment :

- La latitude.
- La longitude.

Le paramètre `countryCode=MA` permet de limiter la recherche au Maroc.

**Étape 2 : Récupération des données météorologiques**

Une fois les coordonnées géographiques récupérées, l'application effectue un deuxième appel à l'API Forecast en utilisant la latitude et la longitude.

Les données météorologiques récupérées et affichées dans l'interface sont :

- La température actuelle en degrés Celsius (°C).
- La vitesse du vent en kilomètres par heure (km/h).
- Les précipitations en millimètres (mm).

Les informations reçues au format JSON sont traitées avec JavaScript puis affichées dynamiquement dans le module météo.

#### Gestion des événements et des erreurs

Le changement de ville déclenche automatiquement une nouvelle recherche météorologique.

Le module prévoit également :

- Un message de chargement pendant la récupération des données.
- Un message d'erreur lorsque la ville est introuvable.
- Une gestion des erreurs réseau avec `try...catch`.
- L'affichage d'un conseil d'entretien pour accompagner l'utilisateur dans le soin de ses plantes.

## 4. Technologies et outils utilisés

| Technologie / Outil | Utilisation |
|---|---|
| HTML5 | Structure des pages et des formulaires |
| Tailwind CSS | Mise en forme et design responsive |
| JavaScript Vanilla | Logique de l'application et manipulation du DOM |
| JSON | Stockage des données initiales des plantes |
| Fetch API | Récupération des données |
| Open-Meteo | Récupération des données météorologiques |
| Git | Gestion des versions du projet |
| GitHub | Hébergement du code source et publication du projet |
| Visual Studio Code | Environnement de développement |

## 5. Structure du projet

```text
FloraDesk/
│
├── index.html
├── plants.json
├── package.json
├── package-lock.json
├── README.md
│
└── src/
    ├── main.js
    ├── ui.js
    ├── api.js
    ├── validation.js
    ├── meteo.js
    ├── input.css
    └── output.css
```

### Rôle des principaux fichiers

- `index.html` : structure principale de l'application.
- `plants.json` : contient les données initiales des plantes.
- `main.js` : gère les interactions principales et les événements.
- `ui.js` : gère l'affichage dynamique des plantes et des éléments de l'interface.
- `api.js` : centralise les fonctions de récupération et de gestion des données.
- `validation.js` : contient les règles de validation des formulaires.
- `meteo.js` : gère la récupération et l'affichage des données météorologiques.
- `input.css` : contient le fichier CSS source utilisé par Tailwind.
- `output.css` : contient le CSS généré pour l'application.

## 6. Installation et lancement du projet

### Prérequis

Avant de commencer, il faut disposer de :

- Visual Studio Code.
- Node.js et npm.
- L'extension Live Server de Visual Studio Code.

### Étape 1 : Cloner le dépôt GitHub

```bash
git clone https://github.com/aichaelhardi/FloraDesk-Gestion-Pepiniere.git
```

### Étape 2 : Accéder au dossier du projet

```bash
cd FloraDesk-Gestion-Pepiniere
```

### Étape 3 : Installer les dépendances

```bash
npm install
```

Cette commande installe les dépendances déclarées dans le fichier `package.json`.

### Étape 4 : Ouvrir le projet

Ouvrir le dossier du projet dans Visual Studio Code.

### Étape 5 : Lancer l'application

Faire un clic droit sur le fichier `index.html`, puis sélectionner :

**Open with Live Server**

L'application s'ouvre dans le navigateur et peut être utilisée.

## 7. Liens utiles

- **Application en ligne :** https://aichaelhardi.github.io/FloraDesk-Gestion-Pepiniere/
- **Dépôt GitHub :** https://github.com/aichaelhardi/FloraDesk-Gestion-Pepiniere

### Documentation de l'API météo

- [Documentation Open-Meteo – Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Documentation Open-Meteo – Forecast API](https://open-meteo.com/en/docs)

## 8. Compétences développées

La réalisation de FloraDesk m'a permis de renforcer mes compétences en développement web, notamment :

- Structuration d'une application avec HTML5.
- Création d'interfaces responsive avec Tailwind CSS.
- Manipulation du DOM et gestion des événements en JavaScript.
- Manipulation des tableaux et des objets.
- Utilisation des méthodes `map()`, `filter()`, `reduce()` et `sort()`.
- Réalisation des opérations CRUD.
- Validation des formulaires avec les expressions régulières.
- Utilisation de `fetch()`, `async` et `await`.
- Consommation d'une API externe.
- Manipulation des données au format JSON.
- Gestion des erreurs et des états de chargement.
- Organisation du code en modules JavaScript.
- Utilisation de Git et GitHub.

## 9. Conclusion

FloraDesk est une application conçue pour simplifier la gestion quotidienne d'une pépinière. Elle regroupe les principales fonctionnalités nécessaires au suivi de l'inventaire dans une interface accessible et responsive.

Ce projet m'a permis de mettre en pratique les notions acquises en HTML, Tailwind CSS et JavaScript Vanilla, tout en découvrant l'intégration d'une API externe à travers le module météo.

---

**Projet réalisé dans le cadre de la formation YouCode – Safi.**