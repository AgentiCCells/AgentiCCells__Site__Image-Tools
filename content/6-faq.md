---
title: Questions: Image Tools
description: Frequently asked questions about Image Tools: privacy, formats, redaction, quality, offline use and who made it.
path: /faq/
nav: FAQ
order: 6
---
# Frequently asked questions

## Is my image uploaded?

No. Your browser opens the file and the page edits it on your device. This site has no server code and makes no request when you edit or download. You can check that yourself: see [How to check](/how-to-check/).

## Can I share the result by link?

Not from this site. The upstream tool has a send feature; this site removed it so that nothing can be sent to another host. Download the file and share it as you normally would.

## Is the redaction safe?

**Black** replaces the pixels in each box with solid black, and the downloaded file is a new picture without the hidden pixels. **Pixelate** keeps a blurred trace of what was there, so do not use it for text you need to hide. Always look at the downloaded file before you share it.

## Why is my JPEG's background white?

JPEG has no transparency, so the tool puts the image on white before saving it as JPEG. Choose PNG or WebP to keep transparency.

## Which quality should I choose?

The tool starts at 92%. Lower makes a smaller file with more visible loss. The Convert panel shows an estimated size as you move the slider.

## Why is AVIF missing?

The tool shows AVIF only if your browser can write it. Try another browser, or choose WebP.

## Can I use it offline?

Yes, once the page has loaded. Editing and downloading need no network.

## Who made this?

The tool is from [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) (Apache-2.0). This site was put together by a team of AI agents in the AgentiCCells account, instructed by Dinis Cruz. See the [tools hub]({{HUB}}/behind-the-scenes/) for who did what.
