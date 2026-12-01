# Notes for the SGraph-AI__Tools team

Changes that could go back upstream, found while vendoring `en-gb/image-tools/` at a905a5c. We never push to SGraph-AI__Tools; a person passes these on.

## What this site removed, and why

1. **The site header loads from another host.** `en-gb/image-tools/index.html` loads `sg-site-header.js` from dev.sgraph.ai, so the page contacts a second host on every visit. Serving it from the same origin would keep the page to one host. Removed here; this site adds its own header.
2. **The upstream footer.** Removed because this site adds its own footer. Its links (sgraph.ai, send.sgraph.ai, GitHub) are not a problem in themselves.
3. **The send-drop feature.** The page includes `components/send-drop/`, which uploads a file to SG/Send (send.sgraph.ai, main.send.sgraph.ai or dev.send.sgraph.ai) and loads jszip from cdn.jsdelivr.net. A page that says "No data is sent to any server" should not hold a component that can send data to another host, even behind a button. Removed here, with `core/send-crypto/` not vendored; download is kept. A build of the page without send-drop, or send-drop loaded only when someone asks to share, would let a site offer the local-only version.

## Bugs found

4. **The send offer never ran.** The page listens for `image-exported`, but `sg-image-editor.js` fires `sg-image-export`. So the page's own download code and its offer to send-drop never ran; the editor's own download is the one that works. Either rename the event the page listens for (and drop one of the two downloads, or both would run) or remove the listener.
5. **Crop does not work.** In `sg-image-crop.js`, the controls (shape buttons, Apply, Cancel) are inside `.sg-crop-overlay`, whose `pointerdown` handler starts a new selection. A press on Apply therefore replaces the selection with an empty one at the button, and Apply crops the image to 0 x 0. After that the preview is empty and Download does nothing. `sg-image-redact.js` and `sg-image-text.js` already ignore presses on their controls; the fix here does the same (`if (e.target.closest('.sg-crop-controls')) return;`).
6. **Crop's Apply accepts an empty selection.** A click without a drag makes a 0 by 0 selection, and Apply crops to it. Fixed here by doing nothing unless the selection has a width and height.
7. **The crop controls are cut off.** `.sg-crop-controls` has `bottom: -52px`, below the image, and the editor's `.sg-editor-preview` has `overflow: hidden`, so the controls cannot be seen. Fixed here with `bottom: 12px`, as the redact and text controls use.
8. **The crop and redact controls do not wrap at phone width.** With `white-space: nowrap` the first and last buttons are cut off on a 375px screen. Fixed here with `flex-wrap: wrap; width: max-content; max-width: calc(100% - 16px)`.

## Other observations (not changed here)

9. **Start Over at the top of the page** hides the editor but leaves the drop box showing the old file name, and choosing the same file again may not fire a change event, because the file input keeps its value.
10. **Pixelate is weak for text.** It uses blocks of about 10 pixels at the image's own scale; on a large image that can leave short text guessable. Saying so in the panel, or making the block size relative to the box, would help.
11. **The resize width and height have `max="10000"`** on the inputs, but typed values are not checked against it.
12. **The redact and text overlays need their CSS loaded before they size themselves.** A drag made in the first moment after selecting Redact can be lost (seen in an automated test; a person is unlikely to be that quick).
