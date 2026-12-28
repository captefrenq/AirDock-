# ✈️ AirDock

Your flight sim companion: SimBrief flight plan, weather, charts, live traffic and calculators in one web app.

**Version 1.0.0** · Created by [captefrenq](https://flightsim.to/profile/captefrenq)

> For flight simulation only. Do not use it for real-world flight or navigation.

## Features

- **Feed:** news and add-ons from FSElite and Flightsim.to.
- **Charts & Checklists:** add PDFs, highlight, underline, write on them and save a copy.
- **METAR & TAF:** search by ICAO code, favorite airports, and reports from your SimBrief plan.
- **Flight Plan:** your latest SimBrief OFP.
- **Calculator:** crosswind, top of descent, fuel, time, density altitude, TAS, cloud base and unit conversion.
- **Notes:** handwritten notepad.
- **Live Traffic:** real traffic, IVAO and VATSIM.
- **Extras:** UTC and local time, stopwatch, dark, light and red night modes, keep screen on, backup.

## Install

1. Upload `index.html` and `apple-touch-icon.png` to the root of your repository.
2. Go to **Settings → Pages → Deploy from a branch**, choose `main` and `/(root)`.
3. Open the published address. On iPad: **Safari → Share → Add to Home Screen**.

## SimBrief

Open **Settings**, enter your SimBrief username or Pilot ID and tap **Connect**. No password is needed. Generate a flight plan first.

## Weather server (optional)

Without it, manual search shows the VATSIM METAR, plus the TAF only for airports in your SimBrief plan. For official METAR and TAF:

1. Create a Cloudflare Worker with the code in `worker.js` and deploy it.
2. In `index.html`, paste its address into `const SERVER=''`.

## Your data

PDFs, marks, notes and settings are stored in the browser on your device. They do not sync between devices. Use **Settings → Export backup** regularly.

## Limitations

- An internet connection is required.
- News, weather, maps and flight plans depend on third-party services that may change or be unavailable. The news feed is read through rss2json.com.

## Credits

Data and services: SimBrief, FSElite, Flightsim.to, VATSIM, IVAO, adsb.fi and aviationweather.gov. AirDock is not affiliated with or endorsed by any of them.
