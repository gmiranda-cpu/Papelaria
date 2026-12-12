import { Link, useNavigate, useParams } from 'react-router-dom';
import Carregando from '../components/Carregando';
import FormProduto from '../components/FormProduto';
import Mensagem from '../components/Mensagem';
import { useEstoque } from '../hooks/useEstoque';
import { useProdutoPorId } from '../hooks/useProdutoPorId';
import type { ProdutoInput } from '../models/Produto';

export default function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editar, avisar } = useEstoque();
  const { produto, carregando, erro, inexistente } = useProdutoPorId(id);

  async function salvar(dados: ProdutoInput) {
    await editar(id!, dados);
    avisar('ok', 'Alterações salvas!');
    navigate(`/produto/${id}`);
  }

  if (carregando) return <Carregando />;

  if (inexistente || erro || !produto) {
    return (
      <Mensagem tipo="erro">
        <p>{inexistente ? 'Esse produto não existe.' : erro}</p>
        <Link to="/">Voltar para o início</Link>
      </Mensagem>
    );
  }

  return (
    <>
      <div className="cabecalho">
        <h1>Editar {produto.nome}</h1>
      </div>
      <FormProduto produto={produto} textoBotao="Atualizar" aoSalvar={salvar} />
    </>
  );
}
