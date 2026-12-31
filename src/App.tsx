import { lazy, Suspense, useState } from "react";
import "./App.css";
import "./css/modern.css";
import "./css/dark.css";
import { Box } from "@mui/material";
import { Route, Routes } from "react-router";
import { NavBar } from "./componnents/NavBar";
import { useKana } from "./hooks/useKana";

const HomePage = lazy(() => import("./pages/HomePage"));

function App() {
  const { selectedScript } = useKana();
  const [design, setDesign] = useState<"notebook" | "modern">(() =>
    localStorage.getItem("design") === "notebook" ? "notebook" : "modern",
  );

  const changeDesign = (next: "notebook" | "modern") => {
    localStorage.setItem("design", next);
    setDesign(next);
  };

  const [theme, setTheme] = useState<"light" | "dark">(() =>
    localStorage.getItem("theme") === "dark" ? "dark" : "light",
  );

  const changeTheme = (next: "light" | "dark") => {
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <Box
      id='siteContainer'
      data-script={selectedScript}
      data-design={design}
      data-theme={theme}>
      <NavBar
        design={design}
        onDesignChange={changeDesign}
        theme={theme}
        onThemeChange={changeTheme}
      />
      <Suspense fallback={null}>
        <Routes>
          <Route path='/' element={<HomePage />} />
        </Routes>
      </Suspense>
    </Box>
  );
}

export default App;
