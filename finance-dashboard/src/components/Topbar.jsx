import { useApp } from '../context/AppContext';
import styles from './Topbar.module.css';

export default function Topbar() {
  const { state, dispatch } = useApp();
  const { role } = state;

  return (
    <header className={styles.topbar}>
      <div className={styles.logo}>
        flow<span>finance</span>
      </div>
      <div className={styles.right}>
        <span className={`${styles.badge} ${role === 'admin' ? styles.badgeAdmin : styles.badgeViewer}`}>
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </span>
        <select
          className={styles.roleSelect}
          value={role}
          onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
    </header>
  );
}
