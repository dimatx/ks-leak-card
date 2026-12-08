# Leak card

A read-only card for Kiosk Satellite native dashboards (2026.12.3 or newer). It reads Home Assistant binary sensors directly; no group or template helper is required. The card does not control a water valve or replace leak notifications.

## Installation

Use this button or paste `https://github.com/dimatx/ks-leak-card` into **Settings > Plugin Manager > Add plugin**. Enable **Leak** on each kiosk that will render the card.

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=dimatx/ks-leak-card)

## Configuration

| Sensor readings | Card |
| --- | --- |
| Any selected sensor is `on` | Red: names the first sensor reporting a leak, even if another is offline |
| Every selected sensor is `off` | Neutral tile with a green icon: No leaks |
| A selected sensor is unknown, unavailable, or missing | Amber: names the first sensor that needs attention |

In the native dashboard editor, add **Leak**, then pick up to **16 individual leak sensors** under **Leak sensors**. Each tile monitors its own list. An empty or oversized list won't show an all-clear. Tap a red or amber sensor alert to open the details for the sensor it names. Tapping **No leaks** does nothing.

Tap a sensor row to set a short **Name**, such as `Kitchen`. The card shows **Kitchen leak** or **Check: Kitchen** without renaming the Home Assistant entity.

In **Size**, choose six columns for half of a section. One row shows just the icon and status; two rows also show the card title and leave more room for sensor names.

The card uses the kiosk's existing Home Assistant connection and sends no sensor data to third parties. If the kiosk loses its Home Assistant connection, values may be cached; heed the kiosk's connection warning.

## Building and releasing

For a local developer ZIP, run `python tools/build.py <path-to-ks-leak-card>` from a checkout of the [Kiosk Satellite plugin SDK](https://github.com/jxlarrea/kiosk-satellite-plugins). For repository installs, publish a stable GitHub release tagged `vX.Y.Z`. The **Release** workflow builds the tagged source and attaches the manifest, ZIP, and SHA-256 checksum. Do not upload the assets by hand.

Once the workflow succeeds, run the SDK's [Community Plugins check](https://github.com/jxlarrea/kiosk-satellite-plugins#submit-your-plugin) against the public repository before submitting it to the directory.
