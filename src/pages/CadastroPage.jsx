import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form"; // importando RHF
import { Button, TextField, MenuItem, Select, InputLabel, FormControl,
FormHelperText, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import styles from "./CadastroPage.module.css";

function CadastroPage() {
  const navigate = useNavigate();
  //Estados para exibir e ocultar senha

  const [showSenha, setShowSenha] = useState(false);
  const [showConfirmarSenha, setShowConfirmarSenha] = useState(false);

  // Iniciando o React Hook Form
  // register = registra os inputs para RHF
  // handleSubmit = função que gerencia o submit e validação
  // control = necessário para componentes controlados como Select do MUI
  // formState.errors = contém todas as mensagens de erro
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nome: "",
      genero: "",
      telefone: "",
      cpf: "",
      email: "",
      senha: "",
      confirmarSenha: "",
    },
  });

  // função para validar se CPF ja existe no localStorage ou não,
  //valida o formato e os digitos verificadores
  const formatCPF = (value) =>{
    return value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };
const validateCPF = (cpf) => {
  // Mantém o CPF com pontos e traço, mas remove para validação
  const cleanedCPF = cpf.replace(/[^\d]+/g, ""); // remove tudo que não é número

  // Verifica se tem 11 dígitos
  if (cleanedCPF.length !== 11) return "CPF inválido";

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(cleanedCPF)) return "CPF inválido";

  // Calcula o primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanedCPF.charAt(i)) * (10 - i);
  }
  let rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== parseInt(cleanedCPF.charAt(9))) return "CPF inválido";

  // Calcula o segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanedCPF.charAt(i)) * (11 - i);
  }
  rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== parseInt(cleanedCPF.charAt(10))) return "CPF inválido";

  // Verifica duplicidade no localStorage
  const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
  if (cadastros.some((c) => c.cpf.replace(/[^\d]+/g, "") === cleanedCPF)) {
    return "CPF já cadastrado";
  }

  return true; // CPF válido e único
};

  //validar função do Email
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) return "Email inválido"; // se o email for inválido, retorna uma mensagem de erro

    // Checa se o Email já está cadastrado no localStorage
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    if (cadastros.some((c) => c.email === email)) return "Email já cadastrado";

    return true;
  };

  // Função para lidar com o envio do formulário
  const onSubmit = (data) => {
    // Se não houver erros, salva usuário e volta para página inicial
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    cadastros.push(data);
    localStorage.setItem("cadastros", JSON.stringify(cadastros));

    alert("Cadastro realizado com sucesso!");
    navigate("/login");
  };

  return (
    <div className={styles["cadastro-page"]}>
      <h1>Cadastro</h1>
      {/* handleSubmit do RHF faz a validação antes de chamar onSubmit */}
      <form onSubmit={handleSubmit(onSubmit)} className={styles["cadastro-form"]}>
        
        {/* Nome */}
        <TextField
          fullWidth
          label="Nome Completo"
          margin="normal"

          // register registra o input no RHF e define validações
          {...register("nome", {
            required: "O nome completo é obrigatório", // validação obrigatória
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "O nome completo deve conter apenas letras e espaços",
            },
          })}
          error={!!errors.nome}
          helperText={errors.nome?.message}
        />

        {/* Gênero */}
        <FormControl fullWidth margin="normal" error={!!errors.genero}>
          <InputLabel id="genero-label">Gênero</InputLabel>
          {/* Controller necessário para componentes controlados como Select do MUI */}
          <Controller
            name="genero"
            control={control}
            rules={{ required: "Selecione o gênero" }}
            render={({ field }) => (
              <Select {...field} label="Gênero">
                <MenuItem value="Masculino">Masculino</MenuItem>
                <MenuItem value="Feminino">Feminino</MenuItem>
              </Select>
            )}
          />
          <FormHelperText>{errors.genero?.message}</FormHelperText>
        </FormControl>

        {/* Telefone */}
        <TextField
          fullWidth
          label="Telefone"
          margin="normal"
          {...register("telefone", {
            required: "Telefone obrigatório",
            pattern: {
              value: /^\d{10,11}$/,
              message: "Telefone inválido (somente números, 10 ou 11 dígitos)",
            },
          })}
          error={!!errors.telefone}
          helperText={errors.telefone?.message}
        />

        {/* CPF */}
        <Controller
          name="cpf"
          control={control}
          rules={{ required: "CPF obrigatório", validate: validateCPF }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="CPF"
              margin="normal"
              onChange={(e) => field.onChange(formatCPF(e.target.value))}
              error={!!errors.cpf}
              helperText={errors.cpf?.message}
              inputProps={{ maxLength: 14 }} //000.000.000-00
            />
          )}
        />

        {/* a validação mais completa foi feita com o validate: validateEmail */}
        <TextField
          fullWidth
          label="E-mail"
          type="email"
          margin="normal"
          {...register("email", { required: "E-mail obrigatório",
            validate: validateEmail
           })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        {/* Senha validação com regex de senha forte */}
        <TextField
          fullWidth
          label="Senha"
          type={showSenha ? "text" : "password"}
          margin="normal"
          {...register("senha", {
            required: "Senha obrigatória",
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/,
              message: "Senha fraca. Use maiúsculas, minúsculas, números e caracteres especiais",
            },
          })}
          error={!!errors.senha}
          helperText={errors.senha?.message}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowSenha(!showSenha)}>
                  {showSenha ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Confirmar Senha */}
        <TextField
          fullWidth
          label="Confirmar Senha"
          type={showConfirmarSenha ? "text" : "password"}
          margin="normal"
          {...register("confirmarSenha", {
            required: "Confirme a senha",
            validate: (value) =>
              value === watch("senha") || "As senhas não coincidem", // watch observa o valor do campo senha
          })}
          error={!!errors.confirmarSenha}
          helperText={errors.confirmarSenha?.message}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowConfirmarSenha(!showConfirmarSenha)}>
                  {showConfirmarSenha ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button type="submit" variant="contained" className={styles["btn-submit"]}>
          Cadastrar
        </Button>
      </form>
    </div>
  );
}

export default CadastroPage;
