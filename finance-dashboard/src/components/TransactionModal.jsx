import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';
import { generateId } from '../utils/helpers';
import styles from './TransactionModal.module.css';

const empty = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
};

export default function TransactionModal({ onClose, editData }) {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState(editData || empty);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(editData || empty);
  }, [editData]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description.trim()) return setError('Description is required.');
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) return setError('Enter a valid amount.');
    if (!form.date) return setError('Date is required.');
    setError('');
    if (editData) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...form, id: editData.id, amount: Number(form.amount) } });
    } else {
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: { ...form, id: generateId(state.transactions), amount: Number(form.amount) },
      });
    }
    onClose();
  }

  return (
    <div className={styles.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{editData ? 'Edit transaction' : 'Add transaction'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <input className={styles.input} name="description" value={form.description} onChange={handleChange} placeholder="e.g. Coffee shop" />
          </div>
          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label}>Amount (₹)</label>
              <input className={styles.input} name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="0" min="1" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Type</label>
              <select className={styles.input} name="type" value={form.type} onChange={handleChange}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>
          <div className={styles.row2}>
            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <select className={styles.input} name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Date</label>
              <input className={styles.input} name="date" type="date" value={form.date} onChange={handleChange} />
            </div>
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>{editData ? 'Update' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
