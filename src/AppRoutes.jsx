import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import InicioPage from "./pages/InicioPage";
import LoginPage from "./pages/LoginPage";
import CadastroPage from "./pages/CadastroPage";
import DashboardPage from "./pages/DashboardPage";
import ContatoPage from "./pages/ContatoPage";

//importar paginas filhas da dashboard
import IncluirLocais from "./pages/IncluirLocais";
import ListaDeLocais from "./pages/ListaDeLocais";


function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<InicioPage />} />        {/* Tela inicial */}
        <Route path="/login" element={<LoginPage />} />   {/* Tela de login */}
        <Route path="/cadastro" element={<CadastroPage />} /> {/* Tela de cadastro */}
        
        {/*pagina principal com rotas aninhadas*/}
        <Route path="/ecoroute" element={<DashboardPage />}>{/* Dashboard */}
          <Route path="incluir-locais" element={<IncluirLocais />} /> {/* Incluir locais */}
          <Route path="lista-locais" element={<ListaDeLocais />} /> {/* Lista de locais */}
          <Route path="contato" element={<ContatoPage />} /> {/* Contato */}
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRoutes;
