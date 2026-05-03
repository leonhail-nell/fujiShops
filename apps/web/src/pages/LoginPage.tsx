import { toApiError } from "@/api/client";
import { useLogin } from "@/hooks/auth/useLogin";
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
import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };
  const next = location.state?.from ?? "/";

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <Container sx={{ py: { xs: 6, md: 10 }, width: 500 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Stack alignItems={"center"} justifyContent={"center"}>
          <Typography variant="h3" sx={{ fontSize: { xs: 26, md: 32 }, mb: 1 }}>
            Sign In
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Sign in to your fujiShops account.
          </Typography>
        </Stack>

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
              <MuiLink
                component="button"
                type="button"
                underline="hover"
                sx={{ fontSize: 13 }}
              >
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
      </Paper>
    </Container>
  );
}
