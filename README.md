# FORMA — Objects for a Better Workday

FORMA is a responsive furniture and workspace accessories storefront. It presents a product catalogue with search and category filters, a shopping cart, a demo checkout flow, and an account page.

## Getting Started

### Run locally
1. Download and extract the project ZIP.
2. Open the `atelier-desk-store` folder in your code editor.
3. Open `index.html` in a modern web browser.

For the best development experience, open the folder in Visual Studio Code and run `index.html` with the Live Server extension.

## Project Structure

```text
atelier-desk-store/
├── index.html       # Main storefront
├── styles.css       # Storefront layout and styling
├── app.js           # Product catalogue and shopping interactions
├── account.html     # Sign-in and sign-up page
├── account.css      # Account page styling
├── account.js       # Account page interactions
├── README.md        # Project documentation
└── assets/          # Product images
```

## Main Features

- Responsive storefront for desktop and mobile screens
- Product catalogue rendered from JavaScript product data
- Product category filters
- Product search
- Add products to the shopping cart
- Increase or decrease item quantities
- Remove products from the cart
- Live cart item count and price calculations
- Indian Rupee (INR) price formatting
- Cart data and delivery address stored in browser `localStorage`
- Separate sign-in and sign-up interface
- Checkout flow with delivery address, payment method selection, and order review

## Cart and Delivery

Product prices are maintained in the product data in `app.js`.

- A delivery fee of ₹40 applies to non-empty carts below ₹500.
- Delivery is free for orders of ₹500 or more.
- Prices are displayed in Indian Rupees.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser `localStorage`
- Google Fonts

## Important Notes

This is a front-end demonstration project.

- Account interactions are demonstration logic stored in the browser; they are not production-grade authentication.
- Checkout demonstrates address entry, payment-method selection, and order review.
- No real payment is processed.
- No card or banking details are collected.
- Product photography is included in the local `assets/` directory.

## Customization

- Update product information in `app.js`.
- Add or replace product images in `assets/` and update the corresponding image paths.
- Modify storefront appearance in `styles.css`.
- Modify the account page appearance in `account.css`.
- Update account-page interactions in `account.js`.

---

**Project:** FORMA  
**Type:** Responsive front-end e-commerce storefront
