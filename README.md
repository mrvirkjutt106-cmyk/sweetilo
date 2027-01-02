# Sweetilo — Homemade Bakery

**Baked on Cloud9, delivered to your heart.**

A responsive storefront for Sweetilo, a homemade bakery in Lahore, Pakistan. The current menu focuses on **cakes, chicken bread, nuggets, fries, and brownies**.

## Experience

The site uses warm cream, Sweetilo purple, soft lavender, editorial serif headings, and generous product imagery. Customers can browse the menu, choose items for an order request, and continue the conversation with Sweetilo on WhatsApp.

Prices, portions, availability, and delivery or collection details are confirmed with the bakery. A website request or a WhatsApp draft is not a confirmed order or a completed payment.

## Stack

- Next.js 15 App Router and React 19
- Tailwind CSS
- Lucide icons
- Shared catalog data and React context for the order bag

See `package.json` and `package-lock.json` for the installed dependencies and exact versions.

## Local setup

Use Node.js 20 or newer and npm 10 or newer.

```bash
git clone https://github.com/mrvirkjutt106-cmyk/sweetilo.git
cd sweetilo
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm run start
```

The production server also uses port 3000 by default. Deployment is compatible with Vercel’s Next.js support.

### Contact configuration

The shared WhatsApp helper is in `lib/site.js`. To replace the existing business number, set the following in `.env.local` or the deployment environment, using an international number with digits only:

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=923008457933
```

WhatsApp links contain a message for the customer to review and send. The website does not silently send messages.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Bakery introduction, product discovery, and ordering guidance |
| `/menu` | The five-category menu |
| `/category/[slug]` | Individual category pages |
| `/custom-order` | A custom-cake request with date, servings, and design details |
| `/checkout` | Review an order request before continuing to WhatsApp |
| `/about` | The homemade bakery story |
| `/reviews` | Share feedback directly through WhatsApp |

The feedback page does not display fabricated reviews, ratings, or verification badges. It opens a draft message rather than pretending to publish feedback to a review service.

## Project organization

- `app/`: routes, shared layout, and global styles
- `components/`: navigation, footer, menu, product, and order components
- `context/`: shared order state
- `data/data.js`: menu categories and products
- `lib/site.js`: public contact helpers and formatting
- `lib/order.js`: validated bag persistence, selection limits, local dates, and WhatsApp message builders
- `public/`: brand and food artwork
- `.agents/rules/sweetilo-brand.md`: current product and brand guidance

## Content and image provenance

The redesign retains existing Sweetilo logo and cake artwork from this repository. New food images are AI-generated illustrations of the menu categories; they are not photographs of actual fulfilled Sweetilo orders. Replace illustrative images with the bakery’s own accurate product photographs when available.

Keep product descriptions, prices, portion sizes, delivery terms, opening hours, and dietary or ingredient claims grounded in information confirmed by the owner. Do not reintroduce the retired cookies, dessert cups, specialty drinks, or other old catalog categories without a new business brief.

## Keeping the storefront current

Update the shared catalog and contact helpers when the bakery changes its offerings or contact details. Current prices and portions can be added once supplied by the owner. The custom-cake form retains the existing three-day notice period; availability and fulfillment are confirmed in conversation.

Bag selections are stored locally as product IDs, quantities, and notes. Distinct notes stay on separate lines, and retired products cannot reappear from old saved bags. Customer contact details are used to prepare a WhatsApp draft and are not stored as website orders.
