import React from "react";
import styles from "./Footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__content"]}>
        Программа обучения цифровому рисунку по курсу ART School by Marc Brunet
      </div>
    </footer>
  );
};

export default Footer;
