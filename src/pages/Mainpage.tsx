import React from "react";
import styles from "./Mainpage.module.scss";
import { Link } from "react-router-dom";
import { Button } from "antd";

const MainPage = () => {
  return (
    <div className="container">
      <h2>
        Добро пожаловать, <span className="text__orange">Искатель лысины!</span>
      </h2>
      <div className="content-wrapper container">
        <p className={styles["breaf__text"]}>
          <strong>
            В своем поиске ты набрёл на страницу взаимопомощи русскоговорящего
            коммьюнити студентов курса{" "}
            <span className="text__orange">ART School by Marc Brunet.</span>{" "}
            Вместе мы учимся рисовать, совершенствуем свои навыки и идем к
            успеху.
          </strong>
        </p>
        <h3>У нас есть:</h3>
        <div className={styles["content"]}>
          <div className={styles["content__column"]}>
            <p className={styles["content__text"]}>
              1. <strong>Чат</strong> - скидываем в него всю свою домашку по
              мере выполнения. Сделали один лист домашки - сразу сбросили в чат
              на фидбек. Получили фидбек - делаем следующий лист, учитывая
              фидбек <br /> <br />
              2. <strong>Зачётка</strong> - в ней располагается вся домашка и
              ваши зачёты;
            </p>
          </div>
          <div>
            <p className={styles["content__text"]}>
              3. <strong>Галерея</strong> - в ней ваши именные альбомы, куда
              надо складывать всю свою домашку параллельно со скидыванием этой
              домашки в чат;
              <br /> <br />
              <br />
              4. <strong>Программа курса</strong> - Все домашки берём из
              зачётной таблички.
            </p>
          </div>
        </div>
        <p className={styles["content__btn_container"]}>
          <Link to="/course">
            <Button className={styles["btn"] ?? "btn"}>Начать</Button>
          </Link>
        </p>
        <p className={styles["breaf__text"]}>
          <strong>Надеемся, что ты пополнишь наши ряды!</strong>
        </p>
      </div>
    </div>
  );
};

export default MainPage;
