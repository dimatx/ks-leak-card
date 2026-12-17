# Leak card for Kiosk Satellite

<p align="center">
  <img src="docs/leak-readme-hero.png" width="800" alt="Leak card in three states: no leaks, unknown sensor, kitchen leak.">
</p>

**Know which leak sensor needs you, at a glance.**

Your dashboard shows the sensor that is wet, offline or low on battery, with no group or template helper to maintain. **Requires Kiosk Satellite 2026.12.10 or newer.**

## Highlights

- **Leaks come first.** A wet sensor turns the card red and outranks every warning.
- **Never a false all-clear.** An empty or oversized list never shows green.
- **Batteries covered too.** Add a battery sensor per row and get a low-battery warning at your threshold.
- **Details in one tap.** Tap the card for every sensor, wet first, then warnings; tap a row for sensor details.

## Install

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=dimatx/ks-leak-card)

Or paste `https://github.com/dimatx/ks-leak-card` into **Settings → Plugin Manager → Add plugin**. Enable **Leak card** on each kiosk that shows it.

## Set up

1. In the native dashboard editor, choose **Add card → Leak**.
2. Add up to **16** rows: name, leak sensor, and optional battery (percentage sensor).
3. Set **Low battery (%)** (default 20).
4. Adjust **Size** to fit your dashboard.

> **Upgrading from 0.6.x:** 0.7.0 removed **Leak (legacy)**. Re-create legacy cards as **Leak** cards before updating, then remove the old ones.

## What it shows

| Sensor readings | Card |
| --- | --- |
| A sensor is `on` | **Kitchen leak**: red. Leaks outrank warnings. |
| A sensor is unavailable | **Laundry unavailable**: amber |
| A sensor is unknown or missing | **Laundry unknown**: amber |
| A battery is at or below the threshold | **Laundry low battery**: amber |
| A battery is unavailable or outside 0–100% | **Laundry battery unknown**: amber |
| All sensors `off`, all batteries above threshold | **No leaks**: green icon |

On Kiosk Satellite 2026.12.11 or newer, the summary lists as many affected names as fit, then a count, such as **Kitchen leak, Laundry low battery +2**. On 2026.12.10 it shows the full list, truncated if needed. Duplicate leak sensors show a warning.

## Layout

| Setting | Options |
| --- | --- |
| Columns | `6` half section, `12` full section |
| Rows | **1** icon and status, **2** adds title and wraps long names |

Half-width, one-row cards omit sensor names; tap for the full list.

<p align="center">
  <img src="docs/leak-readme-layouts.png" width="620" alt="Leak card layouts: half-width one-row, half-width two-row, full-width two-row.">
</p>

## Privacy

Private by design: the card uses the kiosk's existing Home Assistant connection and sends no sensor data to third parties. It does not control a water valve or replace Home Assistant leak notifications.

## Development

- Build a local ZIP: `python tools/build.py <path-to-ks-leak-card>` from the [plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugins).
- Test: `node --test tests/test_appearance.js`
- Release: publish a GitHub release tagged `vX.Y.Z`; the **Release** workflow attaches the assets. Never upload them by hand.
- Before directory submission, run the SDK's [Community Plugins check](https://github.com/jxlarrea/kiosk-satellite-plugins#submit-your-plugin).
- See the [changelog](CHANGELOG.md). Report bugs in [Issues](https://github.com/dimatx/ks-leak-card/issues).

## More Kiosk Satellite plugins

- [Navigation bar](https://github.com/dimatx/kiosk-satellite-navbar) — navigation for pages, menus and camera views
- [Action bar](https://github.com/dimatx/kiosk-satellite-action-bar) — controls for lights, shades, locks and more
- [Live notifications](https://github.com/dimatx/kiosk-satellite-live-notifications) — rotating entity updates on dashboards and screensavers
- [Uptime card](https://github.com/dimatx/kiosk-satellite-uptime-card) — monitor status at a glance
- [Door card](https://github.com/dimatx/kiosk-satellite-door-card) — door and lock status at a glance
- [Vehicle card](https://github.com/dimatx/kiosk-satellite-vehicle-card) — battery, charging and controls for your car
- [Battery card](https://github.com/dimatx/kiosk-satellite-battery-card) — low and critical batteries at a glance

## License

MIT. See [LICENSE](LICENSE).
