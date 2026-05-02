import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link as RouterLink } from "react-router-dom";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

const categoryAccent: Record<string, PlaceholderColor> = {
  apparel: "indigo",
  home: "amber",
  electronics: "charcoal",
  beauty: "sakura",
};

export function HomePage() {
  const categoriesQuery = useListCategories();
  // Featured: top 4 by rating; new arrivals: latest 8.
  const featuredQuery = useListProducts({ sort: "rating", perPage: 4 });
  const newArrivalsQuery = useListProducts({ sort: "newest", perPage: 8 });

  const categories = categoriesQuery.data ?? [];
  const featured = featuredQuery.data?.data ?? [];
  const newArrivals = newArrivalsQuery.data?.data ?? [];

  const error = categoriesQuery.error ?? featuredQuery.error ?? newArrivalsQuery.error;
  if (error) {
    return (
      <Container sx={{ py: 6 }}>
        <ErrorState error={error} onRetry={() => {
          categoriesQuery.refetch();
          featuredQuery.refetch();
          newArrivalsQuery.refetch();
        }} />
      </Container>
    );
  }

  if (categoriesQuery.isLoading || featuredQuery.isLoading || newArrivalsQuery.isLoading) {
    return <LoadingState fullPage label="Curating the storefront…" />;
  }

  return (
    <Box>
      {/* Hero */}
      <Box sx={{ backgroundColor: "background.default", py: { xs: 6, md: 10 } }}>
        <Container>
          <Box
            sx={{
              display: "grid",
              gap: { xs: 4, md: 6 },
              gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
              alignItems: "center",
            }}
          >
            <Stack spacing={3}>
              <Typography
                variant="overline"
                sx={{ color: "primary.main", letterSpacing: "0.18em", fontWeight: 600 }}
              >
                Spring Collection 2026
              </Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: 40, md: 64 }, lineHeight: 1.05 }}>
                Curated goods, <br />
                simply shopped.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
                A short list of beautifully made things from small studios and family workshops.
                Free shipping over $75, easy returns within 30 days.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  component={RouterLink}
                  to="/products"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  Shop the collection
                </Button>
                <Button
                  component={RouterLink}
                  to="/category/home"
                  variant="outlined"
                  size="large"
                  color="secondary"
                >
                  New for the home
                </Button>
              </Stack>
            </Stack>

            <Box sx={{ position: "relative", minHeight: 320 }}>
              <Box
                sx={{
                  position: "absolute",
                  width: { xs: "60%", md: "70%" },
                  top: 0,
                  right: 0,
                }}
              >
                <SVGImage
                  label="Selvedge Wide Trouser"
                  color="indigo"
                  ratio="3 / 4"
                />
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  width: { xs: "55%", md: "55%" },
                  bottom: 0,
                  left: 0,
                  zIndex: 1,
                }}
              >
                <SVGImage
                  label="Cedar Bath Stool"
                  color="amber"
                  ratio="4 / 5"
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Categories */}
      <Container sx={{ pt: { xs: 6, md: 10 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={3}>
          <Typography variant="h3" sx={{ fontSize: { xs: 28, md: 36 } }}>
            Shop by category
          </Typography>
          <Button
            component={RouterLink}
            to="/products"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: "text.primary" }}
          >
            All products
          </Button>
        </Stack>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          }}
        >
          {categories.map((c) => (
            <RouterLink
              key={c.id}
              to={`/category/${c.slug}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 2,
                  overflow: "hidden",
                  cursor: "pointer",
                  "&:hover img": { transform: "scale(1.04)" },
                }}
              >
                <Box sx={{ "& img": { transition: "transform 400ms ease" } }}>
                  <SVGImage
                    label={c.name}
                    color={categoryAccent[c.slug] ?? "crimson"}
                    ratio="4 / 5"
                    rounded={false}
                  />
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.45) 100%)",
                  }}
                />
                <Box sx={{ position: "absolute", left: 16, bottom: 16, color: "#fff" }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {c.name}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.85 }}>
                    Shop now →
                  </Typography>
                </Box>
              </Box>
            </RouterLink>
          ))}
        </Box>
      </Container>

      {/* Featured */}
      <Container sx={{ pt: { xs: 6, md: 10 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={3}>
          <Typography variant="h3" sx={{ fontSize: { xs: 28, md: 36 } }}>
            Bestsellers
          </Typography>
        </Stack>
        <ProductGrid products={featured} />
      </Container>

      {/* New arrivals */}
      <Container sx={{ pt: { xs: 6, md: 10 }, pb: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={3}>
          <Typography variant="h3" sx={{ fontSize: { xs: 28, md: 36 } }}>
            New arrivals
          </Typography>
          <Button
            component={RouterLink}
            to="/products"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: "text.primary" }}
          >
            See all
          </Button>
        </Stack>
        <ProductGrid products={newArrivals} />
      </Container>
    </Box>
  );
}
