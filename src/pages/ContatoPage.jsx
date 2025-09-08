import React from "react";
import styles from "./ContatoPage.module.css";

function ContatoPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contato</h1>
      <p className={styles.text}>
        Caso precise falar com a equipe do ECOROUTE, envie um e-mail para: 
        <strong> contato@ecoroute.com.br </strong>
      </p>
      <p className={styles.text}>Telefone: (00) 1234-5678</p>
      <p className={styles.text}>Obrigado por ajudar na sustentabilidade!</p>
    </div>
  );
}

export default ContatoPage;
