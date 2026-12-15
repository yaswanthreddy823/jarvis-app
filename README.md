# JARVIS — Personal Assistant (v1 core)

A separate personal-assistant app (PWA) that anyone can use, then personalize.

## What v1 does
- **Today / daily briefing:** what is due today, overdue, and bills due within 3 days.
- **Routines:** add anything that repeats (head bath, haircut, gym, laundry, study).
  Set the ideal gap in days and last-done date; JARVIS calculates the ideal due day
  and notifies on that day. Tap **Done** to restart the countdown.
- **Bills & expenses:** add name, amount, due day. JARVIS warns 3 days before
  (configurable), again on the due day. Tap **Paid** to reset for next month.
- **Tasks & deadlines:** one-time tasks with date/time.
- **Personal setup:** name, morning briefing time, quiet hours.
- **Notifications:** browser notifications now; service worker is push-ready.

## Run locally
```bash
cd jarvis-app
python3 -m http.server 8000
# open http://localhost:8000
```

## Install on a phone
Host this folder on any HTTPS static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages),
open the link on the phone, then **Add to Home Screen / Install**.
It gets its own icon and opens full-screen, separate from any other app.

## Roadmap (one module at a time)
1. Core app + install + notification test  ← current step
2. Personal setup questions (routines, bills, tasks, times)
3. Web Push server so notifications arrive even when the app is closed
4. Job search module (applications, recruiter follow-ups)
5. Study module (cert practice, streaks, exam countdown)
6. Email alerts, weather, documents/renewals
7. Voice chat with JARVIS
