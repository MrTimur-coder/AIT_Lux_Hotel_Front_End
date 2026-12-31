import { Route, Routes } from "react-router";

import { ROUTES } from "./constants/routes";
import GlobalStyles from "./styles/GlobalStyles";
import Layout from "./components/layout/Layout";

function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route element={<Layout />}>
          <Route
            path={ROUTES.HOME}
            element={<h1>Welcom to AIT Lux Hotel</h1>}
          />
          <Route path={ROUTES.NOT_FOUND} element={<h1>Page not found</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
