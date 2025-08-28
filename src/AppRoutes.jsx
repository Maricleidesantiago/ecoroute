import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import InicioPage from "./pages/InicioPage";
import LoginPage from "./pages/LoginPage";
import CadastroPage from "./pages/CadastroPage";
import DashboardPage from "./pages/DashboardPage";
import ContatoPage from "./pages/ContatoPage";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<InicioPage />} />        {/* Tela inicial */}
        <Route path="/login" element={<LoginPage />} />   {/* Tela de login */}
        <Route path="/cadastro" element={<CadastroPage />} /> {/* Tela de cadastro */}
        <Route path="/dashboard" element={<DashboardPage />} /> {/* Dashboard */}
        <Route path="/contato" element={<ContatoPage />} /> {/* Contato */}
      </Routes>
    </Router>
  );
}

export default AppRoutes;
