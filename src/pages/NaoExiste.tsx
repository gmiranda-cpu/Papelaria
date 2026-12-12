import { Link } from 'react-router-dom';
import Mensagem from '../components/Mensagem';

export default function NaoExiste() {
  return (
    <Mensagem tipo="erro">
      <p>Página não encontrada.</p>
      <Link to="/">Ir para o início</Link>
    </Mensagem>
  );
}
