import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, CATEGORY_COLORS } from '../data/transactions';
import { formatINR } from '../utils/helpers';
import TransactionModal from './TransactionModal';
import styles from './Transactions.module.css';

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const filtered = useMemo(() => {
    let list = [...transactions];
    const { search, type, category, sortKey, sortDir } = filters;
    if (search) list = list.filter(t =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    );
    if (type) list = list.filter(t => t.type === type);
    if (category) list = list.filter(t => t.category === category);
    list.sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === 'amount') { av = +av; bv = +bv; }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [transactions, filters]);

  function setFilter(payload) {
    dispatch({ type: 'SET_FILTER', payload });
  }

  function toggleSort(key) {
    if (filters.sortKey === key) {
      setFilter({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilter({ sortKey: key, sortDir: 'desc' });
    }
  }

  function sortArrow(key) {
    if (filters.sortKey !== key) return ' ↕';
    return filters.sortDir === 'asc' ? ' ↑' : ' ↓';
  }

  function handleEdit(tx) {
    setEditData(tx);
    setShowModal(true);
  }

  function handleDelete(id) {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  }

  function openAdd() {
    setEditData(null);
    setShowModal(true);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <input
          className={styles.search}
          type="text"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={e => setFilter({ search: e.target.value })}
        />
        <select className={styles.filter} value={filters.type} onChange={e => setFilter({ type: e.target.value })}>
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={styles.filter} value={filters.category} onChange={e => setFilter({ category: e.target.value })}>
          <option value="">All categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        {role === 'admin' && (
          <button className={styles.addBtn} onClick={openAdd}>+ Add</button>
        )}
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {[['date','Date'],['description','Description'],['category','Category'],['type','Type'],['amount','Amount']].map(([key, label]) => (
                <th key={key} onClick={() => toggleSort(key)} className={styles.th} style={key==='amount'?{textAlign:'right'}:{}}>
                  {label}<span className={styles.sortArrow}>{sortArrow(key)}</span>
                </th>
              ))}
              {role === 'admin' && <th className={styles.th}></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5} className={styles.empty}>
                  No transactions match your filters.
                </td>
              </tr>
            ) : filtered.map(tx => (
              <tr key={tx.id} className={styles.row}>
                <td className={styles.td} style={{ color: '#9ca3af' }}>{tx.date}</td>
                <td className={styles.td}>{tx.description}</td>
                <td className={styles.td}>
                  <span className={styles.pill} style={{
                    background: CATEGORY_COLORS[tx.category] + '22',
                    color: CATEGORY_COLORS[tx.category],
                  }}>
                    {tx.category}
                  </span>
                </td>
                <td className={styles.td}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: tx.type === 'income' ? '#1D9E75' : '#D85A30' }}>
                    {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                  </span>
                </td>
                <td className={styles.td} style={{ textAlign: 'right', fontWeight: 600, color: tx.type === 'income' ? '#1D9E75' : '#D85A30' }}>
                  {tx.type === 'income' ? '+' : '-'}{formatINR(tx.amount)}
                </td>
                {role === 'admin' && (
                  <td className={styles.td}>
                    <div className={styles.actions}>
                      <button className={styles.editBtn} onClick={() => handleEdit(tx)}>Edit</button>
                      <button className={styles.deleteBtn} onClick={() => handleDelete(tx.id)}>Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
      </div>

      {showModal && (
        <TransactionModal
          onClose={() => setShowModal(false)}
          editData={editData}
        />
      )}
    </div>
  );
}
