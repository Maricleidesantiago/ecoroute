import React from "react";
import styles from "./LoginPage.module.css";
import { AccountCircle, Lock } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2 className={styles.title}>Login</h2>

        {/* Campo Email ou CPF */}
        <div className={styles.inputGroup}>
          <AccountCircle className={styles.icon} />
          <TextField label="E-mail ou CPF" variant="outlined" fullWidth />
        </div>

        {/* Campo Senha */}
        <div className={styles.inputGroup}>
          <Lock className={styles.icon} />
          <TextField label="Senha" type="password" variant="outlined" fullWidth />
        </div>

        {/* Botão Entrar */}
        <Button variant="contained" className={styles.button}>
          Entrar
        </Button>

        {/* Criar conta */}
        <p className={styles.link}>
          Não tem conta? <Link to="/cadastro">Criar Conta</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
