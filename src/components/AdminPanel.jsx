import {
  ThemeProvider,
  createTheme,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Grid,
  Card,
  CardContent
} from "@mui/material";
import { useState } from "react";

export default function AdminPanel() {
  const [mode, setMode] = useState("dark");

  const theme = createTheme({
    palette: {
      mode,
      primary: { main: "#0B3C5D" },
      background: {
        default: "#0a192f",
        paper: "#112240"
      }
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 8 }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: { boxShadow: "0 15px 40px rgba(0,0,0,0.4)" }
        }
      }
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>
            Admin Panel
          </Typography>
          <Button color="inherit" onClick={() =>
            setMode(mode === "dark" ? "light" : "dark")
          }>
            Toggle Theme
          </Button>
        </Toolbar>
      </AppBar>

      <Grid container spacing={3} sx={{ p: 3 }}>
        {[1, 2, 3].map((panel) => (
          <Grid item xs={12} md={4} key={panel}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Admin Section {panel}
                </Typography>
                <Typography>
                  Configuration and management options.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </ThemeProvider>
  );
}
