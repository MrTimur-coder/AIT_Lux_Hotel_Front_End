import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./App";
import CurrentUserProvider from "./context/CurrentUserContext";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <CurrentUserProvider>
      <App />
    </CurrentUserProvider>
  </BrowserRouter>,
);
