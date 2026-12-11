# ✅ ShopNest – Test Checklist (Step 6)

Run `npm run dev`, open http://localhost:5173 and tick each item.
Test once on desktop, then use the browser's device toolbar (F12 → phone icon) to repeat on a phone and tablet size.

## 1. Home page
- [ ] A loading spinner appears, then the product grid loads
- [ ] Each card shows image, category, title, star rating, price and **Add to cart**
- [ ] Typing in **Search** (e.g. `shirt`) filters products as you type
- [ ] Searching for nonsense (e.g. `zzzz`) shows "No products match" and **Clear filters** resets everything
- [ ] Each category chip shows only that category; **All products** shows all 20
- [ ] **Price: low to high** and **high to low** sort correctly
- [ ] "Showing X of Y products" updates correctly
- [ ] Turn off Wi-Fi and refresh: the error message and **Try again** button appear; turn Wi-Fi on and click **Try again**

## 2. Product details
- [ ] Clicking an image or title opens `/product/<id>`
- [ ] Image, title, rating, price and description are shown
- [ ] **−** never goes below 1; **+** increases quantity
- [ ] **Add to cart** adds the selected quantity, and the navbar badge updates
- [ ] `/product/999` shows "This product doesn’t exist"
- [ ] **← Back** returns to the previous page

## 3. Cart
- [ ] The badge equals the total number of items (not the number of different products)
- [ ] **+** / **−** change quantity; **−** at quantity 1 removes the item
- [ ] **Remove** deletes one product; **Remove all items** empties the cart
- [ ] Line totals, subtotal and total are correct
- [ ] Refresh the page: the cart is still there (localStorage)
- [ ] Empty cart shows "Your cart is empty" with **Start shopping**

## 4. Checkout
- [ ] **Proceed to checkout** opens `/checkout`; the step indicator shows step 2
- [ ] Visiting `/checkout` with an empty cart shows the empty message
- [ ] Clicking **Place order** with an empty form shows an error under every field, and the cursor jumps to **Full name**
- [ ] Typing in a field removes that field's error
- [ ] Mobile and PIN code accept digits only and stop at 10 and 6 digits
- [ ] Mobile `1234567890` is rejected; `9876543210` is accepted
- [ ] PIN `012345` is rejected; `602001` is accepted
- [ ] State must be selected
- [ ] The order summary shows every product with its quantity, the subtotal, free delivery and the total
- [ ] Cash on Delivery is selected

## 5. Place order & confirmation
- [ ] With valid details, the button shows "Placing order…" and then the confirmation appears
- [ ] Confirmation shows order number, name, full address, mobile, items, payment method and amount
- [ ] The cart badge disappears (cart is cleared)
- [ ] DevTools → Application → Local Storage → `shopnest-orders` contains the order
- [ ] **Continue shopping** returns to the home page

## 6. Routing & 404
- [ ] Any unknown URL (e.g. `/abc`) shows the 404 page
- [ ] After deploying to Vercel, refreshing `/cart` or `/checkout` still works (thanks to `vercel.json`)

## 7. Responsive design
- [ ] Phone (≈375px): 2-column product grid, category chips scroll sideways, checkout form is one column
- [ ] Tablet (≈768px): cart summary and checkout summary move below the main content
- [ ] Desktop (≥1024px): multi-column grid, summary sits beside the cart/checkout form

## 8. Production build
- [ ] `npm run build` finishes without errors
- [ ] `npm run preview` serves the built site and every check above still passes
