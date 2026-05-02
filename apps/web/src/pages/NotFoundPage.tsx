import { Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export function NotFoundPage() {
  return (
    <Container sx={{ py: 12, textAlign: "center" }}>
      <Stack spacing={2.5} alignItems="center">
        <Typography
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: { xs: 80, md: 120 },
            fontWeight: 700,
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          404
        </Typography>
        <Typography variant="h4">Page not found</Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
          The page you're looking for doesn't exist or has moved. Let's get you
          back to shopping.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained" size="large">
          Back to home
        </Button>
      </Stack>
    </Container>
  );
}
