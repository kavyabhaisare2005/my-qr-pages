# Ad-free QR Landing Page System

This is a static website: every QR code opens the same website with a different `?id=` value. The page reads that ID and displays the matching text/image from `content.js`.

## Files
- `index.html` — the public landing page shown after scanning.
- `content.js` — company name, logo path, and content for each QR ID.
- `admin.html` — a QR image generator for your published page URL.
- `assets/logo.svg` — replace with your company logo.
- `assets/sample-image.svg` — sample image used by the demo pages.

## 1. Personalize the pages
Open `content.js` in a text editor.

- Change `brandName` to your company name.
- Change `logo` to your logo file path.
- Edit the page entries under `pages`.
- Each key (`"001"`, `"002"`, `"003"`) is a QR ID.
- `title` and `message` are text shown on that page.
- `image` is optional. Use a path such as `assets/promo1.jpg`.
- `caption` is optional.

To add another QR page, copy an entry and give it a new ID, for example `"004"`.

Put your image files in the `assets` folder. Use simple filenames without spaces, e.g. `promo1.jpg`.

## 2. Publish free with GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a new public repository, e.g. `my-qr-pages`.
3. Upload all files and the `assets` folder from this project to the repository's root.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then Save.
7. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/my-qr-pages/`
8. Open that URL on your phone to test it.

GitHub Pages is static hosting. There are no ad placements added by this project. Hosting provider policies and availability can change, and the destination page itself is controlled by this project.

## 3. Generate the QR codes
1. Open `admin.html` locally in your browser (double-click it).
2. Paste your published website URL into the first field, including the final slash if present.
3. Enter IDs one per line, e.g. `001`, `002`, `003`, `004`.
4. Click **Generate QR codes**.
5. Download each PNG and test it with your phone.

The QR URL for ID 001 will look like:
`https://YOUR-USERNAME.github.io/my-qr-pages/?id=001`

The QR code points directly to your landing page URL. The page does not redirect through a QR provider.

## 4. Replacing your logo
Copy your logo image into `assets`, for example `company-logo.png`, then change:
`logo: "assets/company-logo.png"`

A square or near-square transparent PNG/SVG works best.

## 5. Important notes
- Use publicly accessible images included in the repository. Do not use private/local computer paths.
- If you update `content.js` or replace an image, the QR codes do not need to change because their URLs stay the same.
- Static QR codes cannot have their destination changed after printing. Here, the destination URL stays the same, while you can update the content shown for each ID by editing `content.js`.
- The QR generator page loads the QRCode.js library from a public CDN. It is only used by `admin.html` to draw QR images; it does not appear on the public scan pages. For fully offline QR generation, use a local copy of that library.
- Test every QR after publishing, including on a phone using mobile data.
