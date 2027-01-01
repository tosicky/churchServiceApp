# Service Conductor Operator Guide

Oct 17, 2026 · @Teeto

How to run a live church service with Service Conductor: what each screen and control does, and the step-by-step flow for operating it on a Sunday.

## Overview

Service Conductor is a countdown-timer app for running a church service’s run of show. One person - the operator - controls everything from the **Controller** page; everyone else just watches a screen.

There are three kinds of screen in play:

| Screen | URL | Who sees it | Purpose |
| --- | --- | --- | --- |
| Controller | `/` | The operator only | Build the run of show, start/pause/adjust segments, send stage messages |
| Audience Display | `/display/audience` | The congregation (TV/projector) | Full-screen countdown, with a seasonal background theme |
| Stage Display | `/display/stage` | The platform/confidence monitor | Same countdown, plain light/dark look, no seasonal theme |

The Controller has two tabs:

- **Live** - what you use *during* the service: start/stop segments, adjust time, see what’s next.
- **Setup** - what you use *before* the service: build the segment library, save/load templates, configure the countdown and network settings.

Every screen stays in sync in real time over a shared connection - start a segment on the Controller and the Audience/Stage screens update within a second, with no refresh needed.

The Controller itself also has its own light/dark toggle (☀️/🌙, top-right of the header) - a personal preference for whoever’s using that device, separate from the Audience Display’s seasonal theme and the Stage Display’s own toggle.

More than one device can have the Controller open at the same time, too - a backup operator on their phone, for instance, alongside the main laptop. Every connected device shares the same live state, so starting or adjusting a segment on one immediately shows up on all the others, no refresh needed.

## Before the Service: the Setup Tab

Do this ahead of time, not mid-service.

![Setup tab showing Run of Show Templates and the Segment Library](images/image-f61baf71e16bc7d2.jpeg)

Figure 2. The Setup tab - Run of Show Templates and the Segment Library.

### Segment Library

The master list of reusable segments (e.g. “Praise and Worship”, “Sermon”), each with a default duration.

- **+ Add Segment** - create a new one (name + duration in minutes).
- **Edit** - rename it or change its default duration. This changes it everywhere it’s used - every queue and template that references it.
- **+ Queue / ✓ In Queue** - add it to today’s run of show, or see that it’s already there.
- **Delete** - remove it from the library entirely.

### Run of Show Templates

Save today’s queue as a reusable template (e.g. “Standard Sunday Service”, “Christmas Eve”), or load a previously saved one.

- **Save as Template** - name the current queue and store its segment order.
- **Load** - replace the current queue with a template’s segments (asks to confirm if a service is already underway).
- **Delete** - remove a saved template.

### Service Starts In

An optional pre-service countdown shown on the Audience/Stage displays (e.g. “Service starts in 12:34”) - it does **not** start the queue on its own. Set it to repeat **One time** or **Every week** (with a day of the week and a server timezone, since weekly recurrence runs unattended with no browser open to compute it).

### Network Access

Shows how many devices are connected and a QR code / IP address so phones, tablets, and the display screens can reach the Controller over the venue’s WiFi.

### Settings

- **Server Address** - the IP/hostname used for the QR code.
- **Stage Display: Background theme** - the Audience Display’s look: Default, Christmas, or New Year / Crossover. Changes apply live to any open Audience screen.
- **ProPresenter** - connection settings (host, port, timer name) if syncing the countdown to ProPresenter’s Stage Display.

## Running the Service: the Live Tab

![Live tab showing the timer stage, transport controls, and Run of Show list](images/image-c0b601b53b6a017b.jpeg)

Figure 1. The Live tab mid-service - timer stage, transport controls, and the Run of Show (note the accent “5m ✎” badge on a segment edited for today).

### Timer Stage

The big countdown display pinned to the top of the screen: segment name, the clock, and a “TIME’S UP” flash once it hits 0:00 (the timer keeps counting into overtime rather than stopping).

### Transport Controls

The main controls, directly under the timer:

- **Start / Pause / Resume** - the big primary button; its label and color change with the timer’s state.
- **◀ Back** - jump to the previous segment and start it.
- **▶▶ Next** - advance to and start the next segment in the queue.
- **⇺ Reset** - stop the current countdown (asks to confirm first).

### Adjust Running Segment

Four buttons - **+1m, +5m, -1m, -5m** - that nudge the *currently playing* segment’s remaining time. This is the only way to adjust a segment once it’s live; it doesn’t touch its planned duration for next time.

### Today’s Run of Show

The queue for today’s service. Each row shows the segment name, its duration, and status (**Up Next**, **▶ Now**, or ✓ for already played).

- **Drag the ⠠ handle** (or use ↑/↓) to reorder upcoming segments.
- **Tap a segment’s name** to jump straight to it and start it.
- **Tap the duration badge** (e.g. “10m”) on any upcoming segment to edit *just today’s* time for it - type new minutes, tap ✓ to save. This doesn’t touch the shared Segment Library, so it won’t affect other services or templates. Already-played or currently-playing segments aren’t editable this way - use the Adjust Running Segment buttons instead. An edited segment shows an accent-colored badge with a ✎ so you can see at a glance what’s been changed today.
- **Remove** - take a segment out of today’s queue (asks to confirm once the service is underway).
- **+ Add Segment** - create a one-off segment and append it to the queue without visiting Setup.
- **↻ Replay Queue** - restart the queue from the beginning (asks to confirm).

### Stage Message

Send a custom message to the stage/ProPresenter display (e.g. “Please silence your phones”), with an optional auto-expiry. When nothing custom is set, it automatically shows “Coming Next: {segment}” or a service-start countdown message.

### Start an Unplanned Segment

For an ad-hoc segment that isn’t in the queue (e.g. a surprise announcement) - pick a segment and duration and start it immediately, without disturbing the queue’s normal progression or its “Up Next” preview.

## Step-by-Step: Running a Sunday

1. **Open the Controller** on your laptop/tablet - the operator’s device.
2. **Go to Setup → Templates** and load this week’s run of show (or build it fresh in the Segment Library if it’s a one-off service).
3. **Check the queue order** - confirm segments and their default durations look right for today.
4. **Point the room’s screens** at `/display/audience` (congregation) and `/display/stage` (platform), and go fullscreen on each (⛶ button or `F` key).
5. *(Optional)* **Enable Service Starts In** under Setup if there’s a gap before the service’s actual start time, so the displays show a pre-service countdown instead of sitting blank.
6. **Switch to the Live tab** once it’s time to begin.
7. **Tap ▶ Start** on the first segment, or tap any segment in the Run of Show to jump straight to it.
8. **During the service:**
   - Use **▶▶ Next** to advance through segments in order.
   - Running long or short on the *current* segment? Use the **+1m/+5m/-1m/-5m** buttons.
   - Need to shorten/lengthen an *upcoming* segment before you get there (e.g. cutting the sermon short)? Tap its duration badge in the Run of Show and type the new time.
   - Need something not in the plan? Use **Start an Unplanned Segment**.
   - Need to put a message on the stage screen? Use **Stage Message**.
9. **After the service**, leave the queue as-is (it’ll be there next time), or tap **↻ Replay Queue** if you’re about to run a second identical service (e.g. a second Sunday service time).

## Display Screens

### Audience Display (`/display/audience`)

The full-screen view for the congregation. Its background follows the seasonal theme chosen in Setup → Settings (Default, Christmas, New Year / Crossover) - it doesn’t have a light/dark toggle of its own, since the theme is meant to be consistent for everyone watching.

### Stage Display (`/display/stage`)

The confidence monitor for the platform/speakers. Same countdown, but a plain light/dark look (toggle in the corner) with no seasonal theme.

### Fullscreen

On either display, click the ⛶ button or press `F` to go fullscreen (hides browser chrome); press `F11` for native browser fullscreen instead. Press `Esc` or `F` again to exit.

### Public / Streaming Use (OBS)

Both display URLs work directly as an OBS **Browser Source** - just point it at the URL and set the source’s width/height to match your canvas resolution (e.g. 1920×1080) so the countdown’s text scales correctly.

If the screen will be seen by the congregation or a livestream (not just the operator), add `?clean=1` to the URL, e.g. `/display/audience?clean=1`. This hides the connection badge, fullscreen button, theme toggle, and “Press ESC” hint, leaving just the countdown.

## Keyboard Shortcuts

Work from anywhere on the Controller (as long as you’re not typing in a text field) - handy on a laptop with a keyboard; not applicable on a touchscreen-only tablet.

| Key | Action |
| --- | --- |
| `Space` | Start / Pause the current segment |
| `↑` | +1 minute to the current segment |
| `↓` | -1 minute to the current segment |
| `R` | Reset the timer |

## Troubleshooting & Tips

- **Connection badge** (top-left of the Controller, and on each display) shows whether you’re live-synced: a green dot means connected; red means disconnected and retrying automatically - no action needed, it reconnects on its own once the network’s back.
- **“X devices connected”** in the header counts every open Controller/display tab, including this one.
- **Confirmations** - Reset, Replay Queue, deleting a template, deleting a segment, and loading a template over a running queue all ask you to confirm first; nothing destructive happens on a single accidental tap.
- **Locked (🔒) queue rows** - segments already played (or currently playing) can’t be reordered, removed, or time-edited from the Run of Show; this is intentional, since the service has already moved past them.
- **Editing a segment in the Setup Library** changes its default duration everywhere that segment is used (every queue and template); editing a segment’s time *in the Live tab’s Run of Show* only changes today’s instance of it.
- **If a display screen shows “Connecting...”** on load, confirm it’s reaching the right address (see Setup → Network Access for the correct IP/QR code) and that the backend/server is running.
- **ProPresenter not syncing?** Check Setup → Settings → ProPresenter - confirm it’s enabled with the correct host/port, and that ProPresenter’s own Network API is turned on.
