---
title: Limits: Image Tools
description: What Image Tools does not do: no sharing by link, one image at a time, no HEIC, pixelation is not safe for text, and very large images depend on your browser.
path: /limits/
nav: Limits
order: 4
---
# Limits

- **No sharing by link in this version.** The upstream tool can offer the result to a send service that uploads it to another site. This site removed that feature so nothing can leave your device. Save the file with **Download** and share it however you choose.
- **Pixelate is not safe for text.** Pixelating with blocks of about 10 pixels can leave short text, such as numbers, possible to guess. Use **Black** for anything sensitive, and check the downloaded file before you share it.
- **Redaction covers pixels only.** It changes what is in the picture. Check the rest of the image for anything else you want hidden.
- **One image at a time.** There is no batch mode.
- **Formats in.** PNG, JPEG, WebP, AVIF, GIF, BMP and SVG files can be chosen, but your browser must be able to open them. HEIC photos (the default on many iPhones) are not accepted; many phones can save as JPEG instead.
- **Formats out.** PNG, JPEG and WebP, and AVIF only where your browser can write it. If a browser cannot write the chosen format, the web standard says it writes PNG instead, so check the file you get.
- **GIF animation is lost.** The tool works on a single still picture.
- **SVG becomes pixels.** An SVG drawing is turned into a picture at its own size; the result is not an SVG.
- **Text uses your device's fonts**, so it can look slightly different on another device. Text is one line at a time.
- **The Text tool is awkward on a phone.** At phone width its controls sit over most of the picture, leaving a narrow strip at the top to tap where the text goes. It works, but a larger screen is easier.
- **Very large images** depend on your browser's memory and its limit on canvas size.
- **The result is a new file.** It is written from the pixels on the canvas, so details stored in the original file, such as camera data, are not copied across. If you need them, keep the original.
