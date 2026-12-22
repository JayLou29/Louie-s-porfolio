# Personal Portfolio Website

## Open the website
1. Extract this ZIP file.
2. Open the `student-portfolio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Personalize your portfolio
1. Open `index.html`.
2. Search for `[YOUR NAME]`, `[YOUR COURSE]`, `[YOUR SCHOOL]`, dates, and sample journal text. Replace them with your real information.
3. Replace the sample image URLs in the `<img src="...">` attributes with local paths, for example `assets/images/profile.jpg`.
4. Put your photos in `assets/images/` and certificates in `assets/certificates/`.
5. For a certificate image, replace the certificate preview block with: `<img src="assets/certificates/my-certificate.jpg" alt="My educational tour certificate">`.
6. Save and refresh the browser.

The image upload buttons are previews for the current browser session. To make your chosen photos permanent on the published site, place the files in the assets folders and update the corresponding `src` paths in `index.html`.

## Folder structure
- `index.html` — all portfolio content
- `style.css` — design, layout, animations, responsive styles
- `script.js` — navigation, image previews, gallery lightbox, scroll reveal
- `assets/images/` — add your personal photographs here
- `assets/certificates/` — add certificate files here

## Deploy with Vercel
1. Create a GitHub account and a new repository, for example `my-personal-portfolio`.
2. Upload the contents of this folder to the repository (make sure `index.html` is at the repository root).
3. Sign in at https://vercel.com using GitHub.
4. Select **Add New → Project**, then import your repository.
5. For a plain HTML/CSS/JS site, choose **Other** if asked for a framework. Leave the build command blank and use `.` as the output directory if settings are required.
6. Click **Deploy**. Vercel will provide a `*.vercel.app` URL.
7. Open that URL and test every section. Your site remains available at that project URL while the Vercel project and account remain active; it is not a time-limited class preview.
8. Later, edit the files and push the changes to GitHub. Vercel will automatically redeploy the connected project.

Keep your portfolio content truthful and use photos/certificates you have permission to publish.
