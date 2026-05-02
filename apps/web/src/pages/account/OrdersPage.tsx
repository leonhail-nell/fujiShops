import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useListOrders } from "@/hooks/orders/useListOrders";
import { formatCurrency, formatDate } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import type { Order } from "@/types";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

const statusColor: Record<Order["status"], "default" | "primary" | "success" | "warning" | "info"> = {
  pending: "warning",
  paid: "info",
  fulfilled: "info",
  shipped: "primary",
  delivered: "success",
  cancelled: "default",
};

const statusLabel: Record<Order["status"], string> = {
  pending: "Pending",
  paid: "Payment received",
  fulfilled: "Preparing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function OrdersPage() {
  const ordersQuery = useListOrders();
  const orders = ordersQuery.data ?? [];

  if (ordersQuery.isLoading) return <LoadingState />;
  if (ordersQuery.error) {
    return <ErrorState error={ordersQuery.error} onRetry={() => ordersQuery.refetch()} />;
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        Order history
      </Typography>

      {orders.length === 0 ? (
        <Paper
          variant="outlined"
          sx={{ p: 5, textAlign: "center", borderStyle: "dashed" }}
        >
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            You haven't placed any orders yet.
          </Typography>
          <Button component={RouterLink} to="/products" variant="contained">
            Start shopping
          </Button>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {orders.map((order) => (
            <Paper key={order.orderNumber} variant="outlined" sx={{ p: 3 }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ sm: "center" }}
                spacing={1}
                mb={2}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Order placed {formatDate(order.placedAt)}
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {order.orderNumber}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip
                    size="small"
                    color={statusColor[order.status]}
                    label={statusLabel[order.status]}
                  />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {formatCurrency(order.total)}
                  </Typography>
                </Stack>
              </Stack>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{ overflowX: "auto", pb: 1 }}
              >
                {order.items.map((it) => (
                  <Box
                    key={`${order.orderNumber}-${it.productId}`}
                    sx={{
                      width: 80,
                      flexShrink: 0,
                      textAlign: "center",
                    }}
                  >
                    <SVGImage
                      label={it.name}
                      color={it.imagePath as PlaceholderColor}
                      ratio="1 / 1"
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        mt: 0.5,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      Qty {it.quantity}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Stack
                direction="row"
                spacing={1.5}
                justifyContent="flex-end"
                mt={2}
              >
                <Button
                  size="small"
                  variant="outlined"
                  color="secondary"
                  component={RouterLink}
                  to={`/account/orders/${order.orderNumber}`}
                >
                  View details
                </Button>
                {order.status === "delivered" ? (
                  <Button size="small" variant="contained">
                    Buy again
                  </Button>
                ) : null}
                {order.status === "shipped" ? (
                  <Button size="small" variant="contained">
                    Track package
                  </Button>
                ) : null}
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
