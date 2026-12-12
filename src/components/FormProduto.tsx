import { useNavigate } from 'react-router-dom';
import { useFormProduto } from '../hooks/useFormProduto';
import type { Produto, ProdutoInput } from '../models/Produto';
import { categorias } from '../helpers/formato';
import Mensagem from './Mensagem';
import styles from './FormProduto.module.css';

type Props = {
  produto?: Produto;
  textoBotao: string;
  aoSalvar: (dados: ProdutoInput) => Promise<void>;
};

export default function FormProduto({ produto, textoBotao, aoSalvar }: Props) {
  const navigate = useNavigate();
  const { campos, erros, salvando, erroServidor, mudar, enviar } = useFormProduto(
    produto ?? null,
    aoSalvar,
  );

  return (
    <form className={styles.form} onSubmit={enviar} noValidate>
      {erroServidor && <Mensagem tipo="erro">{erroServidor}</Mensagem>}

      <label className={styles.campo}>
        Nome
        <input name="nome" value={campos.nome} onChange={mudar} />
        {erros.nome && <small>{erros.nome}</small>}
      </label>

      <label className={styles.campo}>
        Descrição
        <textarea name="descricao" rows={3} value={campos.descricao} onChange={mudar} />
        {erros.descricao && <small>{erros.descricao}</small>}
      </label>

      <div className={styles.linha}>
        <label className={styles.campo}>
          Categoria
          <select name="categoria" value={campos.categoria} onChange={mudar}>
            <option value="">Selecione</option>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
            {produto && !categorias.includes(produto.categoria) && (
              <option>{produto.categoria}</option>
            )}
          </select>
          {erros.categoria && <small>{erros.categoria}</small>}
        </label>

        <label className={styles.campo}>
          SKU
          <input name="sku" value={campos.sku} onChange={mudar} />
          {erros.sku && <small>{erros.sku}</small>}
        </label>
      </div>

      <div className={styles.linha}>
        <label className={styles.campo}>
          Preço
          <input name="preco" type="number" step="0.01" value={campos.preco} onChange={mudar} />
          {erros.preco && <small>{erros.preco}</small>}
        </label>

        <label className={styles.campo}>
          Quantidade
          <input name="quantidade" type="number" value={campos.quantidade} onChange={mudar} />
          {erros.quantidade && <small>{erros.quantidade}</small>}
        </label>
      </div>

      <div className={styles.acoes}>
        <button type="button" className={styles.voltar} onClick={() => navigate(-1)} disabled={salvando}>
          Voltar
        </button>
        <button type="submit" className={styles.salvar} disabled={salvando}>
          {salvando ? 'Aguarde...' : textoBotao}
        </button>
      </div>
    </form>
  );
}
