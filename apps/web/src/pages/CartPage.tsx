import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useGetCart } from "@/hooks/cart/useGetCart";
import { useRemoveCartItem } from "@/hooks/cart/useRemoveCartItem";
import { useUpdateCartItem } from "@/hooks/cart/useUpdateCartItem";
import { usePreviewCheckout } from "@/hooks/checkout/usePreviewCheckout";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { LoadingState } from "@/components/common/LoadingState";

export function CartPage() {
  const { data: cart, isLoading } = useGetCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const previewMutation = usePreviewCheckout();
  const navigate = useNavigate();

  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  // Preview the totals server-side so coupon and shipping rules match what
  // checkout will actually compute.
  const tryApplyCoupon = async () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    try {
      const totals = await previewMutation.mutateAsync({
        shippingMethod: "standard",
        couponCode: code,
      });
      if (totals.discount > 0) {
        setAppliedCoupon(code);
        setAppliedDiscount(totals.discount);
        setCouponMsg(`${code} applied — ${formatCurrency(totals.discount)} off.`);
      } else {
        setAppliedCoupon(null);
        setAppliedDiscount(0);
        setCouponMsg("That code isn't recognized. Try FUJI10 or WELCOME15.");
      }
    } catch {
      setCouponMsg("Couldn't validate that code. Try again.");
    }
  };

  const shipping = subtotal === 0 ? 0 : subtotal >= 75 ? 0 : 8.5;
  const tax = (subtotal - appliedDiscount) * 0.08;
  const total = Math.max(0, subtotal - appliedDiscount + shipping + tax);

  if (isLoading) {
    return <LoadingState fullPage label="Loading your bag…" />;
  }

  if (items.length === 0) {
    return (
      <Container sx={{ py: 12, textAlign: "center" }}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 64, color: "text.secondary", mb: 2 }} />
        <Typography variant="h4" gutterBottom>
          Your bag is empty
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Looks like you haven't added anything yet. Let's fix that.
        </Typography>
        <Button component={RouterLink} to="/products" variant="contained" size="large">
          Start shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 44 }, mb: 4 }}>
        Your bag
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 4, md: 5 },
          gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" },
          alignItems: "flex-start",
        }}
      >
        <Stack spacing={2}>
          {items.map((item) => (
            <Paper
              key={item.id ?? `${item.productId}-${item.variantId}`}
              variant="outlined"
              sx={{ p: 2 }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
                <Box sx={{ width: { xs: "100%", sm: 120 }, flexShrink: 0 }}>
                  <SVGImage
                    label={item.name}
                    color={(item.imagePath as PlaceholderColor) ?? "crimson"}
                    ratio="1 / 1"
                  />
                </Box>
                <Stack flexGrow={1} spacing={1}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                  >
                    <Box>
                      <Typography
                        component={RouterLink}
                        to={`/products/${item.slug}`}
                        sx={{
                          fontWeight: 600,
                          color: "text.primary",
                          textDecoration: "none",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatCurrency(item.priceSnapshot)} each
                        {item.variantLabel ? ` · ${item.variantLabel}` : ""}
                      </Typography>
                    </Box>
                    <IconButton
                      onClick={() => item.id && removeItem.mutate(item.id)}
                      disabled={!item.id || removeItem.isPending}
                      aria-label="Remove from cart"
                      size="small"
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mt: "auto" }}
                  >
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
                        size="small"
                        disabled={!item.id || updateItem.isPending}
                        onClick={() =>
                          item.id &&
                          updateItem.mutate({
                            itemId: item.id,
                            quantity: item.quantity - 1,
                          })
                        }
                        aria-label="Decrease quantity"
                      >
                        <RemoveIcon fontSize="small" />
                      </IconButton>
                      <Typography sx={{ minWidth: 28, textAlign: "center", fontWeight: 600 }}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        disabled={!item.id || updateItem.isPending}
                        onClick={() =>
                          item.id &&
                          updateItem.mutate({
                            itemId: item.id,
                            quantity: item.quantity + 1,
                          })
                        }
                        aria-label="Increase quantity"
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {formatCurrency(item.priceSnapshot * item.quantity)}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>

        <Paper variant="outlined" sx={{ p: 3, position: { md: "sticky" }, top: { md: 96 } }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Order summary
          </Typography>

          <Stack spacing={1.25}>
            <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
            {appliedDiscount > 0 ? (
              <SummaryRow
                label="Discount"
                value={`− ${formatCurrency(appliedDiscount)}`}
                accent
              />
            ) : null}
            <SummaryRow
              label="Shipping"
              value={shipping === 0 ? "Free" : formatCurrency(shipping)}
            />
            <SummaryRow label="Tax (est.)" value={formatCurrency(tax)} />
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" justifyContent="space-between" alignItems="baseline">
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Total
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
              {formatCurrency(total)}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
            <TextField
              size="small"
              label="Promo code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              fullWidth
            />
            <Button variant="outlined" color="secondary" onClick={tryApplyCoupon}>
              Apply
            </Button>
          </Stack>
          {couponMsg ? (
            <Typography
              variant="caption"
              color={appliedDiscount > 0 ? "success.main" : "error.main"}
              sx={{ display: "block", mt: 1 }}
            >
              {couponMsg}
            </Typography>
          ) : (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
              Try FUJI10 or WELCOME15
            </Typography>
          )}

          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{ mt: 3 }}
            onClick={() =>
              navigate("/checkout", {
                state: { couponCode: appliedCoupon, discount: appliedDiscount },
              })
            }
          >
            Checkout — {formatCurrency(total)}
          </Button>
          <Button
            component={RouterLink}
            to="/products"
            color="secondary"
            fullWidth
            sx={{ mt: 1 }}
          >
            Continue shopping
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}

function SummaryRow({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <Stack direction="row" justifyContent="space-between">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: 600, color: accent ? "primary.main" : "text.primary" }}
      >
        {value}
      </Typography>
    </Stack>
  );
}
