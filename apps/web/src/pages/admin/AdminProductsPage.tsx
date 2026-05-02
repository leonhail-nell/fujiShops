import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function AdminProductsPage() {
  const [q, setQ] = useState("");
  const productsQuery = useListProducts({ q: q.trim() || undefined, perPage: 48 });
  const { data: categories = [] } = useListCategories();

  const filtered = productsQuery.data?.data ?? [];
  const total = productsQuery.data?.meta.pagination.total ?? filtered.length;

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Products
          </Typography>
          <Typography color="text.secondary">
            {total} active products
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />}>
          New product
        </Button>
      </Stack>

      <Paper variant="outlined">
        <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
          <TextField
            size="small"
            placeholder="Search products…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ width: { xs: "100%", sm: 320 } }}
          />
        </Box>
        {productsQuery.error ? (
          <Box sx={{ p: 3 }}>
            <ErrorState error={productsQuery.error} onRetry={() => productsQuery.refetch()} />
          </Box>
        ) : null}
        {productsQuery.isLoading ? <LoadingState /> : null}
        <Box sx={{ overflowX: "auto" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>SKU</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="right">Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((p) => {
                const cat = categories.find((c) => c.id === p.categoryId);
                return (
                  <TableRow key={p.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box sx={{ width: 40, flexShrink: 0 }}>
                          <SVGImage
                            label={p.name}
                            color={(p.images?.[0]?.path as PlaceholderColor) ?? "crimson"}
                            ratio="1 / 1"
                          />
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {p.name}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{cat?.name}</TableCell>
                    <TableCell sx={{ fontFamily: "monospace", fontSize: 12 }}>
                      {p.sku}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>
                      {formatCurrency(p.price)}
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        size="small"
                        color={p.stock < 10 ? "error" : p.stock < 20 ? "warning" : "default"}
                        variant={p.stock >= 20 ? "outlined" : "filled"}
                        label={p.stock}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        color={p.status === "active" ? "success" : "default"}
                        label={p.status}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" aria-label="Edit">
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>
      </Paper>
    </Stack>
  );
}
