import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { useApp } from '../context/AppContext';
import { groupByMonth, getMonthLabel, getCategoryTotals } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/transactions';
import styles from './Charts.module.css';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler
);

const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

export default function Charts() {
  const { state } = useApp();
  const monthly = useMemo(() => groupByMonth(state.transactions), [state.transactions]);
  const sortedMonths = Object.keys(monthly).sort();
  const labels = sortedMonths.map(getMonthLabel);

  let running = 0;
  const balances = sortedMonths.map(m => {
    running += monthly[m].income - monthly[m].expense;
    return running;
  });

  const trendData = {
    labels,
    datasets: [{
      label: 'Balance',
      data: balances,
      borderColor: '#1D9E75',
      backgroundColor: 'rgba(29,158,117,0.08)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#1D9E75',
      pointRadius: 5,
      pointHoverRadius: 7,
    }],
  };

  const trendOptions = {
    ...chartDefaults,
    scales: {
      x: { ticks: { color: '#9ca3af', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: {
        ticks: {
          color: '#9ca3af', font: { size: 11 },
          callback: v => '₹' + Number(v).toLocaleString('en-IN'),
        },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  };

  const catTotals = useMemo(() => getCategoryTotals(state.transactions), [state.transactions]);
  const catLabels = Object.keys(catTotals).sort((a, b) => catTotals[b] - catTotals[a]);
  const catData = {
    labels: catLabels,
    datasets: [{
      data: catLabels.map(c => catTotals[c]),
      backgroundColor: catLabels.map(c => CATEGORY_COLORS[c] || '#888780'),
      borderWidth: 3,
      borderColor: '#ffffff',
      hoverOffset: 6,
    }],
  };

  const doughnutOptions = {
    ...chartDefaults,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ' ₹' + ctx.parsed.toLocaleString('en-IN') } },
    },
  };

  return (
    <div className={styles.row}>
      <div className={styles.chartCard}>
        <div className={styles.chartTitle}>Monthly balance trend</div>
        <div className={styles.legendRow}>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#1D9E75' }} />
            Balance
          </span>
        </div>
        <div className={styles.canvasWrap}>
          <Line data={trendData} options={trendOptions} />
        </div>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.chartTitle}>Spending by category</div>
        <div className={styles.legendRow}>
          {catLabels.map(c => (
            <span key={c} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ background: CATEGORY_COLORS[c] }} />
              {c}
            </span>
          ))}
        </div>
        <div className={styles.canvasWrap}>
          <Doughnut data={catData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
