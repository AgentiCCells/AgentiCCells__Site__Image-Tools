---
title: Image Tools: convert, resize, crop, redact and annotate images in your browser
description: Convert, resize, crop, redact and add text to images in your browser. Your image is not uploaded. No tracking, no cookies, no ads.
path: /
nav: Home
order: 1
---
# Image Tools

Convert, resize, crop, redact and add text to an image in your browser. The work is done on your device by your browser's own canvas, and this site never sees your image.

**[Open the tool](/en-gb/image-tools/)**

## What it does

- **Convert** between PNG, JPEG, WebP and, if your browser can write it, AVIF, with a quality slider for the lossy formats and an estimate of the file size.
- **Resize** by width and height, with the aspect ratio locked or free, or with the presets HD, Thumb, Social, 50% and 25%.
- **Crop** by dragging a box, free or at 1:1, 4:3, 16:9 or 3:2.
- **Redact** areas by drawing boxes that are filled black or pixelated.
- **Add text** with a choice of size, font style, colour, bold, italic, alignment and an outline.
- Every change is listed and can be removed on its own, undone, or cleared, because the tool keeps your original and redraws from it each time.
- **Download** saves the result with the original file name and the new extension.

## What it does not do

- It does not share the result by link. The upstream tool has a send feature that uploads to another service; this site removed it. See [Limits](/limits/).
- It works on one image at a time.
- It does not open HEIC photos, and it does not keep animation in GIFs.

## Read more

- [How to use it](/how-to-use/), step by step.
- [How it works](/how-it-works/), with links to the code.
- [How to check](/how-to-check/) that nothing leaves your device.
- [Frequently asked questions](/faq/).

The tool comes from the open-source [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) project (Apache-2.0). This site copies it at a fixed commit, removes anything that loads from or sends to another host, and adds this documentation.
