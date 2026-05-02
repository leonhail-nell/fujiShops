import { Box, Button, Container, Divider, Paper, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Link as RouterLink, useParams } from "react-router-dom";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { useGetOrder } from "@/hooks/orders/useGetOrder";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function OrderSuccessPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const orderQuery = useGetOrder(orderNumber);

  if (orderQuery.isLoading) {
    return <LoadingState fullPage label="Loading your order…" />;
  }

  if (orderQuery.error || !orderQuery.data) {
    return (
      <Container sx={{ py: 6 }}>
        <ErrorState
          error={orderQuery.error}
          onRetry={() => orderQuery.refetch()}
        />
      </Container>
    );
  }

  const order = orderQuery.data;
  const ship = order.shippingAddress;

  return (
    <Container sx={{ py: { xs: 6, md: 10 }, maxWidth: 720 }}>
      <Stack spacing={2.5} alignItems="center" textAlign="center" mb={5}>
        <CheckCircleOutlineIcon sx={{ fontSize: 72, color: "success.main" }} />
        <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>
          Thank you for your order
        </Typography>
        <Typography color="text.secondary">
          Order <strong>{order.orderNumber}</strong> has been placed.
          {" "}
          A confirmation will be emailed shortly.
        </Typography>
      </Stack>

      <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 } }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Order details
        </Typography>
        <Stack spacing={2}>
          {order.items.map((item) => (
            <Stack
              key={item.id ?? `${item.productId}-${item.variantId}`}
              direction="row"
              spacing={2}
              alignItems="center"
            >
              <Box sx={{ width: 56, flexShrink: 0 }}>
                <SVGImage
                  label={item.name}
                  color={(item.imagePath as PlaceholderColor) ?? "crimson"}
                  ratio="1 / 1"
                />
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {item.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Qty {item.quantity}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formatCurrency(item.priceSnapshot * item.quantity)}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack spacing={1.25}>
          <Row label="Subtotal" value={formatCurrency(order.subtotal)} />
          {order.discount > 0 ? (
            <Row
              label="Discount"
              value={`− ${formatCurrency(order.discount)}`}
              accent
            />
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

        {ship ? (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              Shipping to
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {ship.recipientName}
              <br />
              {ship.street}
              <br />
              {ship.city}, {ship.province} {ship.postalCode}
              <br />
              {ship.country}
            </Typography>
          </>
        ) : null}
      </Paper>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4 }}>
        <Button component={RouterLink} to="/products" variant="contained">
          Keep shopping
        </Button>
        <Button component={RouterLink} to="/account/orders" variant="outlined" color="secondary">
          View my orders
        </Button>
      </Stack>
    </Container>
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
