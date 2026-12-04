# Tendtify — Luxury Fashion E-Commerce

A high-end, responsive landing page for the modern fashion brand **Tendtify**. Built with a focus on glassmorphism, warm editorial typography, and a premium user experience.

![Tendtify Preview](/public/tendtify.png)

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v3)
- **Animations:** Framer Motion (entrance effects) + Custom CSS (slow moving gradients)
- **Icons:** Lucide React & Custom SVGs
- **API:** [DummyJSON](https://dummyjson.com/products) (for real-time product data)

## ✨ Features Built So Far

- **Design System:** Global tokens (colors, fonts, gradients) mapped in `tailwind.config.cjs`.
- **Glassmorphism UI:** Frosted pill navbar, product cards, and newsletter box.
- **Hero Section:** Big serif typography with a slow-moving gradient background.
- **Dynamic Data:** Real fashion categories and top-rated products fetched from the API, complete with loading skeletons and error handling.
- **Fault-Tolerant:** Every section is wrapped in a custom `<ErrorBoundary />` so one crash doesn't break the whole page.
- **Responsive:** Fully fluid layout (mobile, tablet, desktop).
- **Accessibility:** Respects `prefers-reduced-motion` for animations.

## 📂 Folder Structure

```text
src/
  api/          # Fetch logic (products.ts)
  assets/       # Images and fonts
  components/   # Reusable UI (ProductCard, GlassCard, ErrorBoundary, Logo)
  hooks/        # Custom hooks (useProducts.ts)
  pages/        # Page views (Home.tsx)
  sections/     # Independent page sections (Hero, Navbar, Footer, etc.)
  styles/       # Global Tailwind CSS
```
