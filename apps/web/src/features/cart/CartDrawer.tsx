import {
  Box,
  Button,
  CircularProgress,
  Drawer,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useUIStore } from "@/store/uiStore";
import { useGetCart } from "@/hooks/cart/useGetCart";
import { useRemoveCartItem } from "@/hooks/cart/useRemoveCartItem";
import { useUpdateCartItem } from "@/hooks/cart/useUpdateCartItem";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";

export function CartDrawer() {
  const open = useUIStore((s) => s.cartDrawerOpen);
  const close = useUIStore((s) => s.closeCart);
  const navigate = useNavigate();

  const { data: cart, isLoading } = useGetCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;

  const goToCart = () => {
    close();
    navigate("/cart");
  };
  const goToCheckout = () => {
    close();
    navigate("/checkout");
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={close}
      PaperProps={{ sx: { width: { xs: "100%", sm: 420 } } }}
    >
      <Stack sx={{ height: "100%" }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Your bag ({items.length})
          </Typography>
          <IconButton onClick={close} aria-label="Close cart">
            <CloseIcon />
          </IconButton>
        </Stack>

        {isLoading ? (
          <Stack alignItems="center" justifyContent="center" sx={{ flexGrow: 1 }}>
            <CircularProgress />
          </Stack>
        ) : items.length === 0 ? (
          <Stack
            spacing={2}
            alignItems="center"
            justifyContent="center"
            sx={{ flexGrow: 1, px: 4, textAlign: "center" }}
          >
            <ShoppingBagOutlinedIcon
              sx={{ fontSize: 56, color: "text.secondary" }}
            />
            <Typography variant="subtitle1">Your bag is empty</Typography>
            <Typography variant="body2" color="text.secondary">
              Add a few things and they'll appear here.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/products" onClick={close}>
              Start shopping
            </Button>
          </Stack>
        ) : (
          <>
            <Box sx={{ flexGrow: 1, overflowY: "auto", px: 2.5, py: 2 }}>
              <Stack spacing={2}>
                {items.map((item) => (
                  <Stack
                    key={item.id ?? `${item.productId}-${item.variantId}`}
                    direction="row"
                    spacing={1.5}
                  >
                    <Box sx={{ width: 72, flexShrink: 0 }}>
                      <SVGImage
                        label={item.name}
                        color={(item.imagePath as PlaceholderColor) ?? "crimson"}
                        ratio="1 / 1"
                      />
                    </Box>
                    <Stack spacing={0.5} flexGrow={1}>
                      <Typography
                        component={RouterLink}
                        to={`/products/${item.slug}`}
                        onClick={close}
                        sx={{
                          fontWeight: 600,
                          fontSize: 14,
                          color: "text.primary",
                          textDecoration: "none",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        {item.name}
                      </Typography>
                      {item.variantLabel ? (
                        <Typography variant="caption" color="text.secondary">
                          {item.variantLabel}
                        </Typography>
                      ) : null}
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
                            <RemoveIcon fontSize="inherit" />
                          </IconButton>
                          <Typography
                            sx={{
                              minWidth: 24,
                              textAlign: "center",
                              fontWeight: 600,
                              fontSize: 13,
                            }}
                          >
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
                            <AddIcon fontSize="inherit" />
                          </IconButton>
                        </Stack>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {formatCurrency(item.priceSnapshot * item.quantity)}
                        </Typography>
                      </Stack>
                    </Stack>
                    <IconButton
                      size="small"
                      disabled={!item.id || removeItem.isPending}
                      onClick={() => item.id && removeItem.mutate(item.id)}
                      aria-label="Remove from cart"
                      sx={{ alignSelf: "flex-start" }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                ))}
              </Stack>
            </Box>

            <Box
              sx={{
                px: 2.5,
                py: 2,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="baseline"
              >
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {formatCurrency(subtotal)}
                </Typography>
              </Stack>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 1.5 }}
              >
                Shipping and taxes calculated at checkout
              </Typography>
              <Divider sx={{ mb: 1.5 }} />
              <Stack spacing={1}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={goToCheckout}
                >
                  Checkout — {formatCurrency(subtotal)}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  fullWidth
                  onClick={goToCart}
                >
                  View bag
                </Button>
              </Stack>
            </Box>
          </>
        )}
      </Stack>
    </Drawer>
  );
}
