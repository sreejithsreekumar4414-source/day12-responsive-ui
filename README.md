# 📱 Kerala Job Portal - Responsive UI Mastery

![Tailwind](https://img.shields.io/badge/Tailwind-3.4.0-blue)
![Responsive](https://img.shields.io/badge/Design-Mobile%20First-success)

**Developer:** Sreejith Sreekumar  
**Project:** Day 12 - Responsive UI & Layout Mastery  
**Date:** February 2026

---

## 🎯 Learning Focus

### Mobile-First Design
- Built for mobile, enhanced for desktop
- Breakpoint strategy: sm → md → lg → xl
- Touch-friendly interfaces
- Optimized for all screen sizes

### Responsive Techniques
- Tailwind breakpoints (sm, md, lg, xl)
- CSS Grid responsive layouts
- Flexbox for flexible components
- Mobile menu implementation
- Responsive typography
- Adaptive spacing

---

## ✨ Features

### Responsive Components
- **Navbar** - Mobile hamburger menu, desktop horizontal
- **Hero** - Stacked mobile, side-by-side desktop
- **Features Grid** - 1 col → 2 col → 3 col
- **Jobs Grid** - 1 col → 2 col → 3 col
- **Footer** - 1 col → 2 col → 4 col

### Breakpoints Used
- **xs** (475px) - Extra small tablets
- **sm** (640px) - Small tablets  
- **md** (768px) - Tablets
- **lg** (1024px) - Laptops
- **xl** (1280px) - Desktops

---

## 📱 Responsive Behavior

### Mobile (< 640px)
- Hamburger menu
- Single column layouts
- Full-width buttons
- Larger touch targets
- Vertical spacing

### Tablet (640px - 1024px)
- 2 column grids
- Side-by-side buttons
- Expanded navigation
- Balanced spacing

### Desktop (> 1024px)
- 3-4 column grids
- Horizontal navigation
- Compact layouts
- Optimal readability

---

## 🚀 Installation

```bash
git clone https://github.com/sreejithsreekumar4414-source/day12-responsive-ui.git
cd day12-responsive-ui
npm install
npm run dev
```

---

## 🎨 Key Techniques

### 1. Mobile-First Classes
```jsx
// Start with mobile, add larger breakpoints
className="text-base sm:text-lg md:text-xl lg:text-2xl"
```

### 2. Responsive Grids
```jsx
// 1 col mobile → 2 col tablet → 3 col desktop
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
```

### 3. Conditional Display
```jsx
// Hide on mobile, show on desktop
className="hidden md:block"
```

### 4. Responsive Spacing
```jsx
// Progressive padding
className="p-4 sm:p-6 lg:p-8"
```

---

## 📊 Progress

```
Days: 12/70 (17.1%)
Phase 2: UI System & Routing
  ✅ Day 11 - Tailwind Setup
  ✅ Day 12 - Responsive UI
```

---

**Made with ❤️ in Kerala**
