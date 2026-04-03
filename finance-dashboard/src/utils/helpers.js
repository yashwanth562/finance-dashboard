export function formatINR(amount) {
  return '₹' + Math.abs(amount).toLocaleString('en-IN');
}

export function getMonthKey(dateStr) {
  return dateStr.slice(0, 7); // "YYYY-MM"
}

export function getMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months[parseInt(month) - 1] + ' ' + year.slice(2);
}

export function groupByMonth(transactions) {
  const map = {};
  transactions.forEach(t => {
    const key = getMonthKey(t.date);
    if (!map[key]) map[key] = { income: 0, expense: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expense += t.amount;
  });
  return map;
}

export function getCategoryTotals(transactions) {
  const map = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return map;
}

export function getCurrentMonthTx(transactions) {
  const now = new Date();
  const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return transactions.filter(t => t.date.startsWith(key));
}

export function generateId(transactions) {
  return transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
}
