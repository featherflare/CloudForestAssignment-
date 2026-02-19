# Deploy New Server - Frontend Application

A server deployment configuration interface built with React, TypeScript, Ant Design, and Tailwind CSS.

## Tech Stack

| Layer            | Technology       | Version |
| ---------------- | ---------------- | ------- |
| Framework        | React            | 18.3.1  |
| Language         | TypeScript       | Latest  |
| Build Tool       | Vite             | 6.3.5   |
| UI Library       | Ant Design       | 6.3.0   |
| Styling          | Tailwind CSS     | 4.1.12  |
| State Management | Zustand          | 5.0.11  |
| Icons            | Ant Design Icons | 6.1.0   |

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or pnpm

### Installation

```bash
npm install
# or
pnpm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Testing

```bash
node src/tests/usePriceEstimation.test.mjs
```

Expected result: 30/30 tests passed.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Header.tsx              # Cart badge + drawer
│   │   ├── ServerTypeToggle.tsx    # VM/Dedicated toggle
│   │   ├── SKUCard.tsx             # Server SKU display card
│   │   ├── AddonsSection.tsx       # RAM/Disk add-ons config
│   │   ├── Summary.tsx             # Sticky price summary
│   │   ├── ErrorState.tsx          # Error handling UI
│   │   └── figma/
│   │       └── ImageWithFallback.tsx
│   └── App.tsx                     # Main application component
├── data/
│   └── data.json                   # Server SKUs and add-ons data
├── hooks/
│   └── usePriceEstimation.ts       # Price calculation hook
├── services/
│   └── api.ts                      # Simulated API with latency
├── store/
│   └── cartStore.ts                # Zustand cart state
├── types/
│   └── index.ts                    # TypeScript definitions
├── styles/
│   ├── index.css
│   ├── tailwind.css
│   ├── theme.css
│   └── fonts.css
└── tests/
    └── usePriceEstimation.test.mjs # Unit tests (30 cases)
```

## Features

### Task 1: Layout & Components

- Two-column responsive layout (Configuration + Summary)
- Ant Design component library integration
- Tailwind CSS utility classes for styling
- Responsive design (mobile / tablet / desktop)

### Task 2: Deploy New Server Flow

- **Server Type Toggle**: Switch between Virtual Machine and Dedicated Server
- **SKU Selection**: Filterable grid of server cards with visual selection feedback
- **Add-ons**: Extra RAM (0-1024 GB) and Extra Disk (0-10240 GB), integer-only inputs
- **Price Estimation**: `usePriceEstimation` custom hook with memoized calculations
  - Formula: `Total = Base SKU Price + (Extra RAM x RAM Price) + (Extra Disk x Disk Price)`
- **Billing Toggle**: Switch between hourly and monthly pricing
- **Summary**: Sticky panel with real-time price breakdown and Add to Cart button
- **Unit Tests**: 30 test cases covering null handling, base pricing, add-ons, combined scenarios, edge cases, and missing data

### Task 3: Architecture & State Management

- **Network Latency Simulation**: Random 1-3 second delay via `fetchServerData()`
- **Loading State**: Full-screen spinner during data fetch
- **Error Handling**: Error screen with retry button; graceful error display
- **Global Cart State**: Zustand store with `addItem`, `removeItem`, `clearCart`
- **Cart Persistence**: localStorage via Zustand persist middleware (survives page reload)
- **Cart UI**: Badge counter in header, slide-out drawer with item management

---

## Design Doc (Task 3)

### Architecture Overview

```
Browser
├── React Application (App.tsx)
│   ├── UI Layer (Ant Design Components)
│   ├── Hooks (Business Logic)
│   └── Store (Global State - Zustand)
└── Data & Services Layer
    ├── Simulated API (1-3s latency, 5% failure rate)
    ├── data.json (SKUs & Add-ons)
    └── localStorage (Cart Persistence)
```

### Component Architecture

```
App.tsx (Root)
├── Header.tsx
│   ├── Cart Badge (Zustand subscriber)
│   └── Cart Drawer (slide-out panel)
│       └── Cart Items List (remove / clear all)
└── Main Content (Ant Design Row/Col Grid)
    ├── Left Column (lg:16)
    │   ├── ServerTypeToggle.tsx (Radio group)
    │   ├── SKUCard.tsx grid (filtered by server type)
    │   └── AddonsSection.tsx (InputNumber for RAM/Disk)
    └── Right Column (lg:8)
        └── Summary.tsx (sticky price breakdown + Add to Cart)
```

### State Management

**Local State (React useState)**:

| State           | Type                                  | Description                      |
| --------------- | ------------------------------------- | -------------------------------- |
| `serverType`    | `'virtual-machine' \| 'dedicated'`    | Current server type filter       |
| `selectedSKU`   | `SKU \| null`                         | Currently selected server        |
| `extraRam`      | `number`                              | Extra RAM in GB                  |
| `extraDisk`     | `number`                              | Extra Disk in GB                 |
| `billingPeriod` | `'hourly' \| 'monthly'`              | Billing toggle                   |
| `data`          | `ServerData \| null`                  | Fetched SKUs and add-ons         |
| `loading`       | `boolean`                             | API loading state                |
| `error`         | `boolean`                             | API error state                  |

**Global State (Zustand with persist middleware)**:

```typescript
CartState {
  items: CartItem[]
  addItem(configuration: ServerConfiguration): void
  removeItem(id: string): void
  clearCart(): void
}
```

Persisted to `localStorage['server-cart-storage']`.

### Data Flow

1. App mounts -> `fetchServerData()` called with random 1-3s delay
2. Success -> render UI with SKUs; Failure -> show `ErrorState` with retry button
3. User selects server type -> filters SKUs; selects a SKU -> Summary updates
4. User adjusts add-ons -> `usePriceEstimation` recalculates prices via `useMemo`
5. Add to Cart -> validates SKU selected -> `cartStore.addItem()` -> persists to localStorage -> success toast

### Price Calculation

The `calculatePrice()` pure function (extracted for testability):

```
Total = baseSKUPrice + (extraRam x ramUnitPrice) + (extraDisk x diskUnitPrice)
```

Where prices are selected based on `billingPeriod` (`price_hourly` or `price_monthly`).

### Error Handling Strategy

| Scenario              | Behavior                                                    |
| --------------------- | ----------------------------------------------------------- |
| API loading           | Full-screen `<Spin>` with "Loading server configurations..." |
| API failure           | `<ErrorState>` with error message and "Retry" button        |
| No SKU selected       | Warning toast: "Please select a server configuration"       |
| Cart add success      | Success toast: "Server configuration added to cart!"        |
| localStorage failure  | Zustand degrades gracefully (works in-memory, no persistence)|

### Responsive Breakpoints

| Breakpoint       | Layout                                         |
| ---------------- | ---------------------------------------------- |
| Mobile (< 640px) | Single column, 1-column SKU grid               |
| Tablet (640-1024px) | Adjusted spacing, 2-column SKU grid          |
| Desktop (> 1024px) | Two-column layout, 3-column SKU grid, sticky summary |
