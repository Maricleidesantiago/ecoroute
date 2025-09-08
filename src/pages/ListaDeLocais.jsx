// src/pages/ListaDeLocais.jsx
import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Grid,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import styles from "./ListaDeLocais.module.css";
import { useColeta } from "../contexts/useColeta";

function ListaLocais() {
  // Agora pegamos setLocais do contexto corretamente
  const { locais, setLocais } = useColeta();

  // Carrega os locais do localStorage ao montar o componente
  useEffect(() => {
    const locaisSalvos = JSON.parse(localStorage.getItem("locais")) || [];
    setLocais(locaisSalvos);
  }, [setLocais]); // adiciona setLocais na dependência para evitar warning

  // Função para remover um local da lista
  const removerLocal = (index) => {
    const novosLocais = [...locais];
    novosLocais.splice(index, 1);
    setLocais(novosLocais);
    localStorage.setItem("locais", JSON.stringify(novosLocais));
  };

  return (
    <Box className={styles.listaContainer}>
      <Typography variant="h5" gutterBottom className={styles.titulo}>
        Meus pontos de coleta
      </Typography>

      <Grid container spacing={2}>
        {locais.map((local, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={index}
            style={{ display: "flex" }}
          >
            <Card className={styles.localCard} style={{ flex: 1 }}>
              <CardContent className={styles.localContent}>
                <Box className={styles.localInfo}>
                  <Typography className={styles.localNome}>{local.nome}</Typography>
                  <Typography className={styles.localEndereco}>
                    {`${local.logradouro}, ${local.numero}, ${local.bairro}, ${local.cidade} - ${local.estado}`}
                  </Typography>
                  <Typography className={styles.localMateriais}>
                    Materiais: {local.materiais.join(", ")}
                  </Typography>
                </Box>
                <IconButton
                  onClick={() => removerLocal(index)}
                  className={styles.deleteButton}
                >
                  <Delete />
                </IconButton>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default ListaLocais;
