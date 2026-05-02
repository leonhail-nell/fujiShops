import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useGetOrder } from "@/hooks/orders/useGetOrder";
import { formatCurrency, formatDate } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import type { Order } from "@/types";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

const TRACKING_STEPS: Order["status"][] = [
  "paid",
  "fulfilled",
  "shipped",
  "delivered",
];

export function OrderDetailPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const orderQuery = useGetOrder(orderNumber);
  const order = orderQuery.data;

  if (orderQuery.isLoading) return <LoadingState />;
  if (orderQuery.error) {
    return <ErrorState error={orderQuery.error} onRetry={() => orderQuery.refetch()} />;
  }

  if (!order) {
    return (
      <Stack spacing={2}>
        <Typography variant="h5">Order not found</Typography>
        <Button component={RouterLink} to="/account/orders" variant="outlined">
          Back to orders
        </Button>
      </Stack>
    );
  }

  const stepIndex = TRACKING_STEPS.indexOf(order.status);
  const activeStep = stepIndex === -1 ? 0 : stepIndex;

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={1}
      >
        <Box>
          <Typography variant="caption" color="text.secondary">
            Order placed {formatDate(order.placedAt)}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {order.orderNumber}
          </Typography>
        </Box>
        <Chip
          color={
            order.status === "delivered"
              ? "success"
              : order.status === "shipped"
                ? "primary"
                : "info"
          }
          label={order.status.toUpperCase()}
        />
      </Stack>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
          Tracking
        </Typography>
        <Stepper activeStep={activeStep} alternativeLabel>
          <Step><StepLabel>Payment received</StepLabel></Step>
          <Step><StepLabel>Preparing</StepLabel></Step>
          <Step><StepLabel>Shipped</StepLabel></Step>
          <Step><StepLabel>Delivered</StepLabel></Step>
        </Stepper>
      </Paper>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
          Items
        </Typography>
        <Stack spacing={2}>
          {order.items.map((it) => (
            <Stack
              key={`${order.orderNumber}-${it.productId}`}
              direction="row"
              spacing={2}
              alignItems="center"
            >
              <Box sx={{ width: 64, flexShrink: 0 }}>
                <SVGImage
                  label={it.name}
                  color={it.imagePath as PlaceholderColor}
                  ratio="1 / 1"
                />
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography
                  component={RouterLink}
                  to={`/products/${it.slug}`}
                  sx={{
                    fontWeight: 600,
                    color: "text.primary",
                    textDecoration: "none",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {it.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Qty {it.quantity} · {formatCurrency(it.priceSnapshot)} each
                </Typography>
              </Box>
              <Typography sx={{ fontWeight: 700 }}>
                {formatCurrency(it.priceSnapshot * it.quantity)}
              </Typography>
            </Stack>
          ))}
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Stack spacing={1}>
          <Row label="Subtotal" value={formatCurrency(order.subtotal)} />
          {order.discount > 0 ? (
            <Row label="Discount" value={`− ${formatCurrency(order.discount)}`} accent />
          ) : null}
          <Row
            label="Shipping"
            value={order.shippingFee === 0 ? "Free" : formatCurrency(order.shippingFee)}
          />
          <Row label="Tax" value={formatCurrency(order.tax)} />
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Total
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
            {formatCurrency(order.total)}
          </Typography>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Shipping address
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {order.shippingAddress.recipientName}
          <br />
          {order.shippingAddress.street}
          <br />
          {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
          {order.shippingAddress.postalCode}
          <br />
          {order.shippingAddress.country}
        </Typography>
      </Paper>
    </Stack>
  );
}

function Row({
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
