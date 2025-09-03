// src/data/coletas.js
// Dados dos tipos de coleta com pontos e empresas
// Apenas cinco tipos: Vidro, Papel, Plástico, Metal, Pilhas

export const coletas = [
  {
    tipo: "Vidro",
    pontos: 3,
    empresas: [
      { nome: "Associação de Reciclagem Barra Grande", endereco: "Rua Erlindo Palhoça, 2354" },
      { nome: "ReciclaVidro Ltda", endereco: "Av. das Indústrias, 102" }
    ]
  },
  {
    tipo: "Papel",
    pontos: 6,
    empresas: [
      { nome: "Recicla Papel SC", endereco: "Rua das Flores, 300" },
      { nome: "EcoPapel", endereco: "Rua Verde, 45" }
    ]
  },
  {
    tipo: "Plastico",
    pontos: 5,
    empresas: [
      { nome: "PlastEco", endereco: "Rua do Lixo, 123" }
    ]
  },
  {
    tipo: "Metal",
    pontos: 4,
    empresas: [
      { nome: "Metal Recicla", endereco: "Rua do Ferro, 77" }
    ]
  },
  {
    tipo: "Pilhas",
    pontos: 2,
    empresas: [
      { nome: "Pilhas & Cia", endereco: "Av. Energia, 89" }
    ]
  }
];
