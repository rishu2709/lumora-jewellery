# LUMORA — Modern Jewellery Studio

A modern luxury jewellery e-commerce showcase built with Next.js (App Router), React, and Tailwind CSS for **LUMORA**, a fictional contemporary fine-jewellery studio based in Kala Ghoda, Mumbai.

## Project Overview

LUMORA pairs high-contrast editorial minimalism (`#B7F000` bright lime green, `#111111` obsidian black, `#FFFFFF` pure white, and `#F5F5F2` light stone grey) with genuine high-resolution jewellery photography, refined display typography, and interactive storefront functionality using local React state.

## Technologies Used

- **Next.js 16** (App Router & `next/image` optimization)
- **React 19** (Client hooks for cart, wishlist, filtering, and validation)
- **Tailwind CSS v4**
- **Lucide React** (UI iconography)
- **Google Fonts** (`Cormorant Garamond`, `Plus Jakarta Sans`, `Geist Mono` via `next/font/google`)

## Main Features

- **Responsive Sticky Navigation & Mobile Drawer:** Brand wordmark, section anchors (`Home`, `Collections`, `Our Story`, `Contact`), live shopping bag badge, and accessible mobile hamburger menu.
- **Editorial Hero Section:** Large lifestyle jewellery photography framed with `#B7F000` architectural accents, studio credentials, and smooth anchor CTAs.
- **Interactive Collection & Category Filtering:** 10 curated 18K gold and diamond pieces across `Rings`, `Necklaces`, `Earrings`, and `Bracelets` with instant category tabs, live search, saved-wishlist filter, and empty-state reset.
- **Shopping Bag Drawer & Wishlist:** Slide-over cart drawer with quantity increment/decrement controls, item removal, live INR (`₹`) subtotal calculation, and toggleable wishlist hearts on every product card.
- **Promotional Editorial Banner & Brand Story:** High-contrast studio promise banner and craft pillars highlighting BIS-hallmarked 18K recycled gold and hand-finished artistry.
- **Validated Studio Enquiry Form:** Accessible inline validation for required fields, email format, and 10-digit Indian mobile numbers (`6–9` prefix), with confirmation banner and automatic form reset on valid submission.

## Installation & Running Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & production build:**

   ```bash
   npm run lint
   npm run build
   npm start
   ```

> **Windows PowerShell note:** If script execution policy blocks `npm` (`npm.ps1`), run `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run lint`, and `npm.cmd run build`.

## Project Structure

```text
app/
  globals.css
  layout.js
  page.js
components/
  About.js
  CartDrawer.js
  Collection.js
  Contact.js
  Footer.js
  Hero.js
  LumoraStorefront.js
  Navbar.js
  ProductCard.js
data/
  products.js
public/
  images/
```
