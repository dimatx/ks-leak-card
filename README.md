# Leak card for Kiosk Satellite

<p align="center">
  <img src="docs/leak-readme-hero.png" width="800" alt="Leak card for Kiosk Satellite showing three native states: No leaks, Laundry unknown, and Kitchen leak.">
</p>

A read-only card for **Kiosk Satellite 2026.12.10 or newer**. See which Home Assistant leak sensor needs attention without opening another dashboard. No group, template helper, or WebView required.

## Install and set up

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=dimatx/ks-leak-card)

1. Install using the button above, or paste `https://github.com/dimatx/ks-leak-card` into **Settings → Plugin Manager → Add plugin**. Enable **Leak card** on each kiosk that will show the card.
2. In the native dashboard editor, choose **Add card → Leak**. Add up to **16** rows, each with a name, leak sensor, and optional percentage battery sensor.
3. Set the card's low battery threshold (20% by default) and adjust the card under **Size**.

**Upgrading from Leak (legacy):** Version 0.7.0 removes that card type; existing legacy cards will no longer work after upgrading. Before updating, add a new **Leak** card and enter each sensor and its optional battery together. Verify the new card before removing the old one. Existing paired **Leak** cards are unchanged.

Battery monitoring applies only to sensors with a battery selected. Duplicate leak sensors show a warning. This version requires KS 2026.12.10; update every kiosk that uses the card before updating the plugin.

## What the card shows

| Sensor readings | Card |
| --- | --- |
| Any selected sensor is `on` | **Kitchen leak** (example): red. A leak takes priority over unavailable sensors. |
| A selected sensor is unavailable, and none report a leak | **Laundry unavailable** (example): amber. |
| A selected sensor is unknown or missing, and none report a leak | **Laundry unknown** (example): amber. |
| A configured battery is at or below the threshold | **Laundry low battery** (example): amber. |
| A configured battery is unavailable, invalid, or outside 0–100% | **Laundry battery unknown** (example): amber. |
| Every selected sensor is `off` and every configured battery is above the threshold | **No leaks**: neutral background with a green icon. |

Leaks take priority over warnings. On Kiosk Satellite 2026.12.11 or newer, the summary shows as many affected names as fit, followed by a count such as **Kitchen leak, Laundry low battery +2**. On 2026.12.10, the full list is shown and may be truncated with an ellipsis. Tap the card to see all configured sensors, including dry ones, with wet sensors first, then warnings. Tap a row to open the sensor's details. An empty or oversized list never shows an all-clear.

The card uses the kiosk's existing Home Assistant connection and sends no sensor data to third parties. It does not control a water valve or replace Home Assistant leak notifications.

## Layout options

Set **Columns** to `6` for half a section or `12` for the full section. Use **1 row** for the icon and status, or **2 rows** to show the title and give longer names room to wrap.

On a half-width, one-row card, the compact status omits sensor names to stay readable; tap it for the full list and details.

<p align="center">
  <img src="docs/leak-readme-layouts.png" width="620" alt="Native Leak card layouts: half-width one-row card without a title; half-width two-row card with a title; full-width two-row card with a title and more room for the status.">
</p>

## Building and releasing

For a local developer ZIP, run `python tools/build.py <path-to-ks-leak-card>` from a checkout of the [Kiosk Satellite plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugins). Run `node --test tests/test_appearance.js` to check the summary wording and priority. For repository installs, publish a stable GitHub release tagged `vX.Y.Z`. The **Release** workflow builds the tagged source and attaches the manifest, ZIP, and SHA-256 checksum. Do not upload the assets by hand.

Once the workflow succeeds, run the SDK's [Community Plugins check](https://github.com/jxlarrea/kiosk-satellite-plugins#submit-your-plugin) against the public repository before submitting it to the directory.

See the [changelog](CHANGELOG.md) for release history. For help or bug reports, use [GitHub Issues](https://github.com/dimatx/ks-leak-card/issues).

## More Kiosk Satellite plugins

- [Navigation bar](https://github.com/dimatx/kiosk-satellite-navbar) — navigation for pages, menus and camera views.
- [Action bar](https://github.com/dimatx/kiosk-satellite-action-bar) — controls for lights, shades, locks and more.
- [Live notifications](https://github.com/dimatx/kiosk-satellite-live-notifications) — rotating entity updates on dashboards and screensavers.
- [Door card](https://github.com/dimatx/kiosk-satellite-door-card) — door and lock status at a glance.
