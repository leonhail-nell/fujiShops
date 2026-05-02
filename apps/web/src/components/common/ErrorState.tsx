import { Alert, AlertTitle, Box, Button, Stack, Typography } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { toApiError } from "@/api/client";

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
  title?: string;
}

/**
 * Friendly error block that special-cases the common "API isn't running" case
 * (status === 0 from Axios) with a hint pointing at SETUP-LOCAL.md.
 */
export function ErrorState({ error, onRetry, title }: ErrorStateProps) {
  const apiError = toApiError(error);
  const offline = apiError.status === 0;

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Alert severity={offline ? "warning" : "error"} variant="outlined">
        <AlertTitle>
          {title ?? (offline ? "Can't reach the API" : "Something went wrong")}
        </AlertTitle>

        {offline ? (
          <Stack spacing={1.25}>
            <Typography variant="body2">
              The Laravel backend at <code>http://localhost:8000</code> didn't
              respond. Make sure it's running:
            </Typography>
            <Typography
              component="pre"
              variant="caption"
              sx={{
                p: 1.25,
                backgroundColor: "rgba(0,0,0,0.04)",
                borderRadius: 1,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              bun run api:serve
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Full setup is in <strong>SETUP-LOCAL.md</strong>.
            </Typography>
          </Stack>
        ) : (
          <Typography variant="body2">{apiError.message}</Typography>
        )}

        {onRetry ? (
          <Button
            size="small"
            color="inherit"
            startIcon={<RefreshIcon />}
            onClick={onRetry}
            sx={{ mt: 1.5 }}
          >
            Try again
          </Button>
        ) : null}
      </Alert>
    </Box>
  );
}
