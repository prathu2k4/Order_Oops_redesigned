### 21. The Hardcoded "Zero" Cart Badge

Once the `CartContext` (global state) is implemented, update the header component across all pages to dynamically read `{cartItems.length}` so the badge accurately reflects the user’s cart size.

### 22. "Ghost" Checkout Forms (No Validation or State)

Implement form state management (using a library like `react-hook-form`, which is already in `package.json`, or standard React state) to capture user input. Add validation that requires fields to be filled before the **“Place Order”** button becomes enabled.

### 23. Dead UI Elements (Search & Menu Icons)

Either connect the icons to real functionality (for example, triggering **Sheet/Drawer** components for a mobile menu and a **Command dialog** for search) or remove them entirely so users don’t interact with non-functional buttons.

### 24. Hardcoded Prices in the Homepage "Popular" Section

Import `foodItems` into `Home.tsx`, find the specific items by ID or name, and dynamically render their prices so they always stay synchronized with the data source.

### 25. Cart Wipes When Navigating "Back" from Checkout

Implement a global `CartContext` so cart data lives outside the routing history and persists even when navigating between pages.

### 26. Unclickable Breadcrumbs

If a nested hierarchy is retained, use proper `<Breadcrumb>` components and wrap earlier steps in clickable `<Link>` or `<button>` elements that slice the path array and update the view.

### 27. Redundant Click Handlers & Unnecessary Renders

If sound effects are kept, they should be handled through a global event listener on the document for click events rather than attaching `onClick={() => playRandomSound()}` to numerous individual elements.
