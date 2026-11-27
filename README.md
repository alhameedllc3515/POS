# Point of Sale: hosted version (GitHub Pages)

The app page is hosted on GitHub Pages. Each shop's data stays in **that shop's own Google Sheet**, through its own Apps Script.
GitHub stores only these files: no sales or customer data.

## Files

| File | What it is |
|---|---|
| `index.html` | The app. The same file also still works as `Index.html` inside Apps Script. |
| `sw.js` | Offline helper: keeps a copy of the app on each device so it opens without internet. |
| `manifest.webmanifest`, `icon-*.png` | Let phones and tablets install it as an app (home-screen icon, full screen). |

`Code.gs` does **not** change. Every shop keeps the Code.gs it already has.

## Put it online (one time, about 5 minutes)

1. Sign in at github.com and create a new **public** repository, for example `pos`.
2. **Add file → Upload files**, drag in all the files from this folder, then **Commit changes**.
3. **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and **/ (root)**, then **Save**.
4. After a minute or two the address appears at the top of that page, like `https://YOUR-NAME.github.io/pos/`. This is the app address for every shop.

## Set up a shop

1. In the shop owner's Google account: create the Apps Script project with `Code.gs`, run `setup` once, then
   **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access: **Anyone***. Copy the link ending in `/exec`.
   (Choosing *Anyone with a Google account* instead stops the app from connecting.)
2. Open the app address on the owner's device, paste the `/exec` link, leave the shop key empty, and press **Connect**.
   The setup wizard creates the shop key and the Google Sheet.
3. On the last step, other phones and tablets scan the **QR code** and open already connected to the shop.
   You can find the QR code again any time in **Settings → Google Sheet sync → Add another phone or tablet**.

## Install on a device
- **Android / Windows / Mac (Chrome or Edge):** Settings → **Install the app**, or the browser's menu → *Install app*.
- **iPhone / iPad:** in Safari, tap **Share → Add to Home Screen**.

## Updating the app later
Upload the new `index.html` to the same repository (replace the old one). Each device picks it up the next time it is opened
with internet, and uses it from the time after that. Sales waiting on a device are not affected.

## Notes
- The QR link carries the shop key after the `#`. Browsers never send that part to GitHub, and the app removes it from the address bar after reading it.
  Still, share the QR code and link only with your own staff.
- A device already connected to one shop will not switch shops just by opening another shop's link. Change it in Settings.
