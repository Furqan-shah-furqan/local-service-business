# Local Service Business Demo Website

A complete, reusable local-business sales demo built with Next.js, TypeScript, Tailwind CSS, and Lucide icons.

## Included

- Responsive sticky navigation and mobile menu
- Hero section with service trust signals and working contact actions
- Services, reasons to choose, statistics, process, gallery lightbox, reviews, service area, FAQ, CTA, and contact form
- WhatsApp enquiry form with client-side validation
- Floating WhatsApp action and mobile call/WhatsApp bar
- Editable metadata and LocalBusiness JSON-LD
- Local service images bundled in `public/images`
- Optional browser-based demo customizer
- Reduced-motion support and keyboard-accessible interactions

## Edit business content

All reusable content is stored in:

```text
data/business.ts
```

Update the business name, category, phone, WhatsApp number, email, city, working hours, services, reviews, gallery, service areas, statistics, SEO, and accent colour there.

The demo customizer is controlled by:

```ts
export const DEMO_MODE = true;
```

Set it to `false` before deploying a final client website.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run lint
npm run build
npm run start
```

## Deploy to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Replace `https://example.com` in `data/business.ts` with the final production domain.
5. Replace the demo reviews and project images with verified client content.

## Image credits

The bundled placeholder photos are sourced from Pexels and are intended for demo/presentation use. Review the current Pexels license and replace them with the client’s own project images before final publication.
