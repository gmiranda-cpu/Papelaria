import type { ReactNode } from 'react';
import styles from './Mensagem.module.css';

type Props = {
  tipo?: 'erro' | 'info';
  children: ReactNode;
};

export default function Mensagem({ tipo = 'info', children }: Props) {
  return <div className={tipo === 'erro' ? styles.erro : styles.info}>{children}</div>;
}
