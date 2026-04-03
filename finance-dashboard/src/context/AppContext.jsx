import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTransactions } from '../data/transactions';

const AppContext = createContext(null);

const STORAGE_KEY = 'finance_dashboard_transactions';

function loadTransactions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialTransactions;
  } catch {
    return initialTransactions;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'ADD_TRANSACTION': {
      const updated = [...state.transactions, action.payload];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'EDIT_TRANSACTION': {
      const updated = state.transactions.map(t =>
        t.id === action.payload.id ? action.payload : t
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'DELETE_TRANSACTION': {
      const updated = state.transactions.filter(t => t.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialFilters };
    default:
      return state;
  }
}

const initialFilters = {
  search: '',
  type: '',
  category: '',
  sortKey: 'date',
  sortDir: 'desc',
};

const initialState = {
  role: 'admin',
  transactions: loadTransactions(),
  filters: initialFilters,
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
