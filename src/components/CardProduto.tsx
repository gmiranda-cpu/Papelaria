import { Link } from 'react-router-dom';
import type { Produto } from '../models/Produto';
import { dinheiro, ESTOQUE_MINIMO } from '../helpers/formato';
import styles from './CardProduto.module.css';

type Props = {
  produto: Produto;
  onExcluir: (produto: Produto) => void;
};

export default function CardProduto({ produto, onExcluir }: Props) {
  const baixo = produto.quantidade < ESTOQUE_MINIMO;

  return (
    <div className={styles.card}>
      <div className={styles.topo}>
        <span className={styles.categoria}>{produto.categoria}</span>
        <span className={styles.sku}>{produto.sku}</span>
      </div>

      <h3>{produto.nome}</h3>

      <div className={styles.info}>
        <span className={styles.preco}>{dinheiro(produto.preco)}</span>
        <span className={baixo ? styles.qtdBaixa : styles.qtd}>
          {produto.quantidade} un.
        </span>
      </div>

      <div className={styles.botoes}>
        <Link to={`/produto/${produto.id}`}>Ver</Link>
        <Link to={`/produto/${produto.id}/editar`}>Editar</Link>
        <button onClick={() => onExcluir(produto)}>Excluir</button>
      </div>
    </div>
  );
}
