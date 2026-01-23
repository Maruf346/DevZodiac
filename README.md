# DevZodiac Academy Portfolio

![DevZodiac Logo Motif](https://img.shields.io/badge/DevZodiac-Academy-black?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

A modern, high-fidelity developer portfolio and educational platform UI. **DevZodiac Academy** is designed with a "Backend-First" philosophy, specifically tailored for engineers specializing in Python, Django, and scalable system architecture.

## 🎨 Design Philosophy

The UI adheres to a strict minimalist aesthetic to reflect the precision and clarity required in backend engineering:

- **Calm Palette**: Primarily uses `#e9e8e8` (Background), `Black`, and `White`.
- **Typographic Focus**: Leverages the "Inter" typeface with tight tracking for a bold, confident, and professional appearance.
- **Whitespace**: Extensive use of negative space to reduce cognitive load and emphasize content.
- **Subtle Interactions**: Clean hover states and smooth fade-in animations that feel intentional rather than flashy.

## 🚀 Features

- **Responsive Design**: Optimized for everything from mobile devices to ultra-wide monitors.
- **Themed Components**:
  - **Hero Section**: Bold branding with a clear call to action.
  - **Manifesto**: A structured "About" section defining the platform's core values.
  - **Expertise Grid**: Icon-based cards highlighting domain focus (Architecture, APIs, Mentorship).
  - **Project Archive**: A high-contrast list layout for tutorials, courses, and open-source contributions.
- **Developer Motif**: Uses a custom `</>` symbol motif integrated throughout the brand identity.

## 🛠 Tech Stack

- **Framework**: [React](https://reactjs.org/) (Version 18/19)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

```text
├── components/          # Reusable UI components
│   ├── About.tsx        # Manifesto/Philosophy section
│   ├── FocusAreas.tsx   # Domain expertise grid
│   ├── Footer.tsx       # Minimalist brand footer
│   ├── Header.tsx       # Navigation and logo
│   ├── Hero.tsx         # Splash screen and primary CTA
│   └── Projects.tsx     # Content and curriculum list
├── App.tsx              # Main application entry point
├── index.tsx            # React DOM rendering
├── index.html           # HTML template with Tailwind CDN fallback
└── tailwind.config.js   # Custom theme configuration
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/devzodiac-portfolio.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 License

© 2026 DevZodiac. All rights reserved. Built for high-performance engineers.
