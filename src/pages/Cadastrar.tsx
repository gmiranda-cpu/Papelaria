import { useNavigate } from 'react-router-dom';
import FormProduto from '../components/FormProduto';
import { useEstoque } from '../hooks/useEstoque';
import type { ProdutoInput } from '../models/Produto';

export default function Cadastrar() {
  const { cadastrar, avisar } = useEstoque();
  const navigate = useNavigate();

  async function salvar(dados: ProdutoInput) {
    await cadastrar(dados);
    avisar('ok', 'Produto cadastrado!');
    navigate('/');
  }

  return (
    <>
      <div className="cabecalho">
        <h1>Cadastrar produto</h1>
      </div>
      <FormProduto textoBotao="Salvar" aoSalvar={salvar} />
    </>
  );
}
