import { createContext, useEffect, useReducer, type ReactNode } from 'react';
import { deleteProduto, getProdutos, patchProduto, postProduto } from '../api/produtosApi';
import { mensagemDeErro } from '../api/http';
import type { Produto, ProdutoInput } from '../models/Produto';

type Aviso = { tipo: 'ok' | 'falha'; texto: string } | null;

type Estado = {
  produtos: Produto[];
  carregando: boolean;
  erro: string;
  aviso: Aviso;
};

type Acao =
  | { type: 'CARREGAR' }
  | { type: 'CARREGOU'; produtos: Produto[] }
  | { type: 'FALHOU'; erro: string }
  | { type: 'ADICIONAR'; produto: Produto }
  | { type: 'ALTERAR'; produto: Produto }
  | { type: 'REMOVER'; id: string }
  | { type: 'AVISO'; aviso: Aviso };

function reducer(estado: Estado, acao: Acao): Estado {
  switch (acao.type) {
    case 'CARREGAR':
      return { ...estado, carregando: true, erro: '' };
    case 'CARREGOU':
      return { ...estado, carregando: false, produtos: acao.produtos };
    case 'FALHOU':
      return { ...estado, carregando: false, erro: acao.erro };
    case 'ADICIONAR':
      return { ...estado, produtos: [...estado.produtos, acao.produto] };
    case 'ALTERAR':
      return {
        ...estado,
        produtos: estado.produtos.map((p) => (p.id === acao.produto.id ? acao.produto : p)),
      };
    case 'REMOVER':
      return { ...estado, produtos: estado.produtos.filter((p) => p.id !== acao.id) };
    case 'AVISO':
      return { ...estado, aviso: acao.aviso };
    default:
      return estado;
  }
}

type EstoqueContextType = Estado & {
  buscarProdutos: () => Promise<void>;
  cadastrar: (dados: ProdutoInput) => Promise<Produto>;
  editar: (id: string, dados: ProdutoInput) => Promise<Produto>;
  remover: (id: string) => Promise<void>;
  avisar: (tipo: 'ok' | 'falha', texto: string) => void;
  fecharAviso: () => void;
};

export const EstoqueContext = createContext<EstoqueContextType | undefined>(undefined);

const inicial: Estado = { produtos: [], carregando: true, erro: '', aviso: null };

export function EstoqueProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(reducer, inicial);

  async function buscarProdutos() {
    dispatch({ type: 'CARREGAR' });
    try {
      const produtos = await getProdutos();
      dispatch({ type: 'CARREGOU', produtos });
    } catch (e) {
      dispatch({ type: 'FALHOU', erro: mensagemDeErro(e) });
    }
  }

  useEffect(() => {
    buscarProdutos();
  }, []);

  useEffect(() => {
    if (!estado.aviso) return;
    const timer = setTimeout(() => dispatch({ type: 'AVISO', aviso: null }), 3500);
    return () => clearTimeout(timer);
  }, [estado.aviso]);

  async function cadastrar(dados: ProdutoInput) {
    const produto = await postProduto(dados);
    dispatch({ type: 'ADICIONAR', produto });
    return produto;
  }

  async function editar(id: string, dados: ProdutoInput) {
    const produto = await patchProduto(id, dados);
    dispatch({ type: 'ALTERAR', produto });
    return produto;
  }

  async function remover(id: string) {
    await deleteProduto(id);
    dispatch({ type: 'REMOVER', id });
  }

  const avisar = (tipo: 'ok' | 'falha', texto: string) =>
    dispatch({ type: 'AVISO', aviso: { tipo, texto } });

  const fecharAviso = () => dispatch({ type: 'AVISO', aviso: null });

  return (
    <EstoqueContext.Provider
      value={{ ...estado, buscarProdutos, cadastrar, editar, remover, avisar, fecharAviso }}
    >
      {children}
    </EstoqueContext.Provider>
  );
}
