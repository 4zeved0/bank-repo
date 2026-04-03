import ReactDOM from "react-dom/client";
import { AppRoutes } from "./app/routes";
import { Providers } from "./app/provider";
import "./index.css";
import { Toaster } from "sonner";



ReactDOM.createRoot(document.getElementById("root")!).render(
  <Providers>
    <Toaster richColors position="top-right" />
    <AppRoutes />
  </Providers>
);