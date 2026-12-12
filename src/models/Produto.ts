export type Produto = {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  quantidade: number;
  sku: string;
  dataCadastro: string;
};

export type ProdutoInput = Omit<Produto, 'id'>;

export type CamposForm = {
  nome: string;
  descricao: string;
  categoria: string;
  preco: string;
  quantidade: string;
  sku: string;
};

export type ErrosForm = { [K in keyof CamposForm]?: string };
