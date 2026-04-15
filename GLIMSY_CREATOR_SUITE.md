# Glimsy — Creator Suite (Flutter App)

> The mobile companion for Glimsy creators. Manage your store, list products, track orders, and grow your audience — all from your phone.

---

## 1. Product Overview

**What it is:** A Flutter mobile app (iOS + Android) for influencers/creators who sell on the Glimsy marketplace. It is the backend counterpart to the Next.js storefront — creators manage, buyers shop.

**Who it's for:** Fashion creators, modest fashion influencers, preloved sellers — starting with pilot creator **Amanina Zakaria** (Malaysia).

**Core value:** Creators can shoot, list, price, and ship products entirely from their phone. No laptop needed.

---

## 2. Architecture & Integration

### 2.1 Relationship to Web Storefront

| Layer | Technology | Role |
|---|---|---|
| **Buyer storefront** | Next.js 16 + React 19 + Tailwind 4 | Shoppers browse, buy, checkout |
| **Creator app** | Flutter (Dart) | Creators manage products, orders, payouts |
| **Shared backend** | API (to be built) | Serves both surfaces — single source of truth |

The Flutter app reads from and writes to the same data models the web storefront consumes.

### 2.2 Data Models (from existing web codebase)

```
Product {
  id, slug, name, brand, price, originalPrice?,
  image, images[], category, tags[],
  productType: "preloved" | "own-brand" | "affiliate",
  condition?: "like-new" | "gently-used" | "well-loved",
  stockCount, affiliateUrl?,
  curatorNote, description, benefits[],
  styledFor[], variants[{ label, options[] }], inStock
}

Influencer {
  username, name, tagline, bio,
  avatar, cover,
  followers, products, totalSales, verified,
  story, socials { instagram?, tiktok?, youtube? },
  instagramPhotos[], reels?[{ thumb, video, title }]
}

CartItem {
  id, productId, slug, name, brand, price, image,
  quantity, variant?, influencerName, influencerUsername
}
```

### 2.3 Currency & Locale

- **Currency:** MYR (Malaysian Ringgit)
- **Format:** `RM X.XX` — e.g. RM 119.00
- **Locale:** Malaysian market first, SEA expansion later

### 2.4 Product Types

| Type | Badge Label | Description |
|---|---|---|
| `preloved` | Preloved | Creator's own wardrobe — unique, stock = 1, final sale |
| `own-brand` | Her Brand | Creator's own label/designs |
| `affiliate` | Partner Pick | Third-party products, creator earns commission |

### 2.5 Categories

Abaya, Top, Skirt, Scarf, Bottom

---

## 3. Design System

### 3.1 Colour Palette (from web @theme)

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#fffaf8` | App background |
| `--card` | `#ffffff` | Card surfaces |
| `--text` | `#2f2331` | Primary text |
| `--muted` | `#7f7081` | Secondary text |
| `--line` | `#ebdde6` | Borders, dividers |
| `--primary` | `#bf8fa8` | Primary actions (rose-500) |
| `--primary-dark` | `#9f7088` | Pressed/hover state (rose-700) |
| `--secondary` | `#f3e7ee` | Light fill backgrounds |
| `--accent` | `#f8edf2` | Subtle accent fills |

Full rose scale: `#fdf5f8` → `#f8edf2` → `#f3e7ee` → `#ebdde6` → `#d4b5c5` → `#bf8fa8` → `#a97a93` → `#9f7088` → `#7a5367` → `#5c3e4e`

### 3.2 Typography

- **Font:** Inter (Google Fonts) — weights 400, 500, 600, 700, 800
- **Display headings:** Inter 700/800
- **Body:** Inter 400/500

### 3.3 Component Language

- Rounded corners: `16–24px` (cards, inputs, buttons)
- Pill buttons: Full rounded (`border-radius: 9999px`)
- Shadows: Subtle, rose-tinted (`shadow-rose-100`)
- Badges: Small pill shapes with coloured backgrounds

---

## 4. Screen Map & Features

### 4.1 Onboarding & Auth

| Screen | Description |
|---|---|
| **Splash** | Glimsy logo, rose gradient background |
| **Welcome** | "Turn your influence into income" — value props carousel |
| **Sign Up** | Name, email, password + Google/Apple SSO |
| **Sign In** | Email + password + Google/Apple SSO |
| **Profile Setup** | Username, bio, tagline, avatar upload, cover upload, social links (IG, TikTok, YouTube) |

### 4.2 Dashboard (Home Tab)

The creator's control centre.

| Section | Content |
|---|---|
| **Header** | Avatar, greeting ("Hi, Amanina"), notification bell |
| **Stats Row** | Total Sales (RM), Orders Today, Products Listed, Followers |
| **Quick Actions** | + Add Product, View Shop, Share Link |
| **Recent Orders** | Last 5 orders — status badges, tap for detail |
| **Performance** | Simple line chart — sales over last 7/30 days |

### 4.3 Products Tab

| Screen | Description |
|---|---|
| **Product List** | Grid or list toggle. Filter by type (Preloved / Her Brand / Partner Pick), category, stock status. Search bar. |
| **Add Product** | Multi-step form (details below) |
| **Edit Product** | Same form, pre-filled |
| **Product Detail** | Full preview of how it appears on web storefront |

#### Add Product Flow

```
Step 1: Basics
  - Product name
  - Brand (auto-suggest "Amanina Collection", "Atelier Soft", etc.)
  - Category picker (Abaya, Top, Skirt, Scarf, Bottom)
  - Product type selector (Preloved / Her Brand / Partner Pick)
  - Condition picker (if Preloved): Like New, Gently Used, Well Loved

Step 2: Photos
  - Camera capture or gallery picker
  - Primary image + up to 4 gallery images
  - Drag to re-order
  - Crop/rotate

Step 3: Pricing
  - Price (RM)
  - Original price (optional — enables "Sale" badge)
  - Affiliate URL (if Partner Pick)

Step 4: Details
  - Description (text area)
  - Curator note ("Why I love this")
  - Benefits (tag input, max 5)
  - Styled for (tag input — e.g. "Dinner Date", "Office", "Casual")

Step 5: Variants & Stock
  - Add variant groups: Size (S/M/L/XL), Colour (freeform options)
  - Stock count per variant (or total)
  - In-stock toggle

Step 6: Preview & Publish
  - Full card preview (as it appears in shop grid)
  - Publish / Save as Draft
```

### 4.4 Orders Tab

| Screen | Description |
|---|---|
| **Order List** | Tabs: All / Pending / Processing / Shipped / Delivered. Each card: order ID, items, total, buyer name, date |
| **Order Detail** | Full breakdown — items, shipping address, delivery method, payment status, timeline tracker |
| **Update Status** | Button to advance: Pending → Processing → Shipped (enter tracking number) → Delivered |
| **Print Label** | Generate shipping label (future integration) |

#### Order Statuses

```
pending → processing → shipped → delivered
                                  ↳ returned (edge case)
```

### 4.5 Earnings Tab

| Screen | Description |
|---|---|
| **Earnings Overview** | Total earnings, pending payout, available balance |
| **Transaction History** | List of individual sales with amounts, commission splits |
| **Payout Settings** | Bank account details for withdrawal |
| **Commission Breakdown** | Per-product-type rates: Preloved (90% to creator), Her Brand (85%), Partner Pick (15% commission) |

### 4.6 Profile Tab

| Screen | Description |
|---|---|
| **Profile View** | Preview of public storefront profile |
| **Edit Profile** | Name, username, bio, tagline, avatar, cover, story, social links |
| **Instagram Grid** | Manage 6 featured Instagram photos (upload or URL) |
| **Reels** | Upload reel videos (thumb + mp4 + title) |
| **Shop Settings** | Delivery options (Standard/Tracked/Express), shipping rates, free shipping threshold |
| **Account** | Email, password change, notification preferences, logout |

### 4.7 Content Tools (v2)

| Feature | Description |
|---|---|
| **Lookbook Creator** | Combine product photos into styled lookbook cards |
| **Share Cards** | Auto-generate Instagram/TikTok share cards with product details |
| **Link Generator** | Create shortened Glimsy links for bio/social sharing |
| **Analytics** | Product views, click-through rates, conversion per product |

---

## 5. Navigation Structure

```
Bottom Tabs:
  [Dashboard]  [Products]  [Orders]  [Earnings]  [Profile]

Floating Action Button (FAB):
  + Add Product (visible on Dashboard & Products tabs)
```

---

## 6. Notifications

| Event | Notification |
|---|---|
| New order received | Push + in-app badge |
| Order status changed | Push |
| Product low stock (< 3) | In-app alert |
| Product out of stock | Push + product list badge |
| Payout processed | Push |
| New follower | In-app |

---

## 7. Shipping Configuration

Creators configure their own shipping rates (defaults below):

| Method | Default Rate | ETA |
|---|---|---|
| Standard | RM 8.00 (free above RM 150) | 5–7 business days |
| Tracked | RM 12.00 | 3–5 business days |
| Express | RM 18.00 | 1–2 business days |

Free shipping threshold is configurable per creator.

---

## 8. API Endpoints (Planned)

```
Auth
  POST   /auth/register
  POST   /auth/login
  POST   /auth/refresh

Creator Profile
  GET    /creator/me
  PATCH  /creator/me
  POST   /creator/me/avatar
  POST   /creator/me/cover

Products
  GET    /creator/products
  POST   /creator/products
  PATCH  /creator/products/:id
  DELETE /creator/products/:id
  POST   /creator/products/:id/images

Orders
  GET    /creator/orders
  GET    /creator/orders/:id
  PATCH  /creator/orders/:id/status

Earnings
  GET    /creator/earnings
  GET    /creator/earnings/transactions
  POST   /creator/earnings/payout-request

Analytics
  GET    /creator/analytics/overview
  GET    /creator/analytics/products/:id

Public (shared with web storefront)
  GET    /shop/:username
  GET    /shop/:username/products
  GET    /shop/:username/products/:slug
```

---

## 9. Tech Stack Recommendations

| Layer | Technology |
|---|---|
| **Framework** | Flutter 3.x (Dart) |
| **State Management** | Riverpod or Bloc |
| **Navigation** | GoRouter |
| **HTTP** | Dio |
| **Local Storage** | SharedPreferences + Hive (cart cache) |
| **Image Handling** | image_picker + image_cropper |
| **Video** | video_player (reel previews) |
| **Push Notifications** | Firebase Cloud Messaging |
| **Charts** | fl_chart |
| **Auth** | Firebase Auth or custom JWT |

---

## 10. MVP Scope (Phase 1)

Priority features for first release:

1. **Auth:** Register, login, profile setup
2. **Dashboard:** Stats, recent orders, quick actions
3. **Products:** Full CRUD — add, edit, delete, photo upload
4. **Orders:** View orders, update status, tracking entry
5. **Profile:** Edit public profile, manage Instagram grid

### Deferred to Phase 2

- Earnings/payout management
- Analytics & charts
- Content tools (lookbook, share cards)
- Reel upload
- Push notifications
- Multi-language support

---

## 11. File & Folder Structure (Flutter)

```
lib/
  main.dart
  app.dart
  config/
    theme.dart          # Colour palette, text styles, component themes
    routes.dart         # GoRouter configuration
    constants.dart      # API base URL, shipping defaults
  models/
    product.dart
    influencer.dart
    order.dart
    cart_item.dart
    earnings.dart
  services/
    api_client.dart     # Dio setup, interceptors
    auth_service.dart
    product_service.dart
    order_service.dart
    earnings_service.dart
  providers/
    auth_provider.dart
    product_provider.dart
    order_provider.dart
    earnings_provider.dart
  screens/
    auth/
      login_screen.dart
      signup_screen.dart
      profile_setup_screen.dart
    dashboard/
      dashboard_screen.dart
    products/
      product_list_screen.dart
      add_product_screen.dart
      edit_product_screen.dart
      product_detail_screen.dart
    orders/
      order_list_screen.dart
      order_detail_screen.dart
    earnings/
      earnings_screen.dart
      transactions_screen.dart
    profile/
      profile_screen.dart
      edit_profile_screen.dart
      shop_settings_screen.dart
  widgets/
    common/
      glimsy_button.dart
      glimsy_input.dart
      glimsy_card.dart
      badge_chip.dart
      price_tag.dart
    dashboard/
      stats_row.dart
      recent_orders_card.dart
    products/
      product_card.dart
      product_form.dart
      photo_picker.dart
      variant_editor.dart
    orders/
      order_card.dart
      status_badge.dart
      order_timeline.dart
```

---

## 12. Pilot Data (Amanina Zakaria)

Pre-loaded for development and testing:

- **Creator:** @amanina_zakaria — 74.4K followers, 15 products, verified
- **Products:** 15 items across 5 categories (RM 39 – RM 149)
- **Product types:** 4 own-brand, 1 preloved, 10 affiliate
- **Assets:** avatar.jpg, ig1–ig6.jpg, reel1–3 (jpg + mp4), look_extra1–2.jpg — all in `/public/img/`

---

*Document version: 1.0 — April 2026*
*Companion to: Glimsy Web Storefront (Next.js)*
