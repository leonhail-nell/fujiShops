import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import type { Address } from "@/types";
import { useListAddresses } from "@/hooks/addresses/useListAddresses";
import { useAddAddress } from "@/hooks/addresses/useAddAddress";
import { useUpdateAddress } from "@/hooks/addresses/useUpdateAddress";
import { useDeleteAddress } from "@/hooks/addresses/useDeleteAddress";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function AddressesPage() {
  const addressesQuery = useListAddresses();
  const createMutation = useAddAddress();
  const updateMutation = useUpdateAddress();
  const deleteMutation = useDeleteAddress();

  const addresses = addressesQuery.data ?? [];

  const [editing, setEditing] = useState<Address | null>(null);
  const [open, setOpen] = useState(false);

  const blank: Address = {
    label: "",
    recipientName: "",
    phone: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    country: "US",
  };

  if (addressesQuery.isLoading) return <LoadingState />;
  if (addressesQuery.error) {
    return <ErrorState error={addressesQuery.error} onRetry={() => addressesQuery.refetch()} />;
  }

  const startNew = () => {
    setEditing({ ...blank });
    setOpen(true);
  };
  const startEdit = (a: Address) => {
    setEditing({ ...a });
    setOpen(true);
  };
  const closeDialog = () => {
    setOpen(false);
    setEditing(null);
  };

  const save = async () => {
    if (!editing) return;
    try {
      if (editing.id) {
        await updateMutation.mutateAsync({ ...editing, id: editing.id });
      } else {
        await createMutation.mutateAsync(editing);
      }
      closeDialog();
    } catch {
      // mutation errors render via TanStack Query — could surface inline later
    }
  };

  const remove = (id?: number) => {
    if (!id) return;
    deleteMutation.mutate(id);
  };

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Saved addresses
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={startNew}>
          Add address
        </Button>
      </Stack>

      {addresses.length === 0 ? (
        <Paper
          variant="outlined"
          sx={{ p: 5, textAlign: "center", borderStyle: "dashed" }}
        >
          <Typography color="text.secondary">
            You haven't saved any addresses yet.
          </Typography>
        </Paper>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          {addresses.map((a) => (
            <Paper key={a.id} variant="outlined" sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" mb={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  {a.label ? <Chip label={a.label} size="small" /> : null}
                  {a.id === 1 ? (
                    <Chip
                      label="Default"
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ) : null}
                </Stack>
                <Stack direction="row" spacing={0.5}>
                  <IconButton size="small" onClick={() => startEdit(a)} aria-label="Edit">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => remove(a.id)} aria-label="Delete">
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Stack>
              <Typography sx={{ fontWeight: 600 }}>{a.recipientName}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {a.street}
                <br />
                {a.city}, {a.province} {a.postalCode}, {a.country}
                <br />
                {a.phone}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}

      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle>{editing?.id ? "Edit address" : "Add a new address"}</DialogTitle>
        <DialogContent>
          {editing ? (
            <Grid container spacing={2} sx={{ pt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Label"
                  fullWidth
                  placeholder="Home, Office, etc."
                  value={editing.label ?? ""}
                  onChange={(e) =>
                    setEditing({ ...editing, label: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone"
                  fullWidth
                  value={editing.phone}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Recipient name"
                  fullWidth
                  value={editing.recipientName}
                  onChange={(e) =>
                    setEditing({ ...editing, recipientName: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Street address"
                  fullWidth
                  value={editing.street}
                  onChange={(e) =>
                    setEditing({ ...editing, street: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="City"
                  fullWidth
                  value={editing.city}
                  onChange={(e) =>
                    setEditing({ ...editing, city: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="State"
                  fullWidth
                  value={editing.province}
                  onChange={(e) =>
                    setEditing({ ...editing, province: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Postal"
                  fullWidth
                  value={editing.postalCode}
                  onChange={(e) =>
                    setEditing({ ...editing, postalCode: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Country"
                  fullWidth
                  value={editing.country}
                  onChange={(e) =>
                    setEditing({ ...editing, country: e.target.value })
                  }
                />
              </Grid>
            </Grid>
          ) : null}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeDialog} color="secondary">
            Cancel
          </Button>
          <Button variant="contained" onClick={save}>
            Save address
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
