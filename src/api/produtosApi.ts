import type { Produto, ProdutoInput } from '../models/Produto';
import { http } from './http';

export async function getProdutos() {
  const { data } = await http.get<Produto[]>('/produtos');
  return data;
}

export async function getProduto(id: string) {
  const { data } = await http.get<Produto>(`/produtos/${id}`);
  return data;
}

export async function postProduto(produto: ProdutoInput) {
  const { data } = await http.post<Produto>('/produtos', produto);
  return data;
}

export async function patchProduto(id: string, produto: ProdutoInput) {
  const { data } = await http.patch<Produto>(`/produtos/${id}`, produto);
  return data;
}

export async function deleteProduto(id: string) {
  await http.delete(`/produtos/${id}`);
}

export async function existeSku(sku: string, idAtual?: string) {
  const produtos = await getProdutos();
  return produtos.some(
    (p) => p.sku.toLowerCase() === sku.trim().toLowerCase() && p.id !== idAtual,
  );
}
