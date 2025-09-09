# Shared Styling System

This package provides a comprehensive shared styling system using Tailwind CSS that works across both web (Next.js) and mobile (React Native) applications.

## Features

- 🎨 **Consistent Design Tokens**: Colors, spacing, typography, and other design tokens
- 🌙 **Theme Support**: Light and dark theme configurations
- 📱 **Cross-Platform**: Works with both web and React Native using NativeWind
- 🧩 **Reusable Components**: Pre-styled Button, Card, and Input components
- 🔧 **TypeScript Support**: Full type safety for all styling utilities

## Installation

The styling system is already included in the `@financier/shared` package. Make sure to install dependencies:

```bash
# For web app
cd apps/web
npm install

# For mobile app
cd apps/mobile
npm install
```

## Usage

### Importing Components

```tsx
import { Button, Card, Input } from '@financier/shared';

// Use the components
<Card padding="lg" shadow="md">
  <Input label="Email" placeholder="Enter your email" />
  <Button variant="primary" size="lg">
    Submit
  </Button>
</Card>
```

### Using Design Tokens

```tsx
import { colors, spacing, typography } from '@financier/shared';

// Access design tokens
const styles = {
  backgroundColor: colors.primary[500],
  padding: spacing.md,
  fontSize: typography.fontSize.lg[0],
};
```

### Using Themes

```tsx
import { defaultTheme, darkTheme } from '@financier/shared';

// Apply theme-based styling
const isDark = useDarkMode();
const theme = isDark ? darkTheme : defaultTheme;
```

## Web App Setup

The web app is configured to use Tailwind CSS with the shared configuration:

1. **Tailwind Config**: `apps/web/tailwind.config.ts` extends the shared config
2. **PostCSS Config**: `apps/web/postcss.config.js` includes Tailwind and Autoprefixer
3. **Global Styles**: `apps/web/src/styles/globals.css` imports shared styles

### Usage in Web Components

```tsx
// Using Tailwind classes directly
<div className="bg-primary-500 text-white p-4 rounded-lg">
  <h1 className="text-2xl font-bold">Welcome</h1>
</div>

// Using shared components
import { Button, Card } from '@financier/shared';

<Card>
  <Button variant="primary">Click me</Button>
</Card>
```

## Mobile App Setup

The mobile app uses NativeWind to bring Tailwind CSS to React Native:

1. **NativeWind Config**: `apps/mobile/tailwind.config.ts` extends shared config
2. **Metro Config**: `apps/mobile/metro.config.js` includes NativeWind
3. **Babel Config**: `apps/mobile/babel.config.js` includes NativeWind plugin
4. **TypeScript**: `apps/mobile/src/types/nativewind.d.ts` provides type definitions

### Usage in Mobile Components

```tsx
import { View, Text, TouchableOpacity } from 'react-native';
import { Button, Card } from '@financier/shared';

// Using Tailwind classes with NativeWind
<View className="flex-1 bg-background p-4">
  <Text className="text-2xl font-bold text-primary-500">Welcome</Text>
  
  {/* Using shared components */}
  <Card>
    <Button variant="primary">Click me</Button>
  </Card>
</View>
```

## Available Components

### Button

```tsx
<Button 
  variant="primary" | "secondary" | "outline"
  size="sm" | "md" | "lg"
  onClick={handleClick}
>
  Button Text
</Button>
```

### Card

```tsx
<Card 
  padding="sm" | "md" | "lg"
  shadow="sm" | "md" | "lg"
>
  Card content
</Card>
```

### Input

```tsx
<Input
  label="Label text"
  placeholder="Placeholder text"
  error="Error message"
  helperText="Helper text"
  type="text" | "email" | "password"
/>
```

## Design Tokens

### Colors

- **Primary**: Blue color palette (50-900)
- **Secondary**: Gray color palette (50-900)
- **Success**: Green color palette (50-900)
- **Warning**: Yellow color palette (50-900)
- **Error**: Red color palette (50-900)

### Spacing

- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

### Typography

- **Font Family**: Inter (web), system fonts (mobile)
- **Font Sizes**: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
- **Font Weights**: normal, medium, semibold, bold

## Customization

### Adding New Colors

1. Update `packages/shared/src/styles/tokens/index.ts`
2. Add to Tailwind config in `packages/shared/tailwind.config.ts`
3. Rebuild the shared package

### Adding New Components

1. Create component in `packages/shared/src/styles/components/`
2. Export from `packages/shared/src/styles/components/index.ts`
3. Export from `packages/shared/src/styles/index.ts`

### Platform-Specific Styles

- **Web**: Use CSS classes and CSS variables
- **Mobile**: Use NativeWind classes and React Native styles

## Development

### Building the Shared Package

```bash
cd packages/shared
npm run build
```

### Watching for Changes

```bash
cd packages/shared
npm run dev
```

### Testing

```bash
cd packages/shared
npm test
```

## Troubleshooting

### Web App Issues

- Ensure PostCSS config is properly set up
- Check that Tailwind config extends shared config
- Verify global CSS is imported in your app

### Mobile App Issues

- Ensure Metro config includes NativeWind
- Check Babel config includes NativeWind plugin
- Verify TypeScript declarations are included
- Restart Metro bundler after config changes

### Shared Package Issues

- Rebuild the shared package after changes
- Check that all exports are properly configured
- Verify dependencies are installed correctly
