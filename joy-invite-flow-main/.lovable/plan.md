

# SparkNest — E-Commerce Website Plan

## Overview
Build a multi-page e-commerce website for electronics and clothing with 120 mock products (60 electronics, 60 clothing), cart functionality, and a polished modern UI.

## Pages & Components

### 1. Shared Layout
- **Navbar**: Logo (SparkNest), nav links (Home, Electronics, Clothing, Cart with badge, Login), responsive mobile menu
- **Footer**: About, Contact, Social links, Copyright

### 2. Home Page (`/`)
- Hero banner with CTA buttons
- Featured products grid (mix of electronics + clothing)
- Category showcase cards

### 3. Electronics Page (`/electronics`)
- Category filter sidebar/tabs: Mobiles, Laptops, Accessories
- Product grid with cards (image, name, price, Add to Cart)

### 4. Clothing Page (`/clothing`)
- Category filter: Men, Women, Kids
- Same product card layout

### 5. Product Details Page (`/product/:id`)
- Large image, description, price, quantity selector, Add to Cart / Buy Now

### 6. Cart Page (`/cart`)
- Product list with quantity controls, remove button
- Order summary with total, Checkout button

### 7. Login/Register Page (`/login`)
- Tab-based login/register forms with basic validation

### 8. Admin Panel (`/admin`) — basic version
- Product list table, add/remove UI, category management

## Data
- 60 electronics products across Mobiles (20), Laptops (20), Accessories (20)
- 60 clothing products across Men (20), Women (20), Kids (20)
- All stored as static mock data with placeholder images

## State Management
- React Context for cart (add, remove, update quantity)
- Local state for auth (mock login/register)

## Technical Approach
- All pages use existing shadcn/ui components (Card, Button, Badge, Input, Tabs, Table, Dialog, Sheet)
- React Router for navigation
- Responsive design with Tailwind CSS
- No backend — all client-side with mock data

## Implementation Order
1. Data files (products, categories)
2. Layout (Navbar + Footer)
3. Home page
4. Electronics + Clothing pages
5. Product details page
6. Cart context + Cart page
7. Login/Register page
8. Admin panel (basic)

## File Structure
```text
src/
  data/
    products.ts          (120 products)
    categories.ts
  contexts/
    CartContext.tsx
    AuthContext.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    products/
      ProductCard.tsx
      ProductGrid.tsx
      CategoryFilter.tsx
  pages/
    Index.tsx
    Electronics.tsx
    Clothing.tsx
    ProductDetails.tsx
    Cart.tsx
    Login.tsx
    Admin.tsx
```

This will be built incrementally — starting with the data and layout, then page by page. Given the scope (120 products, 8 pages), this will take multiple iterations.

