![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)
# SmartHRT Card

**Read this in other languages:** [Français](README.fr.md) | [English](README.md)

> [!IMPORTANT]
> **New: [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2) (integration, beta).** It provides this same card plus the ⏰ alarm link (the target hour follows your phone's next alarm), with nothing to declare in the Lovelace resources. To switch: install SmartHRT Card 2 from HACS as an **Integration**, add the integration, then remove this dashboard plugin. Your dashboards keep working unchanged. The ⓘ button on the card shows these steps.
>
> [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card2&category=integration)

---

🙏 **Acknowledgments to [@CorentinBarban](https://github.com/CorentinBarban)**: author of the [SmartHRT fork](https://github.com/CorentinBarban/SmartHRT) for which this card is designed.

A custom Lovelace card for Home Assistant, specifically designed to control and monitor heating recovery (boost) cycles.

🛠️ **Prerequisite**: Install [SmartHRT](https://github.com/CorentinBarban/SmartHRT) first.

## 📸 Screenshots

![Main interface and expert mode (RCth analysis)](images/smarthrt-card-lovelace.png)

## ✨ Features

* **Intuitive Control**: Touch-friendly arc interface to adjust the target temperature setpoint.
* **Safety Lock**: Prevents accidental changes on the touchscreen.
* **Status Display**: Clear visualization of current state (heating, recovery, lag, etc.) and time remaining until the next recovery cycle.
* **Integrated Expert Mode**: Scatter plot of the RCth measured each night vs. the 4 h average wind, with the current model curve.
* **Visual editor**: pick the SmartHRT instance from a list, no YAML needed.
* **Next event**: time until the heating stop during the day, until the recovery start at night.
* **Dark/Light Mode**: Automatically adapts to your Home Assistant dashboard theme.

![Features](images/explanations.png)

🎬 **Quick start**: subtitled video in the [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2#-quick-start) repository.

## 📥 Installation via HACS

This card is designed to be easily installed via [![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration).

**One click:**

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card&category=plugin)

**Manually:**

1. Open **HACS** in Home Assistant.
2. Go to the top-right menu (three dots) and select **Custom repositories**.
3. Add the URL of this repository: `https://github.com/ebozonne/smartHRT-card`
4. Choose the category **Lovelace** (or Dashboard) and click **Add**.
5. Search for "SmartHRT Card" in HACS and click **Download**.
6. Refresh your browser when prompted by HACS.

> [!IMPORTANT]
> If you install the card **manually** (copying to `/config/www/`), make sure to place the **`translations/`** folder next to `smarthrt-card.js`. Without this folder, entity keys for different languages will not load.

## ⚙️ Configuration (YAML)

Once installed, you can add the card to your dashboard using the manual (YAML) editor.

**Example:**
```yaml
grid_options:
  columns: 6
type: custom:smarthrt-card
prefix: bathroom
name: 🛁 Bathroom
```

### Available YAML Parameters:

| Parameter | Example | Description |
| -------- | -------- | -------- |
| `device_id:` | *(set by the visual editor)* | The SmartHRT instance (device). Either `device_id` or `prefix` is required |
| `prefix:` | `living_room` | Legacy alternative: the SmartHRT instance name (e.g., salon, bedroom) |
| `name:` | `My Living Room` | **OPTIONAL**: The title displayed on the card (Default: device name) |
| `min_temp:` | `13` | **OPTIONAL**: Minimum temperature on the arc (Default: 13) |
| `max_temp:` | `26` | **OPTIONAL**: Maximum temperature on the arc (Default: 26) |
| `history_days:` | `10` | **OPTIONAL**: Expert chart history in days (Default: 10) |

## Changelog

**1.3.0 (beta)**: visual editor; entities found by SmartHRT device (works whatever the UI language); expert chart shows every learning night (measured RCth vs. 4 h average wind) and the integration's real reference curve; next-event countdown; ⓘ button explaining the switch to [SmartHRT Card 2](https://github.com/ebozonne/smartHRT-card2), with one-click My Home Assistant buttons (beta 2); reminder to remove this plugin once the integration is installed (beta 3); expert chart axes readable with a light theme (beta 4).
