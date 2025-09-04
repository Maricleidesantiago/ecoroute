import {
  Box,
  TextField,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Button,
  Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import styles from "./IncluirLocais.module.css";

function IncluirLocais() {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nome: "",
      descricao: "",
      materiais: [],
      cep: "",
      logradouro: "",
      bairro: "",
      cidade: "",
      estado: "",
      numero: "",
    },
  });

  const materiaisOptions = ["Vidro", "Papel", "Plástico", "Metal", "Pilhas"];
  const materiaisSelecionados = watch("materiais");

  // Buscar CEP e preencher endereço
  const buscarCEP = async (cep) => {
    const cleanedCEP = cep.replace(/\D/g, "");

    if (!/^\d{8}$/.test(cleanedCEP)) {
      setError("cep", { type: "manual", message: "Digite um CEP válido (8 dígitos)" });
      return;
    } else {
      clearErrors("cep");
    }

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cleanedCEP}/json/`);
      const data = response.data;
      if (!data.erro) {
        setValue("logradouro", data.logradouro);
        setValue("bairro", data.bairro);
        setValue("cidade", data.localidade);
        setValue("estado", data.uf);
        clearErrors(["logradouro", "bairro", "cidade", "estado"]);
      } else {
        setError("cep", { type: "manual", message: "CEP não encontrado" });
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
      setError("cep", { type: "manual", message: "Erro ao buscar CEP" });
    }
  };

  const onSubmit = (data) => {
    const locais = JSON.parse(localStorage.getItem("locais")) || [];

    //Normaliza nome e cep no formulario
    const nomeForm = data.nome.trim().toLowerCase();
    const cepForm = data.cep.replace(/\D/g, "");

    // Verifica duplicidade por nome
    if (locais.some((loc) => loc.nome.trim().toLowerCase() === nomeForm)) {
      setError("nome", { type: "manual", message: "Ponto de coleta já cadastrado" });
      return;
    }

    // Verifica duplicidade por CEP
    if (locais.some((loc) => loc.cep.replace(/\D/g, "") === cepForm)) {
      setError("cep", { type: "manual", message: "CEP já cadastrado" });
      return;
    }
    //normaliza cep antes de salvar(remove pontos e tracos)
    data.cep = cepForm;

    locais.push(data);
    localStorage.setItem("locais", JSON.stringify(locais));
    alert("Ponto de coleta adicionado com sucesso!");
  };

  return (
    <Box className={styles.container}>
      <Typography variant="h5" gutterBottom>
        Cadastro de Ponto de Coleta
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Nome do ponto"
          fullWidth
          margin="normal"
          {...register("nome", { required: "Nome do ponto é obrigatório" })}
          error={!!errors.nome}
          helperText={errors.nome?.message}
        />

        <TextField
          label="Descrição"
          fullWidth
          margin="normal"
          {...register("descricao")}
        />

        <Typography mt={2}>Tipo de Material</Typography>
        <FormGroup row>
          {materiaisOptions.map((mat) => (
            <FormControlLabel
              key={mat}
              control={
                <Controller
                  name="materiais"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      checked={materiaisSelecionados.includes(mat)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        if (checked) field.onChange([...field.value, mat]);
                        else field.onChange(field.value.filter((v) => v !== mat));
                      }}
                    />
                  )}
                />
              }
              label={mat}
            />
          ))}
        </FormGroup>

        <TextField
          label="CEP"
          fullWidth
          margin="normal"
          {...register("cep", { required: "CEP obrigatório" })}
          onBlur={(e) => buscarCEP(e.target.value)}
          error={!!errors.cep}
          helperText={errors.cep?.message}
        />

        <TextField
          label="Logradouro"
          fullWidth
          margin="normal"
          {...register("logradouro", { required: "Logradouro obrigatório" })}
          error={!!errors.logradouro}
          helperText={errors.logradouro?.message}
        />
        <TextField
          label="Bairro"
          fullWidth
          variant="outlined"//comportamento do label
          margin="normal"
          {...register("bairro", { required: "Bairro obrigatório" })}
          error={!!errors.bairro}
          helperText={errors.bairro?.message}
        />
        <TextField
          label="Cidade"
          fullWidth
          variant="outlined"
          margin="normal"
          {...register("cidade", { required: "Cidade obrigatória" })}
          error={!!errors.cidade}
          helperText={errors.cidade?.message}
        />
        <TextField
          label="Estado"
          fullWidth
          variant="outlined"
          margin="normal"
          {...register("estado", { required: "Estado obrigatório" })}
          error={!!errors.estado}
          helperText={errors.estado?.message}
        />
        <TextField
          label="Número"
          fullWidth
          variant="outlined"
          margin="normal"
          {...register("numero", { required: "Número obrigatório" })}
          error={!!errors.numero}
          helperText={errors.numero?.message}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "#2a9d8f",
            "&:hover": { backgroundColor: "#21867a" },
          }}
        >
          Adicionar
        </Button>
      </form>
    </Box>
  );
}

export default IncluirLocais;
