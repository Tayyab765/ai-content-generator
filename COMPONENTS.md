# Component Reference Guide

## Complete Component API Documentation

This guide provides detailed information about each component in the AI Content Generator project.

---

## Header Component

**File**: `components/Header.jsx`

**Type**: Client Component (`'use client'`)

**Purpose**: Main navigation header with sticky positioning

### Features
- Sticky header (top-0, z-50)
- Logo with gradient background
- Navigation menu with 5 tabs
- Responsive mobile navigation
- Action buttons (Gallery, Support, Notifications, Avatar)
- Active state indication

### Props
None (manages own state)

### State
```javascript
const [activeTab, setActiveTab] = useState('generation');
```

### Navigation Items
- Home (🏠)
- Image Generation (🖼️) - Default active
- Video Generation (🎬)
- Tools (⚙️)
- Projects (📁)

### Usage Example
```jsx
import Header from '@/components/Header';

export default function App() {
  return <Header />;
}
```

### Styling
- White background
- Subtle border-bottom
- Responsive padding
- Hidden elements on mobile
- Smooth transitions

### Accessibility
- `aria-current="page"` on active tab
- `aria-label` on icon buttons
- Semantic HTML (nav, button, header)
- Keyboard navigable

---

## Sidebar Component

**File**: `components/Sidebar.jsx`

**Type**: Client Component (`'use client'`)

**Purpose**: Left control panel for image generation settings

### Features
- Mode toggle (Image/Video)
- Prompt input textarea
- Generate button
- Image count selector
- Model selector dropdown
- Advanced accordion (aspect ratio, quality, seed)
- Styles accordion with style cards
- Responsive layout (280px desktop, full mobile)
- Sticky positioning on desktop

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| selectedMode | string | Yes | Current mode ('image' or 'video') |
| setSelectedMode | function | Yes | Update mode function |
| prompt | string | Yes | Current prompt text |
| setPrompt | function | Yes | Update prompt function |
| selectedModel | string | Yes | Current AI model |
| setSelectedModel | function | Yes | Update model function |
| selectedImageCount | number | Yes | Number of images to generate (1-8) |
| setSelectedImageCount | function | Yes | Update count function |
| onGenerate | function | Yes | Callback when generate clicked |
| loading | boolean | Yes | Loading state |

### State
```javascript
const [selectedStyle, setSelectedStyle] = useState(null);
const [aspectRatio, setAspectRatio] = useState('16:9');
const [quality, setQuality] = useState('high');
const [seed, setSeed] = useState('');
```

### Models Available
- FLUX Pro
- FLUX Ultra
- Stable Diffusion
- Midjourney

### Image Count Options
- 1, 2, 4, 6, 8

### Style Options
- Realistic (📷)
- Anime (🎨)
- Cinematic (🎬)
- Portrait (👤)
- Fantasy (✨)
- Digital Art (💻)

### Usage Example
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

### Styling
- Background color: #EEE5E0 (sidebar)
- Border radius: 20px
- Shadow: shadow-sm
- Responsive: Full width mobile, 280px desktop
- Sticky on desktop

---

## GalleryStrip Component

**File**: `components/GalleryStrip.jsx`

**Type**: Client Component (`'use client'`)

**Purpose**: Horizontal scrollable gallery of recent generations

### Features
- Horizontal scroll container
- Left/right scroll buttons
- Auto-hide scroll buttons
- 8 mock history items
- Smooth scroll animations
- Touch-friendly
- Overlay on hover

### Props
None (manages own state)

### State
```javascript
const [showLeftScroll, setShowLeftScroll] = useState(false);
const [showRightScroll, setShowRightScroll] = useState(true);
```

### Mock Data Structure
```javascript
{
  id: number,
  title: string,
  timestamp: string,
  image: string
}
```

### Usage Example
```jsx
import GalleryStrip from '@/components/GalleryStrip';

export default function Page() {
  return <GalleryStrip />;
}
```

### Styling
- White background
- Sticky positioning
- Responsive padding
- Smooth scrolling

### Accessibility
- `aria-label` on scroll buttons
- Scroll feedback

---

## HistoryCard Component

**File**: `components/HistoryCard.jsx`

**Type**: Presentational Component

**Purpose**: Individual history gallery item

### Features
- Image display
- Hover overlay with info
- "Recent" badge on first item
- Responsive sizing
- Smooth hover animations

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| item | object | Yes | History item object |
| isFirst | boolean | Yes | Is this the first item? |

### Item Object Structure
```javascript
{
  id: number,
  title: string,
  timestamp: string,
  image: string
}
```

### Usage Example
```jsx
<HistoryCard 
  item={mockItem}
  isFirst={true}
/>
```

### Styling
- Responsive width (full, md, lg)
- Rounded corners (12px)
- Overlay on hover
- Smooth transitions

---

## GenerateButton Component

**File**: `components/GenerateButton.jsx`

**Type**: Presentational Component

**Purpose**: Main generation CTA button

### Features
- Gradient background
- Loading spinner animation
- Disabled state styling
- Interactive feedback (scale on click)
- Aria busy state
- Click handler

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| onClick | function | Yes | Button click handler |
| loading | boolean | Yes | Loading state |
| disabled | boolean | Yes | Disabled state |

### Usage Example
```jsx
<GenerateButton
  onClick={handleGenerate}
  loading={isLoading}
  disabled={!prompt.trim()}
/>
```

### Styling
- Gradient background (#DDA088 to #FDE68A)
- Full width
- Rounded corners (12px)
- Hover shadow
- Loading spinner

### States
- Default: Full opacity, clickable
- Loading: Spinner animation, disabled
- Disabled: 50% opacity, not clickable
- Hover: Enhanced shadow, scale animation

---

## PromptCard Component

**File**: `components/PromptCard.jsx`

**Type**: Presentational Component

**Purpose**: Display generated prompt and metadata

### Features
- Displays enhanced prompt
- Shows model used
- Timestamp display
- Badge styling
- Full-width layout

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| prompt | string | Yes | Generated prompt text |
| model | string | Yes | Model used (key) |

### Model Labels
```javascript
{
  'flux-pro': 'FLUX Pro',
  'flux-ultra': 'FLUX Ultra',
  'stable-diffusion': 'Stable Diffusion',
  'midjourney': 'Midjourney'
}
```

### Usage Example
```jsx
<PromptCard
  prompt="A professional portrait..."
  model="flux-pro"
/>
```

### Styling
- White background
- Border: 1px solid border color
- Shadow: shadow-sm
- Padding: 24px-32px
- Rounded corners: 24px

---

## ImageGrid Component

**File**: `components/ImageGrid.jsx`

**Type**: Container Component

**Purpose**: Responsive grid layout for generated images

### Features
- Responsive columns (1-4)
- Loading skeleton animation
- Empty state with helpful message
- Dynamic rendering
- Adaptive breakpoints

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| images | array | Yes | Array of image URLs |
| loading | boolean | Yes | Loading state |

### Responsive Columns
- sm (< 640px): 1 column
- md (640-768px): 2 columns
- lg (768-1024px): 3 columns
- xl (> 1024px): 4 columns

### Usage Example
```jsx
<ImageGrid
  images={images}
  loading={loading}
/>
```

### Empty State
Shows when `images.length === 0` and not loading:
- Art emoji (🎨)
- "No images yet" heading
- Helpful message

### Loading State
Shows 4 skeleton cards with pulsing animation

---

## ImageCard Component

**File**: `components/ImageCard.jsx`

**Type**: Client Component (`'use client'`)

**Purpose**: Individual image with hover effects and actions

### Features
- Lazy loading
- Hover zoom effect (scale-105)
- Action buttons (download, share)
- Number badge
- Dark overlay on hover
- Proper alt text
- Object-cover fitting

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| image | string | Yes | Image URL |
| index | number | Yes | Image index (0-based) |

### State
```javascript
const [isHovered, setIsHovered] = useState(false);
```

### Usage Example
```jsx
<ImageCard
  image="/gallery/1.jpg"
  index={0}
/>
```

### Actions
- **Download** (⬇️): Logs download action
- **Share** (📤): Logs share action

### Styling
- Aspect ratio: 1:1 (square)
- Border radius: 20px
- Shadow: shadow-sm
- Hover: scale, overlay, action buttons

### Accessibility
- `alt` text with image number
- `aria-label` on action buttons
- `loading="lazy"` for performance

---

## Accordion Component

**File**: `components/Accordion.jsx`

**Type**: Client Component (`'use client'`)

**Purpose**: Reusable expandable section

### Features
- Click to expand/collapse
- Smooth animations
- ARIA attributes
- Customizable default state
- Rotate icon animation
- Fade-in content animation

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| title | string | Yes | Section title |
| children | ReactNode | Yes | Section content |
| defaultOpen | boolean | No | Initial open state (default: false) |

### State
```javascript
const [isOpen, setIsOpen] = useState(defaultOpen);
```

### Usage Example
```jsx
<Accordion title="Advanced" defaultOpen={false}>
  <div>Advanced settings content</div>
</Accordion>
```

### Styling
- Border bottom separator
- Smooth height animation
- Icon rotation on toggle
- Padding: 16px top/bottom

### Accessibility
- `aria-expanded` on button
- `aria-label` for screen readers
- Keyboard accessible

---

## Component Relationships

```
App (page.js)
├── Header
├── GalleryStrip
│   └── HistoryCard (x8)
└── Main Layout
    ├── Sidebar
    │   ├── Accordion (Advanced)
    │   ├── Accordion (Styles)
    │   └── GenerateButton
    └── Content Area
        ├── PromptCard
        └── ImageGrid
            └── ImageCard (xN)
```

---

## State Flow

```
User Input (Sidebar)
    ↓
Update State (page.js)
    ↓
Trigger Generate Handler
    ↓
API Request (POST /api/generate)
    ↓
Update Images State
    ↓
Re-render Components
    ↓
Display Images (ImageGrid → ImageCard)
```

---

## Common Props Patterns

### Setting Values
```javascript
const [value, setValue] = useState(initialValue);

<input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### Conditional Styling
```jsx
className={`base-class ${condition ? 'active-class' : 'inactive-class'}`}
```

### Event Handlers
```javascript
const handleClick = () => {
  // Do something
};

<button onClick={handleClick}>Click</button>
```

### Conditional Rendering
```jsx
{condition && <Component />}

{items.length > 0 ? <List /> : <EmptyState />}
```

---

## Component Best Practices

1. **Props Validation**
   - Always document props
   - Use sensible defaults
   - Handle missing props

2. **State Management**
   - Keep state minimal
   - Use useState for UI state
   - Lift state when needed

3. **Performance**
   - Use React.memo for expensive components
   - Proper dependency arrays
   - Avoid inline functions

4. **Accessibility**
   - Add aria labels
   - Use semantic HTML
   - Handle keyboard events

5. **Styling**
   - Use Tailwind utilities
   - Maintain consistency
   - Responsive design

---

## Testing Components

### Manual Testing Checklist

**Header**
- [ ] Sticky positioning works
- [ ] Tabs change active state
- [ ] Mobile menu appears

**Sidebar**
- [ ] Mode toggle works
- [ ] Prompt input accepts text
- [ ] Accordions expand/collapse
- [ ] Dropdowns function

**GalleryStrip**
- [ ] Scrolls horizontally
- [ ] Scroll buttons appear/disappear
- [ ] Items display correctly

**ImageGrid**
- [ ] Grid adapts to screen size
- [ ] Images display
- [ ] Loading state shows
- [ ] Empty state shows when appropriate

**ImageCard**
- [ ] Images load
- [ ] Hover effects work
- [ ] Action buttons appear
- [ ] Badge displays

---

## Extending Components

### Adding a New Feature to Header

```jsx
// Add new button
{/* New Feature Button */}
<button
  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sidebar text-text hover:bg-border transition-smooth font-medium text-sm"
  aria-label="Feature label"
>
  <span>🎯</span>
  <span className="hidden md:inline">Feature</span>
</button>
```

### Adding a New Accordion Section

```jsx
<Accordion title="Custom" defaultOpen={false}>
  <div>
    {/* Your content */}
  </div>
</Accordion>
```

### Adding New Styles

```jsx
const newStyles = [
  { id: 'new', label: 'New Style', icon: '🎨' },
  // ... rest of styles
];
```

---

## Debugging Tips

1. **Check Console for Errors**
   - Browser DevTools → Console tab
   - Look for missing props or API errors

2. **Inspect Element**
   - Right-click → Inspect
   - Check applied styles
   - Verify DOM structure

3. **React DevTools**
   - Extension → React tab
   - Inspect component props
   - Check state values

4. **Network Tab**
   - Monitor API calls
   - Check response data
   - Look for failed requests

5. **Breakpoints**
   - Set breakpoints in code
   - Step through execution
   - Watch variables

---

**Component Count**: 9 main components
**Lines of Code**: ~1500+ (all components)
**Re-usability**: High
**Testability**: Easy
**Maintainability**: Excellent

---

*Last Updated: January 2024*
*Version: 1.0.0*
