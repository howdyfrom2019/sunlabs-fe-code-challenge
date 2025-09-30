# Sunlabs Frontend Interview - Currency Selector

This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app` for the Sunlabs frontend interview challenge.

## Tech Stack

- [Next.js](https://nextjs.org) - React framework for production
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [Axios](https://axios-http.com/) - HTTP client for API calls

## Features

### ✅ Completed Tasks

1. **API Integration** - Fixed API call errors and moved to `getServerSideProps`
2. **Type Safety** - Implemented full TypeScript support with proper type definitions
3. **Responsive Design** - Mobile-friendly layout with responsive breakpoints
4. **Keyboard Navigation** - Full keyboard support for accessibility:
   - Tab to focus on the dropdown
   - Type to search and filter options
   - Arrow keys to navigate up/down
   - Enter to select an option
   - Escape to close the dropdown
5. **SEO Optimization** - Added page title, meta description, and favicon
6. **State Management** - Real-time state display showing:
   - Selected item details
   - Input value changes
   - Dropdown open/close state
   - Filtered options count
7. **Query Parameter Support** - Filter currencies by crypto/non-crypto using URL parameters:
   - `?filter=CRYPTO` - Show only crypto currencies
   - `?filter=FIAT` - Show only non-crypto currencies
   - No parameter(or other value) - Show all currencies

### 🎨 Design Features

- **Custom Drop Shadow** - Implemented Figma design drop shadows in Tailwind
- **Gradient Background** - Beautiful gradient from purple to dark blue
- **Card-based Layout** - Clean white cards with rounded corners and shadows
- **Status Indicators** - Color-coded status badges for different states
- **Real-time Updates** - Live state monitoring and display

## Getting Started

1. **Install Dependencies**

   ```bash
   yarn install
   ```

2. **Start Development Server**

   ```bash
   yarn dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Basic Usage

- Click on the dropdown to open the currency selector
- Type to filter currencies by name
- Use arrow keys to navigate through options
- Press Enter to select an option

### Filter by Currency Type

- Add `?filter=CRYPTO` to the URL to show only crypto currencies
- Add `?filter=FIAT` to the URL to show only traditional currencies
- Remove the parameter to show all currencies

### Keyboard Shortcuts

- `Tab` - Focus on the dropdown
- `↑/↓` - Navigate through options
- `Enter` - Select highlighted option
- `Escape` - Close dropdown
- `Type` - Filter options by name

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components (dropdown, input)
│   ├── widget/             # Complex widget components (filterable-dropdown, header)
│   └── layout/             # Layout components (basic-layout)
├── features/
│   └── landing/            # Landing page feature
│       ├── components/     # Feature-specific components (filter-tab, selector-section)
│       └── page/           # Feature page components
├── lib/
│   ├── hooks/              # Custom React hooks (use-debounce)
│   └── utils/              # Utility functions (env-util, tailwind-util, ticker-util)
├── pages/
│   ├── api/                # API routes (getItems)
│   ├── _app.tsx            # App wrapper
│   └── index.tsx           # Main page (redirects to features)
├── service/                # API client configuration
├── styles/                 # Global styles
└── types/                  # TypeScript type definitions (crypto)
```

## API Endpoints

- `GET /api/getItems` - Returns currency data
  - Query parameters:
    - `filter=CRYPTO` - Returns only crypto currencies
    - `filter=FIAT` - Returns only non-crypto currencies
    - No parameter - Returns all currencies

## Design Reference

[Figma Design](https://www.figma.com/file/koV9oHrg4ZZD0Rqj1H6CtO/Frontend-Challange-Design?type=design&node-id=0%3A1&mode=design&t=2C2MuF5TSXRWWVWA-1)

## Development Notes

- All components are fully typed with TypeScript
- Responsive design tested on mobile and desktop
- Accessibility features implemented for keyboard navigation
- Show the select box state monitoring for debugging
