# Liste des tâches pour la publication de Atchaibai

## 1. Configuration et Assets
- [ ] Vérifier et ajuster les icônes et splash screens pour qu'ils respectent les directives de l'App Store et Google Play (tailles, formats).
- [ ] Mettre à jour la version de l'application dans `app.json` pour la première publication (ex: 1.0.0).
- [ ] Configurer `eas.json` pour la soumission automatique si souhaité, ou documenter la soumission manuelle.

## 2. Fonctionnalités de l'application (Recommandations pour une meilleure expérience utilisateur et publication)
- [ ] **Authentification utilisateur** (optionnel mais recommandé pour la synchronisation des données).
- [ ] **Synchronisation cloud/Sauvegarde** des données (très recommandé pour éviter la perte de données).
- [ ] **Gestion des erreurs et journalisation** robuste.
- [ ] **Tests unitaires et d'intégration** pour assurer la qualité du code.
- [ ] **Accessibilité** (conformité WCAG, etc.).
- [ ] **Internationalisation (i18n)** si l'application vise un public non francophone.
- [ ] **Écran de paramètres** pour gérer les préférences de l'utilisateur, les catégories, etc.
- [ ] **Export/Import des données** (ex: CSV, JSON).

## 3. Documentation et Fichiers de Publication
- [ ] Créer un `README.md` complet pour le dépôt GitHub (description, installation, utilisation, contribution).
- [ ] Créer un `CHANGELOG.md` pour suivre les versions.
- [ ] Rédiger une **Politique de Confidentialité** (obligatoire pour les stores).
- [ ] Rédiger des **Conditions Générales d'Utilisation** (recommandé).
- [ ] Préparer les **métadonnées pour les stores** (titre, description courte/longue, mots-clés, captures d'écran, vidéo de prévisualisation).
- [ ] Vérifier et compléter le `LICENSE` si nécessaire.

## 4. Préparation au déploiement
- [ ] Générer un build de production avec EAS Build.
- [ ] Tester l'application sur des appareils réels (iOS et Android).
- [ ] Soumettre l'application aux stores (App Store Connect et Google Play Console).
