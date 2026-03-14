I need you to implement the following critical UX improvements and new e-commerce features:

1. SCROLL RESTORATION (Scroll to Top)
- Implement a global scroll restoration solution so that whenever the user navigates to a new route/page, the window automatically scrolls to the absolute top `window.scrollTo(0, 0)`.

2. VEG / NON-VEG FEATURES & TOGGLE
- Update the `FoodItem` interface in `src/app/data/mockData.ts` to include an `isVeg` boolean property. Assign realistic veg/non-veg statuses to the mock items.
- On the Home page (`src/app/pages/Home.tsx`), add a "Veg Only" Toggle Switch prominently near the category filters or search bar.
- When toggled on, the Home page must only display items where `isVeg === true`.
- On every food item card (across the whole app), display a standard Indian Veg indicator (a green circle inside a green square) or Non-Veg indicator (a red/brown triangle or circle inside a red square).

3. QUANTITY MANAGEMENT & CART GROUPING (Fixing Duplicates)
- Update the `CartContext` state to group identical items. Instead of pushing duplicate objects to an array, the cart state should store items as `{ foodItem, quantity: number, selectedAddOns: [] }`.
- In the Cart and Checkout pages, display the grouped item with a quantity counter, removing the duplicate row issue.
- Include '+' and '-' buttons next to items in the Cart so users can easily increase or decrease the quantity of an item.

4. IMPROVED ADD-ON UX (Clickable Rows)
- In the "Add to Cart" Modal/Dialog where optional `addOns` are displayed, ensure the *entire row* for the add-on is highly clickable. 
- Place the `onClick` handler on the outer wrapper `div` (which should have classes like `cursor-pointer hover:bg-gray-50 flex items-center p-3 rounded-lg`) so the user can click anywhere on the row to check/uncheck the add-on, not just directly on the checkbox or name.
- Include a quantity selector (+ / -) inside this modal as well, so a user can choose to add 2 or 3 of the same item at once.

5. PAYMENT MODAL & CASH HANDLING FEE
- On the Checkout page (`src/app/pages/Checkout.tsx`), clicking "Place Order" should NOT complete the order immediately. Instead, it must open a new "Select Payment Method" Modal/Dialog.
- The payment modal must present these options: "Credit/Debit Cards", "UPI", "Netbanking", and "Cash on Delivery".
- If "Cash on Delivery" is selected, dynamically add a "₹15 Handling Fee" to the final bill total displayed in the modal.

6. SUCCESS SCREEN & SOUND
- Once the user confirms the payment in the payment modal, transition to a visually pleasing Success Modal or Page.
- This success state MUST feature a prominent, animated Green Tickmark.
- Trigger a pleasant, premium "Success/Ding" audio sound exactly when this green tickmark appears to confirm the order placement. 

Please ensure all components use strict TypeScript typing, modern React Context/Hooks, and beautiful Tailwind CSS utility classes.