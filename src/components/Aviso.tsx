import { useEstoque } from '../hooks/useEstoque';
import styles from './Aviso.module.css';

export default function Aviso() {
  const { aviso, fecharAviso } = useEstoque();

  if (!aviso) return null;

  return (
    <div className={`${styles.aviso} ${aviso.tipo === 'ok' ? styles.ok : styles.falha}`}>
      {aviso.texto}
      <button onClick={fecharAviso}>x</button>
    </div>
  );
}
