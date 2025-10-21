# Styled Components

LosDol UI provides an optional Tailwind CSS preset package with pre-styled component variants.

## Installation
```bash
npm install @losdol-ui/tailwind tailwindcss
```

## Setup

### 1. Configure Tailwind

Update your `tailwind.config.js`:
```javascript
const losdolPreset = require('@losdol-ui/tailwind/preset')

module.exports = {
  presets: [losdolPreset],
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './node_modules/@losdol-ui/**/*.{vue,js,ts,jsx,tsx}',
  ],
}
```

### 2. Import Tailwind CSS

In your main CSS file:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Usage

### Styled Accordion
```vue
<script setup>
import {
  StyledAccordion,
  StyledAccordionItem,
  StyledAccordionTrigger,
  StyledAccordionContent,
} from '@losdol-ui/tailwind'
</script>

<template>
  <StyledAccordion type="single" collapsible>
    <StyledAccordionItem value="item-1">
      <StyledAccordionTrigger>Is it accessible?</StyledAccordionTrigger>
      <StyledAccordionContent>
        Yes. It adheres to the WAI-ARIA design pattern.
      </StyledAccordionContent>
    </StyledAccordionItem>
  </StyledAccordion>
</template>
```

### Styled Button
```vue
<script setup>
import { StyledButton } from '@losdol-ui/tailwind'
</script>

<template>
  <StyledButton variant="primary" size="md">
    Click me
  </StyledButton>
</template>
```

## Customization

### Override Styles

You can still override styles with Tailwind classes:
```vue
<template>
  <StyledButton 
    variant="primary" 
    class="!bg-purple-600 hover:!bg-purple-700"
  >
    Custom Button
  </StyledButton>
</template>
```

### Extend Preset

Create your own preset extending LosDol UI's:
```javascript
const losdolPreset = require('@losdol-ui/tailwind/preset')

module.exports = {
  presets: [losdolPreset],
  theme: {
    extend: {
      colors: {
        primary: {
          // Your custom colors
        },
      },
    },
  },
}
```

## Component Variants

### Button Variants

- `default` - Gray background
- `primary` - Brand color background
- `secondary` - Secondary color background
- `ghost` - Transparent with hover state
- `link` - Looks like a link

### Button Sizes

- `sm` - Small (h-8)
- `md` - Medium (h-10)
- `lg` - Large (h-12)

## Dark Mode Support

Add dark mode variants to the preset:
```javascript
// In your tailwind.config.js
module.exports = {
  darkMode: 'class',
  // ... rest of config
}
```

Use dark mode classes:
```vue
<template>
  <StyledButton class="dark:bg-gray-800 dark:text-white">
    Dark Mode Button
  </StyledButton>
</template>
```