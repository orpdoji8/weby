# BLUEPRINT.md

# eBay-Integrated Storefront Project — Blueprint

## 1. Project Concept

This project is a branded e-commerce storefront that displays a merchant’s products on their own website while using eBay as the purchase platform.

The website should feel like a real independent retail store. Customers can browse products, view product details, learn about the brand, and then click a clear “Buy on eBay” button to complete the transaction through eBay.

The design direction should be clean, product-focused, and similar in spirit to retail brands like Alpine Swiss, without directly copying their website.

## 2. Core Goal

The goal is to create a professional storefront that improves product presentation beyond a basic eBay store page.

The website should:

- Present the brand more professionally
- Organize products by category
- Display product images, prices, and descriptions clearly
- Build customer trust through About, Contact, Shipping, and Return pages
- Redirect customers to eBay for secure purchase completion
- Allow future expansion into more advanced e-commerce features

## 3. MVP Purchase Flow

The MVP purchase flow should be:

Website homepage → product/category browsing → product detail page → “Buy on eBay” → eBay listing page or checkout flow.

The website does not process payments directly during the MVP.

## 4. Target Users

Primary users:

- Customers who want to browse the merchant’s products in a cleaner branded environment
- Customers who are comfortable completing the final purchase through eBay
- The merchant/admin who wants to display and organize their eBay products on a separate website

## 5. Design Direction

The website should use a clean retail design style.

Target traits:

- White or light background
- Clear header navigation
- Large product photography
- Simple product cards
- Category-focused browsing
- Strong homepage hero section
- Promotional banner area
- Clean footer with trust and support links
- Mobile-friendly layout

Possible navigation structure:

- Home
- Shop
- New Arrivals
- Categories
- About
- Contact

Possible category examples:

- Men
- Women
- Bags
- Accessories
- Shoes
- Clearance

The exact categories can be adjusted later based on the merchant’s real products.

## 6. Core Pages

### 6.1 Home Page

Purpose: introduce the brand and guide users into shopping.

Possible sections:

- Hero banner
- Featured categories
- New arrivals
- Best sellers
- Brand introduction
- Promotion or seasonal banner
- Footer

### 6.2 Shop Page

Purpose: display all available products.

Features:

- Product grid
- Category filter
- Search or basic sorting later
- Product image, title, price, and short label
- Link to product detail page

### 6.3 Category Pages

Purpose: organize products into clear shopping groups.

Features:

- Category title
- Category description
- Product grid filtered by category

### 6.4 Product Detail Page

Purpose: give customers enough information before sending them to eBay.

Features:

- Product images
- Product title
- Price
- Condition
- Description
- Shipping/return note
- “Buy on eBay” button
- Related products

### 6.5 About Page

Purpose: explain the brand story and build trust.

Possible content:

- Who the merchant is
- What types of products they sell
- Why customers should trust them
- eBay-backed purchase note

### 6.6 Contact Page

Purpose: give customers a way to reach the merchant.

Possible content:

- Contact form
- Email
- Business note
- FAQ link

### 6.7 Shipping and Returns Page

Purpose: clarify that order handling is completed through eBay.

Possible content:

- Shipping is handled through eBay listing terms
- Return policy follows the eBay listing
- Customers should review each eBay listing before purchase

## 7. Admin Area

The admin area should eventually allow the merchant to manage what appears on the website.

MVP admin features:

- Admin login
- Product list
- Show/hide product on website
- Assign local category
- Mark featured products
- Manual sync from eBay

Later admin features:

- Homepage banner management
- Product description override
- Category order control
- Sync logs
- SEO editing

## 8. eBay Integration

The project should use eBay APIs to connect product data.

Possible eBay data to sync:

- eBay item ID
- Product title
- Price
- Currency
- Product images
- Condition
- Availability
- Listing URL
- Shipping information if available

Recommended MVP integration:

- Pull seller listings from eBay
- Save selected product data into local database
- Display local database data on the website
- Use eBay listing URL for the purchase button

The website should not depend on live eBay API calls for every page load. It should sync periodically or manually, then display saved data.

## 9. Data Model Skeleton

### Product

- id
- ebayItemId
- title
- slug
- description
- price
- currency
- images
- condition
- availability
- ebayUrl
- categoryId
- isVisible
- isFeatured
- createdAt
- updatedAt
- lastSyncedAt

### Category

- id
- name
- slug
- description
- parentCategoryId
- displayOrder
- createdAt
- updatedAt

### SiteContent

- id
- sectionKey
- title
- body
- imageUrl
- isActive
- createdAt
- updatedAt

### SyncLog

- id
- syncType
- status
- message
- createdAt

### AdminUser

- id
- email
- passwordHash
- role
- createdAt
- updatedAt

## 10. Suggested Tech Stack

Recommended stack:

- Framework: Next.js
- Language: TypeScript
- Styling: Tailwind CSS
- Database: PostgreSQL
- ORM: Prisma
- Hosting: Vercel
- Authentication: simple admin authentication first
- API integration: eBay Developer APIs

This stack is similar in spirit to the previous EVE website project and should be familiar enough to build efficiently.

## 11. MVP Scope

The first complete version should include:

- Static homepage
- Shop page
- Product detail page
- Category pages
- About page
- Contact page
- Shipping/Returns page
- Local product database
- Admin product visibility control
- Manual eBay product sync
- “Buy on eBay” redirect button
- Mobile-friendly layout
- Basic deployment

## 12. Out of Scope for MVP

Do not build these in the first version:

- Native checkout
- Cart system
- Customer accounts
- Direct payment processing
- Product reviews
- Loyalty program
- Complex promotion engine
- Multi-seller marketplace
- Automated order fulfillment

These can be added later if the project grows.

## 13. Future Expansion Ideas

Possible future features:

- Newsletter signup
- Blog or buying guide pages
- Advanced SEO controls
- Product recommendation sections
- AI-generated product descriptions
- Automatic eBay sync schedule
- Multiple marketplace support
- Shopify-style admin dashboard
- Analytics dashboard
- Google Merchant Center integration
- Direct checkout if the business later wants to move beyond eBay

## 14. Development Philosophy

The project should be modular, calm, and checkpoint-driven.

It should not be rushed by a strict timeline. Each session should leave the project cleaner or more functional than before.

The most important early goal is to build a clean storefront shell first. eBay integration should come after the website structure is understandable and stable.

## 15. First Practical Steps

Suggested first steps:

1. Create the project repository.
2. Add `BLUEPRINT.md`, `DEV_PROCESS.md`, and `DAILY_LOG.md`.
3. Scaffold the Next.js project.
4. Build the static homepage using mock products.
5. Build the product grid and product detail page.
6. Add database only after the static structure feels correct.
