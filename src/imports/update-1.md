I want to upgrade it into a premium, fully functional, and excellently designed platform. 

Please implement the following new features and architectural upgrades:

1. PREMIUM THEME & STYLING
- Update the global CSS and Tailwind config to use a soothing, appetizing, and premium color palette (e.g., warm off-white background `#F9FAFB`, clean charcoal text `#1F2937`, and a soft primary color like coral `#FF6B6B` or warm orange `#F97316`).
- Ensure all typography is clean, modern, and readable (using a font like Inter or system-sans).
- The overall UI must look like a real, top-tier food delivery platform (like UberEats or Swiggy).

2. DATA MODEL UPGRADE (`src/app/data/mockData.ts`)
- Extend the `FoodItem` interface to include:
  - `restaurantName` (string)
  - `addOns` (an array of objects: `{ id: string, name: string, price: number }`)
- Populate the existing mock data with realistic restaurant names and relevant optional add-ons (e.g., "Extra Cheese" for ₹50, "Coke" for ₹60).

3. PROFESSIONAL LAYOUT (Navbar & Footer)
- Create a persistent `TopNavbar` component featuring the app logo, a functional Search Input, and a Cart icon with a dynamic item count badge.
- Create a professional `Footer` component at the bottom of the page containing standard links: "About Us", "Registered Restaurants", "Terms & Conditions", and copyright info.
- Wrap the main application content so the Navbar stays at the top and the Footer stays at the bottom.

4. HOME PAGE & FUNCTIONAL SEARCH (`src/app/pages/Home.tsx`)
- The Home page must directly display a beautiful grid of food item cards.
- Each card must elegantly display the food image, name, `restaurantName`, and price.
- Wire up the Search bar in the TopNavbar so that typing in it dynamically filters the items displayed on the Home page. The search must check BOTH the food `name` and the `restaurantName`.

5. ADD-TO-CART & OPTIONAL ADD-ONS (Modal/Dialog)
- When a user clicks a food item card or its "Add" button, do not add it instantly. Instead, open a modern Modal or Drawer (using the existing shadcn/Radix UI components in `src/app/components/ui/`).
- This modal must display the item's large image, description, and present a list of its optional `addOns` with checkboxes.
- The modal must have a button to "Add to Cart - ₹[Calculated Total]", which adds the base item plus any selected add-ons to the global cart state.

6. STICKY BOTTOM CART BAR
- Implement a persistent bottom banner that slides up and remains visible at the bottom of the viewport ONLY when there is at least 1 item in the cart.
- The bottom bar should display: "[X] items | Total: ₹[Y]" on the left, and a prominent "View Cart / Proceed" button on the right that navigates to the Cart page.

Please ensure all components use strict TypeScript typing, modern React patterns, and beautifully structured Tailwind CSS classes.