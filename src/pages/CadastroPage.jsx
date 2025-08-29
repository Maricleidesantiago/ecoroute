import React from "react";
import { Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import styles from "./CadastroPage.module.css";

function CadastroPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cadastro realizado com sucesso!");
    navigate("/"); // volta para a página inicial
  };

  return (
    <div className={styles["cadastroPage"]}>
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit} className={styles["cadastro-form"]}>
        <TextField label="Nome Completo" fullWidth required />
        <TextField label="Genero" fullWidth required />
        <TextField label="Telefone" fullWidth required />
        <TextField label="CPF" fullWidth required />
        <TextField label="E-mail" type="email" fullWidth required />
        <TextField label="Senha" type="password" fullWidth required />
        <TextField label="Confirmar Senha" type="password" fullWidth required />


        <Button type="submit" variant="contained" className={styles["btn-submit"]}>Cadastrar</Button>
      </form>
    </div>
  );
}

export default CadastroPage;
