# Bechedaw.com: Community Buy & Sell Marketplace

Bechedaw.com is a full-stack, role-based marketplace where people buy and sell
pre-owned goods. It replaces scattered social media groups with one trusted,
searchable place: admin-verified sellers, moderated listings, secure Stripe
payments, buyer reviews and an AI shopping assistant.

## Live Links
- **Live site:** https://bechedaw-client-ten.vercel.app
- **API:** https://bechedaw-server-ten.vercel.app
- **Client repository:** https://github.com/rabin-majumdar/bechedaw-client
- **Server repository:** https://github.com/rabin-majumdar/bechedaw-server

## Test Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bechedaw.com | ******** |
| Seller (approved) | seller@bechedaw.com | ******** |
| User (buyer) | buyer@bechedaw.com | ******** |

Stripe is in test mode. Pay with card `4242 4242 4242 4242`, any future expiry date and any CVC.

## Key Features
- **Three roles** (Admin, User/Buyer, Seller) with strict role-based access control
- **Seller verification:** register as a seller or apply later with a business document; the admin approves or rejects
- **Moderated listings:** every new or edited listing needs admin approval before it goes public
- **Advanced search:** keyword, category, price range, condition and location filters, sorting and pagination, all handled by MongoDB queries on the backend
- **Secure payments:** Stripe Checkout with server-side verification, amounts always read from the database, duplicate-payment protection and automatic refund if an item sells twice
- **Order lifecycle:** pending, confirmed, shipped, delivered, with timeline, refund requests and admin refunds
- **Reviews:** only for delivered orders, once per order; seller ratings are aggregated
- **Three dashboards** with charts built from MongoDB aggregation pipelines
- **Notifications** for approvals, orders, payments and reviews
- **Wishlist**, testimonials, custom 404 and unauthorized pages, skeleton loaders and toasts
- **Bechedaw Assistant:** a Gemini-powered chatbot that recommends only real listings from the database
- Fully responsive, with a unique "Terracotta Bazaar" visual identity

## Tech Stack
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Recharts,
BetterAuth (MongoDB adapter, JWT), Express.js, MongoDB, Stripe, Google Gemini.

## Authentication Flow
BetterAuth runs in this Next.js app and stores sessions in MongoDB. The JWT plugin
issues short-lived tokens; the Express API verifies them against this app's JWKS
endpoint and re-checks the user's role, seller status and ban state in the
database on every request.

## Environment Variables
See `.env.example`. Never commit real secrets.

## Run Locally
    npm install
    cp .env.example .env.local   # fill in the values
    npm run dev

## npm Packages
`next`, `react`, `react-dom`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`,
`framer-motion`, `recharts`, `lucide-react`, `sonner`, `tailwindcss`,
`class-variance-authority`, `clsx`, `tailwind-merge`, `typescript`
(plus the shadcn/ui component dependencies listed in `package.json`).