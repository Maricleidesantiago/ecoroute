
// Página principal do Dashboard com cards coloridos
import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
 // ListItemIcon,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";
//import { Home, Assignment, Settings, ExitToApp } from "@mui/icons-material";
import { coletas } from "../data/coletas";
import styles from "./DashboardPage.module.css";

import IncluirLocais from "./IncluirLocais";
import ListaDeLocais from "./ListaDeLocais";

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
    if (selectedMenu === "locaisColeta") {
      return <IncluirLocais />;
    }
    //conteúdo do Meus pontos de Coleta
    if (selectedMenu === "meusPontos") {
      return <ListaDeLocais />;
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
          height: 56,
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            EcoRoute
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
          sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { 
            width: drawerWidth, 
            boxSizing: "border-box",
            borderRight: "none",
            borderRadius: "0 12px 12px 0",
            boxShadow: "2px 0 8px rgba(0, 0, 0, 0.1)",
          },
          display: { xs: "none", sm: "block" },//esconde em celulares
        }}
      >

      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
      <List className={styles.menuList}>
      {/* Item de menu para Dashboard */}
      <ListItem 
        button 
        className={`${styles.menuItem} ${selectedMenu === "inicio" ? styles.active : ""}`} 
        onClick={() => setSelectedMenu("Dashboard")}
      >
        <ListItemText primary="Dashboard" />
      </ListItem>

      {/* Cadastro de Locais */}
      <ListItem 
        button 
        className={`${styles.menuItem} ${selectedMenu === "locaisColeta" ? styles.active : ""}`} 
        onClick={() => setSelectedMenu("locaisColeta")}
      >
        <ListItemText primary="Cadastrar Locais" />
      </ListItem>

      {/* Meus pontos de coleta */}
      <ListItem 
        button 
        className={`${styles.menuItem} ${selectedMenu === "meusPontos" ? styles.active : ""}`} 
        onClick={() => setSelectedMenu("meusPontos")}
      >
        <ListItemText primary="Meus Pontos de Coleta" />
      </ListItem>

      {/* Sair */}
      <ListItem 
        button 
        className={styles.menuItem}
      >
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
