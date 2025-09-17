import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./App.css";
import Index from "../public/pages/index.jsx";
import Second from "../public/pages/Second.jsx";
import Third from "../public/pages/Third.jsx";
import Forth from "../public/pages/Forth.jsx";
import Fifth from "../public/pages/Fifth.jsx";
import Sixth from "../public/pages/Sixth.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="m-0 p-0">
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Index />} />
            <Route path="second" element={<Second />} />
            <Route path="third" element={<Third />} />
            <Route path="forth" element={<Forth />} />
            <Route path="fifth" element={<Fifth />} />
            <Route path="sixth" element={<Sixth />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>
);
