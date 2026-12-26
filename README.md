screenshot:
![image](https://github.com/user-attachments/assets/32e3eee6-eefe-4c60-acbb-6812cf59bf15)

## New site

Run `npm install` once, then `npm run dev` and open http://localhost:3000. `npm run build` writes the static site to `out`.

### Publish an article

1. Write it in `src/content/writing/<slug>.mdx`.
2. Add or update its entry in `src/content/writing.ts`. An entry without a `date` shows as [Draft] and stays out of search results.
