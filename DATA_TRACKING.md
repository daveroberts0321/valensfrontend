# Data Tracking (Stape / GTM dataLayer)

**Last updated:** 2026-10-28  
**Implementation:** `src/lib/utils/analytics.ts`  
**Loader:** Stape GTM snippet in `src/app.html` (`data.tnsaps.com` / `load.data.tnsaps.com`)  
**Backend companion:** `sapsbackend/documentation/data-tracking.md`  
**Schema reference:** [Stape Shopify app dataLayer](https://stape.io/helpdesk/documentation/shopify-app-datalayer)

## Goals

- Push ecommerce-shaped events that match Stape’s Shopify Conversion Tracking app so ad platforms (e.g. Meta) receive product, cart, and user fields — not only image/Open Graph metadata.
- Never inject `gtag.js` or a GA4 measurement ID from this app; GTM/Stape owns third-party tags and consent.
- Optionally POST a thin first-party event to `POST {PUBLIC_BACKEND_API}/api/v1/analytics/events` for the admin course summary.

## Architecture

```
User action on sapsfrontend
        │
        ▼
analytics.ts → window.dataLayer.push({ event: "*_stape", … })
        │
        ├─► Stape / GTM (server-side + browser tags)
        │
        └─► (optional) POST /api/v1/analytics/events
                page_view | course_interest | select_item | purchase
```

### Identity helpers

| Key | Storage | Used as |
|---|---|---|
| `stapeUserId` cookie (preferred) or `localStorage.stape_client_id` | browser | `user_data.shopify_client_id` |
| `localStorage.stape_cart_id` | browser | `cart_state.cart_id`, checkout token fallback |

### Field mapping (course → Stape item)

| Course / cart field | Stape field |
|---|---|
| `course.id` | `item_id`, default `item_variant` |
| `course.title` | `item_name` |
| `course.price` | `price`, `ecommerce.value`, line totals |
| `course.thumbnail_url` | `imageURL` (absolutized) |
| `course.state_license` or `class_type` | `item_category` |
| `course.class_type` / schedule | `variant_name` |
| selected schedule `id` | `item_variant` when present |
| `"TNSAPS"` | `item_brand` |
| `"/courses/{id}"` | `item_url` |
| cart store lines | `cart_state.lines` |

Currency is always `USD`. Collection id/name for the catalog is `courses` / `Courses`.

## Events and call sites

| Helper | `event` | When | Page / component |
|---|---|---|---|
| `trackViewCollection` | `view_collection_stape` | Catalog loaded | `src/routes/courses/+page.svelte` |
| `trackSelectItem` | `select_item_stape` | Course card click | `src/routes/courses/+page.svelte` |
| `trackCoursePageView` | `page_view_stape` + `view_item_stape` | Course detail loaded | `src/routes/courses/[id]/+page.svelte` |
| `trackAddToCart` (`trackCourseInterest` alias) | `add_to_cart_stape` | Add to cart | courses list + detail |
| `trackRemoveFromCart` | `remove_from_cart_stape` | Line removed | `Cart.svelte`, checkout |
| `trackBeginCheckout` | `begin_checkout_stape` | Checkout mounted with items | `src/routes/cart/checkout/+page.svelte` |
| `trackAddPaymentInfo` | `add_payment_info_stape` | Fortis `done` | checkout |
| `trackAddContactInfo` | `add_contact_info_stape` | Valid submit before enroll | checkout |
| `trackPurchase` | `purchase_stape` | Enhance redirect to confirmation | checkout |

### Legacy → current

| Removed dataLayer event | Current |
|---|---|
| `course_page_view` | `page_view_stape` + `view_item_stape` |
| `course_interest` | `add_to_cart_stape` |

Update GTM triggers that still listen for the legacy names.

## First-party backend POST

`sendToBackend` still uses admin-friendly names (not always the Stape event name):

| Frontend action | POST `event` | Backend stores |
|---|---|---|
| Course detail view | `page_view` | `page_views` |
| Add to cart | `course_interest` | `interest` |
| Select item | `select_item` | acknowledged, not stored |
| Purchase | `purchase` | acknowledged, not stored |

## Worked example

Using the live GTM hit for **Executive Protection 5 Day Course** plus example checkout identity.

### Course

```text
id:       1f86000b-7121-4260-82c0-b74b6728e56a
title:    Executive Protection 5 Day Course
price:    2500
currency: USD
```

### Example user (checkout form)

```js
{
  first_name: "Jordan",
  last_name: "Blake",
  email: "jordan.blake@example.com",
  phone: "+16155550142",
  street: "1200 Broadway",
  city: "Nashville",
  region: "TN",
  zip: "37203",
  country: "US",
  shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
}
```

### 1. Catalog — `view_collection_stape`

```js
dataLayer.push({
  event: "view_collection_stape",
  ecomm_pagetype: "category",
  actual_url: "https://tnsaps.com/courses",
  ecommerce: {
    collection_id: "courses",
    item_list_id: "courses",
    currency: "USD",
    item_list_name: "Courses",
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        index: 1,
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "1f86000b-7121-4260-82c0-b74b6728e56a",
        price: 2500,
        variant_name: "in-person"
      }
    ]
  },
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 0,
    cart_value: 0,
    currency: "USD",
    lines: []
  }
});
```

### 2. Select item — `select_item_stape`

```js
dataLayer.push({
  event: "select_item_stape",
  ecomm_pagetype: "category",
  actual_url: "https://tnsaps.com/courses",
  ecommerce: {
    collection_id: "courses",
    item_list_id: "courses",
    currency: "USD",
    item_list_name: "Courses",
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        index: 1,
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "1f86000b-7121-4260-82c0-b74b6728e56a",
        price: 2500,
        variant_name: "in-person"
      }
    ]
  },
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 0,
    cart_value: 0,
    currency: "USD",
    lines: []
  }
});
```

### 3. Product view — `page_view_stape` then `view_item_stape`

```js
dataLayer.push({
  event: "page_view_stape",
  ecomm_pagetype: "product",
  actual_url: "https://tnsaps.com/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 0,
    cart_value: 0,
    currency: "USD",
    lines: []
  }
});

dataLayer.push({
  event: "view_item_stape",
  ecomm_pagetype: "product",
  actual_url: "https://tnsaps.com/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
  ecommerce: {
    currency: "USD",
    value: "2500",
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "1f86000b-7121-4260-82c0-b74b6728e56a",
        price: 2500,
        quantity: "1",
        variant_name: "in-person"
      }
    ]
  },
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 0,
    cart_value: 0,
    currency: "USD",
    lines: []
  }
});
```

### 4. Add to cart — `add_to_cart_stape`

Replaces the previous flat payload:

```js
// OLD
dataLayer.push({
  event: "course_interest",
  course_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
  course_title: "Executive Protection 5 Day Course",
  value: 2500,
  currency: "USD"
});
```

```js
// NEW
dataLayer.push({
  event: "add_to_cart_stape",
  ecomm_pagetype: "product",
  actual_url: "https://tnsaps.com/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
  ecommerce: {
    currency: "USD",
    value: "2500",
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "a1b2c3d4-schedule-uuid",
        price: 2500,
        quantity: "1",
        variant_name: "in-person"
      }
    ]
  },
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 1,
    cart_value: 2500,
    currency: "USD",
    lines: [
      {
        item_variant: "a1b2c3d4-schedule-uuid",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_sku: null,
        item_name: "Executive Protection 5 Day Course",
        quantity: 1,
        line_total_price: 2500,
        price: 2500
      }
    ]
  }
});
```

### 5. Checkout — `begin_checkout_stape`

```js
dataLayer.push({
  event: "begin_checkout_stape",
  ecomm_pagetype: "basket",
  actual_url: "https://tnsaps.com/cart/checkout",
  checkout_token: "hWNG6ZHQzv1RzrB68CPNIQzL",
  market_handle: "us",
  ecommerce: {
    cart_total: "2500",
    value: "2500",
    currency: "USD",
    cart_quantity: 1,
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        index: 1,
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "a1b2c3d4-schedule-uuid",
        price: 2500,
        quantity: 1,
        variant_name: "Session 2026-11-10"
      }
    ]
  },
  user_data: {
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 1,
    cart_value: 2500,
    currency: "USD",
    lines: [
      {
        item_variant: "a1b2c3d4-schedule-uuid",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_sku: null,
        item_name: "Executive Protection 5 Day Course",
        quantity: 1,
        line_total_price: 2500,
        price: 2500
      }
    ]
  }
});
```

### 6. Payment + contact — `add_payment_info_stape` / `add_contact_info_stape`

Same basket `ecommerce` / `cart_state` as checkout, with enriched `user_data` from the student form and `payment_type: "creditCard"` on payment. `checkout_token` becomes the Fortis ticket id when available.

### 7. Purchase — `purchase_stape`

```js
dataLayer.push({
  event: "purchase_stape",
  ecomm_pagetype: "basket",
  actual_url: "https://tnsaps.com/cart/checkout",
  checkout_token: "ticket_fortis_abc123",
  market_handle: "us",
  ecommerce: {
    cart_quantity: 1,
    cart_total: "2500",
    currency: "USD",
    payment_type: "creditCard",
    shipping: 0,
    sub_total: 2500,
    tax: 0,
    transaction_id: "ORD-20261028-78421",
    value: "2500",
    items: [
      {
        imageURL: "https://cdn.example.com/courses/ep-5day.jpg",
        index: 1,
        item_brand: "TNSAPS",
        item_category: "TN",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_name: "Executive Protection 5 Day Course",
        item_sku: null,
        item_url: "/courses/1f86000b-7121-4260-82c0-b74b6728e56a",
        item_variant: "a1b2c3d4-schedule-uuid",
        price: 2500,
        quantity: 1,
        variant_name: "Session 2026-11-10"
      }
    ]
  },
  user_data: {
    first_name: "Jordan",
    last_name: "Blake",
    email: "jordan.blake@example.com",
    phone: "+16155550142",
    street: "1200 Broadway",
    city: "Nashville",
    region: "TN",
    zip: "37203",
    country: "US",
    shopify_client_id: "3c3d23dd-bcf1-4e25-a99e-36c0a773c077"
  },
  cart_state: {
    cart_id: "hWNG6ZHQzv1RzrB68CPNIQzL",
    cart_quantity: 1,
    cart_value: 2500,
    currency: "USD",
    lines: [
      {
        item_variant: "a1b2c3d4-schedule-uuid",
        item_id: "1f86000b-7121-4260-82c0-b74b6728e56a",
        item_sku: null,
        item_name: "Executive Protection 5 Day Course",
        quantity: 1,
        line_total_price: 2500,
        price: 2500
      }
    ]
  }
});
```

## GTM / Stape checklist

1. Preview container and confirm `*_stape` events fire in order along the funnel.
2. Retarget tags that used `course_interest` / `course_page_view`.
3. Confirm Meta / ads tags read `ecommerce.items` and `cart_state` (not only page meta images).
4. Confirm `purchase_stape` includes `ecommerce.transaction_id` and `ecommerce.value`.
5. Keep consent mode / UK GDPR review in sync with provider guidance (see sapsbackend README).

## Stape official event list (reference)

From [Stape Shopify app dataLayer](https://stape.io/helpdesk/documentation/shopify-app-datalayer):

- `page_view_stape`
- `view_collection_stape`
- `select_item_stape`
- `view_item_stape`
- `search_submitted_stape` *(not implemented — no site search funnel yet)*
- `add_to_cart_stape`
- `view_cart_stape` *(not implemented — cart is a drawer; remove/begin_checkout cover the path)*
- `remove_from_cart_stape`
- `begin_checkout_stape`
- `add_contact_info_stape`
- `add_shipping_info_stape` *(not used — courses are not physical shipping)*
- `add_payment_info_stape`
- `purchase_stape`

## Changing the schema

1. Edit helpers in `src/lib/utils/analytics.ts` only — keep call sites thin.
2. Update this file and `sapsbackend/documentation/data-tracking.md` in the same change.
3. Re-verify GTM Preview against the worked example course above.
