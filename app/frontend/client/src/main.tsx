import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

async function enableMocking() {
  if (!import.meta.env.DEV) {
    return
  }
 
  const { worker } = await import('./mocks/server');
  worker.start()
}
 
enableMocking().then(() => {
    createRoot(document.getElementById("root")!).render(<App />);
})

