import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Aviso from './components/Aviso';
import Navbar from './components/Navbar';
import Cadastrar from './pages/Cadastrar';
import Detalhe from './pages/Detalhe';
import Editar from './pages/Editar';
import Inicio from './pages/Inicio';
import NaoExiste from './pages/NaoExiste';
import { EstoqueProvider } from './store/EstoqueContext';

export default function App() {
  return (
    <EstoqueProvider>
      <BrowserRouter>
        <div className="layout">
          <Navbar />
          <main className="principal">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/cadastrar" element={<Cadastrar />} />
              <Route path="/produto/:id" element={<Detalhe />} />
              <Route path="/produto/:id/editar" element={<Editar />} />
              <Route path="*" element={<NaoExiste />} />
            </Routes>
          </main>
        </div>
        <Aviso />
      </BrowserRouter>
    </EstoqueProvider>
  );
}
