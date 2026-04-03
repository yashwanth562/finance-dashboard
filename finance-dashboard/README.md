# FlowFinance — Finance Dashboard

A clean, interactive finance dashboard built with React.js and JavaScript. Designed for tracking income, expenses, and spending patterns with role-based UI behavior.

---

## Live Demo

> Add your Vercel deployment URL here after deploying.

---

## Tech Stack

- **React 18** with JavaScript (Vite)
- **Chart.js** + **react-chartjs-2** for data visualizations
- **React Context + useReducer** for state management
- **CSS Modules** for component-scoped styling
- **localStorage** for data persistence across sessions

---

## Features

### Dashboard Overview
- Summary cards showing Total Balance, Income, Expenses, and Net Savings
- Monthly balance trend (line chart)
- Spending by category (doughnut chart)

### Transactions
- Full list of all transactions with date, description, category, type, and amount
- Live search filtering by description or category
- Filter by type (income / expense) and category
- Sort by any column (click the column header)
- Add, edit, and delete transactions (Admin only)

### Insights
- Highest spending category
- Month-on-month expense change (%)
- Net savings for the current month
- Income vs expenses grouped bar chart by month
- Full spending breakdown with progress bars per category

### Role-Based UI
- **Admin** — can view all data, add transactions, edit, and delete
- **Viewer** — read-only access, no add/edit/delete controls
- Switch roles using the dropdown in the top navigation bar

### Data Persistence
- All transactions are saved to `localStorage` automatically
- Data survives page refreshes and browser restarts

---

## Getting Started

### Prerequisites
- Node.js 18+ installed ([nodejs.org](https://nodejs.org))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/finance-dashboard.git

# 2. Navigate into the project
cd finance-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

---

## Project Structure

```
src/
├── components/
│   ├── Topbar.jsx              # Navigation bar with role switcher
│   ├── SummaryCards.jsx        # 4 KPI cards at top of Overview
│   ├── Charts.jsx              # Trend line + category doughnut
│   ├── Transactions.jsx        # Transaction table with filters
│   ├── TransactionModal.jsx    # Add / Edit transaction modal
│   └── Insights.jsx            # Insights tab with charts & breakdown
├── context/
│   └── AppContext.jsx          # Global state (Context + useReducer)
├── data/
│   └── transactions.js         # Mock seed data + category constants
├── utils/
│   └── helpers.js              # Formatting, grouping, filtering helpers
├── App.jsx                     # Root component with tab routing
├── main.jsx                    # React DOM entry point
└── index.css                   # Global styles
```

---

## Assumptions Made

- Currency is Indian Rupees (₹)
- "Current month" is determined from the system clock
- Data starts from December 2025 as mock seed data
- No backend or authentication — roles are simulated on the frontend
- localStorage is used instead of a mock API for persistence

---

## Deployment (Vercel)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** → select this repo
4. Leave all settings as default and click **Deploy**
5. Your live URL will be ready in ~1 minute
