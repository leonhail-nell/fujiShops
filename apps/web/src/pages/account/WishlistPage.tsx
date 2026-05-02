import { Box, Button, Container, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Link as RouterLink } from "react-router-dom";
import { useListWishlist } from "@/hooks/wishlist/useListWishlist";
import { ProductGrid } from "@/components/product/ProductGrid";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function WishlistPage() {
  const wishlistQuery = useListWishlist();
  const items = wishlistQuery.data ?? [];

  if (wishlistQuery.isLoading) return <LoadingState />;
  if (wishlistQuery.error) {
    return <ErrorState error={wishlistQuery.error} onRetry={() => wishlistQuery.refetch()} />;
  }

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-end"
        mb={4}
      >
        <Box>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>
            Saved items
          </Typography>
          <Typography color="text.secondary">
            {items.length} {items.length === 1 ? "item" : "items"} on your
            wishlist.
          </Typography>
        </Box>
      </Stack>

      {items.length === 0 ? (
        <Box
          sx={{
            py: 10,
            textAlign: "center",
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <FavoriteBorderIcon sx={{ fontSize: 56, color: "text.secondary", mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Nothing saved yet
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Tap the heart on any product to save it for later.
          </Typography>
          <Button component={RouterLink} to="/products" variant="contained">
            Browse products
          </Button>
        </Box>
      ) : (
        <ProductGrid products={items} />
      )}
    </Container>
  );
}
