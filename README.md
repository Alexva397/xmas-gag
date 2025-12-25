# 🎄 Christmas Gift Page 🎁

A festive, interactive Christmas gift page with animated snowflakes, a dancing elf, and beautiful gift links!

## ✨ Features

- ❄️ **Animated Snowflakes** - Beautiful snowfall animation across the page
- 🧝 **Dancing Elf** - A cute animated elf to spread Christmas cheer
- 🎁 **Gift Link Cards** - Interactive cards that link to your Christmas gifts
- 🎨 **Beautiful Gradient Background** - Eye-catching purple-to-pink gradient
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Built with Vite + React** - Fast and modern

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd /Users/alexvadeboncoeur/Desktop/code/xmas
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: **http://localhost:3000**

## 🎨 Customization

### Updating Gift Links

Edit the `giftLinks` array in `src/App.jsx` to customize your gifts:

```javascript
const giftLinks = [
  {
    emoji: '🎁',           // Change the emoji
    title: 'Gift Card',   // Change the title
    url: 'https://...',   // Change the URL
    description: '...'    // Change the description
  },
  // Add more gifts...
]
```

### Adjusting Snowfall

In `src/App.jsx`, modify the snowflake generation:

```javascript
// Change the number of snowflakes (currently 50)
const flakes = Array.from({ length: 50 }, ...)
```

### Colors & Styling

The gradient background can be customized in `src/App.jsx`:

```javascript
// Current: blue-900 → purple-900 → pink-900
className="bg-gradient-to-b from-blue-900 via-purple-900 to-pink-900"
```

## 🛠️ Built With

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **CSS Animations** - Custom snowfall effects

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎉 Current Status

✅ **Server is running at: http://localhost:3000**

Enjoy your festive Christmas gift page! 🎅🎄

## 💡 Tips

- To stop the server, press `Ctrl + C` in the terminal
- The page will auto-reload when you make changes to the code
- For production deployment, run `npm run build` and deploy the `dist` folder

---

Made with ❤️ for a Merry Christmas!

