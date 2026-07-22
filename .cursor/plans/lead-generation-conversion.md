# Project Conversion Plan: E-commerce → Lead Generation (WhatsApp)

## Goal
Convert the existing e-commerce site to a lead generation site where users add items to cart and contact via WhatsApp instead of checking out. Keep admin panel as-is.

---

## Changes Required

### 1. Frontend Login Removal
#### Files to Modify:
- **`proxy.ts`**: Rename or remove this file (it's Clerk middleware that requires publishable key even for unprotected routes)
- **`app/(app)/layout.tsx`**: Remove `ClerkProvider` import and usage
- **`components/app/Header.tsx`**: Remove `SignedIn`, `SignedOut`, `SignInButton`, `UserButton`, and "My Orders" button

---

### 2. Replace Checkout with WhatsApp
#### Files to Modify:
- **`components/app/CartSummary.tsx`**: 
  - Remove "Checkout" button link to `/checkout`
  - Add WhatsApp button that sends a pre-filled message with cart details
  - WhatsApp URL format: `https://wa.me/[PHONE_NUMBER]?text=[MESSAGE]`
- **`app/(app)/checkout/`**: 
  - Option 1: Redirect this page to home
  - Option 2: Keep it but replace with a WhatsApp contact form
- **`app/(app)/orders/`**: Hide or redirect these pages

---

### 3. Optional: Remove AI Shopping Assistant (if not needed)
#### Files to Modify:
- **`components/app/Header.tsx`**: Remove "Ask AI" button
- **`components/app/ChatSheet.tsx`**: Remove or conditionally render
- **`app/api/chat/route.ts`**: Remove or keep (if you still want AI)

---

## Files That Can Stay (No Changes Needed)
- All admin panel files (`app/(admin)/`, `components/admin/`)
- Sanity files (schemas, queries, etc.)
- Cart functionality (`lib/store/cart-store*`, `components/app/Cart*`, `AddToCartButton.tsx`)
- Product pages and components

---

## Environment Variables
### Required:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_ORG_ID`
- `SANITY_API_WRITE_TOKEN`

### Optional (if keeping admin login):
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`

### No Longer Needed:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `AI_GATEWAY_API_KEY` (if removing AI assistant)
