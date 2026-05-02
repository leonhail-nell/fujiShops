import { useEffect, useState } from "react";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useUIStore } from "@/store/uiStore";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { SVGImage } from "@/components/product/SVGImage";
import { formatCurrency } from "@/utils/format";
import type { PlaceholderColor } from "@/utils/placeholder";

const POPULAR_TERMS = ["linen", "cedar", "candle", "headphones", "tee"];

export function SearchDialog() {
  const open = useUIStore((s) => s.searchOpen);
  const close = useUIStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Reset query when re-opened so the field is fresh
  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const trimmed = query.trim();
  const { data: searchResults } = useListProducts(
    trimmed ? { q: trimmed, perPage: 6 } : { perPage: 0 },
  );
  const { data: categories = [] } = useListCategories();
  const matches = trimmed ? searchResults?.data ?? [] : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.length > 0) {
      close();
      navigate(`/products/${matches[0].slug}`);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: { mt: { xs: 0, sm: 6 }, borderRadius: 2, alignSelf: "flex-start" },
      }}
    >
      <Box component="form" onSubmit={submit} sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <TextField
            autoFocus
            fullWidth
            placeholder="Search for products, categories, or keywords…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
            size="medium"
          />
          <IconButton onClick={close} aria-label="Close search">
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>
      <DialogContent sx={{ pt: 0 }}>
        {!query.trim() ? (
          <Stack spacing={1.5} sx={{ py: 1 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              Popular searches
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {POPULAR_TERMS.map((t) => (
                <Box
                  key={t}
                  onClick={() => setQuery(t)}
                  sx={{
                    px: 1.5,
                    py: 0.5,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 999,
                    cursor: "pointer",
                    fontSize: 14,
                    "&:hover": { borderColor: "primary.main", color: "primary.main" },
                  }}
                >
                  {t}
                </Box>
              ))}
            </Stack>
          </Stack>
        ) : matches.length === 0 ? (
          <Typography color="text.secondary" sx={{ py: 4, textAlign: "center" }}>
            No results for "{query}". Try one of the popular searches above.
          </Typography>
        ) : (
          <Stack spacing={1.5}>
            {matches.map((product) => {
              const cat = categories.find((c) => c.id === product.categoryId);
              const primary =
                product.images.find((img) => img.isPrimary) ?? product.images[0];
              return (
                <Stack
                  key={product.id}
                  direction="row"
                  spacing={2}
                  component={RouterLink}
                  to={`/products/${product.slug}`}
                  onClick={close}
                  sx={{
                    p: 1,
                    borderRadius: 1.5,
                    textDecoration: "none",
                    color: "inherit",
                    "&:hover": { backgroundColor: "action.hover" },
                  }}
                >
                  <Box sx={{ width: 56, flexShrink: 0 }}>
                    <SVGImage
                      label={product.name}
                      color={(primary?.path as PlaceholderColor) ?? "crimson"}
                      ratio="1 / 1"
                    />
                  </Box>
                  <Stack flexGrow={1}>
                    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                      {product.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {cat?.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
                    {formatCurrency(product.price)}
                  </Typography>
                </Stack>
              );
            })}
            <Box
              component={RouterLink}
              to={`/products?q=${encodeURIComponent(query)}`}
              onClick={close}
              sx={{
                display: "block",
                textAlign: "center",
                py: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
                color: "primary.main",
                fontWeight: 600,
                textDecoration: "none",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              See all results for "{query}" →
            </Box>
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
}
