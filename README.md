# Portfolio Pro - Premium Business Portfolio Template

A professional, customizable business portfolio template built with React, TypeScript, and Tailwind CSS. Perfect for entrepreneurs, freelancers, agencies, and businesses looking to create a stunning online presence.

## ✨ Features

- **Modern Design**: Clean, professional design with attention to detail
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Mode**: Built-in dark/light theme toggle with system preference detection
- **TypeScript**: Full type safety for better development experience
- **Modular Components**: Reusable, well-organized component architecture
- **SEO Optimized**: Meta tags, Open Graph, and Twitter Card support
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **Easy Customization**: Simple configuration files for content and branding

## 🚀 Quick Start

### Prerequisites

- Node.js 16.0 or higher
- npm or yarn

### Installation

1. **Download the template** from your Gumroad purchase
2. **Extract** the files to your desired location
3. **Navigate** to the project directory:
   ```bash
   cd portfolio-pro
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```
6. **Open** http://localhost:5173 in your browser

## 🎨 Customization

### 1. Site Configuration

Edit `src/config/site.ts` to customize:
- Site name, title, and description
- Contact information and social links
- Services and pricing plans
- Testimonials and portfolio projects

### 2. Styling & Branding

Edit `src/config/theme.ts` and `tailwind.config.js` to customize:
- Brand colors and color schemes
- Typography and spacing
- Animation settings

### 3. Content Updates

- **Hero Section**: Update content in `src/components/sections/Hero.tsx`
- **Services**: Modify the services array in `src/config/site.ts`
- **Portfolio**: Update the projects array in `src/config/site.ts`
- **Testimonials**: Edit the testimonials array in `src/config/site.ts`
- **Pricing**: Modify the pricingPlans array in `src/config/site.ts`

### 4. SEO Settings

Update SEO settings in:
- `index.html` - Meta tags and Open Graph data
- `src/config/site.ts` - Site configuration
- `src/utils/seo.ts` - Dynamic meta tag updates

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Common components (Navbar, Footer)
│   ├── sections/        # Page sections (Hero, Services, etc.)
│   └── ui/              # Base UI components (Button, Card, etc.)
├── config/              # Configuration files
├── hooks/               # Custom React hooks
├── pages/               # Page components
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── App.tsx              # Main app component
```

## 🛠️ Built With

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Lucide React** - Beautiful, customizable icons

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 📱 Responsive Design

The template is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

Dark mode is automatically enabled based on system preferences and can be toggled manually. The theme preference is saved in localStorage.

## 🔧 Deployment

### Netlify (Recommended)

1. Build your project:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to Netlify
3. Set build command to `npm run build`
4. Set publish directory to `dist`

### Vercel

1. Connect your repository to Vercel
2. Set framework preset to "Vite"
3. Deploy automatically

### Traditional Hosting

1. Run `npm run build`
2. Upload the contents of the `dist` folder to your web server

## 📊 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Bundle Size**: Optimized for fast loading
- **Core Web Vitals**: Excellent scores out of the box

## 🎨 Customization Examples

### Changing Brand Colors

```typescript
// src/config/theme.ts
export const theme = {
  colors: {
    primary: {
      // Your primary color palette
      500: '#your-color',
      600: '#your-darker-color',
    }
  }
};
```

### Adding New Sections

1. Create component in `src/components/sections/`
2. Import and add to your page
3. Update navigation if needed

### Custom Icons

The template uses Lucide React icons. You can:
- Replace with your preferred icon library
- Add custom SVG icons
- Use icon fonts

## 🆘 Support

- **Documentation**: Check this README and code comments
- **Issues**: Create detailed bug reports with steps to reproduce
- **Updates**: Check your Gumroad account for template updates

## 📄 License

This is a premium template purchased through Gumroad. Please refer to the license included with your purchase for usage rights and restrictions.

## 🎉 Thank You!

Thank you for choosing Portfolio Pro! We hope this template helps you create an amazing online presence. If you have any questions or need assistance, don't hesitate to reach out.

---

**Happy coding! 🚀**