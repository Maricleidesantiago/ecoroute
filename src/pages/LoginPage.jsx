import React from "react";
import styles from "./LoginPage.module.css";
import { AccountCircle, Lock } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function LoginPage() {
  const navigate = useNavigate();

//usando RHF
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

//Função para a chamada do enviar formulario
  const onSubmit = (data) => {
    const { login, password } = data;

    //Recuperar os dados do localStorage
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    //verificando se o login ou senha batem com algum cadastro
    const usuario = cadastros.find(
      (cadastro) => (cadastro.email === login || cadastro.cpf === login) && cadastro.senha === password
    );

    if (usuario) {
     //login Validado
     alert(`Bem-vindo ao ECOROUTE, ${usuario.nome}!`);
     //redirecionando para a dashboard
     navigate("/dashboard");
    } else {
      //login incorreto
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
          <TextField label="E-mail ou CPF" variant="outlined" fullWidth 
          {...register("login", { required: "Informe seu e-mail ou CPF" })}
          error={!!errors.login}
          helperText={errors.login?.message}
          />
        </div>

        {/* Campo Senha */}
        <div className={styles.inputGroup}>
          <Lock className={styles.icon} />
          <TextField label="Senha" type="password" variant="outlined" fullWidth 
          {...register("password", { required: "Informe sua senha" })}
          error={!!errors.password}
          helperText={errors.password?.message}
          />
        </div>

        {/* Botão Entrar */}
        <Button 
        variant="contained" 
        className={styles.button}
        onClick={handleSubmit(onSubmit)}//o RHF vai disparar a validação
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
