# Grocery List Formatter

A modern web application that transforms your grocery list into clickable shopping links for various grocery stores.

## Features

- 🛒 Support for 14+ grocery stores (Amazon Fresh, Costco, Walmart, ALDI, Kroger, Publix, Safeway, Albertsons, Sam's Club, Sprouts, Food Lion, H-E-B, Wegmans, Market Basket)
- 📝 Text input for grocery lists
- 📷 Image upload support (screenshot functionality)
- 🎨 Modern UI with Instacart-inspired design
- 🔗 Automatic URL formatting for each store

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## How to Use

1. Select a grocery store from the dropdown
2. Enter your grocery list items (one per line) in the text area
3. Optionally upload a screenshot of your grocery list
4. Click "Format List" to generate clickable links
5. Click on any item to open it in the selected store

## URL Formatting

- **Instacart stores**: `https://www.instacart.com/store/{store}/s?k={item}`
- **Amazon Fresh**: `https://www.amazon.com/s?k={item}&i=amazonfresh`
- **Amazon Fresh (single-word items)**: Adds `&rh=n%3A10329849011` parameter

## Technologies

- React 18
- TypeScript
- Vite
- Modern CSS with Instacart-inspired styling

