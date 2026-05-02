import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { Product } from "@/types";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { WishlistButton } from "@/features/wishlist/WishlistButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primary =
    product.images.find((i) => i.isPrimary) ?? product.images[0];
  const onSale =
    product.compareAtPrice !== undefined &&
    product.compareAtPrice > product.price;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
          borderColor: "rgba(184,32,46,0.18)",
        },
      }}
    >
      <CardActionArea
        component={RouterLink}
        to={`/products/${product.slug}`}
        sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <Box sx={{ position: "relative" }}>
          <SVGImage
            label={product.name}
            color={(primary?.path as PlaceholderColor) ?? "crimson"}
            ratio="1 / 1"
            rounded={false}
          />
          {product.badges?.length ? (
            <Stack
              direction="row"
              spacing={1}
              sx={{ position: "absolute", top: 12, left: 12 }}
            >
              {product.badges.map((badge) => (
                <Chip
                  key={badge}
                  label={badge}
                  size="small"
                  color={badge === "Bestseller" ? "primary" : "default"}
                  sx={{
                    fontWeight: 600,
                    backgroundColor:
                      badge === "Bestseller"
                        ? undefined
                        : "rgba(255,255,255,0.92)",
                  }}
                />
              ))}
            </Stack>
          ) : null}
          {onSale ? (
            <Chip
              label="Sale"
              size="small"
              color="primary"
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                fontWeight: 700,
              }}
            />
          ) : null}
          <Box sx={{ position: "absolute", bottom: 10, right: 10 }}>
            <WishlistButton productId={product.id} onImage />
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, lineHeight: 1.3 }}
          >
            {product.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.shortDescription}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: "auto" }}>
            <Rating value={product.rating} precision={0.1} size="small" readOnly />
            <Typography variant="caption" color="text.secondary">
              ({product.reviewCount})
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="baseline">
            <Typography
              variant="h6"
              component="span"
              sx={{ color: "primary.main", fontWeight: 700 }}
            >
              {formatCurrency(product.price)}
            </Typography>
            {onSale ? (
              <Typography
                variant="body2"
                component="span"
                color="text.secondary"
                sx={{ textDecoration: "line-through" }}
              >
                {formatCurrency(product.compareAtPrice!)}
              </Typography>
            ) : null}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
