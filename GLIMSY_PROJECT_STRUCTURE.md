# Glimsy — Project Structure & Page Flow

> **Glimsy** is an influencer-led beauty marketplace. Think Instagram meets Shopify — where women discover, trust, and buy beauty products through creators they follow and love.

---

## Brand Overview

| Attribute | Detail |
|---|---|
| **Platform Name** | Glimsy |
| **Niche** | Beauty & Skincare (women-centric) |
| **Model** | Influencer storefronts — own products + affiliate |
| **Vibe** | Personal, editorial, high-trust, soft luxury |
| **Inspiration** | Instagram shopping UX + creator-first commerce |

---

## Core User Flow

```
Discovery (Feed / Search)
        ↓
Influencer Profile Page
        ↓
Influencer Shop Page
        ↓
Single Product Page
        ↓
Add to Cart (Cart Drawer / Cart Page)
        ↓
Checkout Page
        ↓
Thank You / Order Confirmation Page
```

---

## Pages — Full Breakdown

---

### 1. Profile Page
**Route:** `/[influencer-username]`

The influencer's personal brand page. This is the first impression — it must feel editorial and personal, not generic.

#### Sections
| Section | Description |
|---|---|
| **Hero / Cover** | Full-width cover photo + avatar, name, tagline (e.g. "Skincare Minimalist") |
| **Bio Block** | Short bio (2–3 lines), location, skin type/tone if shared |
| **Stats Bar** | Followers, Products Listed, Total Sales (social proof) |
| **Category Pills** | Filter tabs: All · Skincare · Makeup · Haircare · Fragrance · Wellness |
| **Featured / Pinned Products** | 2–3 hero product cards, manually curated by influencer |
| **Shop Preview Grid** | 6–9 product cards leading to full shop |
| **Content Feed** | Instagram-style post grid (look + product tag) |
| **About / Story** | Longer brand story, values, how they vet products |
| **Follow / Share** | Follow CTA, social links (IG, TikTok, YouTube) |

#### Key UI Notes
- Profile layout inspired by Instagram but with a shop-first hierarchy
- "Shop" tab is the primary CTA above the fold
- Verified creator badge for authenticated influencers
- Soft pink / champagne / warm neutral palette for beauty brand alignment

---

### 2. Shop Page
**Route:** `/[influencer-username]/shop`

The influencer's full product catalogue.

#### Sections
| Section | Description |
|---|---|
| **Shop Header** | Influencer mini-profile (avatar, name), shop description |
| **Filter Bar** | Category, Price range, Skin type, Rating, In stock toggle |
| **Sort Controls** | Best selling · Newest · Price Low–High · Most loved |
| **Product Grid** | Responsive card grid (2 col mobile / 3–4 col desktop) |
| **Product Card** | Thumbnail, name, price, rating stars, "Add to Cart" quick action |
| **Pagination / Infinite Scroll** | Load more or paginated navigation |
| **Affiliate Label** | Subtle badge: "Curated Pick" vs "Her Brand" to distinguish own vs affiliate |

#### Key UI Notes
- Cards should feel editorial — slightly tall images, soft shadows, minimal text
- Quick-add to cart without leaving the shop page
- Wishlist / Save icon on product cards
- Sticky filter bar on scroll

---

### 3. Single Product Page
**Route:** `/[influencer-username]/shop/[product-slug]`

The make-or-break conversion page. Combines product detail with influencer trust signals.

#### Sections
| Section | Description |
|---|---|
| **Image Gallery** | Multi-image carousel / zoom — include lifestyle + flat lay shots |
| **Product Header** | Name, brand (if affiliate), price, rating summary |
| **Curator Note** | Influencer's personal note — why she recommends this product (key differentiator) |
| **Variant Selector** | Shade / Size / Quantity picker |
| **Add to Cart CTA** | Primary button — sticky on mobile scroll |
| **Buy Now** | Secondary button — skip cart, go straight to checkout |
| **Product Details** | Full description, ingredients, how to use |
| **Key Benefits** | Icon + text benefit pills (e.g. "Fragrance Free", "Cruelty Free") |
| **Skin Match** | "Works best for: Dry · Sensitive skin" matcher |
| **Reviews** | Star breakdown, review cards with skin type filter |
| **You May Also Like** | Related products from same influencer shop |
| **More From [Influencer]** | Cross-sell from her other categories |

#### Key UI Notes
- "Curator Note" section is the biggest trust driver — must be visually distinct (quote card style)
- Sticky bottom bar on mobile: price + "Add to Cart"
- Affiliate disclosure where required (FTC compliance)
- Breadcrumb: Home → [Influencer] → Shop → [Product Name]

---

### 4. Cart Page
**Route:** `/cart`

Also accessible as a **slide-in Cart Drawer** from any page.

#### Sections — Cart Drawer (Quick View)
| Section | Description |
|---|---|
| **Drawer Header** | "Your Bag (3)" + close button |
| **Line Items** | Thumbnail, name, influencer name, variant, qty stepper, remove |
| **Curator Labels** | Which influencer each item is from |
| **Order Summary** | Subtotal, estimated shipping note |
| **Promo Code Field** | Collapsible coupon/discount field |
| **Checkout CTA** | "Proceed to Checkout" — full width button |
| **Continue Shopping** | Secondary link back |

#### Sections — Full Cart Page
All drawer sections expanded + upsell block:

| Section | Description |
|---|---|
| **Upsell / Frequently Bought Together** | "Complete your routine" product suggestions |
| **Gift Wrap Option** | Optional gift packaging toggle |
| **Trust Badges** | Free returns · Secure checkout · Authentic products |

#### Key UI Notes
- Cart drawer fires on every "Add to Cart" action — keeps user in context
- Group items by influencer shop for clarity
- Show savings if discount applied

---

### 5. Checkout Page
**Route:** `/checkout`

Clean, focused, distraction-free. No nav bar. Trust signals throughout.

#### Sections / Steps
Checkout is a **single-page multi-step flow** or classic stepped flow:

| Step | Fields |
|---|---|
| **1. Contact** | Email, Subscribe to [Influencer] updates (opt-in) |
| **2. Shipping** | Full name, address, city, postcode, country, phone |
| **3. Delivery Method** | Standard / Express / Tracked options with prices and ETAs |
| **4. Payment** | Card (Stripe), Apple Pay, Google Pay, Buy Now Pay Later (Klarna / Afterpay) |
| **Review & Confirm** | Order summary sidebar — items, influencer, totals, edit link |

#### Sidebar / Summary Block
| Element | Detail |
|---|---|
| Line items | Thumbnail, name, qty, price |
| Subtotal | |
| Shipping | |
| Discount | (if applied) |
| **Total** | Bold, prominent |
| Trust Badges | SSL lock, Free Returns, Authentic Guarantee |

#### Key UI Notes
- No distractions — remove global nav, simplify header to logo only
- Autofill-friendly form fields
- Clear error states with inline validation
- Progress indicator: Contact → Shipping → Payment → Confirm
- Mobile-first layout — summary collapses below form on mobile
- Influencer mini profile in header: "Checkout from [Name]'s Shop" — maintains trust context

---

### 6. Thank You / Order Confirmation Page
**Route:** `/order/confirmation/[order-id]`

The final touchpoint. Close the loop, build loyalty, and drive next action.

#### Sections
| Section | Description |
|---|---|
| **Confirmation Hero** | Animated checkmark / celebration moment, "Order Confirmed!" headline |
| **Order Details** | Order number, date, estimated delivery date |
| **Item Summary** | Mini list of items ordered |
| **Shipping To** | Address summary |
| **What Happens Next** | Timeline: Confirmed → Processing → Shipped → Delivered |
| **Influencer Thank You Note** | Personalised message from the influencer (template-based) — key brand touch |
| **Follow [Influencer]** | CTA to follow her on Glimsy + social channels |
| **Browse More** | "You might also love" product carousel |
| **Referral / Share** | "Share your haul" — social share buttons |
| **Email Confirmation Note** | "A confirmation has been sent to [email]" |

#### Key UI Notes
- This page should feel warm and celebratory — not clinical
- Influencer Thank You Note is a major retention driver
- Do not redirect away automatically — let user explore
- Track page view as conversion event (analytics pixel fires here)

---

## File & Folder Structure (Next.js App Router)

```
src/
└── app/
    ├── layout.tsx                          # Root layout (fonts, global nav, cart drawer)
    ├── globals.css
    ├── page.tsx                            # Landing / Discovery feed
    │
    ├── [username]/                         # Influencer namespace
    │   ├── page.tsx                        # Profile Page
    │   └── shop/
    │       ├── page.tsx                    # Shop Page
    │       └── [product-slug]/
    │           └── page.tsx                # Single Product Page
    │
    ├── cart/
    │   └── page.tsx                        # Full Cart Page
    │
    ├── checkout/
    │   └── page.tsx                        # Checkout Page
    │
    └── order/
        └── confirmation/
            └── [order-id]/
                └── page.tsx                # Thank You Page

src/
└── components/
    ├── layout/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   └── CartDrawer.tsx
    │
    ├── profile/
    │   ├── ProfileHero.tsx
    │   ├── ProfileStats.tsx
    │   └── ProfileFeed.tsx
    │
    ├── shop/
    │   ├── ProductGrid.tsx
    │   ├── ProductCard.tsx
    │   ├── FilterBar.tsx
    │   └── SortControls.tsx
    │
    ├── product/
    │   ├── ImageGallery.tsx
    │   ├── CuratorNote.tsx
    │   ├── VariantSelector.tsx
    │   ├── AddToCartButton.tsx
    │   └── ReviewSection.tsx
    │
    ├── cart/
    │   ├── CartLineItem.tsx
    │   └── OrderSummary.tsx
    │
    ├── checkout/
    │   ├── CheckoutForm.tsx
    │   ├── DeliveryOptions.tsx
    │   └── PaymentSection.tsx
    │
    └── confirmation/
        ├── ConfirmationHero.tsx
        ├── InfluencerThankYou.tsx
        └── OrderTimeline.tsx
```

---

## Design System Notes

### Color Palette (Beauty-first)
| Token | Use |
|---|---|
| `rose-50` / `pink-50` | Page backgrounds, card fills |
| `rose-400` / `pink-500` | Primary CTAs, active states |
| `neutral-900` | Headings |
| `neutral-500` | Body text, labels |
| `white` | Cards, modals, drawer |
| `amber-50` | Curator note highlight background |

### Typography
- **Display / Hero:** Serif (Playfair Display or DM Serif Display) — luxury editorial feel
- **Body / UI:** Sans (Inter or Plus Jakarta Sans) — clean and readable
- **Captions / Labels:** Medium weight sans, letter-spaced

### Interaction Principles
- Micro-animations on add-to-cart (cart icon bounce, item fly-to-cart)
- Soft hover states — scale 1.02 on product cards
- Skeleton loaders on image-heavy pages
- Toast notifications for cart actions

---

## MVP Page Priority

| Priority | Page | Reason |
|---|---|---|
| 🔴 P0 | Single Product Page | Core conversion page |
| 🔴 P0 | Checkout Page | Required for transactions |
| 🔴 P0 | Thank You Page | Order closure |
| 🟠 P1 | Shop Page | Product discovery |
| 🟠 P1 | Cart Page / Drawer | Purchase flow |
| 🟡 P2 | Profile Page | Brand & trust building |

---

## Key Differentiators vs Generic Ecommerce

| Generic Store | Glimsy |
|---|---|
| Faceless brand | Influencer identity on every page |
| Standard product description | Curator Note — personal recommendation |
| Generic checkout | "Checkout from [Name]'s Shop" framing |
| Standard confirmation | Personalised influencer thank-you message |
| No social layer | Follow, share, and community built in |

---

*Document version: April 2026 — Glimsy MVP Phase*
