import { Flex } from "antd";
import React from "react";

const TermPage = () => {
  return (
    <div className="container">
      <h2>
        Программа курса <span className="text__orange">Марка Брунэ</span>
      </h2>
      <div className="content-wrapper container">
        <Flex justify="space-around" align="center"></Flex>
      </div>
    </div>
  );
};

export default TermPage;
