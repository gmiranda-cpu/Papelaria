import { useContext } from 'react';
import { EstoqueContext } from '../store/EstoqueContext';

export function useEstoque() {
  const contexto = useContext(EstoqueContext);
  if (!contexto) {
    throw new Error('useEstoque precisa estar dentro do EstoqueProvider');
  }
  return contexto;
}
