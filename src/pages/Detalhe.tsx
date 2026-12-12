import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Carregando from '../components/Carregando';
import Mensagem from '../components/Mensagem';
import { mensagemDeErro } from '../api/http';
import { useEstoque } from '../hooks/useEstoque';
import { useProdutoPorId } from '../hooks/useProdutoPorId';
import { dataBR, dinheiro, ESTOQUE_MINIMO } from '../helpers/formato';

export default function Detalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { remover, avisar } = useEstoque();
  const { produto, carregando, erro, inexistente } = useProdutoPorId(id);
  const [excluindo, setExcluindo] = useState(false);

  if (carregando) return <Carregando />;

  if (inexistente || erro || !produto) {
    return (
      <Mensagem tipo="erro">
        <p>{inexistente ? 'Produto não encontrado.' : erro}</p>
        <Link to="/">Voltar para o início</Link>
      </Mensagem>
    );
  }

  async function excluir() {
    if (!produto || excluindo) return;
    if (!window.confirm(`Deseja excluir o produto "${produto.nome}"?`)) return;

    setExcluindo(true);
    try {
      await remover(produto.id);
      avisar('ok', 'Produto excluído!');
      navigate('/');
    } catch (e) {
      avisar('falha', mensagemDeErro(e));
      setExcluindo(false);
    }
  }

  return (
    <>
      <div className="cabecalho">
        <h1>{produto.nome}</h1>
        <div className="grupo-botoes">
          <Link to={`/produto/${produto.id}/editar`} className="botao">
            Editar
          </Link>
          <button className="botao botao-vermelho" onClick={excluir} disabled={excluindo}>
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>

      <div className="painel">
        <p className="descricao">{produto.descricao}</p>

        <table className="ficha">
          <tbody>
            <tr>
              <th>Código</th>
              <td>{produto.id}</td>
            </tr>
            <tr>
              <th>SKU</th>
              <td>{produto.sku}</td>
            </tr>
            <tr>
              <th>Categoria</th>
              <td>{produto.categoria}</td>
            </tr>
            <tr>
              <th>Preço</th>
              <td>{dinheiro(produto.preco)}</td>
            </tr>
            <tr>
              <th>Quantidade</th>
              <td>
                {produto.quantidade}
                {produto.quantidade < ESTOQUE_MINIMO && (
                  <span className="alerta-estoque"> (estoque baixo)</span>
                )}
              </td>
            </tr>
            <tr>
              <th>Cadastrado em</th>
              <td>{dataBR(produto.dataCadastro)}</td>
            </tr>
          </tbody>
        </table>

        <Link to="/" className="link-voltar">
          ← Voltar para a lista
        </Link>
      </div>
    </>
  );
}
