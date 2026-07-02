# AI Content Generator - Image Generation Dashboard

A production-quality AI Image Generation web application built with Next.js 15, Tailwind CSS, and modern React patterns.

## Features

- 🎨 **Modern Dashboard UI** - Inspired by Fomi.art with a premium AI SaaS look
- 📱 **Fully Responsive** - Mobile-first design with perfect mobile, tablet, and desktop layouts
- ✨ **Component Architecture** - Reusable, well-organized components
- 🖼️ **Image Grid** - Responsive grid with adaptive columns (1-4 cols based on screen size)
- 🎬 **Mode Selection** - Toggle between Image and Video generation modes
- 📜 **History Gallery** - Horizontal scrollable gallery strip
- 🎯 **Advanced Controls** - Aspect ratio, quality, seed, model selection
- 🎨 **Style Selection** - Pre-defined style cards (Realistic, Anime, Cinematic, etc.)
- ♿ **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
- ⚡ **Performance** - Lazy loading, optimized images, memoization
- 🔧 **Dummy API** - Mock API endpoint for image generation
- 🎨 **Tailwind CSS** - Custom color palette and spacing system

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Image Optimization**: next/image with lazy loading
- **Design System**: Custom Tailwind theme with Fomi.art inspired colors

## Project Structure

```
ai-content-generator/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.js          # API endpoint for image generation
│   ├── fonts.js                  # Google Fonts configuration
│   ├── globals.css               # Global Tailwind styles
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Home page (main dashboard)
│   └── not-found.js              # 404 page
├── components/
│   ├── Header.jsx                # Sticky navigation header
│   ├── Sidebar.jsx               # Left sidebar with controls
│   ├── GalleryStrip.jsx          # Horizontal scrollable gallery
│   ├── HistoryCard.jsx           # Individual history item
│   ├── PromptCard.jsx            # Generated prompt display
│   ├── GenerateButton.jsx        # Gradient generate button
│   ├── ImageGrid.jsx             # Responsive image grid
│   ├── ImageCard.jsx             # Individual image card with hover effects
│   ├── Accordion.jsx             # Reusable accordion component
│   └── Toolbar.jsx               # Optional toolbar component
├── public/
│   └── gallery/
│       └── [1-8].jpg             # Mock gallery images
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
└── README.md                     # This file
```

## Color Palette

```
Background:        #F8F5F2 (Warm beige)
Sidebar:           #EEE5E0 (Light tan)
Primary:           #DDA088 (Soft peach)
Text:              #333333 (Dark gray)
Border:            #DDD4CF (Subtle gray)
```

## Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup

1. **Navigate to project directory**
   ```bash
   cd ai-content-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create public gallery directory with placeholder images**
   ```bash
   mkdir -p public/gallery
   # Add 8 sample images (1.jpg through 8.jpg)
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## Development

### Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## API Documentation

### POST /api/generate

Generates AI images based on provided prompt and parameters.

**Request Body:**
```json
{
  "prompt": "A professional portrait photograph",
  "model": "flux-pro",
  "imageCount": 4,
  "mode": "image"
}
```

**Response:**
```json
{
  "success": true,
  "images": [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg"
  ],
  "prompt": "A professional portrait photograph - Generated with flux-pro model - Professional quality - High detail",
  "model": "flux-pro",
  "mode": "image",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Components Guide

### Header.jsx
- Sticky navigation bar
- Logo, navigation tabs, action buttons
- Responsive mobile menu
- User avatar and notifications

### Sidebar.jsx
- Mode switcher (Image/Video)
- Prompt textarea
- Generate button
- Model and image count selectors
- Advanced accordion (aspect ratio, quality, seed)
- Styles accordion with style cards

### GalleryStrip.jsx
- Horizontal scrollable gallery
- Smooth scroll controls
- History card previews
- Lazy loading support

### ImageGrid.jsx
- Responsive grid (1-4 columns)
- Loading skeleton animation
- Empty state handling
- Adaptive breakpoints

### ImageCard.jsx
- Image with lazy loading
- Hover zoom effect
- Action buttons (download, share)
- Number badge
- Accessibility labels

### Accordion.jsx
- Reusable expandable sections
- Smooth animations
- ARIA attributes
- Customizable default state

## Responsive Breakpoints

```
sm: 640px   (Small mobile)
md: 768px   (Tablet)
lg: 1024px  (Small desktop)
xl: 1280px  (Large desktop)
2xl: 1536px (Extra large)
```

### Layout Behavior

| Screen | Sidebar | Grid Cols | Gallery |
|--------|---------|-----------|---------|
| Mobile | Full width, stacked | 1-2 | Horizontal scroll |
| Tablet | Full width, stacked | 2-3 | Horizontal scroll |
| Desktop | 280px fixed | 3-4 | Horizontal scroll |

## Accessibility Features

- ✓ Semantic HTML5 structure
- ✓ ARIA labels and descriptions
- ✓ Keyboard navigation support
- ✓ Proper heading hierarchy
- ✓ Alt text for images
- ✓ Form labels connected to inputs
- ✓ Focus indicators
- ✓ Loading states with aria-busy
- ✓ Button states with aria-pressed
- ✓ Accordion states with aria-expanded

## Performance Optimizations

1. **Image Optimization**
   - Lazy loading with `loading="lazy"`
   - Object-cover for consistent aspect ratios
   - Responsive image serving

2. **Code Splitting**
   - Dynamic imports where needed
   - Component-level code splitting
   - Route-based splitting with App Router

3. **State Management**
   - Minimal re-renders with React hooks
   - Local state for UI-only concerns
   - Proper dependency arrays

4. **CSS Optimization**
   - Tailwind CSS purging unused styles
   - Custom scrollbar styling
   - Smooth transitions and animations

## Design System

### Color Usage
- **Primary (#DDA088)**: Buttons, active states, links, badges
- **Sidebar (#EEE5E0)**: Secondary backgrounds, hover states
- **Border (#DDD4CF)**: Dividers, subtle borders, accents
- **Text (#333333)**: All text content
- **Background (#F8F5F2)**: Page background, empty states

### Typography
- **Font Family**: System fonts (Apple/Google/Microsoft preferred)
- **Font Smoothing**: Enabled for better rendering
- **Heading Scale**: Responsive sizing (16px - 32px)
- **Line Heights**: 1.5 for body, 1.2 for headings

### Spacing
- **Base Unit**: 4px
- **Section Gap**: 24px (desktop), 16px (mobile)
- **Component Gap**: 8-16px
- **Padding**: 12-24px (varies by component)

### Border Radius
- **Cards**: 20px
- **Buttons**: 12px
- **Large Elements**: 24px+
- **Icons**: 8px (rounded square)

### Shadows
- **Subtle**: `shadow-sm` (0 2px 8px rgba(0,0,0,0.08))
- **Medium**: `shadow-md` (0 4px 12px rgba(0,0,0,0.1))
- **None**: Cards use subtle borders instead of large shadows

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS 12+, Android 8+

## Best Practices Implemented

1. **React Patterns**
   - Functional components with hooks
   - Proper use of useState, useRef
   - Component composition
   - Props drilling minimized

2. **Next.js Patterns**
   - App Router structure
   - Client components where needed (`'use client'`)
   - API routes for backend
   - Metadata configuration
   - Image optimization

3. **CSS Patterns**
   - Tailwind utility-first approach
   - Custom color tokens
   - Responsive prefixes
   - Semantic spacing scale

4. **Accessibility**
   - WCAG 2.1 AA compliant
   - Screen reader friendly
   - Keyboard navigable
   - Color contrast compliant

5. **Performance**
   - Lazy loading images
   - Optimized animations
   - Minimal JavaScript
   - Efficient re-renders

## Future Enhancements

- [ ] Authentication system
- [ ] Image history persistence (database)
- [ ] Real AI model integration
- [ ] Advanced image editing
- [ ] Batch generation
- [ ] Image comparison tool
- [ ] Collection/album management
- [ ] Social sharing
- [ ] Premium features
- [ ] Dark mode toggle

## Environment Variables

Currently not required. For production, add:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_MODELS_API=https://models.example.com
```

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr :3000
# macOS/Linux: lsof -ti:3000 | xargs kill -9
```

### Module not found errors
```bash
npm install
npm run dev
```

### Image not displaying
- Ensure images are in `public/gallery/` directory
- Check image file names (1.jpg - 8.jpg)
- Verify image format and size

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please refer to the documentation or create an issue in the repository.

---

**Built with ❤️ using Next.js 15 and Tailwind CSS**
