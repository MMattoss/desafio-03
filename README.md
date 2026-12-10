# Furniro

Furniro is a furniture storefront I built as the third challenge during my scholarship at Compass UOL. My main goal was to put what I had learned about React and TypeScript into practice and gain hands-on experience deploying a web application. I originally hosted the site on an Amazon EC2 instance and stored the image assets in an Amazon S3 bucket.

[Original Furniro design in Figma](https://www.figma.com/design/E1F9AbyIRppkO2Ro1oP2tj/Desafio-3?node-id=0-1&p=f)

## Features

- Home page with featured products and an image carousel
- Product catalog with pagination
- Shopping cart with quantity controls
- Sign-in and sign-up with Clerk, plus a protected checkout page

The app uses React, TypeScript, and Vite, with React Router for navigation, Redux Toolkit for cart state, and Tailwind CSS and daisyUI for styling.

## Run locally

1. Install dependencies with `npm ci`.
2. Create a `.env.local` file in the project root and set `VITE_CLERK_PUBLISHABLE_KEY` to the publishable key from your Clerk application.

   ```dotenv
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   ```

3. Run `npm run dev` and open the local URL printed by Vite.

This version bundles the available images from `src/assets`. The app requests `/products` from the current origin and falls back to the eight products in `products.json` if the request fails. To use a separate catalog API, set `VITE_PRODUCTS_API_URL` to its HTTPS base URL in `.env.local`.

## Build and preview

```sh
npm run build
npm run preview
```

The production build is generated in `dist/`. Run `npm run lint` to check the source.
