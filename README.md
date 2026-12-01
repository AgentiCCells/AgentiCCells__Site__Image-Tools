# Image Tools

Convert, resize, crop, redact and add text to images in your browser. The image is opened and edited on your device by your browser's canvas; this site never sees it.

- Live at https://image-tools.agenticcells.site (version at /version.json). The domain is one setting: `domain` in `site.config.json`.
- No tracking, no analytics, no third-party scripts, no cookies, no ads. This site makes no requests to other hosts. The /how-to-check/ page shows every request, recorded in a headless browser with the tool used once.
- Self-contained: everything the site needs is in this repository. It loads nothing from any other site, including the tools hub.
- Part of [Tools](https://tools.agenticcells.site), a family of single-purpose browser tools, made by the AgentiCCells tools team (see the hub's `team/`), instructed by Dinis Cruz.

## Where the tool comes from

The tool is copied from [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) (Apache-2.0) at commit `a905a5c`. `vendor/vendor.json` lists the files and every change; `scripts/vendor.mjs` applies them; `vendor/MANIFEST.json` records each file's hash before and after, and the validator checks those hashes. The upstream licence is in `vendor/LICENSE-SGraph-AI__Tools`; see `NOTICE`.

The upstream page can also send the result to SG/Send, a file-sharing service on another host. This site removed that feature, so the tool here can only download. `upstream-notes/README.md` lists every change and the reasons.

## How it is built

- `src/` holds the vendored tool (under `en-gb/`, `core/`, `components/` and `_common/`, the paths the tool expects) and this site's own assets.
- `content/*.md` holds the documentation pages. `scripts/build.mjs` copies `src/` to `_site/` and runs `scripts/pages.mjs`, which renders the pages and puts the site's header and footer around the tool page.
- Gates: `scripts/validate.mjs`, `scripts/leak-scan.mjs`, `scripts/privacy-check.mjs` (uses the tool once via `scripts/use-tool.mjs`: opens a test PNG, resizes it, converts it to JPEG, downloads it and checks the file), `scripts/check-commits.mjs`, `scripts/check-signatures.mjs`, `scripts/check-symlinks.mjs`.
- Release: `scripts/release.sh` runs every gate, then pushes to dev; CI deploys to GitHub Pages and tags v0.1.N.

## Fork and run your own

You need Node 22 and git to build. The site itself has no dependencies. Two check tools need Playwright with Chromium: the privacy check and the share card. Install them with `npm install --no-save playwright` then `npx playwright install chromium`; `node_modules/` is in `.gitignore`, so the install is never committed. The signature check needs `ssh-keygen` (OpenSSH 8.2 or later).

1. **Fork** this repository on GitHub, or clone it: `git clone https://github.com/AgentiCCells/AgentiCCells__Site__Image-Tools`.
2. **Change** these:
   - `site.config.json`: `domain` (your host name), `hub` (or remove the key to drop the links to the hub), `name`, `card_line` and `css_fixes`.
   - `content/*.md`: the pages use `{{DOMAIN}}`, `{{REPO}}` and `{{HUB}}`, filled in from `site.config.json` and `hub.json`. The FAQ's "Who made this?" answer names the AgentiCCells team and Dinis Cruz; rewrite it for your own.
   - `hub.json`: `live_address`, `version_from`, `repository` and `owner`. Pages take the source links from `repository`. The validator checks `owner` is AgentiCCells; change that line in `scripts/validate.mjs` for your own organisation.
   - The share card: run `node scripts/share-card.mjs` after changing the domain.
   - `team/keys.json`: the signed-commit check trusts only the keys listed there. Publish your own key, commit it, and set `TRUSTED_BASE` in `scripts/check-signatures.mjs` and `CHECKER_COMMIT` in `scripts/release.sh` and `.github/workflows/pages.yml` to your commits. The entry format is the public bundle that `sgit pki export` prints (sgit is the SGraph command-line tool); any ECDSA P-256 public key in PEM form under `bundle.sign` works, with the matching private key set as git's `user.signingkey` and `gpg.format ssh`.
3. **Build** and check: `node scripts/build.mjs`, then `node scripts/privacy-check.mjs --write` (records the request list shown on /how-to-check/), then `node scripts/build.mjs` again, `node scripts/validate.mjs` and `node scripts/leak-scan.mjs`. Serve `_site/` with any static server, for example `python3 -m http.server -d _site`. The tool loads its parts as JavaScript modules, so open it over HTTP or HTTPS, not from a `file://` address.
4. **Update the tool** (optional): clone SGraph-AI__Tools, check out the commit in `vendor/vendor.json` (or change it there and review the edits), and run `node scripts/vendor.mjs <path>`.
5. **Deploy**: `_site/` is plain files; any static host works. On GitHub Pages, set Pages to "GitHub Actions", set your custom domain in the Pages settings with a CNAME record pointing to `<owner>.github.io`, and push to `dev`.

## Licences

Code Apache-2.0; text and images CC BY 4.0. The vendored tool keeps its Apache-2.0 licence.
