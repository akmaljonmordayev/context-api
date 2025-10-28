import React, { Children } from "react";
import Header from "../componenets/Header";
import Footer from "../componenets/Footer";
function Layout({ children }) {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export default Layout;
