import { useState, type ChangeEvent, type FormEvent } from 'react';
import { mensagemDeErro } from '../api/http';
import { existeSku } from '../api/produtosApi';
import type { CamposForm, ErrosForm, Produto, ProdutoInput } from '../models/Produto';
import { dataDeHoje } from '../helpers/formato';

const vazio: CamposForm = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  quantidade: '',
  sku: '',
};

function validar(c: CamposForm): ErrosForm {
  const erros: ErrosForm = {};
  const preco = Number(c.preco);
  const qtd = Number(c.quantidade);

  if (c.nome.trim().length < 3) erros.nome = 'Nome precisa ter pelo menos 3 letras';
  if (c.descricao.trim().length < 10) erros.descricao = 'Descrição precisa ter pelo menos 10 caracteres';
  if (!c.categoria) erros.categoria = 'Escolha uma categoria';
  if (c.preco === '' || isNaN(preco) || preco <= 0) erros.preco = 'Preço deve ser maior que zero';
  if (c.quantidade === '' || !Number.isInteger(qtd) || qtd < 0)
    erros.quantidade = 'Quantidade deve ser um número inteiro (0 ou mais)';
  if (!c.sku.trim()) erros.sku = 'Informe o SKU';

  return erros;
}

export function useFormProduto(
  produto: Produto | null,
  aoSalvar: (dados: ProdutoInput) => Promise<void>,
) {
  const [campos, setCampos] = useState<CamposForm>(
    produto
      ? {
          nome: produto.nome,
          descricao: produto.descricao,
          categoria: produto.categoria,
          preco: String(produto.preco),
          quantidade: String(produto.quantidade),
          sku: produto.sku,
        }
      : vazio,
  );
  const [erros, setErros] = useState<ErrosForm>({});
  const [salvando, setSalvando] = useState(false);
  const [erroServidor, setErroServidor] = useState('');

  function mudar(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setCampos({ ...campos, [name]: value });
    setErros({ ...erros, [name]: undefined });
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (salvando) return;

    const encontrados = validar(campos);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setSalvando(true);
    setErroServidor('');
    try {
      if (await existeSku(campos.sku, produto?.id)) {
        setErros({ sku: 'Esse SKU já está cadastrado' });
        return;
      }
      await aoSalvar({
        nome: campos.nome.trim(),
        descricao: campos.descricao.trim(),
        categoria: campos.categoria,
        preco: Number(campos.preco),
        quantidade: Number(campos.quantidade),
        sku: campos.sku.trim().toUpperCase(),
        dataCadastro: produto ? produto.dataCadastro : dataDeHoje(),
      });
    } catch (err) {
      setErroServidor(mensagemDeErro(err));
    } finally {
      setSalvando(false);
    }
  }

  return { campos, erros, salvando, erroServidor, mudar, enviar };
}
