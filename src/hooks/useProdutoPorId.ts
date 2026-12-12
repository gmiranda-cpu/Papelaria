import { useEffect, useState } from 'react';
import { ehNaoEncontrado, mensagemDeErro } from '../api/http';
import { getProduto } from '../api/produtosApi';
import type { Produto } from '../models/Produto';

export function useProdutoPorId(id?: string) {
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [inexistente, setInexistente] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelado = false;

    setCarregando(true);
    setErro('');
    setInexistente(false);

    getProduto(id)
      .then((dados) => {
        if (!cancelado) setProduto(dados);
      })
      .catch((e) => {
        if (cancelado) return;
        if (ehNaoEncontrado(e)) setInexistente(true);
        else setErro(mensagemDeErro(e));
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [id]);

  return { produto, carregando, erro, inexistente };
}
