# MultiTimer

A wireframe for a timer app! Run several timers at the same time, count up or down, and add or subtract time while a timer is running.

This is an early prototype for gathering feedback. It has no build step or dependencies.

**Live demo:** [`leggw.github.io/MultiTimer`](https://leggw.github.io/MultiTimer/) 

## Why this exists

Backstage, several things can be timed at once: an intermission, a scene change, a running act, a performer who is off stage, for example. General-purpose timer apps tend to handle one countdown at a time and make it awkward to correct a running clock. MultiTimer is an attempt at something that fits that workflow better.

## Features

- **Multiple timers at once.** Each timer runs independently. Start all and Pause all act on every timer.
- **Three timer types:**
  - Count down from a set time
  - Count up to a set time
  - Stopwatch with no limit
- **Adjust while running.** Add or subtract time with one tap (±0:10, ±1:00) or enter a custom amount. Adjusting never pauses or restarts the timer.
- **Overtime display.** A countdown that reaches zero keeps running and shows how far over it is (for example `+0:12`). A count-up that passes its target shows how far past it is.
- **Optional alert sound.** A short beep when a timer finishes. Off by default.
- **Saved in the browser.** Timers survive a page refresh, and running timers pick up at the correct time.
- **Built for dim spaces.** Dark theme, large numerals, and large touch targets.

## How adjusting works

The adjust buttons change the number shown on the timer:

| Timer type | `+` does this | `−` does this |
| --- | --- | --- |
| Count down | Adds to the time remaining | Removes from the time remaining |
| Count up / stopwatch | Adds to the elapsed time | Removes from the elapsed time |

Subtracting will not push a timer below zero.

## Entering times

Type digits like on a microwave. The display fills from right to left. Type `130` for 1 minute and 30 seconds or `13000` for 1 hour and 30 minutes.

## Running it

Open `index.html` directly for a quick preview. Installation and offline caching require HTTPS or a local web server. For example, run `python -m http.server 8000` from the project directory and visit `http://localhost:8000/`.

## Installing MultiTimer

Visit the hosted app while online and let the page finish loading.

- **Android (Chrome)** — Open the browser menu and choose **Install app** or **Add to Home screen**.
- **iPhone (Safari)** — Open the Share menu, choose **Add to Home Screen**, enable **Open as Web App** if shown, and tap **Add**.
- **Desktop (Chrome or Edge)** — Use the install option in the address bar or browser menu.

To check offline use, reopen the installed app once while online, then disconnect and reopen it again. The service worker caches the app, and timers are saved in local browser storage.

## Known limitations

- Timers are stored in each device's browser. They do not sync between devices.
- The screen may sleep on a phone or tablet while timers run. Timing stays accurate, but alerts and the display are not guaranteed while the screen is off or the tab is in the background.
- The alert sound depends on the browser allowing audio, which usually requires tapping something on the page first.
- Fonts load from Google Fonts. Offline, the app falls back to system fonts.

## Feedback wanted

If you are trying this out, these questions matter most:

- Does counting down into overtime match how you work, or should timers stop at zero?
- Do you need timers grouped, for example a show clock with scene timers beneath it?
- Do you need the screen to stay awake, or timers shared across devices?
- What is missing that you would reach for during a show?

## Ideas for later

- Keep the screen awake while timers run
- Group timers and reorder them
- Save timer sets as templates for a show
- Share timers across devices
- Visual and haptic alerts as alternatives to sound

## Project structure

```
index.html            Timer markup, styles, and script
manifest.webmanifest  Install metadata
sw.js                 Offline cache
icons/                Home-screen icons
README.md             This file
```

## License



Copyright 2026 - William Legg

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

