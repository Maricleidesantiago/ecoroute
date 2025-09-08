import React from "react";
import styles from "./LoginPage.module.css";
import { AccountCircle, Lock } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function LoginPage() {
  const navigate = useNavigate();

  // React Hook Form
  const { 
    register, 
    handleSubmit, 
    formState: { errors },
  } = useForm({
    defaultValues: {
      login: "",
      password: "",
    },
  });

  // Função para o envio do formulário
  const onSubmit = (data) => {
    const { login, password } = data;

    // Recupera cadastros do localStorage
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

    // Remove máscara do login se for CPF
    const loginCleaned = login.replace(/\D/g, ""); // apenas números

    // Procura usuário pelo email ou CPF (sem máscara)
    const usuario = cadastros.find(
      (cadastro) =>
        (cadastro.email === login || cadastro.cpf === loginCleaned) &&
        cadastro.senha === password
    );

    if (usuario) {
      alert(`Bem-vindo ao ECOROUTE, ${usuario.nome}!`);
      navigate("/ecoroute");
    } else {
      alert("Login ou senha incorretos!");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2 className={styles.title}>Login</h2>

        {/* Campo Email ou CPF */}
        <div className={styles.inputGroup}>
          <AccountCircle className={styles.icon} />
          <TextField
            label="E-mail ou CPF"
            variant="outlined"
            fullWidth
            {...register("login", { required: "Informe seu e-mail ou CPF" })}
            error={!!errors.login}
            helperText={errors.login?.message}
          />
        </div>

        {/* Campo Senha */}
        <div className={styles.inputGroup}>
          <Lock className={styles.icon} />
          <TextField
            label="Senha"
            type="password"
            variant="outlined"
            fullWidth
            {...register("password", { required: "Informe sua senha" })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
        </div>

        {/* Botão Entrar */}
        <Button
          variant="contained"
          className={styles.button}
          onClick={handleSubmit(onSubmit)} // dispara validação do RHF
        >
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
