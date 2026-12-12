import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const link = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.ativo}` : styles.link;

  return (
    <aside className={styles.navbar}>
      <span className={styles.marca}>Papelaria Central</span>
      <nav className={styles.menu}>
        <NavLink to="/" end className={link}>
          Início
        </NavLink>
        <NavLink to="/cadastrar" className={link}>
          Cadastrar
        </NavLink>
      </nav>
    </aside>
  );
}
