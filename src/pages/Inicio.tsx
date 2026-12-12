import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Busca from '../components/Busca';
import CardProduto from '../components/CardProduto';
import Carregando from '../components/Carregando';
import Mensagem from '../components/Mensagem';
import Resumo from '../components/Resumo';
import { mensagemDeErro } from '../api/http';
import { useEstoque } from '../hooks/useEstoque';
import type { Produto } from '../models/Produto';

export default function Inicio() {
  const { produtos, carregando, erro, buscarProdutos, remover, avisar } = useEstoque();
  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState('');
  const [excluindo, setExcluindo] = useState(false);

  const opcoes = useMemo(() => [...new Set(produtos.map((p) => p.categoria))], [produtos]);

  const lista = produtos.filter((p) => {
    const nomeOk = p.nome.toLowerCase().includes(texto.toLowerCase().trim());
    const categoriaOk = categoria === '' || p.categoria === categoria;
    return nomeOk && categoriaOk;
  });

  async function excluir(produto: Produto) {
    if (excluindo) return;
    if (!window.confirm(`Deseja excluir o produto "${produto.nome}"?`)) return;

    setExcluindo(true);
    try {
      await remover(produto.id);
      avisar('ok', 'Produto excluído!');
    } catch (e) {
      avisar('falha', mensagemDeErro(e));
    } finally {
      setExcluindo(false);
    }
  }

  if (carregando) return <Carregando />;

  if (erro) {
    return (
      <Mensagem tipo="erro">
        <p>{erro}</p>
        <button onClick={buscarProdutos}>Tentar de novo</button>
      </Mensagem>
    );
  }

  return (
    <>
      <div className="cabecalho">
        <h1>Meus produtos</h1>
        <Link to="/cadastrar" className="botao">
          Adicionar produto
        </Link>
      </div>

      <Resumo produtos={produtos} />

      {produtos.length === 0 ? (
        <Mensagem>
          <p>Ainda não tem nenhum produto cadastrado.</p>
          <Link to="/cadastrar">Cadastrar agora</Link>
        </Mensagem>
      ) : (
        <>
          <Busca
            texto={texto}
            categoria={categoria}
            opcoes={opcoes}
            setTexto={setTexto}
            setCategoria={setCategoria}
          />

          {lista.length === 0 ? (
            <Mensagem>Nenhum produto encontrado com esse filtro.</Mensagem>
          ) : (
            <div className="grade">
              {lista.map((p) => (
                <CardProduto key={p.id} produto={p} onExcluir={excluir} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
