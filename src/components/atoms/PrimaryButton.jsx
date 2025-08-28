import React from "react";
import styles from "./PrimaryButton.module.css";

function Button({ children, onClick, variant = "primary" }) {
  const className =
    variant === "outline" ? styles.buttonOutline : styles.button;

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
