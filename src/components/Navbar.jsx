import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Navbar({ title }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">{title}</Typography>
      </Toolbar>
    </AppBar>
  );
}
