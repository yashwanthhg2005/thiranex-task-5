# NOVA — Modern Product Marketplace

NOVA is a premium, minimal, modern E-Commerce Product Catalog web application built using **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. It is fully self-contained as a client-side application and runs entirely in the browser without requiring a backend server.

The application serves as a production-ready template suitable for a Full-Stack Web Development Capstone Project, demonstrating modular architecture, client-side routing, shared state contexts, accessibility (WCAG compliance), performance optimization, and dynamic SEO management.

---

## 🌟 Key Features

1. **Modular Frontend Architecture**: Organized directory mapping separation of layout, UI elements, context stores, state hooks, and routing.
2. **Client-Side Routing**: Handled using `react-router-dom` with 9 unique path declarations, route parameters, search parameters, and scroll restoration.
3. **Product Filtering & Search**: Sidebar filter supporting multi-category toggle, real-time search, price range boundary selection, minimum star ratings, and inventory status toggle.
4. **Sort Actions**: Dynamically sort catalogs by *Featured*, *Price: Low to High*, *Price: High to Low*, *Highest Rated*, or *Newest*.
5. **Product Details**: Complete showcase views containing active photo thumbnails picker, interactive color/size selectors, description tabs (Features, Specs, Shipping), customer reviews list, and related category items recommended automatically.
6. **Persistent Cart & Wishlist**: Global React contexts providing cart and wishlist operations synchronizing automatically to browser `localStorage`.
7. **Mock Checkout Experience**: Integrated step-by-step mock checkout form collecting shipping addresses, processing payments with visual loaders, and rendering success modal confirmation prompts.
8. **Toast Notifications**: Built-in popup alert systems displaying sliding alerts when adding, removing, or adjusting items.
9. **Accessibility & Responsive Layouts**: Fully responsive down to 320px screens. Structured using semantic HTML components, ARIA landmark wrappers, visual focus outlines, and keyboard-navigable elements.
10. **Lighthouse Optimizations**: Incorporates route-level code-splitting (via `React.lazy` and `Suspense`), image lazy loading, and memoized lists.

---

## 🛠️ Technology Stack

- **Framework**: React 19 (TypeScript)
- **Bundler / Environment**: Vite 8
- **Routing**: React Router 6 (`react-router-dom`)
- **Styling**: Tailwind CSS v4 (with customized brand theme configurations)
- **Icons**: Lucide React
- **Hosting**: Pre-configured for seamless Vercel SPA deployments

---

## 📁 Directory Structure

```
src/
├── assets/             # Visual brand assets
├── components/         # Reusable modular components
│   ├── layout/         # Header, Footer, MobileMenu
│   ├── navigation/     # Breadcrumbs, SearchBar
│   ├── product/        # ProductCard, ProductGrid, ProductFilter, ProductSort, RatingStars
│   ├── cart/           # CartItem, QuantitySelector
│   └── ui/             # LoadingSpinner, EmptyState
├── context/            # CartContext, WishlistContext, ToastContext
├── data/               # Curated 30-product mock dataset (products.ts)
├── hooks/              # useCart, useWishlist, useToast, useDocumentTitle
├── pages/              # Lazy-loaded page components for route targets
│   ├── Home.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Category.tsx
│   ├── Search.tsx
│   ├── Wishlist.tsx
│   ├── Cart.tsx
│   ├── About.tsx
│   └── NotFound.tsx
├── types/              # Strong TypeScript definitions (product.ts, cart.ts)
├── utils/              # Client-side utility functions
├── App.tsx             # Routing tree declarations
├── main.tsx            # DOM mounting and CSS imports
└── index.css           # Tailwind v4 configuration, theme variables & global styles
```

---

## 🚀 Local Development Setup

To run this project locally, ensure you have **Node.js** (v18 or higher) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```
Open your browser and navigate to the printed local port (e.g. `http://localhost:5173`).

### 3. Build for Production
Compiles and bundles the code into the static `dist/` directory, testing against strict type checks:
```bash
npm run build
```

### 4. Preview Production Build
Runs a local server to preview the built code inside the `dist/` folder:
```bash
npm run preview
```

---

## 🌐 Production Deployment

### Pushing to GitHub
1. Create a new repository on GitHub: `nova-ecommerce-capstone`.
2. Run the following commands in the project folder to push:
```bash
git init
git add .
git commit -m "feat: initial commit of NOVA marketplace catalog"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nova-ecommerce-capstone.git
git push -u origin main
```

### Deploying to Vercel
NOVA includes an SPA routing configuration (`vercel.json`) that directs all routes back to `index.html`. This ensures reloading routes like `/products` or `/cart` works cleanly without returning 404 errors.

1. Go to your **Vercel Dashboard** and click **Add New** > **Project**.
2. Import your GitHub repository: `nova-ecommerce-capstone`.
3. Vercel automatically detects the Vite template.
4. Click **Deploy**. Vercel will build the project and output a secure HTTPS link.
