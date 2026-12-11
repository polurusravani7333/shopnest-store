# ShopNest – React E-Commerce Storefront

🚀 Live Demo: https://shopnest-store-web.netlify.app/

A fully responsive online store built with **React (Vite)**, **React Router**, the **Context API** and **plain CSS**.
Product data comes from the free [Fake Store API](https://fakestoreapi.com). No Bootstrap or UI libraries are used.

---

## ✨ Features

- Fetches and displays all products from the Fake Store API
- Product cards with image, title, category, price and star rating
- Product details page (`/product/:id`) with a quantity selector
- Search products by name (live, as you type)
- Filter by category (chips loaded from the API)
- Sort by price: low → high and high → low
- Cart: add, remove, increase/decrease quantity, remove all
- Cart badge in the navbar showing the number of items
- Order summary with item count and total price
- Cart is saved in `localStorage`, so it survives a page refresh
- **Checkout flow** (`/checkout`) with a progress indicator (Cart → Delivery & payment → Confirmation):
  - Delivery address form: name, mobile, house number, street, city, state (dropdown) and PIN code, with validation
  - Order summary: products, quantities, subtotal, delivery and total
  - Payment: Cash on Delivery
  - Order confirmation with order number, address, items and amount to pay
  - Past orders saved in `localStorage` under `shopnest-orders`
- Loading spinner, error message with **Try again** button, empty-cart and "no results" states
- Pages: Home, Product Details, Cart, Checkout and a 404 page
- Responsive layout for mobile, tablet and desktop

## 🛠 Tech stack

| Tool | Purpose |
| --- | --- |
| React 18 | UI with functional components and hooks |
| Vite 5 | Fast dev server and build tool |
| React Router 6 | Page navigation |
| Context API | Shared cart state |
| Plain CSS | All styling (one file: `src/index.css`) |

## 📁 Folder structure

```
shopnest-store/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── fakeStore.js        # All API calls (getProducts, getProduct, getCategories)
│   ├── components/
│   │   ├── CheckoutSteps.jsx   # Cart → Delivery & payment → Confirmation indicator
│   │   ├── ErrorMessage.jsx    # Error state with retry button
│   │   ├── Filters.jsx         # Search box, sort dropdown, category chips
│   │   ├── FormField.jsx       # Label + input + error message
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx          # Loading spinner
│   │   ├── Navbar.jsx          # Logo, links and cart badge
│   │   ├── ProductCard.jsx     # One product in the grid
│   │   └── Rating.jsx          # Star rating
│   ├── data/
│   │   └── indianStates.js     # States for the checkout dropdown
│   ├── context/
│   │   └── CartContext.jsx     # Cart state + localStorage + useCart() hook
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx        # Address, summary, payment, confirmation
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetails.jsx
│   ├── utils/
│   │   ├── format.js           # formatPrice, formatCategory
│   │   └── validateAddress.js  # Checkout form validation rules
│   ├── App.jsx                 # Layout + routes
│   ├── index.css               # All styles
│   └── main.jsx                # Entry point (Router + CartProvider)
├── .gitignore
├── index.html
├── package.json
├── vercel.json                 # Makes page refresh work on Vercel
├── vite.config.js
└── README.md
```

## 🚀 Run it on your computer

**Requirements:** [Node.js](https://nodejs.org) version 18 or newer (check with `node -v`).

1. Unzip the project and open the folder in VS Code (or any editor).
2. Open a terminal inside the `shopnest-store` folder.
3. Install the packages:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually **http://localhost:5173**).

Other commands:

```bash
npm run build     # creates an optimised production build in the dist/ folder
npm run preview   # serves the dist/ build locally to test it
```

> You need an internet connection, because products are loaded live from fakestoreapi.com.

## 🧠 How it works (for beginners)

- **`main.jsx`** wraps the app in `<BrowserRouter>` (for routing) and `<CartProvider>` (so every component can use the cart).
- **`App.jsx`** defines the routes:
  - `/` → `Home`
  - `/product/:id` → `ProductDetails` (`useParams()` reads the id)
  - `/cart` → `Cart`
  - `/checkout` → `Checkout`
  - `*` → `NotFound` (any other URL)
- **`useEffect`** fetches data when a page loads. Each page keeps `loading`, `error` and data in `useState`, and shows the matching state.
- **`Home.jsx`** keeps `search`, `category` and `sort` in state and works out the visible products on every render: filter by name → filter by category → sort by price.
- **`Filters.jsx`** receives values and change-handlers as **props** (a "controlled" form).
- **`CartContext.jsx`** stores the cart array in state, saves it to `localStorage` in a `useEffect` whenever it changes, and exposes `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, `cartCount` and `cartTotal`. Any component calls `useCart()` to use them.

### Checkout flow (`Checkout.jsx`)

1. **Create the page** – `Checkout.jsx` is added as a route at `/checkout`. The Cart page's **Proceed to checkout** button links to it.
2. **Delivery address** – one `form` object in `useState` holds all fields. A single `handleChange` updates the field matching the input's `name`. Mobile and PIN accept digits only.
3. **Order summary** – reads `cartItems`, `cartCount` and `cartTotal` from `useCart()` and shows each product, its quantity and line total, then subtotal, delivery and total.
4. **Payment** – a Cash on Delivery radio option (the only method in this demo).
5. **Place order** – on submit, `validateAddress()` checks every field. If something is wrong, the error appears under that field and the cursor moves to it. If everything is valid, an order object (with an order number like `SN-20261211-4821`) is created, saved to `localStorage`, the cart is cleared and the confirmation screen is shown.
6. **Test everything** – follow the checklist in [`TESTING.md`](./TESTING.md).

Validation rules:

| Field | Rule |
| --- | --- |
| Full name | At least 3 characters; letters, spaces and dots only |
| Mobile | 10 digits, starting with 6, 7, 8 or 9 |
| House / flat number | Required |
| Street / area | At least 3 characters |
| City | At least 2 characters |
| State | Must be chosen from the list |
| PIN code | 6 digits, cannot start with 0 |

## 🌐 Deploy (GitHub + Vercel)

### Step 1 – Push the code to GitHub

1. Create a free account at [github.com](https://github.com) and click **New repository**. Name it `shopnest-store` and leave it empty (no README).
2. In the project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ShopNest storefront"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shopnest-store.git
   git push -u origin main
   ```
   `node_modules` and `dist` are not uploaded because they are listed in `.gitignore`.

### Step 2 – Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New… → Project** and **Import** the `shopnest-store` repository.
3. Vercel detects **Vite** automatically. Check the settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. After about a minute you get a live link like `https://shopnest-store.vercel.app`.

Every time you `git push` to `main`, Vercel rebuilds and updates the site automatically.

**Why `vercel.json`?** React Router handles URLs in the browser. Without the rewrite rule, refreshing a page like `/cart` on Vercel would show a 404. The rule sends every URL to `index.html` so React Router can take over.

## 🩹 Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm` is not recognised | Install Node.js and restart the terminal |
| Products don't load | Check your internet; the API may be slow, so click **Try again** |
| Port 5173 is busy | Vite picks the next free port; use the link shown in the terminal |
| 404 after refreshing on Vercel | Make sure `vercel.json` is in the project root and pushed to GitHub |
| Cart looks stuck with old items | Click **Remove all items** on the Cart page, or clear site data in the browser |

## 📄 Credits

Product data and images: [Fake Store API](https://fakestoreapi.com). Built for learning purposes.
