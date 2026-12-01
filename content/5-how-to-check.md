---
title: How to check: Image Tools
description: How to check for yourself that this site sends your image nowhere: the network panel, and the request list we recorded.
path: /how-to-check/
nav: How to check
order: 5
---
# How to check

You do not need to trust us. Your browser can show you every request this site makes.

## In your browser

1. Open [the tool](/en-gb/image-tools/).
2. Open the browser's developer tools (F12, or Cmd+Option+I on a Mac) and choose the **Network** tab. Tick **Disable cache** and reload the page.
3. Open an image, use some of the tools (Convert, Resize, Crop, Redact, Text), and select **Download**.
4. Look at the list. Every request goes to `{{DOMAIN}}`, and none goes over the network while you edit or download. You may see `blob:` entries: those are addresses your browser makes for the image inside the tab, and they never leave it.
5. In the **Application** or **Storage** tab, look under Cookies: there are none.

For a stronger check, load the tool, then switch off your network (or turn on flight mode) and edit and download an image. It still works.

## What we recorded

Our privacy check loads every page in a headless Chromium browser, uses the tool once (open a test PNG, resize it, convert it to JPEG and download it, then check the download is a JPEG of the right size), and records every request; it must pass before each release. The list below was recorded on the date shown.

{{REQUESTS}}
