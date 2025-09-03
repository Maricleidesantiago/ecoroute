
// Página principal do Dashboard com cards coloridos
import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";
import { Home, Assignment, Settings, ExitToApp } from "@mui/icons-material";
import { coletas } from "../data/coletas";
import styles from "./DashboardPage.module.css";

//import CadastroLocais from "./CadastroLocais";

function DashboardPage() {
  const drawerWidth = 240;

  // Estado para armazenar menu selecionado
  const [selectedMenu, setSelectedMenu] = useState("inicio");

  // Estado para armazenar card de coleta selecionado
  const [selectedColeta, setSelectedColeta] = useState(null);

  // Normaliza o texto (remove acentos e converte para minúsculo)
  const normalize = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // Função para definir a cor do card com base no tipo de coleta
  const getCardClass = (tipo) => {
    switch (normalize(tipo)) {
      case "vidro": return styles.vidro;
      case "papel": return styles.papel;
      case "plastico": return styles.plastico;
      case "metal": return styles.metal;
      case "pilhas": return styles.pilhas;
      default: return styles.card; // caso não reconheça, aplica estilo base
    }
  };

  // Função que renderiza conteúdo da tela de acordo com o menu
  const renderContent = () => {
    if (selectedMenu === "cadastroLocais") {
      return <CadastroLocais />;
    }

    // Conteúdo padrão da dashboard
    return (
      <>
        <Typography variant="h5" gutterBottom>
          Tipos de Coleta
        </Typography>

        {/* Grid de cards */}
        <Grid container spacing={2} className={styles.gridContainer}>
          {coletas.map((coleta) => (
            <Grid item xs={12} sm={6} md={4} key={coleta.tipo}>

              {/* Aplica a classe base + classe de cor */}
              <Card className={[styles.card, getCardClass(coleta.tipo)].join(" ")}>
                <CardActionArea onClick={() => setSelectedColeta(coleta)}>
                  <CardContent className={styles.cardContent}>
                    <Typography variant="h6">{coleta.tipo}</Typography>
                    <Typography>{coleta.pontos} pontos de coleta</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Exibe empresas quando um card é selecionado */}
        {selectedColeta && (
          <Box mt={4}>
            <Typography variant="h6">
              {selectedColeta.tipo} - Empresas e Endereços
            </Typography>
            {selectedColeta.empresas.map((empresa, index) => (
              <Box key={index} className={styles.empresaBox}>
                <Typography><strong>{empresa.nome}</strong></Typography>
                <Typography>{empresa.endereco}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </>
    );
  };

  return (
    <Box className={styles.dashboardPage}>
      {/* AppBar verde */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#2a9d8f",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            {/* Item de menu para Dashboard */}
            <ListItem button onClick={() => setSelectedMenu("inicio")}>
              <ListItemIcon><Home /></ListItemIcon>
              <ListItemText primary="Início" />
            </ListItem>

            {/* Item de menu para Cadastro de Locais */}
            <ListItem button onClick={() => setSelectedMenu("cadastroLocais")}>
              <ListItemIcon><Assignment /></ListItemIcon>
              <ListItemText primary="Cadastro de locais" />
            </ListItem>

            {/* Outros itens que ainda podem ser adicionados */}
            <ListItem button>
              <ListItemIcon><Settings /></ListItemIcon>
              <ListItemText primary="Configurações" />
            </ListItem>
            <ListItem button>
              <ListItemIcon><ExitToApp /></ListItemIcon>
              <ListItemText primary="Sair" />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Conteúdo principal */}
      <Box component="main" className={styles.mainContent}>
        <Toolbar />
        {renderContent()}
      </Box>
    </Box>
  );
}

export default DashboardPage;
