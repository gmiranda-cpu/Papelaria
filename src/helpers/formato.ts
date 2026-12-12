export const ESTOQUE_MINIMO = 5;

export const categorias = [
  'Cadernos',
  'Escrita',
  'Papéis',
  'Arte e Pintura',
  'Escritório',
  'Material Escolar',
  'Outros',
];

export function dinheiro(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function dataBR(data: string) {
  const [a, m, d] = data.split('-');
  return `${d}/${m}/${a}`;
}

export function dataDeHoje() {
  const hoje = new Date();
  const m = String(hoje.getMonth() + 1).padStart(2, '0');
  const d = String(hoje.getDate()).padStart(2, '0');
  return `${hoje.getFullYear()}-${m}-${d}`;
}
