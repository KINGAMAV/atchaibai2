# 📱 GUIDE COMPLET - Application Atchaibai
## Tout ce qu'il faut savoir pour construire, tester et publier l'app seul

---

## 🗂️ TABLE DES MATIÈRES

1. [Comprendre l'architecture du projet](#architecture)
2. [Prérequis et outils nécessaires](#prerequis)
3. [Structure des fichiers et rôle de chacun](#fichiers)
4. [Explication de chaque fichier de code](#code)
5. [Pourquoi Expo Go ne fonctionne pas et comment tester](#expo-go-problem)
6. [Tester avec un Development Build (solution correcte)](#dev-build)
7. [Publier sur Google Play Store](#google-play)
8. [Publier sur Apple App Store](#app-store)
9. [Commandes utiles de référence](#commandes)
10. [Erreurs fréquentes et solutions](#erreurs)

---

## 1. COMPRENDRE L'ARCHITECTURE DU PROJET {#architecture}

### Qu'est-ce que React Native et Expo ?

**React Native** est un framework créé par Facebook qui permet d'écrire du code JavaScript/React et de le transformer en une vraie application mobile native (iOS et Android). Tu écris du code une seule fois, et ça fonctionne sur les deux plateformes.

**Expo** est une couche au-dessus de React Native qui simplifie :
- La création du projet (pas besoin de configurer Xcode ou Android Studio)
- L'installation des dépendances natives
- La compilation (build) de l'application
- La publication sur les stores via EAS (Expo Application Services)

### Le flux de développement

```
Tu écris du code JavaScript (dans VS Code, par exemple)
        ↓
Le serveur Metro Bundler (npx expo start) compile ton code à la volée
        ↓
Ton téléphone charge et affiche l'application via le réseau Wi-Fi
```

---

## 2. PRÉREQUIS ET OUTILS NÉCESSAIRES {#prerequis}

### Outils à installer sur ton PC (Windows)

| Outil | Version | Installation | Rôle |
|-------|---------|-------------|------|
| **Node.js** | 20 LTS minimum | https://nodejs.org | Moteur JavaScript, nécessaire pour tout |
| **npm** | Inclus avec Node.js | Inclus | Gestionnaire de paquets |
| **Git** | Dernière version | https://git-scm.com | Gestion de versions (facultatif mais recommandé) |
| **VS Code** | Dernière version | https://code.visualstudio.com | Éditeur de code |

### Extensions VS Code recommandées
- **ES7+ React/Redux/React-Native snippets** (dsznajder)
- **Prettier - Code formatter**
- **React Native Tools** (Microsoft)

### Comptes en ligne nécessaires

| Compte | Prix | Lien | Rôle |
|--------|------|------|------|
| **Expo** | Gratuit | https://expo.dev/signup | Compiler et publier via EAS |
| **Google Play Console** | 25$ (unique) | https://play.google.com/console | Publier sur Android |
| **Apple Developer** | 99$/an | https://developer.apple.com | Publier sur iOS |

---

## 3. STRUCTURE DES FICHIERS ET RÔLE DE CHACUN {#fichiers}

```
atchaibai/                          ← Dossier racine du projet
│
├── App.js                          ← POINT D'ENTRÉE principal de l'application
├── index.js                        ← Fichier de démarrage (pointe vers App.js)
├── app.json                        ← Configuration Expo (nom, icône, identifiants stores)
├── package.json                    ← Liste de toutes les dépendances (librairies)
├── package-lock.json               ← Version exacte verrouillée de chaque dépendance
│
├── assets/                         ← Images et ressources visuelles
│   ├── logoapp.png                 ← Logo original (1408x768, format paysage)
│   ├── logoapp_square.png          ← Logo carré (1408x1408) - utilisé pour les icônes
│   ├── favicon.png                 ← Icône pour la version web
│   └── ...autres images générées par Expo
│
├── node_modules/                   ← Toutes les librairies installées (NE PAS MODIFIER)
│
└── src/                            ← Ton code source organisé
    ├── components/
    │   └── ExpenseCard.js          ← Composant réutilisable : carte de transaction
    ├── navigation/
    │   └── AppNavigator.js         ← Configuration de la navigation entre écrans
    ├── screens/
    │   ├── HomeScreen.js           ← Écran d'accueil (tableau de bord)
    │   ├── AddExpenseScreen.js     ← Écran d'ajout de transaction
    │   ├── HistoryScreen.js        ← Écran historique avec filtres
    │   └── StatsScreen.js          ← Écran statistiques par catégorie
    ├── storage/
    │   └── expenseStorage.js       ← Sauvegarde locale des données (AsyncStorage)
    └── utils/
        └── helpers.js              ← Fonctions utilitaires (formatage, couleurs, icônes)
```

---

## 4. EXPLICATION DE CHAQUE FICHIER DE CODE {#code}

### App.js — Le point d'entrée

**Rôle :** C'est le premier fichier exécuté quand l'app démarre. Il configure :
- Le `NavigationContainer` : le contexte global de navigation
- Le `SafeAreaProvider` : gère les zones sécurisées (encoche, barre de statut)
- Le thème sombre de l'application

```javascript
// Exemple simplifié de ce que fait App.js
<SafeAreaProvider>              // Gère les marges sécurisées du téléphone
  <NavigationContainer>        // Contexte de navigation global
    <AppNavigator />           // Lance nos écrans et onglets
  </NavigationContainer>
</SafeAreaProvider>
```

---

### src/utils/helpers.js — Fonctions utilitaires et thème

**Rôle :** Centralise toutes les couleurs, les catégories, et les fonctions de formatage.

**Contenu important :**

```javascript
// THÈME : Les couleurs de l'application
export const THEME = {
  background: '#0F0F12',   // Fond principal (noir profond)
  card: '#181820',          // Fond des cartes
  primary: '#8B5CF6',       // Violet néon (couleur principale)
  expense: '#F43F5E',       // Rouge/Rose pour les dépenses
  income: '#10B981',        // Vert pour les revenus
  // ... etc
};

// CATÉGORIES : Définit chaque catégorie avec son icône, couleur, emoji
export const CATEGORIES = {
  food: { name: 'Alimentation', icon: Utensils, color: '#F43F5E', emoji: '🍔' },
  transport: { name: 'Transport', icon: Car, color: '#3B82F6', emoji: '🚗' },
  // ... etc
};

// Formate un nombre en FCFA : 12500 → "12 500 FCFA"
export const formatCurrency = (amount) => { ... };

// Formate une date ISO en français : "Aujourd'hui", "Hier", "3 juin"
export const formatDate = (dateString) => { ... };
```

---

### src/storage/expenseStorage.js — Persistance des données

**Rôle :** Lit et écrit les transactions dans la mémoire locale du téléphone grâce à `AsyncStorage`. Les données restent sauvegardées même si on ferme l'application.

**Fonctions disponibles :**

| Fonction | Description | Paramètres | Retour |
|----------|-------------|------------|--------|
| `getTransactions()` | Récupère toutes les transactions triées par date | Aucun | Tableau de transactions |
| `saveTransaction(transaction)` | Ajoute une nouvelle transaction | Objet transaction | Objet transaction avec ID |
| `deleteTransaction(id)` | Supprime une transaction par son ID | String ID | Tableau mis à jour |
| `updateTransaction(updated)` | Modifie une transaction existante | Objet transaction | Objet transaction |
| `clearAllTransactions()` | Efface toutes les données | Aucun | Boolean |

**Format d'une transaction :**
```javascript
{
  id: "1719847234567",          // ID unique (timestamp)
  title: "Courses Auchan",      // Description
  amount: 12500,                // Montant en FCFA (nombre)
  type: "expense",              // "expense" ou "income"
  category: "food",             // Clé de catégorie (voir CATEGORIES dans helpers.js)
  date: "2026-07-01T14:30:00Z", // Date ISO
  notes: "Avec la promo"        // Commentaire optionnel
}
```

---

### src/navigation/AppNavigator.js — Navigation

**Rôle :** Configure comment l'utilisateur se déplace entre les écrans.

**Architecture :**
```
Stack Navigator (racine)
├── MainTabs (Bottom Tab Navigator)
│   ├── Dashboard → HomeScreen
│   ├── History → HistoryScreen
│   └── Stats → StatsScreen
└── AddExpense (Modal) → AddExpenseScreen
```

La navigation par onglets en bas est gérée par `createBottomTabNavigator`.
L'écran d'ajout de transaction s'ouvre comme une modale (slide du bas) via `createNativeStackNavigator`.

---

### src/components/ExpenseCard.js — Carte de transaction

**Rôle :** Composant réutilisable affiché dans `HomeScreen` et `HistoryScreen` pour représenter une transaction.

**Props reçues :**
- `item` : L'objet transaction à afficher
- `onDelete` : Fonction appelée quand on appuie longtemps sur la carte

**Comportement :**
- Appui long → Affiche une alerte de confirmation de suppression
- Couleur du montant : **vert** pour les revenus, **rouge** pour les dépenses
- L'icône de catégorie est chargée dynamiquement depuis `helpers.js`

---

### src/screens/HomeScreen.js — Tableau de bord

**Rôle :** Premier écran de l'application. Affiche :
1. Une grande carte avec : Solde total, Total revenus, Total dépenses
2. Les 5 dernières transactions
3. Un bouton flottant violet `+` pour aller vers `AddExpenseScreen`

**Mécanisme important :**
```javascript
const isFocused = useIsFocused(); // Détecte si l'écran est visible

useEffect(() => {
  if (isFocused) {
    loadData(); // Recharge les données à chaque retour sur cet écran
  }
}, [isFocused]);
```
Ce mécanisme garantit que les données sont à jour après avoir ajouté une transaction.

---

### src/screens/AddExpenseScreen.js — Ajout de transaction

**Rôle :** Formulaire d'ajout de dépense ou de revenu.

**Étapes de l'interface :**
1. **Toggle Dépense / Revenu** : Change la couleur et les catégories disponibles
2. **Montant** : Grand input numérique centré
3. **Titre** : Description de la transaction
4. **Date** : Sélecteur rapide (Aujourd'hui / Hier / Avant-hier)
5. **Commentaire** : Optionnel
6. **Catégories** : Grille d'icônes cliquables

**Validation avant enregistrement :**
- Le montant doit être > 0
- Le titre ne doit pas être vide
- Une catégorie doit être sélectionnée

---

### src/screens/HistoryScreen.js — Historique

**Rôle :** Liste complète de toutes les transactions avec filtres.

**Filtres disponibles :**
1. Barre de recherche textuelle (titre ou catégorie)
2. Sélecteur de type : Tous / Dépenses / Revenus
3. Chips de catégories défilantes horizontalement

**Comportement des filtres :** Tous les filtres s'appliquent simultanément et en temps réel à chaque frappe.

---

### src/screens/StatsScreen.js — Statistiques

**Rôle :** Visualisation des dépenses par catégorie.

**Contenu :**
1. Carte principale : Total dépenses + nombre de transactions + nombre de catégories actives
2. Liste ordonnée des catégories (de la plus dépensée à la moins dépensée)
3. Pour chaque catégorie : icône, nom, nombre de transactions, montant total, pourcentage
4. Barre de progression colorée représentant visuellement le pourcentage

**Calcul des pourcentages :**
```
% catégorie = (montant catégorie / total toutes dépenses) × 100
```

---

## 5. POURQUOI EXPO GO NE FONCTIONNE PAS {#expo-go-problem}

### Explication claire du problème

L'erreur **"Project is incompatible with this version of Expo Go"** vient du fait que notre projet utilise des **modules natifs** (du code C++/Java/Swift compilé) :

| Librairie | Type | Problème |
|-----------|------|---------|
| `react-native-svg` | Module natif | Requis par `lucide-react-native` pour afficher les icônes |
| `react-native-screens` | Module natif | Requis par React Navigation |
| `react-native-safe-area-context` | Module natif | Requis par React Navigation |

**Expo Go ne peut pas charger des modules natifs personnalisés.** Expo Go est une application pré-compilée qui ne contient que les modules natifs officiels d'Expo. Dès qu'un projet utilise une librairie native tierce (comme `react-native-svg`), Expo Go refuse de l'exécuter.

### Ce qui se passe en réalité

```
Ton projet → utilise react-native-svg (module natif)
Expo Go sur ton téléphone → ne contient PAS react-native-svg dans sa compilation
Résultat → Erreur d'incompatibilité
```

### La solution : Development Build

Un **Development Build** est une version personnalisée d'Expo Go compilée spécialement pour TON projet, qui inclut tous tes modules natifs. C'est la solution officielle et recommandée par Expo depuis SDK 50+.

---

## 6. TESTER AVEC UN DEVELOPMENT BUILD {#dev-build}

### Étape 1 : Créer un compte Expo et se connecter

```bash
# Installer EAS CLI globalement
npm install -g eas-cli

# Se connecter à ton compte Expo
eas login
# → Saisir ton email et mot de passe expo.dev
```

### Étape 2 : Initialiser EAS dans le projet

```bash
# Dans le dossier du projet
eas build:configure
```

Ceci crée un fichier `eas.json` dans ton projet avec cette structure :
```json
{
  "cli": {
    "version": ">= 16.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  },
  "submit": {
    "production": {}
  }
}
```

### Étape 3 : Lancer le build de développement

#### Pour Android (APK installable directement) :
```bash
eas build --profile development --platform android
```

Ce processus :
1. Envoie ton projet sur les serveurs cloud d'Expo
2. Compile une APK Android en 5-15 minutes
3. Génère un lien de téléchargement

#### Pour iOS (nécessite un Mac ou un compte Apple Developer) :
```bash
eas build --profile development --platform ios
```

### Étape 4 : Installer l'APK sur ton Android

1. Télécharge l'APK depuis le lien fourni par EAS
2. Sur ton téléphone Android → Paramètres → Sécurité → Activer "Sources inconnues"
3. Installe l'APK
4. Lance l'application

### Étape 5 : Connecter au serveur de développement

```bash
# Lance le serveur Metro
npx expo start

# Appuie sur 'a' pour Android (si connecté via USB/réseau)
# Ou scanne le QR code depuis l'application installée (pas Expo Go !)
```

> ⚠️ **Important** : Tu scannes le QR code depuis TON application compilée (pas depuis Expo Go).

---

## 7. PUBLIER SUR GOOGLE PLAY STORE {#google-play}

### Prérequis
- Compte Google Play Console activé ($25 unique)
- Application compilée et testée

### Étape 1 : Build de production

```bash
eas build --profile production --platform android
```

Ceci génère un fichier `.aab` (Android App Bundle), le format requis par le Play Store.

### Étape 2 : Soumettre automatiquement via EAS

```bash
eas submit --platform android
```

EAS te guidera pour connecter ton compte Google Play.

### Étape 3 : Ou soumettre manuellement

1. Va sur https://play.google.com/console
2. Clique "Créer une application"
3. Remplis toutes les informations :
   - Nom de l'application : **Atchaibai**
   - Description courte (< 80 caractères)
   - Description longue (< 4000 caractères)
   - Captures d'écran (au moins 2 par type d'appareil)
   - Icône 512x512 px (PNG, fond non transparent)
   - Image de bannière 1024x500 px
4. Dans "Production" → "Créer une nouvelle version"
5. Importe le fichier `.aab`
6. Soumets pour révision (délai : 1-7 jours)

### Informations à préparer pour le Play Store

```
Nom de l'app : Atchaibai
Catégorie : Finance
Email de contact : [ton email]
Site web : [optionnel]
Politique de confidentialité : [URL - OBLIGATOIRE]
```

> ⚠️ **La politique de confidentialité est obligatoire.** Tu peux créer une page simple sur 
> https://app-privacy-policy-generator.nisrulz.com/ et l'héberger gratuitement sur GitHub Pages.

---

## 8. PUBLIER SUR APPLE APP STORE {#app-store}

### Prérequis
- Mac (ou service CI/CD d'EAS) pour compiler iOS
- Compte Apple Developer ($99/an)
- Application enregistrée sur App Store Connect

### Étape 1 : Enregistrer l'app sur App Store Connect

1. Va sur https://appstoreconnect.apple.com
2. "Mes apps" → "+" → "Nouvelle app"
3. Remplis :
   - Plateforme : iOS
   - Nom : **Atchaibai**
   - Langue principale : Français
   - Bundle ID : `com.patrickamavi.atchaibai` (doit correspondre à app.json)
   - SKU : `atchaibai-v1` (identifiant interne unique)

### Étape 2 : Build de production iOS

```bash
eas build --profile production --platform ios
```

EAS génère automatiquement les certificats et profils de provisioning.

### Étape 3 : Soumettre via EAS

```bash
eas submit --platform ios
```

### Étape 4 : Compléter les métadonnées sur App Store Connect

- Description de l'app (< 4000 caractères)
- Mots-clés (< 100 caractères, séparés par virgules)
- Captures d'écran pour iPhone 6.7" et 5.5"
- Icône 1024x1024 px (sans bord arrondi, PNG)
- Classification d'âge : 4+
- Politique de confidentialité : [URL obligatoire]

### Étapes de révision Apple

1. Soumets pour révision depuis App Store Connect
2. Apple examine l'app (délai : 1-3 jours en général)
3. En cas de refus, Apple explique pourquoi et tu peux corriger

---

## 9. COMMANDES UTILES DE RÉFÉRENCE {#commandes}

### Développement quotidien

```bash
# Démarrer le serveur de développement
npx expo start

# Démarrer avec cache vidé (si comportement bizarre)
npx expo start --clear

# Installer une nouvelle librairie compatible avec Expo SDK 57
npx expo install [nom-librairie]

# Installer ET corriger les versions incompatibles
npx expo install --fix

# Diagnostiquer les problèmes du projet
npx expo-doctor

# Voir les logs d'une session précédente
npx expo start --max-workers 4
```

### Gestion des dépendances

```bash
# Installer toutes les dépendances après avoir cloné le projet
npm install

# Vérifier si tout est à jour
npx expo-doctor --verbose
```

### EAS Build et Submit

```bash
# Se connecter à Expo
eas login

# Configurer EAS (à faire une fois)
eas build:configure

# Build Android développement (test)
eas build --profile development --platform android

# Build Android production (store)
eas build --profile production --platform android

# Build iOS production (store)
eas build --profile production --platform ios

# Soumettre Android au Play Store
eas submit --platform android

# Soumettre iOS à l'App Store
eas submit --platform ios

# Voir les builds en cours
eas build:list
```

---

## 10. ERREURS FRÉQUENTES ET SOLUTIONS {#erreurs}

### ❌ "Project is incompatible with this version of Expo Go"

**Cause :** Le projet utilise des modules natifs non inclus dans Expo Go standard.

**Solution :** Utilise un Development Build (voir Section 6).

---

### ❌ "Cannot find module 'X'"

**Cause :** Une dépendance n'est pas installée.

**Solution :**
```bash
npm install
# ou pour les modules Expo
npx expo install X
```

---

### ❌ "Metro bundler failed" ou erreurs de compilation

**Solution :**
```bash
# Vider le cache
npx expo start --clear

# Si ça persiste, supprimer les caches manuellement
Remove-Item -Recurse -Force node_modules/.cache
npx expo start --clear
```

---

### ❌ "Error validating fields in app.json: image should be square"

**Cause :** Le logo utilisé pour l'icône n'est pas carré.

**Solution :** Utilise `assets/logoapp_square.png` (le logo carré généré automatiquement).

```json
{
  "expo": {
    "icon": "./assets/logoapp_square.png"
  }
}
```

---

### ❌ Les données ne s'affichent pas après avoir ajouté une transaction

**Cause :** L'écran ne se rafraîchit pas.

**Solution :** Le hook `useIsFocused()` dans `HomeScreen.js` et `HistoryScreen.js` gère le rechargement automatique au retour sur l'écran. Vérifie que ce hook est bien utilisé.

---

### ❌ "PluginError: Failed to resolve plugin for module 'expo-splash-screen'"

**Cause :** `expo-splash-screen` est déclaré dans `app.json` mais pas installé.

**Solution :**
```bash
npx expo install expo-splash-screen
```

---

### ❌ EAS Build échoue

**Solutions à essayer dans l'ordre :**
1. Vérifier que toutes les dépendances sont correctes : `npx expo-doctor`
2. Corriger les incompatibilités : `npx expo install --fix`
3. Vérifier l'état du build en ligne sur https://expo.dev
4. Consulter les logs complets avec `eas build:list` puis `eas build:view [id]`

---

## 📞 RESSOURCES ET DOCUMENTATION

| Ressource | URL |
|-----------|-----|
| Documentation Expo SDK 57 | https://docs.expo.dev/versions/v57.0.0/ |
| React Navigation | https://reactnavigation.org/docs/getting-started |
| AsyncStorage | https://react-native-async-storage.github.io/async-storage/ |
| Lucide React Native | https://lucide.dev/guide/packages/lucide-react-native |
| EAS Build | https://docs.expo.dev/build/introduction/ |
| EAS Submit | https://docs.expo.dev/submit/introduction/ |
| Google Play Console | https://play.google.com/console |
| Apple App Store Connect | https://appstoreconnect.apple.com |
| Générateur Privacy Policy | https://app-privacy-policy-generator.nisrulz.com/ |

---

*Guide généré pour le projet Atchaibai - Expo SDK 57 - React Native 0.86*
