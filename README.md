# Tazzdel Outdoor Card

La vue « Installation solaire extérieure » animée de **tazzdel**, en carte Lovelace pour Home Assistant : panneaux, batteries, voiture, météo, prévisions Solcast.

Création : **tazzdel** · intégration en carte : **Biwaire**. Projet communautaire non officiel.

![Vue de jour](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/jour.jpg)

![Vue de nuit](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/nuit.jpg)

![Carte Zendure (menu ☰)](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/zendure.jpg)

### En situation réelle (photos Zendure)

Captures d'une installation réelle : nuit avec brouillard, mode tableau de bord et vue robots Zendure.

![Nuit et brouillard](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/reel-nuit.jpg)

![Mode tableau de bord](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/reel-tableau.jpg)

![Vue robots Zendure](https://raw.githubusercontent.com/Biwaire/tazzdel-outdoor-card/main/images/reel-zendure.jpg)

## Installation

### Avec HACS (dépôt personnalisé)
1. HACS → ⋮ → **Dépôts personnalisés** → collez l'URL de ce dépôt, catégorie **Tableau de bord** (Lovelace).
2. Installez **Tazzdel Outdoor Card**, puis rechargez le navigateur.

### À la main
1. Copiez `dist/tazzdel-outdoor-card.js` dans `config/www/`.
2. Paramètres → Tableaux de bord → ⋮ → **Ressources** → ajoutez `/local/tazzdel-outdoor-card.js` (type *Module JavaScript*).
3. Rechargez le navigateur.

> Le fichier pèse environ 11 Mo, car il contient les photos ZENDURE, IZYPOWER et ISYPOWER : le premier chargement peut prendre quelques secondes, ensuite le navigateur le garde en cache.

## Utilisation

Ajoutez la carte **Installation solaire extérieure (tazzdel)** depuis le sélecteur de cartes. Tout est détecté automatiquement (solaire, réseau, batteries Zendure ou Izypower, météo, Solcast) ; l'éditeur visuel sert à corriger ou personnaliser. Chaque champ de l'éditeur affiche un exemple de nom d'entité.

```yaml
type: custom:tazzdel-outdoor-card
```

## Réglages

Tous sont disponibles dans l'éditeur visuel.

| Clé | Rubrique de l'éditeur | Description | Défaut |
|---|---|---|---|
| `photos` | Photos | `izypower`, `isypower` ou `zendure` = photos avec la marque peinte (et le logo Mercedes) · `neutre` = photos sans marque | `izypower` |
| `brand` | Marque et logos | Mode `neutre` : marque écrite sur la photo (vide = aucune) | — |
| `brand_sub` | Marque et logos | Mode `neutre` : sous-titre (vide = aucun) | — |
| `brand_logo` | Marque et logos | Mode `neutre` : image de logo à la place du texte (ex. `/local/logo.png`) | — |
| `brand_color` | Marque et logos | Mode `neutre` : couleur de la marque (`[r, g, b]` ou `"#ff9a3d"`) | blanc |
| `brand_sub_color` | Marque et logos | Mode `neutre` : couleur du sous-titre | `#3df0c4` |
| `entities.pv` / `grid` / `home` / `ev` | Capteurs | Puissances en W ou kW (réseau : positif = achat) | auto |
| `entities.pv_day` | Capteurs | Production solaire du jour en kWh, affichée sur la tuile « Production solaire » | auto |
| `entities.ev_soc` / `ev_lock` / `house_temp` | Capteurs | Voiture et température intérieure | auto |
| `weather` | Météo | Entité `weather.*` | auto |
| `solcast.today` / `tomorrow` | Prévisions Solcast | Capteurs en kWh | auto |
| `batteries` | Batteries | Jusqu'à 4 : `name`, `level`, `power` ou `power_in` / `power_out`, `temperature`, `min`, `max`, `invert` | auto |
| `water_heater` | Chauffe-eau (tuile en option) | `name`, `power`, `temperature`, `entities` : voir ci-dessous | — |
| `heating` | Chauffage / pompe à chaleur (tuile en option) | `name`, `entity`, `power`, `temperature`, `entities` : voir ci-dessous | — |
| `has_car` | Affichage et options | Afficher la voiture électrique | `true` |
| `fullscreen_button` | Affichage et options | Bouton plein écran en bas à droite | `true` |
| `ev_min` | Affichage et options | Puissance à partir de laquelle la voiture est « en charge » (tuile, animations) | `100` |
| `robot_heads` | Affichage et options | Vue robots : têtes qui bougent (`false` pour les figer) | `true` |
| `invert_grid` / `invert_bat` | Affichage et options | Inverser le sens réseau / toutes les batteries | `false` |

### Exemples de noms d'entités pour les batteries

| Champ | Exemples |
|---|---|
| `level` (niveau %) | `sensor.…_pile_average` · `sensor.…_electric_level` |
| `power` (un seul capteur) | `sensor.…_ac_input_and_output` |
| `power_in` / `power_out` | `sensor.…_output_pack_power` / `sensor.…_pack_input_power` |
| `temperature` | `sensor.…_battery_temperature` · `sensor.…_hyper_tmp` |
| `min` (réserve de décharge) | `number.…_soc_security_esp` · `number.…_min_soc` |
| `max` (charge maximale, utilisé par le calibrage) | `number.…_charge_soc_max` · `number.…_soc_set` |

### Exemple complet

```yaml
type: custom:tazzdel-outdoor-card
photos: neutre
brand: EcoFlow
brand_sub: ""
brand_color: [255, 154, 61]
fullscreen_button: false
entities:
  pv: sensor.production_solaire
  grid: sensor.linky_puissance
batteries:
  - name: Garage
    level: sensor.batterie_garage_soc
    power: sensor.batterie_garage_puissance
    max: number.batterie_garage_soc_set
```

## Tuile chauffe-eau (en option)

Une 7ᵉ tuile en haut à droite affiche la puissance du chauffe-eau (orange quand il chauffe) et sa température. Les tuiles existantes se resserrent automatiquement pour laisser la place. Touchez la tuile pour ouvrir un panneau avec d'autres entités (petite chauffe, grande chauffe, dernière désinfection…). Touchez une ligne pour ouvrir la fenêtre Home Assistant de l'entité.

La tuile apparaît dès qu'une puissance ou une température est renseignée (éditeur → **Chauffe-eau**).

```yaml
water_heater:
  name: Chauffe-eau            # facultatif
  power: sensor.cumulus_puissance
  temperature: sensor.cumulus_temperature   # ou water_heater.*
  entities:
    - switch.petite_chauffe
    - switch.grande_chauffe
    - entity: sensor.derniere_desinfection
      name: Dernière désinfection
```

## Tuile chauffage / pompe à chaleur (en option)

Une tuile de plus en haut à droite (à côté du chauffe-eau s'il est réglé) : température de la pièce, consigne et état (chauffe, refroidit, en attente, éteint). Touchez-la pour ouvrir le panneau de commande :

- **− / +** pour régler la consigne (au pas du thermostat) ;
- **Mode** : Arrêt, Chauffage, Clim, Auto… (selon ce que propose votre thermostat) ;
- **Préréglage** : Éco, Confort, Absent, Boost… (s'il en a) ;
- vos **autres entités** (température extérieure de la PAC, consommation, COP…) : touchez une ligne pour ouvrir sa fenêtre Home Assistant.

**Plusieurs thermostats** (salon, chambres, PAC…) : choisissez-les tous dans l'éditeur. La tuile affiche la température moyenne et combien de zones chauffent ; dans le panneau, une rangée **Zones** permet de choisir la zone à régler.

Avec une entité `climate.*`, tout se pilote depuis la carte. Avec un `switch.*` ou `input_boolean.*`, on peut seulement allumer et éteindre.

```yaml
heating:
  name: PAC                       # facultatif
  entity: climate.pompe_a_chaleur   # ou une liste : [climate.salon, climate.chambre]
  power: sensor.pac_puissance     # facultatif
  temperature: sensor.salon_temperature   # facultatif (sinon celle du thermostat)
  entities:
    - sensor.pac_temperature_exterieure
    - sensor.pac_energie_jour
```

## Batteries : charge et décharge

Partout dans la carte, le sens des batteries est écrit en toutes lettres : **Charge**, **Décharge** ou **Veille**. La charge est en **vert** (bulles qui montent), la décharge en **orange** (bulles qui descendent). Si une batterie affiche « Charge » alors qu'elle se vide, cochez **Charge/décharge inversée** pour cette batterie dans l'éditeur.

## Caméras

Menu ☰ → 📹 **Caméras de surveillance** ouvre les caméras de Home Assistant (`camera.*`) directement dans la carte. Touchez une caméra pour l'agrandir, **✕ Fermer** pour revenir à la scène.

## Calibrage intelligent des batteries

Menu ☰ → 🔧 **Calibrage intelligent**. Une seule batterie à la fois voit sa charge maximale passer à 100 %, puis remise à sa valeur d'origine.

- Lancé seulement entre 10 h et 15 h, par beau temps, avec au moins 800 W de production, sans achat au réseau ni voiture en charge.
- Arrêté après 20 min à 100 %, ou en cas d'achat au réseau, de mauvais temps, après 17 h ou au bout de 10 h.
- Par défaut tous les 30 jours par batterie, une batterie par jour au plus.
- Trois modes : **Désactivé**, **Test** (affiche ce qu'il ferait, sans rien envoyer) et **Actif**.
- Il faut pour chaque batterie un réglage de charge maximale `number.*` en % (champ `max`). La carte le cherche toute seule ; sinon, renseignez-le dans l'éditeur.
- Il ne fonctionne que tant que le tableau de bord reste ouvert (tablette murale par exemple).

## Crédits

> ℹ️ Projet communautaire **non officiel**, gratuit et **à but non lucratif**. Aucune affiliation avec Zendure, Izypower (Isypower), Mercedes-Benz ni Home Assistant : les marques et logos visibles sur les photos appartiennent à leurs propriétaires respectifs et ne sont montrés qu'à titre d'illustration.

- 🎨 Vue, animations et idées : **[tazzdel](https://github.com/tazzdel)**, tout le mérite lui revient !
- 🔧 Transformation en carte Home Assistant : **Biwaire**, avec l'accord de tazzdel.
- Licence MIT, au nom des deux auteurs. Aucune garantie : la carte est fournie telle quelle, chacun l'utilise sous sa propre responsabilité (notamment les commandes envoyées aux batteries et le calibrage).
- Aucune vente, aucune publicité, aucun don demandé.

## Développement

- `dist/tazzdel-outdoor-card.js` : le fichier à publier (une seule carte, sans dépendance).
- `src/tazzdel-outdoor-card.js` : la carte et son éditeur visuel.
- `src/brand.js` : le texte de marque du mode `neutre`.
- `src/extratiles.js` : les tuiles en option (chauffe-eau, chauffage / pompe à chaleur).
- `src/zenplate.js` : fond sans les têtes des robots (le décor ne se déforme plus quand ils bougent).
- `src/cams.js` : le panneau des caméras dans la carte (avec une croix pour revenir).
- `src/photos/<marque>/` : les photos d'origine de chaque marque (`bg.jpg` jour, `bgn.jpg` nuit, `bgn2.jpg` nuit nuageuse, `zen.jpg` vue robots). Pour ajouter une marque : un nouveau dossier de photos et une ligne dans `PHOTO_SETS`.
- `src/tazzdel/view.js` et `view.css` : la vue de tazzdel, extraite de son fichier `energy-dashboard` avec `node tools/extract.mjs fichier.html`, puis `python3 tools/debrand.py`.
- `tools/build.mjs` assemble le tout : `npm run build`.

Pour publier une version : changez `version` dans `package.json`, lancez `npm run build`, puis créez une release GitHub avec un tag du type `v1.8.4` (HACS s'en sert pour les mises à jour).
