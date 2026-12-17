# Changelog

## [0.7.3](https://github.com/dimatx/ks-leak-card/releases/tag/v0.7.3)

- README rewritten for clarity.

## [0.7.2](https://github.com/dimatx/ks-leak-card/releases/tag/v0.7.2)

- Redrawn plugin icon.

## [0.7.1](https://github.com/dimatx/ks-leak-card/releases/tag/v0.7.1)

- Docs and copy cleanup for consistency.

## [0.7.0](https://github.com/dimatx/ks-leak-card/releases/tag/v0.7.0)

- Remove **Leak (legacy)** from the card picker. This is a breaking change: replace existing legacy cards with the paired **Leak** card before updating.

## [0.6.1](https://github.com/dimatx/ks-leak-card/releases/tag/v0.6.1)

- Fit affected sensor names and a remaining count to the card on Kiosk Satellite 2026.12.11 and newer.
- Preserve a full-text fallback on 2026.12.10 and the existing compact and configuration-warning behavior.

## [0.6.0](https://github.com/dimatx/ks-leak-card/releases/tag/v0.6.0)

- Add a paired Leak card with a name, leak sensor, and optional battery in each row.
- Keep existing cards and their separate sensor and battery settings as Leak (legacy).
- Warn about duplicate leak sensors instead of showing an all-clear.

## [0.5.0](https://github.com/dimatx/ks-leak-card/releases/tag/v0.5.0)

- Add an all-sensor status popup and optional battery mappings with a per-card low-battery threshold.
- Use clear, non-blinking status icons and compact labels on half-width, one-row cards.
- Require Kiosk Satellite 2026.12.10 for native popup and list settings.

## [0.4.7](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.7)

- Match built-in dashboard typography in compact and two-row layouts. Leak now follows the dashboard's Text scale setting.

## [0.4.6](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.6)

- Use sentence case for the plugin name: **Leak card**. The dashboard picker still shows **Leak**.

## [0.4.5](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.5)

- Renamed the plugin to **Leak Card** in Plugin Manager and the plugin directory. The dashboard card is still **Leak**.
- Updated the README with native screenshots of the three states and layout options.

## [0.4.4](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.4)

- Amber sensor warnings now name the sensor and distinguish unavailable from unknown.
- Replaced the README preview with a high-resolution capture of the native card.

## [0.4.3](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.3)

- Added a preview and clearer installation, sizing, and sensor setup instructions.
- No change to card behavior or Kiosk Satellite requirements.

## [0.4.2](https://github.com/dimatx/ks-leak-card/releases/tag/v0.4.2)

- First public release. Select up to 16 Home Assistant leak sensors directly, with optional short names and no helper required.
- Added compact and two-row layouts, leak and unavailable-sensor alerts, and tap-to-details for alerts only.
