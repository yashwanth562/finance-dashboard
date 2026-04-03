import { useApp } from '../context/AppContext';
import { formatINR, getCurrentMonthTx } from '../utils/helpers';
import styles from './SummaryCards.module.css';

export default function SummaryCards() {
  const { state } = useApp();
  const { transactions } = state;

  const allIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const allExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = allIncome - allExpense;

  const mo = getCurrentMonthTx(transactions);
  const moIncome = mo.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const moExpense = mo.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const moNet = moIncome - moExpense;

  const cards = [
    {
      label: 'Total Balance',
      value: formatINR(balance),
      sub: balance >= 0 ? '↑ Net positive' : '↓ Net negative',
      subColor: balance >= 0 ? '#1D9E75' : '#D85A30',
      accent: '#1D9E75',
    },
    {
      label: 'Income this month',
      value: formatINR(moIncome),
      sub: `${mo.filter(t => t.type === 'income').length} transactions`,
      subColor: '#6b7280',
      accent: '#1D9E75',
    },
    {
      label: 'Expenses this month',
      value: formatINR(moExpense),
      sub: `${mo.filter(t => t.type === 'expense').length} transactions`,
      subColor: '#6b7280',
      accent: '#D85A30',
    },
    {
      label: 'Net savings',
      value: formatINR(moNet),
      sub: moNet >= 0 ? 'Positive this month' : 'Deficit this month',
      subColor: moNet >= 0 ? '#1D9E75' : '#D85A30',
      accent: moNet >= 0 ? '#1D9E75' : '#D85A30',
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map(card => (
        <div className={styles.card} key={card.label}>
          <div className={styles.label}>{card.label}</div>
          <div className={styles.value} style={{ color: card.accent }}>{card.value}</div>
          <div className={styles.sub} style={{ color: card.subColor }}>{card.sub}</div>
        </div>
      ))}
    </div>
  );
}
