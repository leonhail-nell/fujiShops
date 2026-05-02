import { Box, CircularProgress, Stack, Typography } from "@mui/material";

interface LoadingStateProps {
  label?: string;
  fullPage?: boolean;
}

export function LoadingState({ label = "Loading…", fullPage }: LoadingStateProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: fullPage ? { xs: 12, md: 18 } : 6,
        minHeight: fullPage ? "60vh" : 240,
      }}
    >
      <Stack alignItems="center" spacing={2}>
        <CircularProgress color="primary" />
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </Stack>
    </Box>
  );
}
