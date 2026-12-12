# Product Explorer

A React web application built with Vite and React Router that fetches product and category data from the DummyJSON API, supports live debounced search and category filtering, displays product details, and persists shopping cart state in `localStorage`.

## Features

- **Product Catalog & API Handling:** Fetches products and categories from the DummyJSON REST API with loading and error states.
- **Debounced Search & Category Filtering:** Searches products by title with a 500ms debounce (`useDebounce`) and filters items dynamically by category.
- **Product Detail Page (`/product/:id`):** Displays full details for any selected product along with controls to add items, update quantities (`+` / `-`), or remove items from the cart.
- **Persistent Shopping Cart:** Updates the cart counter (`Cart (N)`) in the navigation bar using React Context and saves cart data in `localStorage` across page refreshes.

## Tech Stack

- **React 19** & **React DOM 19**
- **Vite** (development server & bundler)
- **React Router (`react-router-dom`)**
- **React Context API & Custom Hooks (`useDebounce`)**
- **DummyJSON API** (`https://dummyjson.com`)

## Project Structure

```text
assignment-2-web/
├── public/
├── screenshots/
│   ├── home-products.png
│   ├── search-filter.png
│   ├── product-detail.png
│   └── cart-persistence.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── hooks/
│   │   └── useDebounce.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── ProductDetailPage.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
