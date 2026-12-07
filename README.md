# Siket Solutions

Bilingual (English and Amharic) website for Siket Solutions, an Addis Ababa digital services company founded by eight HiLCoE students: four Software Engineering students and four Computer Science students. “Siket” (ስኬት) means “success” in Amharic.

The company provides website design and development, web and mobile applications, Google Business Profile setup and management, local SEO, analytics and reporting, maintenance, and support.

## Development

Requires Node.js and npm.

## Run Locally

Install dependencies and run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) for English or [http://localhost:3000/am](http://localhost:3000/am) for Amharic.

Run `npm run lint` to lint the project and `npm run build` to create a production build.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Configuration

Set `WEB3FORMS_ACCESS_KEY` (free tier from [Web3Forms](https://web3forms.com)) to enable contact-form email delivery via `/api/contact`. Contact email defaults to `siketssolutions@gmail.com`; set `NEXT_PUBLIC_CONTACT_EMAIL` only to override it. Set `NEXT_PUBLIC_SITE_URL` to publish absolute canonical, sitemap, and robots URLs.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
