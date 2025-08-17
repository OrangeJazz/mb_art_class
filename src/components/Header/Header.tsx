import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.scss";

interface ActiveOption {
  isActive: boolean;
}

const activity = ({ isActive }: ActiveOption) =>
  isActive
    ? `${styles["header__link"]} ${styles["active-link"]}`
    : styles["header__link"];

const Header = () => {
  return (
    <header className={styles["header"]}>
      <div className={styles["header__menu"]}>
        <NavLink to="/" className={activity} end>
          <img
            className={styles["header__logo"]}
            src="../logo.svg"
            alt="Logo"
          />
        </NavLink>
        <div className={styles["header__menu_main"]}>
          <NavLink to="/" className={activity} end>
            Главная
          </NavLink>
          <NavLink to="/term" className={activity} end>
            Программа
          </NavLink>
          <NavLink to="/gallery" className={activity}>
            Галерея
          </NavLink>
          <NavLink to="/stat" className={activity}>
            Зачётка
          </NavLink>
          <a
            href="https://vk.me/join/WF1iENjO6X0GR7koBSKyNtAPq8NjYpsKShA="
            className={styles["header__link"]}
          >
            Чат
          </a>
        </div>
        <NavLink to="/profile" className={activity} end>
          <img
            className={styles["header__profile"]}
            src="../profile.svg"
            alt="Profile"
          />
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
