# Deploying this site

The files in this folder ARE the project root. `package.json` must sit at the
top level of your GitHub repository — not inside another folder. That is the
one thing that breaks the Vercel build.

## 1. Extract

Extract this zip. You should see `package.json`, `src` and `public` sitting
directly in the folder you extracted to — not inside a further subfolder.

Do not extract into OneDrive (Downloads, Documents and Desktop are often synced
to OneDrive). OneDrive keeps files as cloud placeholders and Git reads them as
empty, so files silently fail to commit. Use a path OneDrive does not touch:

    C:\Projects\vtk-citroen

## 2. Check these survived extraction

Two folders are named with square brackets. Next.js needs them for the model
and showroom pages, and some Windows extractors mishandle them. Confirm both
files exist before pushing:

    src\app\models\[slug]\page.tsx
    src\app\showroom\[slug]\page.tsx

If they are missing, re-extract with 7-Zip. Never rename these folders.

## 3. Publish to GitHub

In GitHub Desktop: File > Add local repository, and choose the folder that
CONTAINS package.json — the same folder this file is in. Publish as private.

Before pushing, check the Changes list includes `src/...` files. If `src` is
not listed, it will not reach GitHub and the build will fail.

## 4. Import to Vercel

Add New > Project > import the repo.

- Framework Preset: Next.js (Vercel detects this automatically when
  package.json is at the repo root — if it says "Other", the repo structure
  is wrong, so fix step 3 rather than overriding it here)
- Root Directory: ./
- Environment Variables: none
- Build settings: leave as they are

Deploy. It takes about two minutes and gives you a .vercel.app URL.

## 5. Domain

Show the client the .vercel.app URL first. Once approved, add vtkcitroen.in
under Settings > Domains and point the DNS at Vercel.

The domain is set in `src/lib/site.ts` as `SITE.url`. If the live domain ends
up different, change it there — it feeds the sitemap, canonical URLs and the
schema markup.

## 6. After the domain is live

- Google Search Console: verify the domain, submit vtkcitroen.in/sitemap.xml
- Google Business Profile: add the website link to all three listings

See HANDOVER.md for what is still outstanding in the site itself.
