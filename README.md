# Leak card for Kiosk Satellite

<p align="center">
  <img src="docs/leak-readme-hero.png" width="800" alt="Leak card for Kiosk Satellite showing three native states: No leaks, Laundry unknown, and Kitchen leak.">
</p>

A read-only card for **Kiosk Satellite 2026.12.3 or newer**. See which Home Assistant leak sensor needs attention without opening another dashboard. No group, template helper, or WebView required.

## Install and set up

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=dimatx/ks-leak-card)

1. Install using the button above, or paste `https://github.com/dimatx/ks-leak-card` into **Settings → Plugin Manager → Add plugin**. Enable **Leak card** on each kiosk that will show the card.
2. In the native dashboard editor, choose **Add card → Leak** and select up to **16 individual binary sensors**. Tap any sensor row to give it a short display name, such as `Kitchen`.
3. Optional: Adjust the card under **Size**.

## What the card shows

| Sensor readings | Card |
| --- | --- |
| Any selected sensor is `on` | **Kitchen leak** (example): red, with a gently pulsing icon ring. A leak takes priority over unavailable sensors. |
| A selected sensor is unavailable, and none report a leak | **Laundry unavailable** (example): amber. |
| A selected sensor is unknown or missing, and none report a leak | **Laundry unknown** (example): amber. |
| Every selected sensor is `off` | **No leaks**: neutral background with a green icon. |

When several sensors need attention, the card shows the first matching sensor in list order. Tap a red or amber sensor alert to open that sensor's details. Tapping **No leaks** does nothing. An empty or oversized list never shows an all-clear.

The card uses the kiosk's existing Home Assistant connection and sends no sensor data to third parties. It does not control a water valve or replace Home Assistant leak notifications.

## Layout options

Set **Columns** to `6` for half a section or `12` for the full section. Use **1 row** for the icon and status, or **2 rows** to show the title and give longer names room to wrap.

<p align="center">
  <img src="docs/leak-readme-layouts.png" width="620" alt="Native Leak card layouts: half-width one-row card without a title; half-width two-row card with a title; full-width two-row card with a title and more room for the status.">
</p>

## Building and releasing

For a local developer ZIP, run `python tools/build.py <path-to-ks-leak-card>` from a checkout of the [Kiosk Satellite plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugins). For repository installs, publish a stable GitHub release tagged `vX.Y.Z`. The **Release** workflow builds the tagged source and attaches the manifest, ZIP, and SHA-256 checksum. Do not upload the assets by hand.

Once the workflow succeeds, run the SDK's [Community Plugins check](https://github.com/jxlarrea/kiosk-satellite-plugins#submit-your-plugin) against the public repository before submitting it to the directory.

See the [changelog](CHANGELOG.md) for release history. For help or bug reports, use [GitHub Issues](https://github.com/dimatx/ks-leak-card/issues).
