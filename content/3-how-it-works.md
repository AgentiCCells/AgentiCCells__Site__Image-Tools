---
title: How it works: Image Tools
description: How Image Tools edits images with the browser's canvas, keeps your original, and writes the result, with links to the code.
path: /how-it-works/
nav: How it works
order: 3
---
# How it works

The tool is a web page and a few JavaScript files that your browser runs. You can read every one:

- [sg-image.js](/core/image/v1/v1.0/v1.0.0/sg-image.js) (321 lines): the image work itself: crop, resize, redact, add text and export.
- [sg-image-editor.js](/components/image/v1/v1.0/v1.0.0/sg-image-editor.js) (682 lines): the editor you see, with its tools, the list of changes and the Download button.
- [sg-image-crop.js](/components/image/v1/v1.0/v1.0.0/sg-image-crop.js), [sg-image-redact.js](/components/image/v1/v1.0/v1.0.0/sg-image-redact.js) and [sg-image-text.js](/components/image/v1/v1.0/v1.0.0/sg-image-text.js): the boxes and controls drawn over the image for cropping, redacting and placing text.
- [sg-upload-dropzone.js](/components/upload-dropzone/v1/v1.0/v1.0.0/sg-upload-dropzone.js): the box you drop a file on. It hands the file to the page; it does not upload it, whatever its name says.
- [The tool page](/en-gb/image-tools/) itself, which joins them up.

## Opening the image

The file you choose is given to the page by your browser. The tool makes a local `blob:` address for it, which only that tab can read, and loads it into an image element. Your browser decodes it, so the formats it can open are the ones your browser can.

## Editing without losing the original

The tool keeps the original image and a list of changes. After each change it draws the original onto a fresh canvas and applies the list in order (`renderOperations` in sg-image.js). That is why you can remove any one change, or undo the last.

- **Crop** copies the chosen rectangle to a new canvas.
- **Resize** draws the image onto a new canvas of the new size, with the browser's smoothing set to high quality.
- **Redact, Black** fills each box with solid black, replacing those pixels.
- **Redact, Pixelate** draws each box at a tenth of its size and back up again with smoothing off, which gives blocks of about 10 by 10 pixels.
- **Text** is drawn with the canvas `fillText` call, with a black 3-pixel stroke under it when Outline is on. The fonts are your device's own: Sans uses `system-ui`, Serif uses Georgia or Times New Roman, and Mono uses Courier New or Consolas.

The boxes you draw on the screen are converted from screen position to image pixels, so the change lands in the same place on the full-size image.

## Writing the result

Download draws the final canvas and asks the browser to encode it with `canvas.toBlob`, in the format and quality you chose. For JPEG, which has no transparency, the image is first put on a white background. The tool makes a link to the result in the page and selects it, so your browser saves the file; nothing is uploaded.

The size estimate in the Convert panel is made the same way, by encoding the current preview.

## What we changed

The page is copied from SGraph-AI__Tools at commit `a905a5c`. Every change we made, including fixes to the crop tool, which did not work upstream:

{{CHANGES}}
