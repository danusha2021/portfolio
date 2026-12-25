# Danusha Sivathasan

A single-page portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide. Fonts ship locally.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` before release. Use `npm start` to review the production build.

## Content and assets

Edit `app/content.ts`. Put files under `public/assets` and enter their paths starting with /assets. Leave optional fields empty to keep the default presentation.

| Field | Example | Default |
| --- | --- | --- |
| bio.portrait | /assets/profile/danusha.png | Initials in the hero until a square portrait is supplied. |
| bio.cv | /assets/cv/Danusha_Sivathasan_CV.pdf | Required PDF for Download CV |
| projects[].image | /assets/projects/tatavision.webp | Text and icon |

Review all files for personal identifiers, signatures and location metadata before adding them. Public files can be accessed directly. The first project is featured. Icons follow array order in app/page.tsx. The abstract background uses CSS. Theme colours and responsive styles live in app/style.css.

## Vercel

After design approval, import danusha2021/portfolio into Vercel, select the approved production branch and keep the Next.js preset, repository root and default build settings. No environment variables are needed. Check deployment protection settings before deploying. Connecting Git can trigger automatic deployments.

## Adding a screenshot

Save a screenshot under `public/assets/projects/` and set the matching project’s `image` in `app/content.ts` to a path such as `/assets/projects/sparkling.webp`. The image appears above Technologies at its original aspect ratio. Leave the field empty to omit it.

## Research and competition evidence

Add conference photos to `public/assets/research/`, certificates to `public/assets/certificates/` and competition photos or results to `public/assets/competitions/`. In `app/content.ts`, add entries to the relevant `evidence` array on `paper`, `innorbit` or the RUSLXtreme entry. Use the format `{src: "/assets/research/photo.webp", label: "Descriptive caption"}` with real filenames and captions. Images open at full size. Label PDF links with (PDF). Empty arrays hide the gallery.

## CV privacy

The Download CV button links directly to the reviewed PDF at `bio.cv`. Keep private originals outside the repository.
