# @financier/shared

Shared business logic, types, and utilities for the Financier personal finance application.

## Overview

This package contains all the shared code that can be used across both the React Native mobile app and Next.js web application, including:

- **TypeScript Types**: Complete type definitions matching Django models
- **API Client**: Axios-based client for Django REST Framework API
- **Custom Hooks**: React hooks for data fetching and state management
- **Utilities**: Financial calculations, formatting, and validation functions
- **Constants**: API endpoints, configuration, and shared constants

## Installation

This package is part of the Financier monorepo and is automatically linked via npm workspaces.

```bash
# Install dependencies (run from monorepo root)
npm install
```

## Usage

### Basic API Usage

```typescript
import { api, useAuth, useTransactions } from '@financier/shared';

// Direct API usage
const transactions = await api.getTransactions();

// React hook usage
function TransactionList() {
  const { transactions, isLoading, createTransaction } = useTransactions();
  
  // Use transactions data...
}
```

### Type Safety

```typescript
import type { Transaction, CreateTransactionRequest } from '@financier/shared';

function createNewTransaction(data: CreateTransactionRequest): Promise<Transaction> {
  return api.createTransaction(data);
}
```

### Utilities

```typescript
import { formatCurrency, calculateTotalBalance } from '@financier/shared';

const balance = calculateTotalBalance(accounts);
const formattedBalance = formatCurrency(balance, 'USD');
```

## API Reference

### Types

All TypeScript interfaces matching Django models:
- `User`, `Account`, `Transaction`, `Category`, `Subcategory`
- `Budget`, `Report`, `SubcategoryRule`, `RecurringTransaction`
- Request/Response types for API calls

### API Client

The `FinancierAPI` class provides methods for all API endpoints:
- Authentication: `login()`, `register()`, `getCurrentUser()`
- Accounts: `getAccounts()`, `createAccount()`, `updateAccount()`
- Transactions: `getTransactions()`, `createTransaction()`, `updateTransaction()`
- Categories: `getCategories()`, `getCategoryTree()`, `createCategory()`
- Subcategories: `getSubcategories()`, `getSubcategoryTree()`
- Budgets: `getBudgets()`, `createBudget()`
- Reports: `getReports()`, `createReport()`

### Custom Hooks

React hooks for data management:
- `useAuth()` - Authentication state and methods
- `useAccounts()` - Account management
- `useTransactions()` - Transaction management
- `useCategories()` - Category management
- `useSubcategories()` - Subcategory management
- `useBudgets()` - Budget management
- `useReports()` - Report management
- `useSubcategoryRules()` - Rule management

### Utilities

Financial and formatting utilities:
- `formatCurrency()` - Currency formatting
- `formatPercentage()` - Percentage formatting
- `calculateTotalBalance()` - Account balance calculations
- `calculateTotalSpending()` - Spending calculations
- `calculateTotalIncome()` - Income calculations
- `calculateNetWorth()` - Net worth calculations
- `formatDate()` - Date formatting
- `validatePassword()` - Password validation
- `isValidEmail()` - Email validation

## Development

### Building

```bash
npm run build
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
npm run lint:fix
```

### Watch Mode

```bash
npm run dev
```

## Configuration

The package uses environment variables for API configuration:

- `NEXT_PUBLIC_API_URL` - Base URL for the Django API (default: http://localhost:8000)

## Contributing

When adding new features:

1. Add TypeScript types in `src/types/`
2. Add API methods in `src/api/client.ts`
3. Add custom hooks in `src/hooks/`
4. Add utilities in `src/utils/`
5. Update this README with new functionality

## License

MIT
