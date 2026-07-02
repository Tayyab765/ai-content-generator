# AI Content Generator - Project Documentation

## Overview

This is a production-quality AI Image Generation web application built with Next.js 15 App Router. It provides a Fomi.art-inspired dashboard for generating and managing AI-generated images with a premium, modern interface.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create gallery directory
mkdir -p public/gallery

# 3. Add sample images (1.jpg through 8.jpg)
# Place image files in public/gallery/

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

## Architecture

### Folder Structure

```
app/
├── api/
│   └── generate/route.js       # API endpoint
├── fonts.js                    # Font imports
├── globals.css                 # Global styles
├── layout.js                   # Root layout
├── page.js                     # Home page
└── not-found.js               # 404 page

components/
├── Accordion.jsx               # Reusable accordion
├── GenerateButton.jsx          # Generate button
├── GalleryStrip.jsx           # Horizontal gallery
├── Header.jsx                 # Navigation header
├── HistoryCard.jsx            # Gallery item
├── ImageCard.jsx              # Image grid item
├── ImageGrid.jsx              # Image container
├── PromptCard.jsx             # Prompt display
└── Sidebar.jsx                # Left controls

public/
└── gallery/
    └── [1-8].jpg              # Mock images

Configuration Files
├── package.json               # Dependencies
├── next.config.js             # Next.js config
├── tailwind.config.js         # Tailwind config
├── postcss.config.js          # PostCSS config
├── tsconfig.json              # TypeScript config
└── .eslintrc.json             # ESLint config
```

## Component Details

### Header Component

**File**: `components/Header.jsx`

**Features**:
- Sticky positioning
- Logo with gradient background
- Navigation tabs (Home, Image Gen, Video Gen, Tools, Projects)
- Action buttons (Gallery, Support, Notifications, Avatar)
- Mobile responsive with collapsible nav
- Active state indication

**Props**: None (manages its own state)

**Usage**:
```jsx
import Header from '@/components/Header';

export default function Page() {
  return <Header />;
}
```

### Sidebar Component

**File**: `components/Sidebar.jsx`

**Features**:
- Mode switcher (Image/Video)
- Prompt textarea (180px height)
- Generate button with loading state
- Image count dropdown (1, 2, 4, 6, 8)
- Model selector (FLUX Pro, FLUX Ultra, Stable Diffusion, Midjourney)
- Advanced accordion (aspect ratio, quality, seed)
- Styles accordion with 6 style cards
- Sticky on desktop, full-width on mobile

**Props**:
```jsx
<Sidebar
  selectedMode={selectedMode}
  setSelectedMode={setSelectedMode}
  prompt={prompt}
  setPrompt={setPrompt}
  selectedModel={selectedModel}
  setSelectedModel={setSelectedModel}
  selectedImageCount={selectedImageCount}
  setSelectedImageCount={setSelectedImageCount}
  onGenerate={handleGenerate}
  loading={loading}
/>
```

### GalleryStrip Component

**File**: `components/GalleryStrip.jsx`

**Features**:
- Horizontal scrollable gallery
- Smooth scroll animations
- Left/right scroll buttons (auto-hide)
- 8 mock history items
- Lazy scroll container
- Touch-friendly on mobile

**Props**: None (manages its own state)

### ImageGrid Component

**File**: `components/ImageGrid.jsx`

**Features**:
- Responsive grid layout
- Adaptive columns (1 sm, 2 md, 3 lg, 4 xl)
- Loading skeleton animation
- Empty state with helpful message
- Proper spacing

**Props**:
```jsx
<ImageGrid 
  images={images}     // Array of image URLs
  loading={loading}   // Boolean loading state
/>
```

### ImageCard Component

**File**: `components/ImageCard.jsx`

**Features**:
- Lazy loading
- Image zoom on hover
- Action buttons (download, share)
- Number badge
- Overlay on hover
- Accessibility labels

**Props**:
```jsx
<ImageCard 
  image="/gallery/1.jpg"  // Image URL
  index={0}               // Image index
/>
```

### PromptCard Component

**File**: `components/PromptCard.jsx`

**Features**:
- Displays generated prompt
- Shows model used
- Timestamp display
- Badge styling
- Full-width layout

**Props**:
```jsx
<PromptCard
  prompt="AI generated prompt text..."
  model="flux-pro"
/>
```

### Accordion Component

**File**: `components/Accordion.jsx`

**Features**:
- Expandable sections
- Smooth animations
- ARIA attributes
- Customizable default state
- Rotate animation on toggle

**Props**:
```jsx
<Accordion 
  title="Advanced"
  defaultOpen={false}
>
  {/* Content */}
</Accordion>
```

### GenerateButton Component

**File**: `components/GenerateButton.jsx`

**Features**:
- Gradient styling
- Loading spinner animation
- Disabled state with opacity
- Interactive feedback (scale on click)
- Aria busy state

**Props**:
```jsx
<GenerateButton
  onClick={handleGenerate}
  loading={isLoading}
  disabled={!prompt.trim()}
/>
```

## API Endpoint

### POST /api/generate

**Location**: `app/api/generate/route.js`

**Purpose**: Generates AI images based on prompt and parameters

**Request Format**:
```json
{
  "prompt": "A professional portrait photograph in natural lighting",
  "model": "flux-pro",
  "imageCount": 4,
  "mode": "image"
}
```

**Response Format**:
```json
{
  "success": true,
  "images": [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg"
  ],
  "prompt": "A professional portrait photograph in natural lighting - Generated with flux-pro model - Professional quality - High detail",
  "model": "flux-pro",
  "mode": "image",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Error Handling**:
- 400: Missing or empty prompt
- 500: Generation failure

**Note**: Currently returns mock data. Replace with actual AI API calls in production.

## State Management

The main page (`app/page.js`) manages global state using React hooks:

```javascript
const [selectedMode, setSelectedMode] = useState('image');
const [prompt, setPrompt] = useState('');
const [images, setImages] = useState([]);
const [loading, setLoading] = useState(false);
const [selectedModel, setSelectedModel] = useState('flux-pro');
const [selectedImageCount, setSelectedImageCount] = useState(4);
const [generatedPrompt, setGeneratedPrompt] = useState('');
```

**State Flow**:
1. User enters prompt in Sidebar
2. User clicks Generate button
3. Loading state set to true
4. API request sent
5. Response received and stored in state
6. Components re-render with new images
7. Loading state set to false

## Styling

### Tailwind Configuration

**Color Palette** (`tailwind.config.js`):
```javascript
colors: {
  bg: '#F8F5F2',           // Main background
  'sidebar': '#EEE5E0',    // Secondary background
  'primary': '#DDA088',    // Primary color
  'text': '#333333',       // Text color
  'border': '#DDD4CF',     // Border color
}
```

**Border Radius**:
```javascript
borderRadius: {
  'xl': '20px',   // Standard cards
  '2xl': '24px',  // Large components
  '3xl': '32px',  // Extra large
}
```

**Shadows**:
```javascript
boxShadow: {
  'sm': '0 2px 8px rgba(0, 0, 0, 0.08)',
  'md': '0 4px 12px rgba(0, 0, 0, 0.1)',
}
```

**Custom Classes** (`app/globals.css`):
- `.image-zoom`: Image hover effect
- `.btn-gradient`: Gradient button style
- `.transition-smooth`: Smooth transitions

### Responsive Design

**Breakpoints**:
| Breakpoint | Width | Use Case |
|-----------|-------|----------|
| sm | 640px | Small mobile |
| md | 768px | Tablet |
| lg | 1024px | Small desktop |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Extra large |

**Layout Behavior**:
- **Mobile (< 768px)**: Sidebar stacks above content, full-width
- **Tablet (768px - 1024px)**: Sidebar still stacked, grid adjusts
- **Desktop (> 1024px)**: Sidebar 280px fixed, content flows beside

## Accessibility

### ARIA Attributes

```jsx
// Buttons with states
<button aria-pressed={isActive}>Toggle</button>

// Loading indicators
<button aria-busy={loading}>Generate</button>

// Expandable sections
<button aria-expanded={isOpen}>Expand</button>

// Labels
<label htmlFor="prompt">Enter Prompt</label>
<textarea id="prompt" />
```

### Semantic HTML

- `<header>` for navigation
- `<nav>` for navigation menu
- `<main>` for primary content
- `<section>` for logical sections
- `<button>` for interactive elements
- `<label>` for form fields

### Keyboard Navigation

- Tab: Move between elements
- Enter/Space: Activate buttons
- Arrow Keys: Scroll gallery
- Esc: Close modals (when implemented)

## Performance Optimization

### Image Optimization

```jsx
// Lazy loading
<img src={image} alt="Generated" loading="lazy" />

// Object-cover for consistent aspect ratios
<img className="object-cover" />

// Responsive images
<picture>
  <source media="(max-width: 640px)" srcSet="..." />
  <img src="..." />
</picture>
```

### Bundle Optimization

- Tree-shaking of unused Tailwind utilities
- Client component code splitting
- Dynamic imports for heavy components
- Route-level code splitting with App Router

### Rendering Optimization

```jsx
// Memoization (where appropriate)
const MemoizedComponent = React.memo(Component);

// Proper dependency arrays
useEffect(() => {
  // Effect
}, [dependency]);

// Key prop for lists
{images.map((img, idx) => (
  <ImageCard key={`${img}-${idx}`} />
))}
```

## Setting Up Mock Images

The application expects 8 image files in the `public/gallery/` directory:

```
public/gallery/
├── 1.jpg
├── 2.jpg
├── 3.jpg
├── 4.jpg
├── 5.jpg
├── 6.jpg
├── 7.jpg
└── 8.jpg
```

To add placeholder images:

**Option 1: Use Placeholder Service**
```bash
# Download from placeholder service
curl https://via.placeholder.com/800x800?text=Image+1 > public/gallery/1.jpg
```

**Option 2: Use Local Images**
- Place your own images in the `public/gallery/` directory
- Ensure filenames match (1.jpg through 8.jpg)
- Recommended size: 800x800px or larger

## Development Workflow

### Making Changes

1. **Component Updates**
   ```bash
   npm run dev
   # Edit component file
   # Save and view hot reload
   ```

2. **Styling Changes**
   ```jsx
   // Tailwind classes auto-complete in VS Code
   // Changes apply instantly with hot reload
   <div className="bg-primary rounded-xl shadow-sm">
   ```

3. **API Changes**
   ```bash
   # Edit app/api/generate/route.js
   # Next.js auto-restarts API server
   ```

### Testing Changes Locally

1. **Desktop**: http://localhost:3000
2. **Mobile**: http://192.168.x.x:3000 (replace with your IP)
3. **Inspect responsive behavior**: Browser DevTools → Toggle device toolbar

## Production Build

```bash
# Build for production
npm run build

# Start production server
npm start

# Output will show:
# ✓ Compiled successfully
# ✓ Linting...
# Ready in X seconds
```

## Deployment Options

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

- **Netlify**: Requires adapter
- **Docker**: Create Dockerfile
- **Traditional Server**: Use `npm start`

## Troubleshooting

### Issue: Images not displaying

**Solution**:
1. Ensure `public/gallery/` directory exists
2. Check image filenames (1.jpg - 8.jpg)
3. Verify images are actual image files (not placeholders)
4. Check file permissions
5. Restart development server

### Issue: Styles not applying

**Solution**:
1. Check Tailwind class names spelling
2. Verify `tailwind.config.js` includes correct content paths
3. Restart dev server
4. Clear `.next` folder: `rm -rf .next`

### Issue: API endpoint 404

**Solution**:
1. Ensure file is at `app/api/generate/route.js`
2. Use POST method for requests
3. Check request body format
4. Verify endpoint is `/api/generate`

### Issue: Mobile layout broken

**Solution**:
1. Add `<meta name="viewport" content="width=device-width, initial-scale=1" />`
2. Check media query prefixes (sm:, md:, lg:, xl:)
3. Test with browser DevTools device emulation
4. Check for fixed widths (use max-w instead)

## Performance Metrics

**Target Metrics**:
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s

**Optimization Strategies**:
- Lazy load images
- Compress images (80-90% quality)
- Minimize CSS/JS bundles
- Use CDN for assets
- Enable compression on server

## Security Considerations

1. **Input Validation**: Sanitize prompt text
2. **Rate Limiting**: Implement on API endpoint
3. **CORS**: Configure appropriate headers
4. **XSS Prevention**: Next.js escapes by default
5. **CSRF Protection**: Use SameSite cookies

## Future Enhancements

- [ ] User authentication system
- [ ] Database for persistent storage
- [ ] Real AI model integration
- [ ] Advanced image editing
- [ ] Batch generation
- [ ] Collection management
- [ ] Social sharing
- [ ] Download/export options
- [ ] Dark mode
- [ ] Internationalization (i18n)

## Resources

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hooks Documentation](https://react.dev/reference/react/hooks)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Support & Feedback

For issues, feature requests, or questions:
1. Check the troubleshooting section above
2. Review the code comments and inline documentation
3. Refer to framework documentation links
4. Create an issue in your repository

---

**Last Updated**: January 2024
**Version**: 1.0.0
**License**: MIT
