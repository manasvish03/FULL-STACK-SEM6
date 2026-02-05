import { Container, Grid, Typography, Box, Button } from "@mui/material";

export default function LandingPage() {
  return (
    <Box sx={{ py: 8 }}>
      <Container>
        <Typography variant="h4" align="center" gutterBottom>
          Enterprise UI Platform
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 5 }}
        >
          Responsive and scalable interfaces using Material UI
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 4, bgcolor: "background.paper", boxShadow: 4 }}>
              <Typography variant="h6">Responsive Layout</Typography>
              <Typography>
                Grid-based layout that adapts across mobile, tablet, and desktop screens.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ p: 4, bgcolor: "background.paper", boxShadow: 4 }}>
              <Typography variant="h6">Reusable Components</Typography>
              <Typography>
                Modular UI components improve maintainability and scalability.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box textAlign="center" mt={5}>
          <Button variant="contained">
            Learn More
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
