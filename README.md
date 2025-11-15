# Pâte Graphique - Le Navigateur Ultra-Personnalisable

![Pâte Graphique Banner](https'://raw.githubusercontent.com/jules-dot-ai/pate-graphique/main/resources/banner.png') <!-- Placeholder for a future banner -->

Bienvenue dans le projet **Pâte Graphique** ! L'ambition de ce navigateur est de combiner les meilleures fonctionnalités des navigateurs modernes comme Opera GX, Vivaldi et Brave, tout en offrant un niveau de personnalisation jamais vu auparavant. Chaque aspect de votre expérience de navigation peut être modifié, du style visuel au comportement des fonctionnalités.

Ce projet est basé sur **Electron** et **React (avec Vite)**, un choix technologique qui garantit des performances élevées, un développement rapide et une flexibilité maximale pour la création de l'interface utilisateur.

## Table des matières

1.  [Fonctionnalités Clés](#fonctionnalités-clés)
2.  [Installation et Compilation](#installation-et-compilation)
    *   [Prérequis](#prérequis)
    *   [Commandes](#commandes)
3.  [Personnalisation Avancée](#personnalisation-avancée)
    *   [Créer un Thème](#créer-un-thème)
    *   [Créer un Mod](#créer-un-mod)
    *   [Le fichier `config.json`](#le-fichier-configjson)
4.  [Configurer le VPN / Proxy](#configurer-le-vpn--proxy)
5.  [Feuille de Route](#feuille-de-route)

---

## Fonctionnalités Clés

*   **Interface 100% Modulable** : Grâce à un système de thèmes et de mods, modifiez ou remplacez n'importe quelle partie de l'interface.
*   **Performances Optimisées** : Construit sur Chromium, avec une gestion fine des ressources CPU/RAM.
*   **Respect de la Vie Privée** : Bloqueur de pubs et de trackers intégré et configurable.
*   **Fonctionnalités Modernes** : Barre latérale, onglets verticaux, split-screen, lecteur vidéo pop-out, et bien plus.
*   **Compatibilité Totale** : Support des extensions du Chrome Web Store.

---

## Installation et Compilation

Pour commencer à utiliser ou à développer Pâte Graphique, suivez ces étapes simples.

### Prérequis

*   [Node.js](https'://nodejs.org/') (version 20.x ou supérieure)
*   [Git](https'://git-scm.com/')

### Commandes

1.  **Clonez le dépôt :**
    ```bash
    git clone https'://github.com/votre-nom/pate-graphique.git'
    cd pate-graphique
    ```

2.  **Installez les dépendances :**
    Cette commande va télécharger Electron et toutes les librairies nécessaires.
    ```bash
    npm install
    ```

3.  **Lancez l'environnement de développement :**
    L'application se lancera avec les outils de débogage ouverts.
    ```bash
    npm start
    ```

4.  **Compilez l'exécutable pour votre plateforme :**
    Le fichier final se trouvera dans le dossier `out/make`.

    *   **Pour Windows (x64) :**
        ```bash
        npm run make:win
        ```
        > Vous obtiendrez `Pâte Graphique.exe` dans `out/make/squirrel.windows/x64/`.

    *   **Pour macOS (Apple Silicon & Intel) :**
        ```bash
        npm run make:mac
        ```

    *   **Pour Linux (Debian/Ubuntu) :**
        ```bash
        npm run make:linux
        ```

---

## Personnalisation Avancée

La véritable force de Pâte Graphique réside dans sa capacité à être transformé par ses utilisateurs.

### Créer un Thème

Un thème est un simple fichier CSS qui surcharge les styles par défaut du navigateur.

1.  Créez un fichier `.css` (par exemple, `mon-theme.css`).
2.  Placez-le dans le dossier `/themes` à la racine du projet (créez-le s'il n'existe pas).
3.  Activez le thème via le menu des paramètres du navigateur (fonctionnalité à venir).

**Exemple de `mon-theme.css` :**
```css
/* mon-theme.css - Thème Rouge Vif */
:root {
  --primary-color: #FF0000;
  --secondary-color: #FF4500;
  --background-color: #121212;
  --text-color: #FFFFFF;
  --glass-bg: rgba(18, 18, 18, 0.7);
  --border-color: rgba(255, 0, 0, 0.5);
}
```

### Créer un Mod

Un "mod" est plus puissant qu'un thème. Il permet de remplacer des composants entiers de l'interface (comme la barre d'onglets ou la page de nouvel onglet) par vos propres fichiers HTML/CSS/JS.

La structure d'un mod est simple :
```
/mods/mon-mod-nouvel-onglet/
├── index.html
├── style.css
└── script.js
```
Le navigateur détectera automatiquement les mods présents dans le dossier `/mods` et vous permettra de les activer depuis les paramètres.

### Le fichier `config.json`

Un fichier `config.json` (situé à la racine) vous permettra de contrôler finement chaque aspect du navigateur sans toucher au code.

**Exemple de configuration (vision cible) :**
```json
{
  "features": {
    "ads_blocker": true,
    "vpn_enabled": false,
    "sidebar_visible": true,
    "gaming_mode_on": false
  },
  "ui": {
    "active_theme": "pate-graphique-default.css",
    "active_mods": [
      "mon-mod-nouvel-onglet"
    ],
    "custom_new_tab_url": "file:///path/to/my/page.html"
  }
}
```

---

## Configurer le VPN / Proxy

Pâte Graphique intègre un support pour les proxy SOCKS5, vous permettant de rediriger votre trafic via un serveur distant.

Pour ajouter vos propres serveurs :

1.  Ouvrez le fichier `servers.json` dans le dossier `/resources`.
2.  Ajoutez une nouvelle entrée en suivant ce format :

```json
[
  {
    "name": "Mon Serveur Privé",
    "location": "France",
    "address": "proxy.example.com",
    "port": 1080,
    "username": "user",
    "password": "password"
  }
]
```
3.  Le nouveau serveur apparaîtra instantanément dans la liste des serveurs VPN/Proxy du navigateur.

---

## Feuille de Route

Le projet ne fait que commencer ! Voici les prochaines étapes majeures :

*   [ ] Implémentation du système d'onglets complet.
*   [ ] Intégration du bloqueur de publicités.
*   [ ] Développement de la barre latérale personnalisable.
*   [ ] Création du menu des paramètres pour gérer les thèmes et mods.
*   [ ] Finalisation du packaging pour toutes les plateformes.

N'hésitez pas à contribuer, à signaler des bugs ou à proposer des idées !
