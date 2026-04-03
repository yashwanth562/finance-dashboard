import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Tooltip, Legend,
} from 'chart.js';
import { useApp } from '../context/AppContext';
import {
  getCategoryTotals, groupByMonth,
  getMonthLabel, getCurrentMonthTx, formatINR,
} from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/transactions';
import styles from './Insights.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Insights() {
  const { state } = useApp();
  const { transactions } = state;

  const catTotals = useMemo(() => getCategoryTotals(transactions), [transactions]);
  const monthly = useMemo(() => groupByMonth(transactions), [transactions]);
  const sortedMonths = Object.keys(monthly).sort();
  const labels = sortedMonths.map(getMonthLabel);

  const mo = getCurrentMonthTx(transactions);
  const moIncome = mo.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const moExpense = mo.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const moNet = moIncome - moExpense;

  const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
  const totalExpense = Object.values(catTotals).reduce((s, v) => s + v, 0);

  const months = sortedMonths;
  const prev = months[months.length - 2];
  const curr = months[months.length - 1];
  const expChange = prev && monthly[prev].expense > 0
    ? Math.round(((monthly[curr].expense - monthly[prev].expense) / monthly[prev].expense) * 100)
    : 0;

  const compareData = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: sortedMonths.map(m => monthly[m].income),
        backgroundColor: '#1D9E75',
        borderRadius: 4,
      },
      {
        label: 'Expenses',
        data: sortedMonths.map(m => monthly[m].expense),
        backgroundColor: '#D85A30',
        borderRadius: 4,
      },
    ],
  };

  const compareOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#9ca3af', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: {
        ticks: { color: '#9ca3af', font: { size: 11 }, callback: v => '₹' + Number(v).toLocaleString('en-IN') },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  };

  const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

  const insights = [
    {
      icon: '🏆', title: 'Highest spending',
      value: topCat ? topCat[0] : '—',
      sub: topCat ? formatINR(topCat[1]) + ' total' : '',
      color: '#EF9F27',
    },
    {
      icon: '📈', title: 'Month-on-month expenses',
      value: `${expChange > 0 ? '+' : ''}${expChange}%`,
      sub: curr && prev ? `${getMonthLabel(curr)} vs ${getMonthLabel(prev)}` : '',
      color: expChange > 0 ? '#D85A30' : '#1D9E75',
    },
    {
      icon: '💰', title: 'Net this month',
      value: `${moNet >= 0 ? '+' : ''}${formatINR(moNet)}`,
      sub: moNet >= 0 ? "You're on track" : 'Watch your spending',
      color: moNet >= 0 ? '#1D9E75' : '#D85A30',
    },
    {
      icon: '📋', title: 'Total transactions',
      value: transactions.length,
      sub: 'Across all months',
      color: '#378ADD',
    },
  ];

  return (
    <div className={styles.wrap}>
      <div className={styles.insightsGrid}>
        {insights.map(ins => (
          <div key={ins.title} className={styles.insightCard}>
            <div className={styles.insightIcon}>{ins.icon}</div>
            <div className={styles.insightTitle}>{ins.title}</div>
            <div className={styles.insightValue} style={{ color: ins.color }}>{ins.value}</div>
            <div className={styles.insightSub}>{ins.sub}</div>
          </div>
        ))}
      </div>

      <div className={styles.sectionTitle}>Monthly comparison</div>
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <span className={styles.chartTitle}>Income vs expenses by month</span>
          <div className={styles.legendRow}>
            <span className={styles.legendItem}><span style={{background:'#1D9E75'}} className={styles.legendDot}/>Income</span>
            <span className={styles.legendItem}><span style={{background:'#D85A30'}} className={styles.legendDot}/>Expenses</span>
          </div>
        </div>
        <div className={styles.canvasWrap}>
          <Bar data={compareData} options={compareOptions} />
        </div>
      </div>

      <div className={styles.sectionTitle}>Spending breakdown</div>
      <div className={styles.breakdownCard}>
        {sortedCats.length === 0 ? (
          <p className={styles.empty}>No expense data yet.</p>
        ) : sortedCats.map(([cat, val]) => {
          const pct = Math.round((val / totalExpense) * 100);
          return (
            <div key={cat} className={styles.breakdownRow}>
              <div className={styles.breakdownMeta}>
                <span className={styles.breakdownCat}>{cat}</span>
                <span className={styles.breakdownVal}>{formatINR(val)} · {pct}%</span>
              </div>
              <div className={styles.barBg}>
                <div
                  className={styles.barFill}
                  style={{ width: `${pct}%`, background: CATEGORY_COLORS[cat] || '#888780' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
