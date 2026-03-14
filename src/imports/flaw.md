### 1. Randomly Moving Menu 

Remove the `shuffleArray` utility and the `useEffect` that listens to the `scroll` event. Render the `categories` array in a fixed, predictable order.

### 2. Nested Menu Hell 

Completely flatten `NestedMenu.tsx`. Replace the deep object traversal with a standard, flat grid layout displaying all premium/special items at once using standard `Card` components.

### 3. Filter That Makes Things Worse 

Rewrite the `applyFilter` switch statement. It must strictly filter the `foodItems` array by matching the selected filter against the item's actual attributes (e.g., `item.spicyLevel === filter`).

### 4. Infinite Dropdown Menus 

Implement a standard, flat routing hierarchy. Fix all "Back" buttons across the app to use `navigate(-1)` to step back exactly one page in the browser history.

### 5. Checkout Button Moves & Appears Randomly 

Delete the `checkoutButtonPosition` state and coordinate randomization logic. Anchor the Checkout button statically at the bottom of the "Order Summary" card so it is always visible and clickable.

### 6. Misleading Discounts & Fake Coupons 

Remove the endlessly resetting `setInterval` timer in `Home.tsx` or convert it into a real 24-hour daily deal timer.
In `CategoryPage.tsx`, calculate real percentage discounts by actually subtracting the advertised percentage from the price.
In `Checkout.tsx`, implement real coupon logic (e.g., `if (couponCode === 'SAVE50') { applyDiscount(0.5); }`).

### 7. Useless Tracking Status 

Replace the `fakeStatuses` array with a standard e-commerce progress stepper (Order Received → Preparing Food → Out for Delivery → Delivered). Use `setTimeout` to cycle through these realistic phases.

### 8. Pop-up Overload 

Remove the confirmation modal entirely. Clicking "Add to Cart" should immediately add the item and display a brief, non-blocking toast notification using the `sonner` toaster component.

### 9 & 11. Auto-Adding Random Items 

Remove the logic in `Cart.tsx` that automatically fetches and appends `randomExtras`. The cart must only contain the exact item(s) the user explicitly selected.

### 10. Forced App Rating Before Checkout 

Completely remove the `showRatingPopup` state and rendering block in `Cart.tsx`. The checkout button should route directly to `/checkout` on the very first click.

### 12. Random Sounds on Clicks and Scrolls 

Delete the `sounds.ts` file completely. Remove all `playRandomSound()` and `playSpecificSound()` function calls attached to `onClick` handlers and scroll event listeners across every page.

---

### 13. No Global Cart State 

Introduce React Context (`CartContext.tsx`) or a state manager like Zustand. Wrap the app in a `<CartProvider>`. Update `CategoryPage.tsx` to dispatch an `"ADD_TO_CART"` action, and update `Cart.tsx` to read directly from this global context.

### 14. Incomplete INR Data Updates 

Import the global cart state into `Checkout.tsx`. Calculate the subtotal dynamically using `cartItems.reduce(...)`. Apply real mathematical variables for delivery and processing fees, and calculate the final total dynamically based on actual cart contents.

### 15. Type Safety Violations 

Import the `FoodItem` interface from `src/app/data/mockData.ts` into all relevant components. Strictly type the state variables (e.g., `const [cartItems, setCartItems] = useState<FoodItem[]>([])`).

### 16. Audio Playback Console Errors 

Deleting `sounds.ts` resolves this issue entirely. Any future audio implementation should only trigger sounds after a verified user interaction (click/tap), not during passive events like scrolling or component mount.

### 17. Off-Screen Button Rendering Risk 

Removing the moving button resolves the issue. Any future absolute positioning should clamp values within the viewport using bounding calculations such as `Math.min(randomX, window.innerWidth - buttonWidth)`.

---

### 18. Hostile Color Palette 

Update CSS variables to a cleaner food-delivery theme. Use a soft off-white or light gray background, an accessible orange/red as the primary brand color, and dark charcoal gray for text.

### 19. Clashing Typography 

Remove the conflicting Google Fonts and standardize the app on a single clean sans-serif font family such as Inter, Roboto, or system fonts in `tailwind.css`.

### 20. Redundant Pricing Mathematics 

Update `mockData.ts` to use native INR values (e.g., change `12.99` to `909`). This removes unnecessary UI calculations and aligns the data model with the app’s presentation layer.