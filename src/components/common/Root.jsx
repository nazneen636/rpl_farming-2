import React from "react";
import { Outlet } from "react-router";
import Nav from "./Nav";
import Footer from "./Footer";

const Root = () => {
  return (
    <div>
      <Nav />
      <Outlet />
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
};

export default Root;
