# Atchaibai - Votre Compagnon de Gestion des Dépenses

![Atchaibai Logo](./assets/logoapp_square.png)

Atchaibai est une application mobile intuitive conçue pour vous aider à suivre et gérer vos dépenses et revenus quotidiens. Que vous souhaitiez garder un œil sur votre budget, analyser vos habitudes de dépenses ou simplement enregistrer vos transactions, Atchaibai simplifie la gestion financière personnelle.

## Fonctionnalités

*   **Suivi Facile des Transactions** : Enregistrez rapidement vos dépenses et revenus avec des catégories personnalisables.
*   **Vue d'Ensemble Claire** : Visualisez votre solde actuel, vos revenus et dépenses en un coup d'œil sur le tableau de bord.
*   **Historique Détaillé** : Parcourez l'historique complet de vos transactions avec des options de filtrage.
*   **Statistiques Visuelles** : Obtenez des aperçus de vos dépenses par catégorie grâce à des graphiques simples.
*   **Gestion des Données** : Option pour effacer toutes les données de l'application si nécessaire.
*   **Thème Sombre** : Interface utilisateur agréable et optimisée pour une utilisation de jour comme de nuit.

## Technologies Utilisées

*   **React Native** : Framework pour la construction d'applications mobiles natives.
*   **Expo** : Plateforme pour le développement universel d'applications React Native.
*   **React Navigation** : Solution de navigation pour les applications React Native.
*   **AsyncStorage** : Stockage local des données pour une utilisation hors ligne.
*   **Lucide React Native** : Bibliothèque d'icônes.

## Installation et Démarrage (Développement)

Pour faire fonctionner Atchaibai en local, suivez ces étapes :

1.  **Cloner le dépôt** :
    ```bash
    git clone https://github.com/KINGAMAV/atchaibai2.git
    cd atchaibai2
    ```

2.  **Installer les dépendances** :
    ```bash
    npm install
    # ou
    yarn install
    ```

3.  **Démarrer l'application** :
    ```bash
    npx expo start
    ```

    Cela ouvrira la CLI d'Expo dans votre navigateur. Vous pourrez alors scanner le QR code avec l'application Expo Go sur votre téléphone, ou lancer l'application sur un émulateur/simulateur.

## Publication sur les Stores (App Store & Google Play)

Atchaibai est configuré pour être publié via [EAS Build](https://docs.expo.dev/build/introduction/).

1.  **Installer EAS CLI** (si ce n'est pas déjà fait) :
    ```bash
    npm install -g eas-cli
    ```

2.  **Se connecter à Expo** :
    ```bash
    eas login
    ```

3.  **Configurer le projet pour EAS** :
    ```bash
    eas build:configure
    ```

4.  **Lancer un build de production** :
    *   Pour Android :
        ```bash
        eas build -p android --profile production
        ```
    *   Pour iOS :
        ```bash
        eas build -p ios --profile production
        ```

    Suivez les instructions de la CLI. Une fois le build terminé, vous recevrez un lien pour télécharger le fichier `.apk` (Android) ou `.ipa` (iOS) ou pour le soumettre directement aux stores.

## Politique de Confidentialité et Conditions d'Utilisation

Avant de publier sur les stores, assurez-vous de consulter et de comprendre les documents suivants :

*   [Politique de Confidentialité](./PRIVACY_POLICY.md)
*   [Conditions d'Utilisation](./TERMS.md)

Ces documents sont essentiels pour la conformité avec les exigences des plateformes de distribution d'applications.

## Contribution

Les contributions sont les bienvenues ! Si vous souhaitez améliorer Atchaibai, n'hésitez pas à forker le dépôt et à soumettre une pull request.

## Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](./LICENSE) pour plus de détails.

## Contact

Pour toute question ou suggestion, veuillez contacter Patrick Amavi.
