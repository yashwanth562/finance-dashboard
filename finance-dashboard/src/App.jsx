import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Topbar from './components/Topbar';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import './index.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'insights', label: 'Insights' },
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="app">
      <Topbar />
      <main className="main">
        <nav className="tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'tab-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="section-label">Summary</div>
            <SummaryCards />
            <div className="section-label" style={{ marginTop: 28 }}>Spending &amp; trends</div>
            <Charts />
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="tab-content">
            <Transactions />
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="tab-content">
            <Insights />
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
