import styles from './Carregando.module.css';

export default function Carregando() {
  return (
    <div className={styles.carregando}>
      <div className={styles.bolinha} />
      <p>Carregando...</p>
    </div>
  );
}
