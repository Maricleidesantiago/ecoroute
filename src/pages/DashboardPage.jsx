import React, { useState } from "react";
import { useColeta } from "../contexts/useColeta"; // hook customizado
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom"; // IMPORTANTE
import styles from "./DashboardPage.module.css";

const materiaisOptions = ["Vidro", "Papel", "Plástico", "Metal", "Pilhas"];

function DashboardPage() {
  const drawerWidth = 240;
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedColeta, setSelectedColeta] = useState(null);
  const { locais } = useColeta(); // dados do contexto
  

  const normalize = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // Agrupa os locais por tipo de material
  const coletasReais = materiaisOptions.map((tipo) => {
    const locaisDoTipo = locais.filter((loc) =>
      loc.materiais.some((mat) => normalize(mat) === normalize(tipo))
    );

    return {
      tipo,
      pontos: locaisDoTipo.length,
      empresas: locaisDoTipo.map((loc) => ({
        nome: loc.nome,
        endereco: `${loc.logradouro}, ${loc.numero} - ${loc.bairro}, ${loc.cidade}/${loc.estado}`,
      })),
    };
  });

  const getCardClass = (tipo) => {
    switch (normalize(tipo)) {
      case "vidro":
        return styles.vidro;
      case "papel":
        return styles.papel;
      case "plastico":
        return styles.plastico;
      case "metal":
        return styles.metal;
      case "pilhas":
        return styles.pilhas;
      default:
        return styles.card;
    }
  };

  // Página inicial (quando está em /ecoroute)
  const renderDashboardInicio = () => (
    <>
      <Typography variant="h5" gutterBottom>
        Tipos de Coleta
      </Typography>

      <Grid container spacing={2} className={styles.gridContainer}>
        {coletasReais.map((coleta) => (
          <Grid item xs={12} sm={6} md={4} key={coleta.tipo}>
            <Card
              className={[styles.card, getCardClass(coleta.tipo)].join(" ")}
            >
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

      {selectedColeta && selectedColeta.pontos > 0 && (
        <Box mt={4}>
          <Typography variant="h6">
            {selectedColeta.tipo} - Empresas e Endereços
          </Typography>
          {selectedColeta.empresas.map((empresa, index) => (
            <Box key={index} className={styles.empresaBox}>
              <Typography>
                <strong>{empresa.nome}</strong>
              </Typography>
              <Typography>{empresa.endereco}</Typography>
            </Box>
          ))}
        </Box>
      )}
    </>
  );

  // Descobre qual item do menu está ativo baseado na URL
  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/ecoroute" && location.pathname.startsWith(path));

  return (
    <Box className={styles.dashboardPage}>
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
          display: { xs: "none", sm: "block" },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List className={styles.menuList}>
            <ListItem
              component="button"
              className={`${styles.menuItem} ${
              isActive("/ecoroute") ? styles.active : ""
              }`}
              onClick={() => navigate("/ecoroute")}
            >
              <ListItemText primary="Dashboard" />
            </ListItem>

            <ListItem
              component="button"
              className={`${styles.menuItem} ${
                isActive("/ecoroute/incluir-locais") ? styles.active : ""
              }`}
              onClick={() => navigate("/ecoroute/incluir-locais")}
            >
              <ListItemText primary="Cadastrar Locais" />
            </ListItem>

            <ListItem
              component="button"
              className={`${styles.menuItem} ${
                isActive("/ecoroute/lista-locais") ? styles.active : ""
              }`}
              onClick={() => navigate("/ecoroute/lista-locais")}
            >
              <ListItemText primary="Meus Pontos de Coleta" />
            </ListItem>

            <ListItem
              component="button"
              className={`${styles.menuItem} ${
                isActive("/ecoroute/contato") ? styles.active : ""
              }`}
              onClick={() => navigate("/ecoroute/contato")}
            >
              <ListItemText primary="Contato" />
            </ListItem>

           <ListItem
              component="button"
              className={styles.menuItem}
              onClick={() => {
              localStorage.removeItem("usuarioLogado"); // remove apenas o login
              navigate("/"); // volta para a página inicial
              }}
            >
              <ListItemText primary="Sair" />
            </ListItem>

          </List>
        </Box>
      </Drawer>

      <Box component="main" className={styles.mainContent}>
        <Toolbar />
        {/* Se estiver na rota /ecoroute → mostra o dashboard inicial */}
        {location.pathname === "/ecoroute" ? (
          renderDashboardInicio()
        ) : (
          <Outlet /> // aqui entram IncluirLocais e ListaDeLocais
        )}
      </Box>
    </Box>
  );
}

export default DashboardPage;
