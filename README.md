# StandBy — Smart Charging Dock for Android, HarmonyOS & Web (`v1.9.1L` Lite / `v1.9.1F` Full)

An iPhone **StandBy-inspired** horizontal smart display built with **Kotlin + Jetpack Compose** and optimized for **Android phones & tablets** (Samsung One UI, Xiaomi HyperOS/MIUI, Google Pixel, OnePlus/OPPO/vivo, Huawei **HarmonyOS MatePad**) alongside a standalone **HTML5 Web Viewer** for desktop, iPad, and mobile browsers.

---

## Choose Your Edition (`github-pages/`)

| Edition | Target Devices | Entry / Download | Highlights |
| :--- | :--- | :--- | :--- |
| **Standby (Full `1.9.1F`)** | Android 7.0+ (`minSdk 24`) phones & tablets, Samsung One UI, HarmonyOS MatePad | **GitHub Releases** (`Standby.apk`, `87.53 MB`, `com.alvinkwan.standby`) *(hosted on Releases because it exceeds GitHub's 25 MB web upload limit)* | Installs side-by-side with Lite; full EN/繁體中文/日本語 localization with SIL OFL 1.1 CJK fonts (`Huninn`, `M PLUS Rounded 1c`), NASA Blue/Black Marble World Map, 3 city timelapse videos, 15 classical tracks + shuffle, 15 clock fonts, 1-minute stock graphs w/ Y/X legends & High/Low markers, **15-currency real-time FX Market & Custom Currency Watchlist w/ 1D/1M graphs**, customizable Reference Local Currency (+ device location option), 3-row localized company names, Daily 3 Stock Picks w/ reasons, **Quote of the Day**, **Meme of the Day**, Weather Window dual city/local clock, StandFlow Clock & hierarchical Sub-page Settings |
| **Standby Lite (`1.9.1L`)** | Android 7.0+ phones & tablets wanting a lightweight `< 25 MB` build | [`Standby Lite.apk`](./Standby%20Lite.apk) (`16.20 MB`, `com.alvinkwan.standby.lite`) | Direct `<25 MB` download & installs side-by-side with Full; compact Choice Slider Settings, Daily 3 Stock Picks, Weather Window dual city/local clock, StandFlow Clock, 3 offline classical tracks + shuffle, Tomato Timer, Photos page music, push notifications, calls & alarms |
| **Web Portal / Launcher** | Any browser | [`index.html`](./index.html) | Lets visitors choose Desktop Web Viewer (`v1.9.1F`), Mobile Web Viewer (`v1.9.1F`), Full APK (`v1.9.1F` on GitHub Releases), or Lite APK (`v1.9.1L`) |
| **Web Viewer (`v1.9.1F`)** | PC, Mac, iPad, MatePad browsers | [`web.html`](./web.html) | Full **`v1.9.1F`** browser edition: 5 tabs (`Widgets`, `Clocks`, `Stocks`, `Photos`, `StandFlow Clock`), 10 clocks (Solar Map, World Cities, Weather Window dual clock, Nixie, Neon, Big Crop, Matrix), 12 analog dials, 6-slide Stocks & 15-Currency FX Market w/ `1D`/`1M` graphs, Reference Currency, Quote/Meme widgets, Tomato Timer & EN/繁體中文/日本語 |
| **Mobile Web Viewer (`v1.9.1F`)** | Phone browsers (iOS Safari / Android Chrome) | [`mobile.html`](./mobile.html) | Mobile-tuned **`v1.9.1F`** web experience with full Stocks & 15-Currency FX Market, 10 clocks, 12 dials, Tomato Timer, EN/繁體中文/日本語 & 1600px photo downscaling |

---

## Core Features (Native App `v1.9.1`)

### 1. Dual Smart Stacks (Widgets) + Arrange Widgets with Live Preview
Swipe vertically inside independent **Left** and **Right** widget stacks across **12 widgets** (10 in Lite + 2 Full-only daily widgets):
- **Analog Watch** — 12 iconic dials with tap-to-switch right on the dial
- **Digital Bold** — High-contrast typographic clock with live seconds progress bar
- **Month Calendar** — Clean monthly grid highlighting today
- **Now Playing + System Volume** — Album art, seek bar, play/pause/skip transport controls, and a live `AudioManager.STREAM_MUSIC` **System Volume Slider**
- **Apple-Style Weather Window** — Live animated sky, sunbeams, moon/stars, drifting clouds, rain streaks, beading window-glass water droplets, thunderstorm flashes, snow, and mist behind your local forecast
- **Global Stocks (`● 1s` Live Refresh)** — Tracks megacap giants (`NVDA`, `AAPL`, `MSFT`, `GOOGL`, `TSLA`, `0700.HK`) with real-time prices, `%` deltas, and intraday sparklines
- **Charging & Battery** — Battery ring gauge, charging status, temperature, and plug details
- **Date & Sticky Note** — Tap to edit quick desk reminders
- **5-Day Forecast** — Visual temperature range bars
- **Focus & Tomato Timer** — Switchable `Focus 15m/25m/45m` and `Tomato Pomodoro 25/5 & 50/10` cycles
- **Quote of the Day** *(Full Edition)* — Famous words of wisdom rotating daily (`English` / `繁體中文` / `日本語` localized)
- **Meme of the Day** *(Full Edition)* — Daily meme photo card refreshed from public memes with caption and offline fallback

> **Arrange Widgets (`Settings → Arrange Widgets & Live Preview`)**: Reorder widgets (`↑` / `↓`), choose which widget appears first, swap widgets between Left and Right stacks (`⇄`), hide/restore widgets, and test everything in an interactive **Live Preview** before confirming.

---

### 2. 12 Analog & Digital Watch Faces
Tap any analog watch dial in **Widgets** or **Swiss Dock**, or open **Settings → Analog Watch Face** (`LazyRow` Extended Choice Bar + expandable **All 12** live dial preview grid):
1. **StandBy Studio**
2. **Swiss Railway (Mondaine SBB)**
3. **Diver Submariner**
4. **Bauhaus Minimal (Braun)**
5. **Pilot Flieger Type-B**
6. **Chronograph Speed**
7. **Casio GMW-BZ5000D MIP LCD** (dot-matrix style digital layout)
8. **GMT Master II** (dual-tone Pepsi 24h bezel + red GMT hand)
9. **California Dial** (mixed Roman top / Arabic bottom numerals)
10. **Art Deco Dress** (midnight navy + gold batons + 6h small-seconds subdial)
11. **Field Military** (24h inner military scale + syringe lume hands)
12. **Minimalist Dot** (obsidian dial + 12h gold sun disc)

---

### 3. 10 Full-Screen Clock Templates & Extended Choice Bar
In the **Clocks** tab, swipe vertically or use the bottom auto-scrolling **Extended Choice Bar** (`All ▴ / ▾` 3-column drawer) to pick from:
1. **Float Bold** — Massive gradient numerals with toggleable `:SS` seconds
2. **3D Flip** — Mechanical 3D split-flap top/bottom card animation (with smaller flipping seconds card)
3. **Solar Map** — Equirectangular World Map with live astronomical **day/night sunshine line (solar terminator)**, shaded night hemisphere, sun beacon, and your city pin
4. **World Cities** — 2×4 grid of **8 famous global cities** (Hong Kong, Tokyo, London, New York, Paris, Sydney, Los Angeles, Dubai) with live local time, Day/Night indicator, relative day & hour difference, and UTC offset
5. **Swiss Dock** — Giant center watch dial (tap-to-switch across all 12 watch faces) + weather & battery ring complications
6. **Nixie Tube** — IN-14/IN-18 smoked-glass vacuum tubes with warm glowing amber-orange cathode filaments and subtle dimmed background digit silhouettes
7. **Neon Tube** — Glowing double-stroke neon tube readout
8. **Big Crop** — Edge-to-edge oversized numerals with floating date & seconds pills
9. **Matrix LED** — OLED dot-matrix grid with emerald phosphor rain
10. **Weather Window** — Full-screen live animated Apple-style weather simulation behind floating window-side typography

---

### 4. Dedicated Stock & Currency Market Pages (`Stocks` Tab — 4 Slides Lite / 6 Slides Full)
1. **Slide 1 — Exchange Main Stocks**: Switch between **US (NASDAQ/NYSE)**, **Hong Kong (HKEX)**, **Japan (TSE)**, **London (LSE)**, **Europe (XETRA/PA)**, and **Shanghai/Shenzhen (SSE)** via tabs or the **Interactive Exchange World Map** *(Full)*, with 1-second silent live price refreshes, **1-minute intraday sparklines/charts**, **local-currency FX conversion** (using your Reference Currency or Device Location in Full Settings), and **3-row localized company names** (Full); tap any ticker in Full to open **1D (1m) / 1M (15m)** performance charts with **side Y/X axis legends** and **Highest (`▲ H`) / Lowest (`▼ L`)** markers.
2. **Slide 2 — World Market Indexes**: Swipe down for **Hang Seng (`^HSI`)**, **Dow Jones (`^DJI`)**, **S&P 500 (`^GSPC`)**, **NASDAQ (`^IXIC`)**, **Nikkei 225 (`^N225`)**, **FTSE 100 (`^FTSE`)**, **DAX (`^GDAXI`)**, and **Shanghai (`000001.SS`)**.
3. **Slide 3 — Custom Ticker Lookup & Watchlist**: Swipe down again to look up any ticker and save up to 6 favorites. Supports convenient shorthand conversion:
   - `HK-700` → `0700.HK` (Tencent)
   - `JP-7203` → `7203.T` (Toyota)
   - `US-NVDA` → `NVDA`
   - `UK-SHEL` → `SHEL.L`
   - `DE-SAP` → `SAP.DE`
   - `SH-600519` → `600519.SS`
4. **Slide 4 — Daily 3 Recommended Stocks** *(Both Editions)*: Recommends 3 cross-exchange stocks daily from global markets, with investment reasons/thesis shown in **Full (`1.9.1F`)** and tappable **1D / 1M** charts.
5. **Slide 5 — Real-Time Currency Market (15 Main Currencies)** *(Full Edition)*: Widget-style live list tracking **15 major world currencies** against your chosen **Reference Currency** or **Device Location Currency** (with `⇄` pair inversion toggle, 1m sparklines, live FX rates & `%` changes); tap any currency row to inspect **1D (1m) / 1M** FX rate graphs.
6. **Slide 6 — Custom Currency Lookup & Watchlist** *(Full Edition)*: Look up any currency or currency pair (`USD/HKD`, `EURJPY`, `GBP`), save up to 8 favorite FX pairs, and tap any row for interactive **1D / 1M** FX rate charts.

> **Reference / Local Currency Setting (`Settings → Display & Language → Reference / Local Currency`, Full Edition)**: Pick **📍 Use Device Location Currency** (automatic GPS/timezone detection) or tap a quick currency preset / type any 3-letter ISO currency code (`HKD`, `JPY`, `USD`, `TWD`, `CHF`, etc.) to update both stock local-currency conversions and FX market quotes.

---

### 5. Push Notifications, Incoming Calls & Media Controls
- **Selected-App Push Notifications**: Show iPhone StandBy-style full-screen banners only for apps you pick (WhatsApp, Gmail, Discord, etc.), with optional **Tap to Preview** privacy cover, configurable duration (`5s`–`15s`), and swipe dismiss. Tapping **Open** uses Android 14+ BAL opt-in (`NotificationLauncher`), dismisses the lock screen if locked, and opens the target app directly.
- **Incoming Call Overlay**: Shows caller name, number, and **Accept / Decline** buttons using `TelecomManager` (`ANSWER_PHONE_CALLS` / `READ_PHONE_STATE`) and call notification actions.
- **Wave Dot / Dynamic Island & Full-Screen Media Page**: Choose between Apple-style **Wave Dot**, **Dynamic Island**, or **Off**; tap the indicator or swipe up from the bottom edge to open the full-screen opaque **Now Playing** page with `-15s`/`+15s`, seek scrubber, playback buttons, and live **System Media Volume Slider**.

---

### 6. Custom Alarm Clock & Sleep/ASMR Audio Player
- **StandBy Alarm Clock (`⏰` HUD button or Settings)**: Set Hour/Minute, custom label, volume, vibration, and sound mode (**System Alarm**, **Gentle Chime**, **Digital Beep**, or any local **Custom Audio** file), plus full-screen ringing screen with **Snooze 9m** & **Stop Alarm**.
- **Sleep & Rest Audio (`Settings → Sleep & Rest Audio`)**: Built-in seamless **Soft Rain**, **Ocean Waves**, and **Warm Brown Noise** generators (`AudioTrack.MODE_STREAM`), plus local **Custom MP3 / OGG / WAV** playback (e.g. copyright-free rain/ASMR tracks) with a sleep countdown timer (`Off`, `15m`, `30m`, `60m`).

---

### 7. Photo Frame, StandFlow Clock & System Integration
- **Photo Frame**: Pick multiple photos, adjust individual per-photo **20:9 Focus / Crop (X/Y)** framing directly in Settings, and toggle classical background music controls directly on screen.
- **StandFlow Clock** *(formerly UniClock)*: 8 kinetic slide templates rotating across 8 hourly color themes, 10 Light + 10 Sleep dark palettes, smooth 1 FPS cached bitmap/video transitions (`UniqMediaCache`), city timelapse videos + 15 classical pieces *(Full)*, and crisp 30–200 BPM metronome & hourly bell chimes.
- **Display & Hardware Sync**:
  - **Device System Brightness**: Adjusting the brightness slider dims both the window and physical system brightness (`WRITE_SETTINGS`), plus an optional ultra-dim night veil below 25% without red tint.
  - **Aspect Ratios**: `Auto (Fill)`, `20:9 Phone`, `19.5:9 iPhone`, `16:9 Classic`, `16:10 MacBook`, `4:3 iPad`, `21:9 Ultrawide`, and `3:2 MatePad` (with full-width non-clipping HUD controls).
  - **Resilient Network Time Sync**: Supports custom URLs with quick presets (**Cloudflare**, **TimeAPI.io**, **HK Observatory**, **Device Clock**) and automatic fallback when a server resets connections.
  - **HarmonyOS / Tablet Compatibility**: Zero Google Play Services required (`telephony`, `location.gps`, and `touchscreen` features marked optional; `resizeableActivity="true"`).

---

## Quick Setup on Your Device

1. **Install APK**:
   - **Standby Full (`1.9.1F`)**: Download `Standby.apk` (`87.53 MB`, `com.alvinkwan.standby`) from **GitHub Releases** (hosted on Releases because it exceeds GitHub's 25 MB web upload limit).
   - **Standby Lite (`1.9.1L`)**: Download [`Standby Lite.apk`](./Standby%20Lite.apk) (`16.20 MB`, `com.alvinkwan.standby.lite`) directly or from Releases.
   - Both APKs use separate package IDs (`com.alvinkwan.standby` vs `com.alvinkwan.standby.lite`) so you can install and test both side-by-side on any Android (`7.0+`) phone/tablet or Huawei **HarmonyOS** tablet.
2. **Optional Permissions (in Settings)**:
   - **Notification Access**: Enables **Now Playing**, **Dynamic Island / Wave Dot**, and **Selected-App Push Notifications**.
   - **Device System Brightness**: Lets the StandBy slider adjust your phone/tablet hardware backlight.
   - **Call Permissions** *(phones only)*: Enables full-screen incoming call **Accept / Decline**.
   - **Xiaomi / MIUI Auto-Launch on Charge**: In *App Info → Other permissions*, allow *Display pop-up windows while running in the background* if using **Auto-Start When Plugged In**.

---

## Deploying to GitHub Pages

1. Commit and push the files in `github-pages/` (`index.html`, `web.html`, `mobile.html`, `standby-v191f.css`, `standby-v191f.js`, `Standby Lite.apk`, `README.md`) to your repository (`main` branch or `/docs` / `gh-pages` folder). All files inside `github-pages/` stay strictly **under 25 MB**.
2. Upload the local full APK build (`Standby.apk`, `87.53 MB`) as an asset on a **GitHub Release** (since it exceeds 25 MB and cannot be uploaded directly via GitHub web commits). `index.html` automatically links the Full edition card to your repository's **Releases** page on `*.github.io`.
3. In your GitHub repo go to **Settings → Pages → Build and deployment**, select your branch & folder pointing to `github-pages/`, and save.
4. Share the generated GitHub Pages URL — users can launch the **`v1.9.1F` Web Viewer** (`web.html` / `mobile.html`), download **Standby Lite (`1.9.1L`)**, or grab **Standby Full (`1.9.1F`)** from **GitHub Releases** on one clean landing page.

---

## Build From Source (Android Studio / CLI)

```powershell
# Windows PowerShell with JDK 21 & Android SDK installed
$env:JAVA_HOME = "$env:USERPROFILE\.android\jdk21"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"

.\gradlew.bat assembleLiteRelease assembleFullRelease --no-daemon
# Lite Output: app\build\outputs\apk\lite\release\app-lite-release.apk
# Full Output: app\build\outputs\apk\full\release\app-full-release.apk
```

---

## Recent Release History

- **`v1.9.1L` (Lite) / `v1.9.1F` (Full)** — Fixed Float Bold `HH` small-font bug across both editions with atomic `Canvas` measurement; added **1-minute** intraday chart & sparkline resolution, **device/custom local-currency FX conversion**, **15-currency real-time Currency Market** & **Custom Currency Lookup/Watchlist** slides (with **1D/1M** FX charts) in Full, **Reference/Local Currency** setting (custom 3-letter ISO code or Device Location) in Full, and **3-row localized stock company names** in Full; added Y-axis price & X-axis time/date legends plus **Highest (`▲ H`) / Lowest (`▼ L`)** markers on Full **1D/1M** charts; added **Daily 3 Recommended Stocks** slide across global exchanges (including thesis reasons in Full); renamed **UniClock -> StandFlow Clock** across all languages; upgraded **Weather Window** hero clock to track the selected city's live timezone & UTC offset alongside a compact **Your Local Time** badge; added **Quote of the Day** & **Meme of the Day** widgets in Full; and added full **Traditional Chinese (`繁體中文`) & Japanese (`日本語`)** localization + SIL OFL 1.1 CJK clock/UI fonts (`Huninn` & `M PLUS Rounded 1c Bold`) in Full.
- **`v1.9.0L` (Lite) / `v1.9.0F` (Full)** — Split StandBy into **Lite (`1.9.0L`)** and **Full (`1.9.0F`)** flavors optimized for all Android phones & tablets; added NASA Blue/Black Marble World Map (Full), 8 copyright-free SIL OFL clock fonts + font picker (Full), Fliqlo-proportioned fill-tile Flip Clock, fixed Float Bold `HH` scaling, compact active-mode pill + grid in Clocks, Weather Window interactive city search, Stocks **1D/1M** tap charts & interactive Exchange World Map (Full), Photos page music controls, **Tomato Timer (`25/5`, `50/10`)** alongside Focus Timer, and minimizable Settings (Lite Choice Slider / Full Main → Sub-page → Sub-subpage hierarchy).
- **`v1.8.4`** — Expanded UniClock offline classical music library to 15 copyright-free pieces with a Fisher-Yates shuffle randomizer.
- **`v1.8.3`** — Added 3 copyright-free city timelapse WebM videos as a continuous UniClock background layer.
- **`v1.8.2`** — Added offline classical background music, 30–200 BPM metronome, and copyright-free hourly bell chimes.
- **`v1.8.1`** — Fixed Top HUD Settings button visibility when locked into `3:2 MatePad` / `4:3 iPad` aspect ratios; upgraded Stocks widget & subpage to **1 FPS live refresh**.
- **`v1.8.0`** — Added **Stock Market** widget + 3-slide `Stocks` subpage (`HK-700` shorthand, exchanges, global indexes), **Incoming Call** Accept/Decline, live **System Volume Slider** in media controls, **HarmonyOS / 3:2 MatePad** support, and **Arrange Widgets with Live Preview**.
- **`v1.7.4`** — Fixed notification **Open App** launch under Android 14+ BAL restrictions & lock-screen dismissal (Samsung One UI).
- **`v1.7.3`** — Overhauled audio engines (`AudioTrack.MODE_STREAM` + `ParcelFileDescriptor` + `AudioFocus`), added **Apple Weather Window** simulation, Cloudflare/TimeAPI.io fallback time sync, and `WRITE_SETTINGS` hardware brightness control.
- **`v1.7.2`** — Added 5 more analog/digital watch faces (12 total), Settings extended choice bar with live miniature dial grid, dimmed Nixie ghost digits, smoothed UniClock transitions, and offline **Sleep & ASMR Audio**.
- **`v1.7.1`** — Added customizable **Alarm Clock**, **Solar World Map** with live sunshine line, **8 Famous World Cities**, Nixie/Neon/Big Crop/Matrix clock templates, and Clocks Extended Choice Bar.
- **`v1.7.0`** — Added iPhone StandBy-style **Push Notifications for Selected Apps** with privacy tap-to-reveal.
- **`v1.6.x`** — Added Casio GMW-BZ5000D MIP face, mechanical 3D split-flap Flip clock, Wave Dot media indicator, 8 UniClock hourly templates, per-photo crop, and web-viewer parity.
