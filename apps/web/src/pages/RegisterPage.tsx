import { toApiError } from "@/api/client";
import { useRegister } from "@/hooks/auth/useRegister";
import {
  Alert,
  Box,
  Button,
  Container,
  Link as MuiLink,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

export function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const register = useRegister();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    register.reset();
    try {
      await register.mutateAsync({
        name,
        email,
        password,
        password_confirmation: confirm,
      });
      navigate("/");
    } catch {
      // error rendered below
    }
  };

  const apiError = register.error ? toApiError(register.error) : null;

  return (
    <Container sx={{ py: { xs: 6, md: 10 }, width: 500 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Stack alignItems={"center"} justifyContent={"center"}>
          <Typography variant="h3" sx={{ fontSize: { xs: 26, md: 32 }, mb: 1 }}>
            Create your account
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Save your bag, track orders, and check out faster.
          </Typography>
        </Stack>

        <Box component="form" onSubmit={submit}>
          <Stack spacing={2}>
            {apiError && !apiError.errors ? (
              <Alert severity="error">{apiError.message}</Alert>
            ) : null}
            <TextField
              label="Full name"
              fullWidth
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={!!apiError?.errors?.name}
              helperText={apiError?.errors?.name?.[0]}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!apiError?.errors?.email}
              helperText={apiError?.errors?.email?.[0]}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!apiError?.errors?.password}
              helperText={
                apiError?.errors?.password?.[0] ??
                "At least 8 characters, with uppercase, lowercase, and a number."
              }
            />
            <TextField
              label="Confirm password"
              type="password"
              fullWidth
              required
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={register.isPending}
              fullWidth
            >
              {register.isPending ? "Creating account…" : "Create account"}
            </Button>
          </Stack>
        </Box>

        <Typography
          variant="body2"
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 3 }}
        >
          Already have an account?{" "}
          <MuiLink component={RouterLink} to="/login" underline="hover">
            Sign in
          </MuiLink>
        </Typography>
      </Paper>
    </Container>
  );
}
