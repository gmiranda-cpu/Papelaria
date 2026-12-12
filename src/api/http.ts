import axios, { AxiosError } from 'axios';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333',
  timeout: 8000,
});

export function mensagemDeErro(erro: unknown): string {
  if (erro instanceof AxiosError) {
    if (!erro.response) return 'Sem conexão com o servidor. Confira se o JSON Server está rodando.';
    if (erro.response.status === 404) return 'Produto não encontrado.';
    return `O servidor respondeu com erro ${erro.response.status}.`;
  }
  return 'Ocorreu um erro inesperado.';
}

export function ehNaoEncontrado(erro: unknown): boolean {
  return erro instanceof AxiosError && erro.response?.status === 404;
}
