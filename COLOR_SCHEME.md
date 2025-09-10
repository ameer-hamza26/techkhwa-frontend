# Professional Tailwind Color Scheme Guide

## Overview
This color scheme uses Tailwind CSS's standard professional color palette to create a trustworthy, modern appearance while maintaining simplicity and excellent readability.

## Color Palette

### Primary Colors (Blue Theme)
- **blue-50**: `#eff6ff` - Lightest tint
- **blue-100**: `#dbeafe` - Very light tint
- **blue-200**: `#bfdbfe` - Light tint
- **blue-300**: `#93c5fd` - Medium light tint
- **blue-400**: `#60a5fa` - Medium tint
- **blue-500**: `#3b82f6` - Base color (Electric Blue)
- **blue-600**: `#2563eb` - Medium dark tint
- **blue-700**: `#1d4ed8` - Dark tint
- **blue-800**: `#1e40af` - Very dark tint
- **blue-900**: `#1e3a8a` - Darkest tint (Deep Navy)
- **blue-950**: `#172554` - Ultra dark tint

### Status Colors
- **Success**: `green-500` (`#10b981`) - Success messages, positive actions
- **Warning**: `yellow-500` (`#eab308`) - Warning messages, caution states
- **Error**: `red-500` (`#ef4444`) - Error messages, destructive actions

### Neutral Colors (Tailwind Grays)
- **White**: `white` (`#ffffff`) - Main background
- **Gray-50**: `gray-50` (`#f9fafb`) - Lightest surface
- **Gray-100**: `gray-100` (`#f3f4f6`) - Light surface
- **Gray-200**: `gray-200` (`#e5e7eb`) - Border color
- **Gray-300**: `gray-300` (`#d1d5db`) - Light border
- **Gray-400**: `gray-400` (`#9ca3af`) - Muted text
- **Gray-500**: `gray-500` (`#6b7280`) - Tertiary text
- **Gray-600**: `gray-600` (`#4b5563`) - Secondary text
- **Gray-700**: `gray-700` (`#374151`) - Dark text
- **Gray-800**: `gray-800` (`#1f2937`) - Darker text
- **Gray-900**: `gray-900` (`#111827`) - Primary text

## Usage Guidelines

### Tailwind Classes
Use Tailwind's utility classes for styling:

```html
<!-- Primary button -->
<button class="btn-primary">Primary Action</button>

<!-- Secondary button -->
<button class="btn-secondary">Secondary Action</button>

<!-- Card -->
<div class="card">
  <h3 class="heading-3">Card Title</h3>
  <p class="text-body">Card content goes here.</p>
</div>

<!-- Input field -->
<input class="input" type="text" placeholder="Enter text" />

<!-- Alert messages -->
<div class="alert-success">Success message</div>
<div class="alert-warning">Warning message</div>
<div class="alert-error">Error message</div>
```

### Direct Tailwind Classes
You can also use Tailwind classes directly:

```html
<!-- Background colors -->
<div class="bg-blue-900">Deep navy background</div>
<div class="bg-blue-600">Electric blue background</div>
<div class="bg-gray-50">Light gray background</div>

<!-- Text colors -->
<h1 class="text-gray-900">Primary heading</h1>
<p class="text-gray-600">Secondary text</p>
<span class="text-gray-500">Tertiary text</span>

<!-- Border colors -->
<div class="border border-gray-200">Light border</div>
<div class="border border-blue-500">Primary border</div>
```

### Pre-built Component Classes
Use these custom component classes for consistent styling:

- `.btn-primary` - Primary button (navy blue)
- `.btn-secondary` - Secondary button (white with border)
- `.btn-accent` - Accent button (electric blue)
- `.card` - Standard card with subtle shadow
- `.card-elevated` - Elevated card with stronger shadow
- `.input` - Form input styling
- `.input-error` - Error state input
- `.input-success` - Success state input
- `.heading-1`, `.heading-2`, `.heading-3`, `.heading-4` - Typography styles
- `.text-body`, `.text-small`, `.text-muted` - Text styles
- `.alert-success`, `.alert-warning`, `.alert-error`, `.alert-info` - Alert components
- `.nav-link`, `.nav-link-active` - Navigation styles
- `.container`, `.section`, `.section-sm`, `.section-lg` - Layout components

### Color Combinations

#### High Contrast (Accessibility)
- Primary text on white background
- White text on primary background
- Success/Error colors on white background

#### Subtle Combinations
- Secondary text on surface background
- Border colors with surface backgrounds
- Tertiary text for metadata and captions

### Dark Mode Support
The color scheme automatically adapts to dark mode preferences:
- Background becomes dark slate
- Text colors invert appropriately
- Surface colors adjust for dark theme
- All other colors remain consistent

## Design Principles

1. **Professional**: Navy blue conveys trust and reliability
2. **Accessible**: High contrast ratios for readability
3. **Consistent**: Systematic color relationships
4. **Modern**: Contemporary color choices
5. **Simple**: Clean, uncluttered appearance

## Implementation Tips

1. Always use CSS custom properties for colors
2. Test color combinations for accessibility
3. Use status colors sparingly and purposefully
4. Maintain consistent spacing with the color scheme
5. Consider dark mode in all designs

## Examples

### Button Styles
```css
/* Primary Button */
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
}

/* Secondary Button */
.btn-secondary {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

### Card Design
```css
.card {
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}
```

### Text Hierarchy
```css
.heading-1 { color: var(--color-text-primary); }
.text-body { color: var(--color-text-secondary); }
.text-small { color: var(--color-text-tertiary); }
```
