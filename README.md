screenshot:
![image](https://github.com/user-attachments/assets/32e3eee6-eefe-4c60-acbb-6812cf59bf15)

## New site

Run `npm install` once, then `npm run dev` and open http://localhost:3000. `npm run build` writes the static site to `out`.

Every push to `main` builds the site and publishes it (`.github/workflows/deploy.yml`). This needs Settings > Pages > Source set to GitHub Actions.

`index.html`, `assets` and `me` in this folder are the previous site. The new site does not use them.
