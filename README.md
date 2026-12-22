# veerukashyap.in

Plain HTML, CSS and JavaScript. No build step, packages, paid services or APIs.

## Preview
Open `index.html` in a browser.

## Put it live
1. In your GitHub repository, make a new branch so the current site stays safe.
2. Check what the repository uses. If you see `package.json`, `_config.yml` or similar,
   your site uses a framework: stop and get these files adapted to it first.
3. Copy the contents of this folder to the folder your site is published from.
   Keep your existing `CNAME` file and deployment settings (none are included here).
4. Test, then merge the branch.

## Add your details (`config.js`)
- WhatsApp number, email and social links. Until then the site shows placeholders
  and the contact form says the message was not sent.

## Add your work (`config.js`)
- Put videos in `assets/video/`, then set `mp4: "assets/video/name.mp4"`.
  Keep files small (under 25 MB if you upload through the GitHub website).
- `youtube`, `external`, `demo` and `image` are also supported.
- "My Video Reel" links to your Google Photos album. Add an `mp4` to play it on the site.
- Set `concept: false` only for real work you are allowed to show.

## Status
Done: all sections, filters, video player, mobile menu, contact handoff.
Tested in headless Chromium at 320, 390, 820, 1040 and 1440 px wide.

Still to do:
- [ ] Merge into the existing repository (it was not available when this was built)
- [ ] Compare with the reference image (it was not attached)
- [ ] Add contact details and social links
- [ ] Replace concepts with real work
- [ ] Check on a real phone, in Safari, and test fullscreen
