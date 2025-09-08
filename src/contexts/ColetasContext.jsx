import React, { useState, useEffect } from "react";
import { ColetaContext } from "./ColetaContext";

//Componente Provider que envolve o App
export function ColetaProvider({ children }) {
  const [locais, setLocais] = useState([]);
  
// Busca os locais salvos no localStorage
  useEffect(() => {
    const locaisSalvos = JSON.parse(localStorage.getItem("locais")) || [];
    setLocais(locaisSalvos);
  }, []);

// Salva os locais no localStorage
  useEffect(() => {
    localStorage.setItem("locais", JSON.stringify(locais));
  }, [locais]);

  // Função para adicionar um novo local
  const adicionarLocal = (novoLocal) => {
    setLocais((prev) => [...prev, novoLocal]);
  };

  // Função para remover um local
  const removerLocal = (index) => {
    const novosLocais = [...locais];
    novosLocais.splice(index, 1);
    setLocais(novosLocais);
  };

  return (
    <ColetaContext.Provider value={{ locais, setLocais, adicionarLocal, removerLocal }}>
      {children}
    </ColetaContext.Provider>
  );
}
