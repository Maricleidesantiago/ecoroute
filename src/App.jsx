// src/App.jsx
import AppRoutes from "./AppRoutes";
import {ColetaProvider} from "./contexts/ColetasContext.jsx";


function App() {
  return( 
  <ColetaProvider>
  <AppRoutes />
  </ColetaProvider>
  );
}

export default App;
