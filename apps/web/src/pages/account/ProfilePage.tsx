import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMe } from "@/hooks/auth/useMe";

export function ProfilePage() {
  const { data: user } = useMe();
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
  });
  const [saved, setSaved] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  return (
    <Stack spacing={3}>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Profile
        </Typography>
        <Box component="form" onSubmit={submit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Full name"
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                type="email"
                fullWidth
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone"
                fullWidth
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Grid>
          </Grid>
          <Stack direction="row" spacing={2} mt={3}>
            <Button type="submit" variant="contained">
              Save changes
            </Button>
            {saved ? (
              <Alert severity="success" sx={{ flexGrow: 1 }} variant="outlined">
                Profile updated.
              </Alert>
            ) : null}
          </Stack>
        </Box>
      </Paper>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Password
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField label="Current password" type="password" fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="New password" type="password" fullWidth />
          </Grid>
        </Grid>
        <Stack direction="row" mt={3}>
          <Button variant="outlined" color="secondary">
            Change password
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}
