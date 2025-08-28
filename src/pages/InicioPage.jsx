import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/InicioPage.module.css";
import Button from "../components/atoms/PrimaryButton";

// Imagens
import image from "../assets/image3.jpg";

function InicioPage() {
  const navigate = useNavigate();

  return (

    <div className={styles.container}>

      {/* Logo */}
      <div className={styles.left}>
        <img src={image} alt="Logo ECOROUTE" className={styles.logo} />
      </div>

      {/* Nome do App, slogan e botões */}
      <div className="{styles.right}">
        <h1 className={styles.title}>ECOROUTE</h1>

        {/* Slogan */}
        <h2 className={styles.slogan}>
          "Conectando você às rotas da reciclagem"
        </h2>

        {/* Botões */}
        <div className={styles.buttons}>
          <Button className={styles.buttonOutline} onClick={() => navigate("/login")}>Login</Button>
          <Button className={styles.button} onClick={() => navigate("/cadastro")}>Cadastrar</Button>
        </div>
      </div>
    </div>
  );
}

export default InicioPage;
