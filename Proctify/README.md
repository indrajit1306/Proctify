# AI Exam Portal

A modern, responsive AI-driven assessment platform built with React, featuring dark/light theme support and beautiful animations.

## 🚀 Features

- ✨ **Modern UI Design** - Clean, professional interface with glassmorphism effects
- 🌓 **Dark/Light Theme** - Toggle between dark and light modes with smooth transitions
- 📱 **Fully Responsive** - Optimized for all devices (desktop, tablet, mobile)
- 🎨 **Animated Background** - Beautiful 3D wave grid with particle effects
- 🔐 **Authentication UI** - Complete login page with social login options
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds
- 🎯 **Accessible** - WCAG compliant with proper ARIA labels

## 📁 Project Structure

```
Proctify/
├── public/                  # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── AnimatedBackground.jsx
│   │   ├── AnimatedBackground.css
│   │   ├── ThemeToggle.jsx
│   │   └── ThemeToggle.css
│   ├── contexts/           # React Context providers
│   │   └── ThemeContext.jsx
│   ├── pages/              # Page components
│   │   ├── Login.jsx
│   │   └── Login.css
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── assets/             # Images, fonts, etc.
│   ├── App.jsx             # Main App component
│   ├── App.css
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles & theme variables
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **CSS3** - Styling with CSS custom properties

## 📦 Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd Proctify/Proctify
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🎨 Theme System

The application uses CSS custom properties for theming. Themes are defined in `src/index.css`:

- **Dark Theme** (default)
- **Light Theme**

Users can toggle themes using the floating button in the top-right corner. Theme preference is saved in localStorage.

### Theme Variables

```css
/* Example variables */
--bg-primary          /* Main background color */
--bg-secondary        /* Secondary background */
--text-primary        /* Primary text color */
--text-secondary      /* Secondary text color */
--bg-button           /* Button background */
--border-primary      /* Border colors */
/* ...and more */
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1200px
- **Laptop**: 968px - 1200px
- **Tablet**: 640px - 968px
- **Mobile Large**: 480px - 640px
- **Mobile**: < 480px

## 🎯 Key Components

### AnimatedBackground
A canvas-based animated background featuring:
- Dynamic 3D wave grid
- Floating particles
- Connection lines between nearby particles
- Theme-aware colors

### ThemeToggle
Floating button to switch between dark and light themes with:
- Smooth icon transitions
- LocalStorage persistence
- Accessible design

### Login Page
Complete authentication interface with:
- Email/Username input
- Password input with show/hide toggle
- Remember me checkbox
- Social login buttons (Google, Microsoft)
- Forgot password link
- Register link
- Responsive layout

## 🔧 Customization

### Colors
Modify theme colors in `src/index.css` under the `:root` and `[data-theme='light']` selectors.

### Fonts
The project uses **Inter** from Google Fonts. To change fonts, update the import in `src/index.css`.

### Animations
All animations are defined in `src/index.css` and can be customized by modifying the `@keyframes` rules.

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the 'dist' folder
```

### Other Platforms
Build the project and deploy the `dist` folder to any static hosting service.

## 📄 License

This project is private and confidential.

## 🤝 Contributing

For contribution guidelines, please contact the project maintainer.

## 📞 Support

For support, please email support@aiexamportal.com or open an issue in the repository.

---

Built with ❤️ using React and Vite
