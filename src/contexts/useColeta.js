import { useContext } from "react";
import { ColetaContext } from "./ColetaContext";

// Hook customizado para consumir o contexto
// para chamar useColeta()
export function useColeta() {
  return useContext(ColetaContext);
}
