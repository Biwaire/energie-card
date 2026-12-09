# ⚡ Énergie Réacteur — carte Home Assistant pour batteries Isypower (Izypower) Titan et Zendure

[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Version](https://img.shields.io/github/v/release/Biwaire/energie-card)](https://github.com/Biwaire/energie-card/releases)

Un tableau de bord énergie complet, en **une seule carte** : production solaire, réseau, batteries **Isypower (ex-Izypower) Titan** ou **Zendure** (SolarFlow, Hyper…), voiture électrique, ballon d'eau chaude, prévisions Solcast, météo, historique, scénarios… et **Watt** 👷, l'assistant qui commente votre maison.

Deux vues au choix : **⚡ Énergie** (poste de supervision) et **⚛ Réacteur** (salle des machines animée).

Et trois **styles** : **Nouveau** (réacteur sombre et net, barre de navigation), **Classique** (salle des machines claire, version d'origine) ou **Tuyaux** (la nouvelle salle aux tuyaux bleus de tazzdel, avec détection de batteries toutes marques). Le choix se fait dans l'éditeur de la carte.

### Style Nouveau (par défaut)
![Vue Énergie — style Nouveau](images/energie.jpg)
![Vue Réacteur — style Nouveau](images/reacteur.jpg)

### Style Classique
![Vue Énergie — style Classique](images/classique-energie.jpg)
![Vue Réacteur — style Classique](images/classique-reacteur.jpg)

### Style Tuyaux (salle de tazzdel)
![Vue Réacteur — style Tuyaux](images/tuyaux-reacteur.jpg)
![Vue Énergie — style Tuyaux](images/tuyaux-energie.jpg)
![Mode cinéma — style Tuyaux](images/tuyaux-cinema.jpg)

Ce style garde le moteur de détection « toutes marques » de tazzdel (Zendure, Marstek, Victron, Tesla, Huawei, EcoFlow, Anker…) : le sens charge/décharge s'y calibre tout seul. Les batteries renseignées dans l'éditeur restent prioritaires.

- **Emplacements des batteries** : le numéro de la batterie dans l'éditeur = son emplacement dans la salle (1 à gauche … 4 à droite). Exemple : Batterie 1 et Batterie 4 remplies, 2 et 3 vides → une batterie de chaque côté du réacteur. Les tuyaux lumineux, la vue Énergie et la vue GROS suivent la même disposition. Sans réglage, 2 batteries se placent sur les emplacements 2 et 3.
- **Maison · commandes** : portail, garage, volets, chauffage et chauffe-eau selon « Éléments affichés ».
- **Plusieurs plages d'heures creuses** prises en compte partout (coûts, bandeau, conseils).
- Nouveautés de tazzdel : ouvriers et Watt qui réagissent, teinte jour/nuit, alerte rouge en cas de surcharge, et le **Cerveau de Watt** (bouton 🧠 : il apprend les habitudes de la maison heure par heure, score du jour, meilleur créneau, voix et sirène en option).
- Barre de boutons sous la salle : 🧠 Cerveau de Watt (historique 7 jours, prévision de la nuit, chasse au gaspillage, rapport du soir, notifications par catégorie avec « Ne pas déranger »), 🎬 Cinéma, ⚡ Zap, ❓ visite guidée, 🏆 trophées, 🎨 thèmes (Nuit rouge, Matrix, Tron, Or), 🎤 commande vocale ; voiture dans le hangar, mode tablette murale.

---

## Installation

### Home Assistant 2026.11 et plus récent : Marketplace (recommandé)

Depuis la version 2026.11, HACS est intégré à Home Assistant sous le nom **Marketplace**. Si vous aviez déjà installé la carte avec HACS, elle a été reprise automatiquement : rien à refaire.

1. **Paramètres › Marketplace** (la première fois, acceptez l'avertissement).
2. Bouton **Ajouter depuis un lien** (*Add from link*) et collez `https://github.com/Biwaire/energie-card`.
   Home Assistant demande d'associer un compte GitHub (un code à saisir sur github.com) : c'est obligatoire pour les dépôts ajoutés à la main, et en lecture seule.
3. Installez **Énergie Réacteur** : la ressource est ajoutée toute seule.
4. Rechargez la page du navigateur (Ctrl + F5 sur ordinateur).

Les mises à jour arrivent ensuite dans le Marketplace, comme pour les autres cartes.

### Avant 2026.11 : avec HACS

1. Ouvrez **HACS** dans Home Assistant.
2. Menu **⋮** (en haut à droite) › **Dépôts personnalisés**.
3. Collez `https://github.com/Biwaire/energie-card`, choisissez le type **Tableau de bord** (*Dashboard*), puis **Ajouter**.
4. Cherchez **Énergie Réacteur**, ouvrez-la, puis **Télécharger**.
5. Rechargez la page du navigateur (Ctrl + F5 sur ordinateur).

### Installation manuelle

1. Téléchargez `energie-card.js`, `energie-card-classic.js` **et** `energie-card-tuyaux.js` (dossier `dist`).
2. Copiez-les tous dans `/config/www/`. Seul `energie-card.js` s'ajoute comme ressource.
3. **Paramètres › Tableaux de bord › ⋮ › Ressources › Ajouter** : URL `/local/energie-card.js?v=1`, type **Module JavaScript**.
4. Rechargez la page. Après chaque mise à jour, passez à `?v=2`, `?v=3`…

## Ajouter la carte

1. Ouvrez un tableau de bord › **Modifier** › **Ajouter une carte**.
2. Cherchez **Énergie Réacteur** et ajoutez-la.

> 💡 Conseil : créez une vue dédiée en mode **Panneau** (une seule carte, pleine page). C'est là que la carte est la plus belle.

## Réglages : rien à écrire

La carte **trouve seule vos capteurs** : solaire, réseau, batteries Isypower/Izypower ou Zendure, borne de recharge, ballon, Solcast, météo, température de la maison.

Si un capteur est mal détecté, ouvrez la carte en modification : l'**éditeur visuel** permet de choisir le bon dans une liste. Les rubriques :

| Rubrique | Ce qu'on y règle |
|---|---|
| Style du tableau de bord | Nouveau (v2.7), Classique (v2) ou Tuyaux (salle de tazzdel) |
| Capteurs principaux | solaire, réseau, borne voiture, niveau et autonomie voiture, ballon ECS |
| Météo, température, prévisions | entité météo, température de la maison, Solcast aujourd'hui / demain |
| Batteries | jusqu'à 4 batteries : nom, niveau, puissance, température, **capacité (kWh)**, réglages mini / maxi ; marque affichée (automatique, Isypower, Izypower, Zendure ou sans marque) |
| Éléments affichés | voiture, ballon, chauffage, volets, portail, garage, rappels, Watt, **caméras**… |
| Tarifs et heures creuses | prix HP / HC, plages d'heures creuses |
| Tuile chauffe-eau | sondes haute / basse, grande chauffe, désinfection |
| Avancé | puissance crête, capacité voiture, assistant de conversation pour Watt, adaptation à la hauteur de l'écran, bouton plein écran, taille de la carte |

Un champ laissé vide = détection automatique.

<details>
<summary><b>Toutes les options YAML</b> (pour les utilisateurs avancés)</summary>

```yaml
type: custom:energie-card
mode_auto: input_boolean.mode_automatique_energie   # bouton ⏻ AUTO / MANUEL (YAML uniquement, 2ᵉ appui pour confirmer)
view_arrows: false        # ordinateur : garder le bouton Énergie/Réacteur au lieu des flèches sur le bord
style: classic            # classic = Classique (v2), tuyaux = salle de tazzdel ; absent = Nouveau (v2.7)
entities:                 # '' ou absent = détection automatique
  pv: sensor.puissance_solaire        # W
  grid: sensor.puissance_reseau       # W, positif = soutirage
  ev: sensor.borne_puissance          # W
  evSoc: sensor.voiture_batterie      # %
  evRange: sensor.voiture_autonomie   # km
  evLid: binary_sensor.trappe_charge
  ecs: sensor.ballon_puissance        # W
  ecsTotal: sensor.ballon_energie     # kWh
weather: weather.maison
house_temp: sensor.temperature_salon
solcast:
  today: sensor.solcast_aujourd_hui
  tomorrow: sensor.solcast_demain
batteries:                # 4 maximum
  - name: Titan
    level: sensor.titan_pile_average            # %
    power: sensor.titan_ac_input_and_output     # W
    label: TITAN                                # nom court sur la vue Énergie (sinon T1, T2…)
    # hide_power: true                         # masquer les watts (ex. extension LINK sans capteur de puissance)
    # ou, si la batterie a deux capteurs (Zendure : charge et décharge séparées) :
    # power_in: sensor.solarflow_output_pack_power   # W entrant (charge)
    # power_out: sensor.solarflow_pack_input_power  # W sortant (décharge)
    temperature: sensor.titan_battery_temperature
    min: number.titan_soc_mini                  # réglage du mini
    max: number.titan_soc_maxi                  # réglage du maxi
    invert: false                               # charge/décharge à l'envers
    capacity: 6.132                             # capacité en kWh (à additionner) : Titan seul 2,1 · Link 2,1 · nouveau Link 4,032 · Zendure AB1000 0,96 · AB2000 1,92
brand: isypower           # marque affichée : isypower, izypower, zendure, none (absent = automatique)
packs: [1, 1]             # packs par batterie
kwh_pack: 2.1             # capacité d'un pack (kWh), pour les batteries sans « capacity » (défaut : 2,1 = Titan seul)
invert_bat: false
auto_sign: true           # sens charge/décharge corrigé tout seul (false = désactivé)
modules:                  # valeurs par défaut ci-dessous
  voiture: true
  ballon: true
  chauffeeau: true
  chauffage: true
  scenarios: true
  volets: false
  portail: false
  garage: false
  rappels: false
  watt: true
  cameras: false          # bouton 📷 Caméras
cameras:                  # caméras à afficher (vide = toutes, 6 maximum)
  - camera.entree
  - camera.jardin
cameras_path: /dashboard-cameras/0   # ou : lien vers un autre tableau de bord
portail_entity: cover.mon_portail          # entité du portail (sinon reconnue par son nom « portail » / « gate »)
garage_entity: cover.ma_porte_de_garage    # entité de la porte de garage (sinon reconnue par son nom « garage »)
buttons:                  # boutons personnalisés (6 maximum)
  - name: TV
    entity: switch.shelly_tv
    icon: mdi:television
  - name: Canapé
    entity: switch.shelly_canape
    icon: mdi:sofa
    power: sensor.shelly_canape_power      # optionnel : consommation affichée quand c'est allumé
ecs_tile:
  haute: sensor.ballon_sonde_haute
  basse: sensor.ballon_sonde_basse
  grande: switch.ballon_grande_chauffe
  desinf: sensor.ballon_derniere_desinfection
tarif_hp: 0.176           # €/kWh
tarif_hc: 0.1361          # €/kWh
hc_plages:
  - ["22:00", "06:00"]
pv_max: 4000              # W crête
invert_grid: false
co2_kg_kwh: 0.052
ev_kwh: 60                # capacité utile voiture
ev_target: 80             # % visé
agent: conversation.google_generative_ai   # '' = assistant par défaut
fit_screen: true          # la carte tient dans la hauteur de l'écran (false = pleine largeur, défilement)
fullscreen_button: true   # bouton plein écran ⛶
swipe: true               # changer de vue en glissant le doigt (écran tactile)
fullscreen_landscape: true  # passer en paysage en plein écran (Android)
aspect_ratio: 16/9        # ou 56% (comme l'ancienne iframe)
height: calc(100vh - 56px)  # hauteur fixe (prioritaire)
```

Exemples complets :
- Isypower / Izypower Titan : [`examples/config-biwaire.yaml`](examples/config-biwaire.yaml)
- Zendure (SolarFlow, Hyper…) : [`examples/config-zendure.yaml`](examples/config-zendure.yaml)
</details>

## Changer de vue en glissant (téléphone, tablette)

Sur écran tactile, faites glisser le doigt horizontalement sur le tableau : **vers la gauche** pour la vue Réacteur, **vers la droite** pour revenir à la vue Énergie. Sur ces écrans, le bouton ⚡ Énergie / ⚛ Réacteur est remplacé par deux petits points ● ○ qui indiquent la vue en cours (un appui sur un point change aussi de vue). Sur ordinateur, le bouton reste affiché. Le geste peut être désactivé dans l'éditeur (rubrique Avancé) ou avec `swipe: false` : le bouton revient alors aussi sur mobile.

## Plein écran

Le bouton **⛶** (en bas à gauche) met la carte en plein écran ; un nouvel appui revient à l'affichage normal.
- **Android (navigateur) et ordinateur** : vrai plein écran, sans les barres, et passage en paysage quand c'est possible.
- **iPhone**, ou si l'application refuse le vrai plein écran : la carte couvre tout l'écran de l'application.

En vue Réacteur, un double-clic sur l'horloge met aussi en plein écran.

## Boutons déplaçables

Les boutons **⚡ Énergie / ⚛ Réacteur**, **🎨** et **⛶** se déplacent : appuyez dessus et faites-les glisser où vous voulez. Un simple appui garde leur action habituelle. La position est mémorisée sur chaque appareil, séparément pour le téléphone en portrait et pour les écrans larges.

## Watt 👷 et l'assistant IA

Watt répond tout seul aux questions courantes (autonomie, économies, « puis-je lancer un appareil ? »…).
Pour les questions libres, il utilise l'assistant de conversation de Home Assistant (**Paramètres › Assistants vocaux**). Avec Google Gemini ou OpenAI configuré, choisissez-le dans **Avancé › Assistant de conversation**.

## Vous utilisiez la version iframe (`energie.html`) ?

1. Installez la carte (voir plus haut).
2. Remplacez la carte `iframe` par `type: custom:energie-card`.
3. Reportez vos anciens réglages (capteurs, batteries, tarifs) dans l'éditeur visuel.

Vos réglages enregistrés dans le navigateur (thème, rappels, seuils, Watt) sont conservés.

## Questions fréquentes

- **Le stock en kWh est faux** : indiquez la **Capacité (kWh)** de chaque batterie dans la rubrique Batteries, en additionnant ses éléments : Isypower/Izypower Titan seul 2,1 · Link 2,1 · nouveau Link 4,032 ; Zendure AB1000 0,96 · AB2000 1,92. Exemple : Titan + nouveau Link = 6,132.

- **La carte n'apparaît pas / « Custom element doesn't exist »** : videz le cache du navigateur (Ctrl + F5). Dans l'application mobile : Paramètres › Compagnon › Débogage › Réinitialiser le cache du frontend.
- **Une batterie affiche « -- »** : vérifiez ses capteurs dans la rubrique Batteries. Le bouton **Statut** de la vue Réacteur liste les capteurs hors ligne.
- **L'échelle du compteur solaire revient à 4 kW** : indiquez la **Puissance crête des panneaux** (rubrique Avancé) : elle devient l'échelle par défaut sur tous vos appareils. Le bouton ⚙ du compteur change l'échelle sur l'appareil utilisé.
- **L'historique 7 / 30 jours est vide** : vos capteurs de puissance doivent avoir des statistiques long terme (`state_class: measurement`).
- **Charge et décharge sont inversées** : la carte corrige le sens toute seule après quelques minutes de charge ou de décharge (« Sens charge/décharge automatique », actif par défaut). Si besoin, cochez « Charge/décharge inversée » pour la batterie concernée : ce réglage est alors prioritaire.
- **Zendure : la puissance batterie est fausse** : beaucoup d'appareils Zendure donnent deux capteurs, un pour la charge (`output_pack_power`) et un pour la décharge (`pack_input_power`). Renseignez-les dans « Puissance entrée » et « Puissance sortie » de la batterie (la carte les détecte normalement toute seule).
- **Le processeur travaille beaucoup quand la carte est affichée** : c'est normal, ce sont les animations (réacteur, flux, halos lumineux), comme avec la version HTML d'origine. Les animations sont limitées à 60 images/s (même sur les écrans 120/144/180 Hz), et la carte se met en pause toute seule dès qu'elle n'est plus visible (autre onglet, autre page, fenêtre réduite) : le processeur retombe alors presque à zéro.

## Boutons personnalisés

Ajoutez jusqu'à **6 boutons** pour piloter ce que vous voulez depuis le tableau : prises connectées (Shelly…), lumières, volets, ventilateurs, scripts, scènes. Dans l'éditeur, rubrique **Boutons personnalisés** : choisissez l'entité, un nom et une icône.

- **Un capteur** (gaz, eau, température, compteur…) affiche **sa valeur avec son unité** (ex. « 1,25 m³ », « 350 L »), toujours visible ; un appui ouvre sa fenêtre détail. L'icône est choisie d'après le type de capteur (🔥 gaz, 💧 eau…) si vous n'en mettez pas.

- **Un appui** allume ou éteint (ouvre ou ferme un volet, lance un script ou une scène).
- **Un appui long** ouvre la fenêtre détail de Home Assistant (historique, réglages).
- Le bouton s'allume en **vert** quand l'appareil est en marche et affiche sa consommation si la prise la fournit (ou si vous indiquez un capteur de consommation).
- Les boutons se rangent dans le panneau **Maison · commandes**, à droite des tuiles (chauffage, chauffe-eau…). Avec 1 ou 2 boutons, chacun devient une vraie tuile (grande icône, nom, état ou consommation) ; à partir de 3, ils se rangent sur deux rangées. S'il n'y a pas la place pour tous, des flèches ‹ › permettent de les faire défiler (ou glissez du doigt). Style Tuyaux : dans le panneau **Batteries · entrée / sortie**.

## Caméras 📷

Activez **Caméras** dans « Éléments affichés ». Un bouton **📷 Caméras** apparaît dans la barre du bas (vue Réacteur) et en tête du menu ☰ (toutes les vues).

- **Caméras à afficher** : choisissez vos entités `camera.…` (vide = toutes les caméras, 6 maximum). Le bouton ouvre une vue avec leurs images en direct ; un appui sur une caméra ouvre sa fenêtre Home Assistant en grand.
- **Ou lien vers un tableau de bord** : indiquez un chemin (ex. `/dashboard-cameras/0`). Sans caméra choisie, le bouton y mène directement ; avec des caméras choisies, un bouton « ↗ Tableau caméras » apparaît dans la vue.

## Notifications téléphone 📲 (style Tuyaux)

Dans le 🧠 Cerveau de Watt, cochez **Notifications téléphone** et indiquez votre service (ex. `notify.mobile_app_monphone`), puis choisissez :

- **Les catégories** à recevoir : ⚡ Dépassement seuil, 🌡 Batterie maison (trop chaude), ☀️ Surplus solaire (batteries pleines), 🚗 Voiture, 🕵 Gaspillage.
- **🌙 Ne pas déranger** : aucune notification entre deux heures (22:00 à 07:30 par défaut). Avec **sauf alertes critiques** coché, une surcharge réseau ou une batterie trop chaude passe quand même.

La voiture n'envoie qu'**une seule** notification à la fin de chaque charge, et « batteries pleines » une seule fois tant qu'elles ne sont pas redescendues.

Les mêmes réglages existent en YAML. Ils sont alors partagés par tous vos appareils et prennent le pas sur le panneau :

```yaml
notifications:
  seuil: true          # dépassement du seuil réseau
  batterie: true       # batterie maison trop chaude
  surplus: true        # batteries pleines
  voiture: false       # fin de charge de la voiture
  gaspillage: true     # conso inexpliquée
  silence: "22:00-07:30"   # plusieurs plages possibles : "22:00-07:30, 13:00-14:00"
  silence_critique: true   # laisser passer surcharge et batterie chaude pendant le silence
```

## Sens charge/décharge automatique

Pour chaque batterie à un seul capteur de puissance, la carte compare le niveau % et la puissance : si le % monte alors que la puissance indique une décharge (ou l'inverse) plusieurs fois de suite, elle inverse le sens et s'en souvient. Il faut que la batterie charge ou décharge quelques minutes la première fois. Les cases « Charge/décharge inversée » et « Toutes les batteries inversées » restent prioritaires ; l'option se coupe dans la rubrique Batteries (`auto_sign: false`).

## Portail et porte de garage

Activez **Portail** et **Porte de garage** dans « Éléments affichés », puis choisissez leurs entités (`cover.…`) juste en dessous. Sans entité choisie, la carte reconnaît une entité dont le nom contient « portail », « gate » ou « garage ».

## Bouton ⏻ AUTO / MANUEL (option)

Un bouton flottant pour suspendre ou réactiver d'un geste vos automatisations énergie (2ᵉ appui pour confirmer, déplaçable comme les autres boutons). Il se règle uniquement en YAML :

```yaml
mode_auto: input_boolean.mode_automatique_energie
```

Le bouton ne fait que basculer cet interrupteur. Côté Home Assistant :

1. **Créer l'interrupteur** : Paramètres › Appareils et services › Entrées › Créer une entrée › **Interrupteur** (ex. « Mode automatique énergie »).
2. **Ajouter une condition** dans chaque automatisation à piloter :

```yaml
conditions:
  - condition: state
    entity_id: input_boolean.mode_automatique_energie
    state: "on"
```

En **MANUEL** (orange), ces automatisations ne se déclenchent plus ; en **AUTO** (vert), elles reprennent. Sans la ligne `mode_auto:`, le bouton n'apparaît pas.

## Crédits

> ℹ️ Projet communautaire **non officiel**, sans lien avec Izypower (Isypower) ni Zendure. Les marques citées appartiennent à leurs propriétaires respectifs.


- Tableau de bord d'origine : **[tazzdel](https://github.com/tazzdel)** — [ha-energie-dashboard-v2](https://github.com/tazzdel/ha-energie-dashboard-v2), conçu pour les batteries Zendure.
- Photo de fond de la vue Réacteur : **tazzdel**, diffusée avec son accord.
- Style **Tuyaux** (salle aux tuyaux bleus, détection toutes marques) : **tazzdel**, intégré à la carte avec son accord.
- Adaptation aux batteries **Izypower Titan** et version carte : **Biwaire**, avec l'accord écrit de l'auteur original.
- Compatibilité Zendure vérifiée par tazzdel sur son installation.
- Aucune affiliation avec Isypower (Izypower), Zendure ou Home Assistant.

## Licence

© 2026 **tazzdel** et **Biwaire** · [CC BY-NC-SA 4.0](LICENSE) (code, images et textes)

- ✅ **Utiliser, modifier et repartager** gratuitement.
- ✍️ **Citer tazzdel et Biwaire**, avec un lien vers ce dépôt, et **indiquer ce que vous avez modifié**.
- 🔁 Une version modifiée doit rester sous **la même licence** (CC BY-NC-SA 4.0).
- 🚫 **Pas de revente** ni d'usage commercial, sous aucune forme.
- Projet communautaire gratuit et sans but lucratif, fait sur notre temps libre.
- Aucune garantie : fourni tel quel, chacun l'utilise sous sa propre responsabilité.

## Assistance

Seule la **version officielle** de ce dépôt est suivie. Si vous avez modifié le code, vérifiez d'abord que le problème existe aussi avec la version officielle non modifiée avant de le signaler : les versions modifiées par d'autres ne sont pas prises en charge.

## Pour les contributeurs

Les tableaux de bord se modifient en HTML, comme avant :
- `src/energie.html` : style **Nouveau** → `dist/energie-card.js` (carte principale)
- `src/energie-classic.html` : style **Classique** → `dist/energie-card-classic.js` (chargé seulement si ce style est choisi)
- `src/energie-tuyaux.html` : style **Tuyaux** (tazzdel) → `dist/energie-card-tuyaux.js` (chargé seulement si ce style est choisi)

La carte est générée automatiquement :

```bash
npm run build
```

Committez `src/` **et** `dist/`. Ensuite, publiez une *release* GitHub (ex. `v1.0.1`) : le Marketplace (ou HACS) proposera la mise à jour à tout le monde. Pensez à augmenter `version` dans `package.json`.

---

*English: a single-card energy dashboard for Home Assistant (solar, grid, Izypower Titan batteries, EV, water heater, Solcast). Licensed under CC BY-NC-SA 4.0 (no resale). Install through Settings › Marketplace › Add from link (Home Assistant 2026.11+) or as a HACS custom "Dashboard" repository, add `type: custom:energie-card`, and set sensors in the visual editor (auto-detected by default). UI is in French.*
