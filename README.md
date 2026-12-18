# Forma — put it online and install it on your phone

You only need to do steps 1–5 once. It's free.

## 1. Make a GitHub account
Go to github.com on your MacBook and sign up (free).

## 2. Create a repository
Click **+** (top right) → **New repository**.
- Repository name: `forma`
- Choose **Public** (GitHub Pages is free for public repositories — your *data* stays on your phone, only the app's code is public)
- Click **Create repository**.

## 3. Upload the app
On the new repository page, click **uploading an existing file**.
Unzip `forma-website.zip`, open the folder, select **everything inside it** (index.html, sw.js, manifest.webmanifest, zxing.min.js, the `data` and `icons` folders, and the other files) and drag it all into the upload box.
Wait for the files to finish uploading, then click **Commit changes**.

Check that the `data` and `icons` folders appear in the file list. If they didn't upload, drag those two folders in again.

## 4. Turn on GitHub Pages
In the repository: **Settings** → **Pages** (left menu).
Under *Build and deployment*: Source **Deploy from a branch**, Branch **main**, folder **/ (root)** → **Save**.
After a minute or two the page shows your link, e.g. `https://yourname.github.io/forma/`.

## 5. Install on iPhone (you and your cousin)
1. Open the link in **Safari**.
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Open Forma **from the Home Screen icon** and set up your profile there.

The Home Screen app keeps its own data, separate from Safari — so set up inside the installed app, not in the Safari tab.
Each phone's data is private to that phone. Use **Profile → Back up** now and then and paste the text into Notes (it syncs with iCloud).

## Updating the app later
Upload the changed files to the same repository (they replace the old ones), and change `forma-v1` to `forma-v2` (and so on) at the top of `sw.js` so phones fetch the new version. Close and reopen the app twice to see the update.

## Good to know
- Online food search and barcodes use Open Food Facts, so they need internet. Everything else works offline once the app has been opened once.
- The camera barcode scanner asks for camera permission the first time.
- See CREDITS.md for data sources and licences.
