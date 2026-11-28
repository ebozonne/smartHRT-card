# SmartHRT Card

**Read this in other languages:** [Français](README.fr.md) | [English](README.md)

> [!IMPORTANT]
> **Nouveau : [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2) (intégration, bêta).** Elle fournit cette même carte, plus le lien réveil ⏰ (l'heure cible suit la prochaine alarme de votre téléphone), sans rien déclarer dans les ressources Lovelace. Pour basculer : installez SmartHRT Card 2 depuis HACS comme **Intégration**, ajoutez l'intégration, puis supprimez ce plugin de tableau de bord. Vos tableaux de bord continuent de fonctionner sans changement. Le bouton ⓘ de la carte rappelle ces étapes.
>
> [![Ouvrir votre instance Home Assistant et ouvrir un dépôt dans HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card2&category=integration)

🙏 Remerciements @CorentinBarban: auteur du [fork de SmartHRT](https://github.com/CorentinBarban/SmartHRT) pour lequel cette carte est conçue

Une carte Lovelace personnalisée (Custom Card) pour Home Assistant, conçue spécifiquement pour piloter et monitorer la relance du chauffage

🛠️ Prérequis: installer [SmartHRT](https://github.com/CorentinBarban/SmartHRT)

## 📸 Captures d'écran

![Interface principale et mode expert (analyse RCth)](images/smarthrt-card-lovelace.png)



## ✨ Fonctionnalités



* **Contrôle intuitif** : Interface tactile sous forme d'arc pour régler la température de consigne.

* **Verrouillage de sécurité** : Évite les mauvaises manipulations sur l'écran tactile.

* **Affichage des statuts** : Visualisation claire de l'état (chauffe, relance, lag, etc.) et du temps avant la prochaine relance.

* **Mode Expert intégré** : Génération native d'un graphique (scatter plot) pour analyser l'historique RCth et la vitesse du vent, directement sur la carte.

* **Mode sombre/clair** : Adaptation automatique au thème de votre tableau de bord Home Assistant.

![Fonctionnalités](images/explanations_fr.png)

🎬 **Prise en main rapide** : vidéo sous-titrée dans le dépôt [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2/blob/main/README.fr.md#-prise-en-main-rapide).



## 📥 Installation via HACS



Cette carte est conçue pour être installée facilement via [![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration).

**En un clic :**

[![Ouvrir votre instance Home Assistant et ouvrir un dépôt dans HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card&category=plugin)

**À la main :**



1\. Ouvrez HACS dans Home Assistant.

2\. Allez dans le menu en haut à droite (les trois petits points) et sélectionnez **Dépôts personnalisés** (*Custom repositories*).

3\. Ajoutez l'URL de ce dépôt : [https://github.com/ebozonne/smartHRT-card](https://github.com/ebozonne/smartHRT-card)

4\. Choisissez la catégorie **Lovelace** (ou Tableau de bord) et cliquez sur **Ajouter**.

5\. Cherchez "SmartHRT Card" dans HACS et cliquez sur **Télécharger**.

6\. Acceptez de recharger votre navigateur quand HACS vous le demande.

Si vous installez la carte **à la main** (copie dans `/config/www/`), placez aussi le dossier **`translations/`** à côté de `smarthrt-card.js` (même niveau que dans ce dépôt). Sans ce dossier, les clés d’entités par langue ne se chargeront pas.

### Changelog

**1.3.0 (bêta)** — Éditeur visuel ; entités retrouvées par l'appareil SmartHRT (indépendant de la langue de l'interface) ; graphique expert avec toutes les nuits d'apprentissage (RCth mesuré selon le vent moyen 4 h) et la vraie courbe de référence de l'intégration ; compte à rebours du prochain événement ; bouton ⓘ expliquant le passage à [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2), avec boutons « en un clic » My Home Assistant (bêta 2) ; rappel pour supprimer ce plugin une fois l'intégration installée (bêta 3) ; axes du graphique expert lisibles en thème clair (bêta 4).

**1.0.2** — Sélection automatique des suffixes d’entités selon la langue de l’interface Home Assistant (fichiers `translations/*.json`, fallback anglais). Les libellés d’état machine utilisent les traductions intégrées SmartHRT par langue.

## ⚙️ Configuration (YAML)


Une fois installée, vous pouvez ajouter la carte à votre tableau de bord en utilisant l'éditeur manuel (YAML). 

Exemple
```
grid_options:
  columns: 6
type: custom:smarthrt-card
prefix: sdb
name: 🛁 sdb
```

Voici les paramètres yaml disponibles (type: custom:smarthrt-card ) :

| param | ex | -- |
| -------- | -------- | -------- |
| device_id: | *(éditeur visuel)* | # l'instance SmartHRT (appareil) ; `device_id` ou `prefix` requis |
| prefix: | salon | # ancienne forme : le nom de l'instance SmartHRT (ex: salon, chambre) |
| name: | Mon Salon | # OPTIONNEL : le titre affiché sur la carte (défaut : nom de l'appareil) |
| history_days: | 10 | # OPTIONNEL : historique du graphique expert en jours (défaut : 10) |
| min_temp: | 13 | # OPTIONNEL : température minimale sur l'arc (défaut : 13) |
| max_temp: | 26 | # OPTIONNEL : température maximale sur l'arc (défaut : 26) |
