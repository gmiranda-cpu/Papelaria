import styles from './Busca.module.css';

type Props = {
  texto: string;
  categoria: string;
  opcoes: string[];
  setTexto: (valor: string) => void;
  setCategoria: (valor: string) => void;
};

export default function Busca({ texto, categoria, opcoes, setTexto, setCategoria }: Props) {
  return (
    <div className={styles.busca}>
      <input
        type="text"
        placeholder="Pesquisar produto..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Todas</option>
        {opcoes.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>
    </div>
  );
}
