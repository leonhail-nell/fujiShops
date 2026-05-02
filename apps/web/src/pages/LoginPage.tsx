import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  Link as MuiLink,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { useLogin } from "@/hooks/auth/useLogin";
import { toApiError } from "@/api/client";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };
  const next = location.state?.from ?? "/";

  const [email, setEmail] = useState("demo@fujishops.test");
  const [password, setPassword] = useState("demo1234");
  const login = useLogin();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    login.reset();
    try {
      await login.mutateAsync({ email, password });
      navigate(next, { replace: true });
    } catch {
      // login.error is set; fall-through to render below.
    }
  };

  const apiError = login.error ? toApiError(login.error) : null;

  return (
    <Container sx={{ py: { xs: 6, md: 10 }, maxWidth: 460 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h3" sx={{ fontSize: { xs: 26, md: 32 }, mb: 1 }}>
          Welcome back
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Sign in to your fujiShops account.
        </Typography>

        <Box component="form" onSubmit={submit}>
          <Stack spacing={2}>
            {apiError ? (
              <Alert severity="error">
                {apiError.errors?.email?.[0] ?? apiError.message}
              </Alert>
            ) : null}
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Stack direction="row" justifyContent="flex-end">
              <MuiLink component="button" type="button" underline="hover" sx={{ fontSize: 13 }}>
                Forgot password?
              </MuiLink>
            </Stack>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={login.isPending}
              fullWidth
            >
              {login.isPending ? "Signing in…" : "Sign in"}
            </Button>
          </Stack>
        </Box>

        <Divider sx={{ my: 3 }}>or</Divider>
        <Typography variant="body2" textAlign="center" color="text.secondary">
          Don't have an account?{" "}
          <MuiLink component={RouterLink} to="/register" underline="hover">
            Create one
          </MuiLink>
        </Typography>

        <Alert severity="info" sx={{ mt: 3 }} variant="outlined">
          Pre-seeded demo accounts:
          <br />
          <strong>demo@fujishops.test</strong> / demo1234
          <br />
          <strong>admin@fujishops.test</strong> / admin1234
        </Alert>
      </Paper>
    </Container>
  );
}
