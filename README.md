# Product Card - React Fundamentals

A React project demonstrating component composition, JSX, and props using a product card with a conditional greeting message.

## Features

- Product card displaying name, price, description, and image
- Responsive layout with hover effects using react-bootstrap
- Conditional greeting: shows "Hello, {name}!" with avatar if name is provided, otherwise "Hello, there!"
- Clean component separation and reusable architecture

## Tech Stack

- React 19
- Vite
- React-Bootstrap / Bootstrap
- CSS3

## Installation

```bash
npm install
```

## Usage

```bash
npm run dev
```

## Folder Structure

```
src/
├── product.js          # Product data object
├── Name.jsx            # Displays product name
├── Price.jsx           # Displays product price
├── Description.jsx     # Displays product description
├── Image.jsx           # Displays product image
├── App.jsx             # Root component (card + greeting)
├── App.css             # Component styles
├── index.css           # Global styles
└── main.jsx            # Entry point
```

## Customization

Edit `src/product.js` to change the product details.  
Edit the `firstName` variable in `src/App.jsx` to change the greeting name.
