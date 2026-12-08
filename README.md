# Leak for Kiosk Satellite

A compact, read-only leak status card for **Kiosk Satellite 2026.12.3 or newer**. Pick your Home Assistant leak sensors directly in the native dashboard editor. No group, template helper, or WebView is required.

## Installation

Use this button or paste `https://github.com/dimatx/ks-leak-card` into **Settings > Plugin Manager > Add plugin**. Enable **Leak** on each kiosk that will render the card.

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=dimatx/ks-leak-card)

## Set up the card

1. In the native dashboard editor, choose **Add card → Leak**.
2. Under **Leak sensors**, select up to **16 individual binary sensors**. Tap a sensor row to give it a short name, such as `Kitchen`, without renaming it in Home Assistant.
3. Under **Size**, choose six columns for half a section. One row shows the icon and status; two rows add a title and give names more room to wrap.

## What the card shows

| Sensor readings | Card |
| --- | --- |
| Any selected sensor is `on` | **Kitchen leak** (example): red, with a gently pulsing icon ring. A leak takes priority over unavailable sensors. |
| A selected sensor is unavailable, and none report a leak | **Laundry unavailable** (example): amber. |
| A selected sensor is unknown or missing, and none report a leak | **Laundry unknown** (example): amber. |
| Every selected sensor is `off` | **No leaks**: neutral background with a green icon. |

![Native Kiosk Satellite capture: No leaks, Laundry unknown, and Kitchen leak](docs/leak-native-states-2x.png)

When several sensors need attention, the card shows the first matching sensor in list order. Tap a red or amber sensor alert to open that sensor's details. Tapping **No leaks** does nothing. An empty or oversized list never shows an all-clear.

The card uses the kiosk's existing Home Assistant connection and sends no sensor data to third parties. It does not control a water valve or replace Home Assistant leak notifications.

## Building and releasing

For a local developer ZIP, run `python tools/build.py <path-to-ks-leak-card>` from a checkout of the [Kiosk Satellite plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugins). For repository installs, publish a stable GitHub release tagged `vX.Y.Z`. The **Release** workflow builds the tagged source and attaches the manifest, ZIP, and SHA-256 checksum. Do not upload the assets by hand.

Once the workflow succeeds, run the SDK's [Community Plugins check](https://github.com/jxlarrea/kiosk-satellite-plugins#submit-your-plugin) against the public repository before submitting it to the directory.

See the [changelog](CHANGELOG.md) for release history.
