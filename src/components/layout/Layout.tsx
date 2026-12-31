import { Outlet } from "react-router";

import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { Main } from "./styles";

function Layout() {
  return (
    <>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </>
  );
}

export default Layout;
