import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { main } from "./toolkit/index.jsx";

createRoot(document.getElementById("root")).render(
  < >
    <Provider store={main}>
      <App />
    </Provider>
  </>
);
