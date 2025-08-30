import React from "react";
import { useForm, Controller } from "react-hook-form"; // importando RHF
import { Button, TextField, MenuItem, Select, InputLabel, FormControl, FormHelperText } from "@mui/material";
import { useNavigate } from "react-router-dom";
import styles from "./CadastroPage.module.css";

function CadastroPage() {
  const navigate = useNavigate();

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

  // função para validar se CPF ja existe no localStorage ou não, valida o formato e os digitos verificadores
  const validateCPF = (cpf) => {
    cpf = cpf.replace(/[^\d]+/g, ""); // remove caracteres não numéricos
    if (cpf.length !== 11) return false;
    if (/^(\d)\1+$/.test(cpf)) return false; // todos os dígitos iguais

    //calculando a soma dos 9 primeiros digitos do Cpf
    //cada numero é multiplicado pela sequência 10, 9, 8, 7, 6, 5, 4, 3, 2
    //o resto divide por 11 e o resultado multiplicado pela sequência
    //resultado deve ser igual ao primeiro dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += parseInt(cpf.charAt(i)) * (10 - i);
    let rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    if (rest !== parseInt(cpf.charAt(9))) return false;

    //Agora o cálculo é feito para o segundo dígito verificador.
    //Pega os 10 primeiros dígitos (os 9 originais + o primeiro dígito verificador).
    //Multiplica cada dígito por um peso que começa em 11 e decresce até 2.
    //Fazemos (sum * 10) % 11 e verificamos se é igual ao segundo dígito verificador (cpf.charAt(10)).
    sum = 0;
    for (let i = 0; i < 10; i++) sum += parseInt(cpf.charAt(i)) * (11 - i);
    rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    if (rest !== parseInt(cpf.charAt(10))) return false;

    // Checa se o CPF já está cadastrado
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    if (cadastros.some((c) => c.cpf === cpf)) return "CPF já cadastrado";

    return true;
  };

  // Função para lidar com o envio do formulário
  const onSubmit = (data) => {
    // Se não houver erros, salva usuário e volta para página inicial
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    cadastros.push(data);
    localStorage.setItem("cadastros", JSON.stringify(cadastros));

    alert("Cadastro realizado com sucesso!");
    navigate("/");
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
        <TextField
          fullWidth
          label="CPF"
          margin="normal"
          {...register("cpf", { required: "CPF obrigatório", validate: validateCPF })}
          error={!!errors.cpf}
          helperText={errors.cpf?.message}
        />

        {/* E-mail somente verificação basica com o type=email não fiz com regex por enquanto*/}
        <TextField
          fullWidth
          label="E-mail"
          type="email"
          margin="normal"
          {...register("email", { required: "E-mail obrigatório" })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        {/* Senha validação com regex de senha forte */}
        <TextField
          fullWidth
          label="Senha"
          type="password"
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
        />

        {/* Confirmar Senha */}
        <TextField
          fullWidth
          label="Confirmar Senha"
          type="password"
          margin="normal"
          {...register("confirmarSenha", {
            required: "Confirme a senha",
            validate: (value) =>
              value === watch("senha") || "As senhas não coincidem", // watch observa o valor do campo senha
          })}
          error={!!errors.confirmarSenha}
          helperText={errors.confirmarSenha?.message}
        />

        <Button type="submit" variant="contained" className={styles["btn-submit"]}>
          Cadastrar
        </Button>
      </form>
    </div>
  );
}

export default CadastroPage;
