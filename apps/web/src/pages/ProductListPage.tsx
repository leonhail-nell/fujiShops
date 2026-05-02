import { useEffect, useState } from "react";
import {
  Box,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Stack,
  Typography,
  Chip,
} from "@mui/material";
import { useParams, useSearchParams } from "react-router-dom";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { ProductGrid } from "@/components/product/ProductGrid";
import { formatCurrency } from "@/utils/format";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const MAX_PRICE = 320;

export function ProductListPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get("q") ?? "").trim();

  const { data: categories = [] } = useListCategories();
  const activeCategory = slug ? categories.find((c) => c.slug === slug) : undefined;

  const [sort, setSort] = useState<SortKey>("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const [categoryFilter, setCategoryFilter] = useState<number | "all">("all");

  // Sync category chip when navigating into /category/:slug.
  useEffect(() => {
    setCategoryFilter(activeCategory?.id ?? "all");
  }, [activeCategory?.id]);

  // The backend handles search, category, price-range filtering, and sorting,
  // so the frontend just translates UI state into query params.
  const productsQuery = useListProducts({
    q: searchQuery || undefined,
    categoryId: categoryFilter === "all" ? undefined : categoryFilter,
    minPrice: priceRange[0],
    maxPrice: priceRange[1] === MAX_PRICE ? undefined : priceRange[1],
    sort,
    perPage: 24,
  });

  const products = productsQuery.data?.data ?? [];
  const total = productsQuery.data?.meta.pagination.total ?? products.length;

  const heading = searchQuery
    ? `Results for "${searchQuery}"`
    : activeCategory
      ? activeCategory.name
      : "All products";
  const subheading = searchQuery
    ? `${total} ${total === 1 ? "match" : "matches"} found.`
    : activeCategory?.description ?? "Every product in the shop.";

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <Stack spacing={1} mb={4}>
        <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 44 } }}>
          {heading}
        </Typography>
        <Typography color="text.secondary">{subheading}</Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 3, md: 5 },
          gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
        }}
      >
        <Box>
          <Stack spacing={4}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                Category
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                <Chip
                  label="All"
                  onClick={() => setCategoryFilter("all")}
                  color={categoryFilter === "all" ? "primary" : "default"}
                  variant={categoryFilter === "all" ? "filled" : "outlined"}
                />
                {categories.map((c) => (
                  <Chip
                    key={c.id}
                    label={c.name}
                    onClick={() => setCategoryFilter(c.id)}
                    color={categoryFilter === c.id ? "primary" : "default"}
                    variant={categoryFilter === c.id ? "filled" : "outlined"}
                  />
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                Price range
              </Typography>
              <Slider
                value={priceRange}
                onChange={(_, v) => setPriceRange(v as [number, number])}
                valueLabelDisplay="auto"
                min={0}
                max={MAX_PRICE}
                step={5}
                color="primary"
              />
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" color="text.secondary">
                  {formatCurrency(priceRange[0])}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatCurrency(priceRange[1])}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Typography color="text.secondary" variant="body2">
              {productsQuery.isFetching && !productsQuery.isLoading
                ? "Updating…"
                : `${total} ${total === 1 ? "product" : "products"}`}
            </Typography>
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel id="sort-label">Sort by</InputLabel>
              <Select
                labelId="sort-label"
                label="Sort by"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
              >
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="price-asc">Price: low to high</MenuItem>
                <MenuItem value="price-desc">Price: high to low</MenuItem>
                <MenuItem value="rating">Top rated</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          {productsQuery.isLoading ? (
            <LoadingState />
          ) : productsQuery.error ? (
            <ErrorState error={productsQuery.error} onRetry={() => productsQuery.refetch()} />
          ) : (
            <ProductGrid products={products} />
          )}
        </Box>
      </Box>
    </Container>
  );
}
