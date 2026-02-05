import { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Button, Stack } from "@mui/material";

import theme from "./theme";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [view, setView] = useState("landing");

  return (
    <ThemeProvider theme={theme}>
      <Stack direction="row" spacing={2} sx={{ p: 2 }}>
        <Button variant="contained" onClick={() => setView("landing")}>
          Landing
        </Button>
        <Button variant="contained" onClick={() => setView("dashboard")}>
          Dashboard
        </Button>
        <Button variant="contained" onClick={() => setView("admin")}>
          Admin
        </Button>
      </Stack>

      {view === "landing" && <LandingPage />}
      {view === "dashboard" && <Dashboard />}
      {view === "admin" && <AdminPanel />}
    </ThemeProvider>
  );
}

export default App;
