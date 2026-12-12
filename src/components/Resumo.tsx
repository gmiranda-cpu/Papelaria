import type { Produto } from '../models/Produto';
import { ESTOQUE_MINIMO } from '../helpers/formato';
import styles from './Resumo.module.css';

type Props = {
  produtos: Produto[];
};

export default function Resumo({ produtos }: Props) {
  const unidades = produtos.reduce((total, p) => total + p.quantidade, 0);
  const baixos = produtos.filter((p) => p.quantidade < ESTOQUE_MINIMO).length;

  return (
    <div className={styles.resumo}>
      <div className={styles.item}>
        <p>Total de produtos</p>
        <strong>{produtos.length}</strong>
      </div>
      <div className={styles.item}>
        <p>Unidades no estoque</p>
        <strong>{unidades}</strong>
      </div>
      <div className={`${styles.item} ${baixos > 0 ? styles.atencao : ''}`}>
        <p>Estoque baixo</p>
        <strong>{baixos}</strong>
      </div>
    </div>
  );
}
