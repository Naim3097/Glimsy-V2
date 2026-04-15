# Glimsy — Improvement & Revamp Plan

> **Webapp audit + roadmap to align with the 3-category product model and future creator app.**

---

## 1. Current State Summary

### What We Have (Webapp)

| Area | Status | Files |
|---|---|---|
| **Home / Discovery** | ✅ Built | `page.tsx` — Hero, categories, creators grid, Instagram-style feed, newsletter |
| **Influencer Profile** | ✅ Built | `[username]/page.tsx` — Cover, avatar, stats, bio, IG carousel, featured products, story |
| **Influencer Shop** | ✅ Built | `[username]/shop/page.tsx` — Filter by category, sort, product grid, wishlist icon |
| **Product Detail** | ✅ Built | `[username]/shop/[product-slug]/page.tsx` — Gallery, curator note, variants, add-to-cart, reviews |
| **Cart Drawer** | ✅ Built | `CartDrawer.tsx` — Slide-in, grouped by influencer, qty stepper |
| **Cart Page** | ✅ Built | `cart/page.tsx` — Full cart, promo code, upsells, trust badges |
| **Checkout** | ✅ Built | `checkout/page.tsx` — 3-step flow (Contact → Shipping → Payment), order summary |
| **Order Confirmation** | ✅ Built | `order/confirmation/[order-id]/page.tsx` — Thank you, tracking steps, creator note |
| **Layout** | ✅ Built | Navbar, Footer, CartContext (client-side state) |
| **Data Layer** | ⚠️ Mock only | `lib/data.ts` — Hardcoded influencers, products (8), reviews (3) |

### Tech Stack
- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- TypeScript
- No database, no auth, no API routes, no backend

### Current Product Categories (in data)
```
Baju · Seluar · Skirt · Scarf
```
These are garment types — **not** the 3 business categories Glimsy needs.

---

## 2. The 3 Product Categories Glimsy Needs

The core Glimsy model is built around **three types of products** an influencer can sell:

| Category | What It Is | Who Benefits |
|---|---|---|
| **Preloved** | Second-hand items the influencer personally owns and is selling | Sustainable, trust-driven, unique |
| **Influencer's Products** | Products branded/owned by the influencer (their own line) | Direct brand revenue |
| **Affiliate Products** | Third-party products the influencer curates and earns commission on | Discovery + commission |

### What Needs to Change

Currently the data model distinguishes only `isOwn: true/false` (Her Brand vs Curated Pick). This needs to expand to a **3-way product type**:

```ts
type ProductType = "preloved" | "own-brand" | "affiliate";
```

Each type has different UI treatment, pricing behaviour, and inventory rules:

| | Preloved | Own Brand | Affiliate |
|---|---|---|---|
| **Stock** | 1 of each (unique) | Multiple units, managed inventory | External stock (link-out or synced) |
| **Pricing** | Influencer sets price | Influencer sets price + margins | External price, commission tracked |
| **Condition** | Shows condition badge (Like New, Gently Used, etc.) | New | New |
| **Badge** | "Preloved" | "Her Brand" | "Partner Pick" |
| **Checkout** | Via Glimsy | Via Glimsy | Via Glimsy or external redirect |
| **Returns** | Final sale / limited | Standard returns | Depends on partner |

---

## 3. Webapp Improvements Required

### 3.1 Data Model Revamp

**`lib/data.ts` → expand `Product` interface:**

```ts
interface Product {
  // ... existing fields
  productType: "preloved" | "own-brand" | "affiliate";  // replaces isOwn
  condition?: "like-new" | "gently-used" | "well-loved"; // preloved only
  affiliateUrl?: string;                                  // affiliate only
  commission?: number;                                    // affiliate only (percentage)
  stockCount?: number;                                    // own-brand: units, preloved: always 1
  isUnique?: boolean;                                     // preloved: true
}
```

### 3.2 Home Page Updates

- **Category section** should show the 3 Glimsy categories (Preloved / Own Brand / Affiliate) prominently alongside garment-type filters
- Add a **"Preloved Finds"** featured section — this is a unique Glimsy differentiator
- Add a visual distinction in the feed carousel showing which product is preloved vs own brand vs affiliate

### 3.3 Influencer Profile Page

- Add **tab navigation**: `All · Preloved · My Brand · Curated Picks`
- Show a **"Preloved" callout** if the influencer has items — this drives urgency (one-of-a-kind)
- Stats bar: add "Preloved Items" count

### 3.4 Shop Page

- Update category filter pills to include the 3 product types alongside garment categories
- **Visual badges per card:** distinct colours for Preloved (green/earth), Own Brand (rose), Affiliate (blue/neutral)
- Preloved items show a **condition badge** and "1 left" indicator
- Affiliate items show **"Partner Product"** label with subtle affiliate disclosure

### 3.5 Product Detail Page

- **Preloved products:** show condition, "Only 1 available", possibly photos of actual item wear
- **Affiliate products:** FTC-compliant affiliate disclosure, possible external link
- Curator note stays for all — it's the Glimsy differentiator

### 3.6 Cart & Checkout

- Preloved items in cart should show "Unique item — cannot be restocked" notice
- Group cart items by product type for clarity
- Affiliate items: handle checkout flow (internal vs external redirect)

### 3.7 Global UI/UX Refinements

| Area | Improvement |
|---|---|
| **Search** | Add a search bar to Navbar — currently no search functionality |
| **Wishlist** | Persist wishlist (currently hearts have no save logic) |
| **Auth placeholder** | Add login/signup UI shells (will connect to backend later) |
| **Currency** | Currently hardcoded `$` — prepare for MYR/multi-currency |
| **Image optimization** | Replace `<img>` tags with Next.js `<Image>` for performance |
| **SEO** | Add per-page metadata (dynamic OG tags for products/profiles) |
| **Loading states** | Add skeleton loaders for pages |
| **Responsive polish** | Audit all pages on mobile breakpoints |
| **Accessibility** | Improve focus states, aria labels, keyboard navigation |
| **Empty states** | Shop with no products, profile with no content |
| **Error pages** | Custom 404 and error boundary pages |

---

## 4. Preparing for the Creator App (Future)

The creator/influencer app (mobile, like simplified WooCommerce) will need the webapp to expose:

### 4.1 API-Ready Architecture

The webapp currently has **zero API routes**. Before the app can work, we need:

| API Endpoint (future) | Purpose |
|---|---|
| `GET /api/products` | List products for a creator |
| `POST /api/products` | Create product (from app) |
| `PUT /api/products/[id]` | Update product |
| `DELETE /api/products/[id]` | Remove listing |
| `GET /api/orders` | Creator's orders |
| `PUT /api/orders/[id]/status` | Update order status |
| `GET /api/inventory` | Stock levels |
| `PUT /api/inventory/[id]` | Update stock |
| `GET /api/analytics` | Sales, views, conversion |
| `POST /api/auth/*` | Auth flows |

### 4.2 Database Schema (to be added)

Currently all data is in `lib/data.ts`. The app requires a real database. Recommended structure:

- **Users** — both customers and creators
- **Creators** — extends user, has shop settings
- **Products** — all 3 types, linked to creator
- **Orders** — linked to customer, contains line items
- **OrderItems** — individual products in an order
- **Inventory** — stock tracking per product/variant
- **Reviews** — linked to product and customer
- **Analytics** — views, clicks, conversions

### 4.3 What the Creator App Will Manage

The app is a simplified WooCommerce for influencers with **3 product slots**:

| Feature | Description |
|---|---|
| **Dashboard** | Sales today, pending orders, low stock alerts |
| **Preloved Listings** | Quick photo → price → condition → list flow |
| **Own Products** | Inventory management, variant control, pricing |
| **Affiliate Products** | Link input, commission tracking, product import |
| **Order Management** | View, confirm, ship, track orders |
| **Inventory** | Real-time stock, low-stock alerts, restock reminders |
| **Profile Editor** | Bio, cover, avatar, social links, story |
| **Analytics** | Which products sell, which get views, conversion rates |

### 4.4 What to Build NOW to Be Ready

| Action | Why |
|---|---|
| Adopt the 3-category `productType` in data model | App will create products with this field |
| Add `stockCount` / inventory fields | App needs to manage stock |
| Create API route stubs (`/api/*`) | Even if mock, establishes contract |
| Add auth placeholder (NextAuth or similar) | App auth will mirror web auth |
| Use a consistent product ID strategy (UUID) | App and web must share IDs |
| Move data to a DB (Supabase / Planetscale / Prisma) | App cannot read from `lib/data.ts` |

---

## 5. Priority Roadmap

### Phase 1 — Immediate (Webapp Polish)
1. ✏️ Expand `Product` type with `productType`, `condition`, `stockCount`
2. ✏️ Update mock data with preloved + affiliate examples
3. ✏️ Update product badges across all pages (3 types)
4. ✏️ Add search bar to Navbar
5. ✏️ Replace `<img>` with `<Image>` everywhere
6. ✏️ Add login/signup UI placeholders
7. ✏️ Custom 404 page

### Phase 2 — Data Layer
1. Set up database (Supabase or Prisma + Planetscale)
2. Migrate mock data to DB
3. Create API routes for products, creators, orders
4. Add auth (NextAuth)

### Phase 3 — Enhanced Webapp
1. Working search with results page
2. Persistent wishlist (DB-backed)
3. Real checkout with Stripe/payment integration
4. Order tracking with email notifications
5. SEO + dynamic OG images

### Phase 4 — Creator App (Separate Project)
1. React Native / Flutter app
2. Connects to same API as webapp
3. Simplified product management (3 categories)
4. Order + inventory dashboard
5. Push notifications for new orders

---

## 6. File Structure After Revamp

```
src/
  app/
    globals.css
    layout.tsx
    page.tsx                          # Home — updated categories
    not-found.tsx                     # Custom 404
    [username]/
      page.tsx                        # Profile — with product type tabs
      shop/
        page.tsx                      # Shop — 3 product type filters
        [product-slug]/
          page.tsx                    # PDP — type-aware badges/layout
    cart/
      page.tsx
    checkout/
      page.tsx
    order/
      confirmation/[order-id]/
        page.tsx
    auth/                             # NEW — login/signup shells
      login/page.tsx
      signup/page.tsx
    api/                              # NEW — API route stubs
      products/route.ts
      orders/route.ts
      auth/[...nextauth]/route.ts
  components/
    home/
      FeedCarousel.tsx
      PrelovedHighlights.tsx          # NEW — preloved section
    layout/
      CartDrawer.tsx
      Footer.tsx
      Navbar.tsx                      # Updated — search bar
      SearchModal.tsx                 # NEW
    profile/
      InstagramCarousel.tsx
      ProductTypeTabs.tsx             # NEW
    product/
      ProductBadge.tsx                # NEW — reusable type badge
      ConditionBadge.tsx              # NEW — preloved condition
    ui/
      Skeleton.tsx                    # NEW — loading states
  context/
    CartContext.tsx
    AuthContext.tsx                    # NEW — auth placeholder
  lib/
    data.ts                           # Updated types
    db.ts                             # NEW — database client (future)
    utils.ts                          # NEW — shared helpers
  types/
    index.ts                          # NEW — shared TypeScript types
```

---

*This document serves as the single source of truth for Glimsy webapp improvements and readiness for the creator app.*
