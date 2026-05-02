import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  IconButton,
  Rating,
  Snackbar,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { Link as RouterLink, useParams } from "react-router-dom";
import { WishlistButton } from "@/features/wishlist/WishlistButton";
import { useUIStore } from "@/store/uiStore";
import { useGetProduct } from "@/hooks/catalog/useGetProduct";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { SVGImage } from "@/components/product/SVGImage";
import { ProductGrid } from "@/components/product/ProductGrid";
import { formatCurrency } from "@/utils/format";
import type { PlaceholderColor } from "@/utils/placeholder";
import { useAddToCart } from "@/hooks/cart/useAddToCart";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const productQuery = useGetProduct(slug);
  const product = productQuery.data;

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState(0);
  const [toast, setToast] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes?.[1] ?? product?.sizes?.[0],
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colorOptions?.[0]?.label,
  );
  const addToCart = useAddToCart();
  const openCart = useUIStore((s) => s.openCart);
  const { data: categories = [] } = useListCategories();

  // Related products (same category, excluding self) — fetched from the API.
  const relatedQuery = useListProducts(
    product ? { categoryId: product.categoryId, perPage: 5 } : { perPage: 0 },
  );
  const related = useMemo(() => {
    if (!product || !relatedQuery.data) return [];
    return relatedQuery.data.data.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product, relatedQuery.data]);

  if (productQuery.isLoading) {
    return <LoadingState fullPage label="Loading product…" />;
  }

  if (productQuery.error) {
    return (
      <Container sx={{ py: 6 }}>
        <ErrorState error={productQuery.error} onRetry={() => productQuery.refetch()} />
      </Container>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Product not found
        </Typography>
        <Button component={RouterLink} to="/products" variant="outlined">
          Back to shop
        </Button>
      </Container>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const onSale =
    product.compareAtPrice !== undefined &&
    product.compareAtPrice > product.price;
  const inStock = product.stock > 0;

  const matchingVariant = product.variants?.find(
    (v) => v.size === selectedSize && v.color === selectedColor,
  );

  const handleAdd = async () => {
    try {
      await addToCart.mutateAsync({
        productId: product.id,
        variantId: matchingVariant?.id ?? null,
        quantity,
      });
      setToast(true);
      setTimeout(openCart, 600);
    } catch {
      // mutation error renders inline below
    }
  };

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mb: 2 }}
      >
        <RouterLink to="/" style={{ color: "inherit" }}>
          Home
        </RouterLink>
        {" / "}
        <RouterLink to="/products" style={{ color: "inherit" }}>
          Shop
        </RouterLink>
        {category ? (
          <>
            {" / "}
            <RouterLink
              to={`/category/${category.slug}`}
              style={{ color: "inherit" }}
            >
              {category.name}
            </RouterLink>
          </>
        ) : null}
        {" / "}
        <span>{product.name}</span>
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 4, md: 6 },
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
        }}
      >
        {/* Gallery */}
        <Box>
          <SVGImage
            label={product.name}
            color={(product.images[activeImage]?.path as PlaceholderColor) ?? "crimson"}
            ratio="1 / 1"
          />
          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            {product.images.map((img, i) => (
              <Box
                key={img.id}
                onClick={() => setActiveImage(i)}
                sx={{
                  width: 80,
                  cursor: "pointer",
                  border: "2px solid",
                  borderColor:
                    i === activeImage ? "primary.main" : "transparent",
                  borderRadius: 1.5,
                  overflow: "hidden",
                }}
              >
                <SVGImage
                  label={`${i + 1}`}
                  color={img.path as PlaceholderColor}
                  width={120}
                  height={120}
                  rounded={false}
                />
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Info */}
        <Box>
          <Stack spacing={2.5}>
            <Box>
              {product.badges?.length ? (
                <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                  {product.badges.map((b) => (
                    <Chip key={b} label={b} size="small" color="primary" />
                  ))}
                </Stack>
              ) : null}
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>
                {product.name}
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                <Rating value={product.rating} precision={0.1} size="small" readOnly />
                <Typography variant="body2" color="text.secondary">
                  {product.rating} ({product.reviewCount} reviews)
                </Typography>
              </Stack>
            </Box>

            <Stack direction="row" alignItems="baseline" spacing={2}>
              <Typography variant="h4" sx={{ color: "primary.main", fontWeight: 700 }}>
                {formatCurrency(product.price)}
              </Typography>
              {onSale ? (
                <>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ textDecoration: "line-through" }}
                  >
                    {formatCurrency(product.compareAtPrice!)}
                  </Typography>
                  <Chip
                    size="small"
                    color="primary"
                    label={`Save ${formatCurrency(product.compareAtPrice! - product.price)}`}
                  />
                </>
              ) : null}
            </Stack>

            <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {product.shortDescription}
            </Typography>

            {product.colorOptions && product.colorOptions.length > 0 ? (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Color: <Box component="span" sx={{ fontWeight: 500, color: "text.secondary" }}>{selectedColor}</Box>
                </Typography>
                <Stack direction="row" spacing={1.25}>
                  {product.colorOptions.map((co) => {
                    const isActive = co.label === selectedColor;
                    return (
                      <Box
                        key={co.label}
                        onClick={() => {
                          setSelectedColor(co.label);
                          // Sync image to color choice if the color matches an image path
                          const idx = product.images.findIndex(
                            (img) => img.path === co.color,
                          );
                          if (idx !== -1) setActiveImage(idx);
                        }}
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          cursor: "pointer",
                          border: "2px solid",
                          borderColor: isActive ? "primary.main" : "divider",
                          padding: "2px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        title={co.label}
                      >
                        <Box
                          sx={{
                            width: "100%",
                            height: "100%",
                            borderRadius: "50%",
                            backgroundColor: colorSwatch(co.color),
                          }}
                        />
                      </Box>
                    );
                  })}
                </Stack>
              </Box>
            ) : null}

            {product.sizes && product.sizes.length > 0 ? (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Size: <Box component="span" sx={{ fontWeight: 500, color: "text.secondary" }}>{selectedSize}</Box>
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {product.sizes.map((size) => {
                    const isActive = size === selectedSize;
                    return (
                      <Box
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        sx={{
                          minWidth: 44,
                          height: 40,
                          px: 1.5,
                          borderRadius: 1.5,
                          border: "1px solid",
                          borderColor: isActive ? "primary.main" : "divider",
                          backgroundColor: isActive ? "primary.main" : "transparent",
                          color: isActive ? "primary.contrastText" : "text.primary",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 600,
                          cursor: "pointer",
                          transition: "all 150ms",
                          "&:hover": isActive
                            ? {}
                            : { borderColor: "primary.main", color: "primary.main" },
                        }}
                      >
                        {size}
                      </Box>
                    );
                  })}
                </Stack>
              </Box>
            ) : null}

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Quantity
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 999,
                  }}
                >
                  <IconButton
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    size="small"
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 32, textAlign: "center", fontWeight: 600 }}>
                    {quantity}
                  </Typography>
                  <IconButton
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    aria-label="Increase quantity"
                    size="small"
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={inStock ? "success.main" : "error"}>
                  {inStock ? `${product.stock} in stock` : "Out of stock"}
                </Typography>
              </Stack>
            </Box>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
              <Button
                variant="contained"
                size="large"
                disabled={!inStock}
                onClick={handleAdd}
                startIcon={<ShoppingBagOutlinedIcon />}
                sx={{ flexGrow: 1, width: { xs: "100%", sm: "auto" } }}
              >
                Add to bag — {formatCurrency(product.price * quantity)}
              </Button>
              <Box
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 999,
                  p: 0.5,
                }}
              >
                <WishlistButton productId={product.id} size="medium" />
              </Box>
            </Stack>

            <Divider />

            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <LocalShippingOutlinedIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  Free shipping on orders over $75
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <AutorenewIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  30-day easy returns
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <VerifiedOutlinedIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  Authenticity guaranteed — SKU {product.sku}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ mt: { xs: 6, md: 10 } }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Description" />
          <Tab label="Shipping & returns" />
          <Tab label={`Reviews (${product.reviewCount})`} />
        </Tabs>
        <Divider />
        <Box sx={{ pt: 3, maxWidth: 720 }}>
          {tab === 0 ? (
            <Typography color="text.secondary" sx={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {product.description}
            </Typography>
          ) : null}
          {tab === 1 ? (
            <Stack spacing={2}>
              <Typography color="text.secondary">
                Orders ship within 1–2 business days. Standard delivery is 3–5 business
                days; express options are available at checkout. Free shipping on US
                orders over $75.
              </Typography>
              <Typography color="text.secondary">
                Returns are accepted within 30 days of delivery for unused items in
                original packaging. Sale items are final sale.
              </Typography>
            </Stack>
          ) : null}
          {tab === 2 ? (
            <Stack spacing={2}>
              <Alert severity="info" variant="outlined">
                Reviews are read-only in this preview. The Laravel build will allow
                verified buyers to leave reviews from their order history.
              </Alert>
            </Stack>
          ) : null}
        </Box>
      </Box>

      {/* Related */}
      {related.length > 0 ? (
        <Box sx={{ mt: { xs: 8, md: 12 } }}>
          <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 32 }, mb: 3 }}>
            You might also like
          </Typography>
          <ProductGrid products={related} />
        </Box>
      ) : null}

      <Snackbar
        open={toast}
        autoHideDuration={2400}
        onClose={() => setToast(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          icon={<CheckIcon />}
          onClose={() => setToast(false)}
          action={
            <Button
              color="inherit"
              size="small"
              component={RouterLink}
              to="/cart"
            >
              View cart
            </Button>
          }
        >
          Added {quantity} × {product.name} to your bag
        </Alert>
      </Snackbar>
    </Container>
  );
}

/** Map our placeholder palette names to CSS color values for the swatch dot. */
function colorSwatch(name: string): string {
  const map: Record<string, string> = {
    crimson: "#B8202E",
    indigo: "#3A4FB8",
    forest: "#2F7A48",
    amber: "#C2820B",
    charcoal: "#2C2F36",
    sakura: "#D45D7E",
    sand: "#9C8557",
    sky: "#3F8FB8",
  };
  return map[name] ?? "#999";
}
