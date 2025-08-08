import React from "react";
import { Outlet } from "react-router-dom";
import { Footer, Header } from "./index";

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
