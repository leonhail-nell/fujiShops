import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  Grid,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  FormControlLabel,
  Step,
  StepLabel,
  Stepper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLocation, useNavigate } from "react-router-dom";
import { useGetCart } from "@/hooks/cart/useGetCart";
import { useMe } from "@/hooks/auth/useMe";
import { usePlaceOrder } from "@/hooks/checkout/usePlaceOrder";
import { formatCurrency } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { toApiError } from "@/api/client";

const steps = ["Shipping", "Delivery", "Payment", "Review"];

export function CheckoutPage() {
  const { data: cart } = useGetCart();
  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;
  const { data: user } = useMe();
  const placeOrderMutation = usePlaceOrder();
  const navigate = useNavigate();
  const location = useLocation() as {
    state?: { discount?: number; couponCode?: string | null };
  };
  const discount = location.state?.discount ?? 0;
  const couponCode = location.state?.couponCode ?? null;

  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    email: user?.email ?? "",
    name: user?.name ?? "",
    phone: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    country: "US",
  });
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState({
    method: "card" as "card" | "paypal",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const shippingFee =
    items.length === 0
      ? 0
      : delivery === "express"
        ? 18
        : subtotal >= 75
          ? 0
          : 8.5;
  const tax = (subtotal - discount) * 0.08;
  const total = Math.max(0, subtotal - discount + shippingFee + tax);

  const placeOrder = async () => {
    try {
      const order = await placeOrderMutation.mutateAsync({
        shippingAddress: {
          recipientName: shipping.name,
          phone: shipping.phone,
          street: shipping.street,
          city: shipping.city,
          province: shipping.province,
          postalCode: shipping.postalCode,
          country: shipping.country,
        },
        paymentMethod: payment.method,
        // Real Stripe Elements would surface a token here. For now we send
        // a placeholder so the request validates against PlaceOrderRequest.
        paymentToken: payment.method === "card" ? "tok_demo" : undefined,
        shippingMethod: delivery,
        couponCode: couponCode ?? undefined,
      });
      navigate(`/order/${order.orderNumber}`, {
        state: { orderNumber: order.orderNumber },
      });
    } catch {
      // mutation error rendered inline below
    }
  };

  if (items.length === 0) {
    return (
      <Container sx={{ py: 12, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Nothing to check out
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Your bag is empty. Add a few things first.
        </Typography>
        <Button variant="contained" onClick={() => navigate("/products")}>
          Shop products
        </Button>
      </Container>
    );
  }

  const canContinue = (() => {
    if (step === 0) {
      return (
        shipping.email &&
        shipping.name &&
        shipping.street &&
        shipping.city &&
        shipping.province &&
        shipping.postalCode
      );
    }
    if (step === 2 && payment.method === "card") {
      return (
        payment.cardName &&
        payment.cardNumber.replace(/\s/g, "").length >= 13 &&
        payment.cardExpiry.length >= 4 &&
        payment.cardCvc.length >= 3
      );
    }
    return true;
  })();

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, mb: 3 }}>
        Checkout
      </Typography>

      <Stepper activeStep={step} alternativeLabel sx={{ mb: 5 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 4, md: 5 },
          gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" },
          alignItems: "flex-start",
        }}
      >
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 } }}>
          {step === 0 ? (
            <Stack spacing={2.5}>
              <Typography variant="h5">Shipping address</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Email"
                    fullWidth
                    type="email"
                    value={shipping.email}
                    onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone"
                    fullWidth
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Recipient name"
                    fullWidth
                    value={shipping.name}
                    onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Street address"
                    fullWidth
                    value={shipping.street}
                    onChange={(e) => setShipping({ ...shipping, street: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="City"
                    fullWidth
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    label="State / Province"
                    fullWidth
                    value={shipping.province}
                    onChange={(e) => setShipping({ ...shipping, province: e.target.value })}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    label="Postal code"
                    fullWidth
                    value={shipping.postalCode}
                    onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    select
                    label="Country"
                    fullWidth
                    value={shipping.country}
                    onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                  >
                    <MenuItem value="US">United States</MenuItem>
                    <MenuItem value="CA">Canada</MenuItem>
                    <MenuItem value="PH">Philippines</MenuItem>
                    <MenuItem value="JP">Japan</MenuItem>
                    <MenuItem value="GB">United Kingdom</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            </Stack>
          ) : null}

          {step === 1 ? (
            <Stack spacing={2.5}>
              <Typography variant="h5">Delivery method</Typography>
              <RadioGroup
                value={delivery}
                onChange={(e) => setDelivery(e.target.value as "standard" | "express")}
              >
                <DeliveryOption
                  value="standard"
                  title="Standard"
                  detail="3–5 business days"
                  price={subtotal >= 75 ? "Free" : formatCurrency(8.5)}
                />
                <DeliveryOption
                  value="express"
                  title="Express"
                  detail="1–2 business days"
                  price={formatCurrency(18)}
                />
              </RadioGroup>
            </Stack>
          ) : null}

          {step === 2 ? (
            <Stack spacing={2.5}>
              <Typography variant="h5">Payment</Typography>
              <RadioGroup
                value={payment.method}
                onChange={(e) =>
                  setPayment({ ...payment, method: e.target.value as "card" | "paypal" })
                }
              >
                <FormControlLabel
                  value="card"
                  control={<Radio />}
                  label="Credit / debit card"
                />
                <FormControlLabel value="paypal" control={<Radio />} label="PayPal" />
              </RadioGroup>

              {payment.method === "card" ? (
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Name on card"
                      fullWidth
                      value={payment.cardName}
                      onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Card number"
                      fullWidth
                      placeholder="4242 4242 4242 4242"
                      value={payment.cardNumber}
                      onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="MM / YY"
                      fullWidth
                      value={payment.cardExpiry}
                      onChange={(e) => setPayment({ ...payment, cardExpiry: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="CVC"
                      fullWidth
                      value={payment.cardCvc}
                      onChange={(e) => setPayment({ ...payment, cardCvc: e.target.value })}
                    />
                  </Grid>
                </Grid>
              ) : (
                <Alert severity="info" variant="outlined">
                  In the production build this would redirect to PayPal. For this
                  preview, just click "Continue".
                </Alert>
              )}

              <Alert severity="info" variant="outlined" icon={<LockOutlinedIcon />}>
                Demo only — no real payment is processed. Wire up Stripe Elements in
                phase 5 of the plan.
              </Alert>
            </Stack>
          ) : null}

          {step === 3 ? (
            <Stack spacing={3}>
              <Typography variant="h5">Review your order</Typography>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Shipping to
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {shipping.name} — {shipping.email}
                  <br />
                  {shipping.street}
                  <br />
                  {shipping.city}, {shipping.province} {shipping.postalCode}, {shipping.country}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Delivery
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {delivery === "express"
                    ? "Express (1–2 business days)"
                    : "Standard (3–5 business days)"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Payment
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {payment.method === "card"
                    ? `Card ending in ${payment.cardNumber.replace(/\s/g, "").slice(-4) || "••••"}`
                    : "PayPal"}
                </Typography>
              </Box>
            </Stack>
          ) : null}

          {placeOrderMutation.error ? (
            <Alert severity="error" sx={{ mt: 3 }}>
              {toApiError(placeOrderMutation.error).message}
            </Alert>
          ) : null}

          <Stack
            direction="row"
            justifyContent="space-between"
            sx={{ mt: 4 }}
          >
            <Button
              color="secondary"
              onClick={() => (step === 0 ? navigate("/cart") : setStep(step - 1))}
            >
              {step === 0 ? "Back to bag" : "Back"}
            </Button>
            {step < steps.length - 1 ? (
              <Button
                variant="contained"
                disabled={!canContinue}
                onClick={() => setStep(step + 1)}
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="contained"
                size="large"
                onClick={placeOrder}
                disabled={placeOrderMutation.isPending}
              >
                {placeOrderMutation.isPending
                  ? "Placing order…"
                  : `Place order — ${formatCurrency(total)}`}
              </Button>
            )}
          </Stack>
        </Paper>

        {/* Order summary */}
        <Paper variant="outlined" sx={{ p: 3, position: { md: "sticky" }, top: { md: 96 } }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Order summary
          </Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            {items.map((item) => (
              <Stack
                key={`${item.productId}-${item.variantId}`}
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Box sx={{ width: 56, flexShrink: 0 }}>
                  <SVGImage
                    label={item.name}
                    color={item.imagePath as PlaceholderColor}
                    ratio="1 / 1"
                  />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Qty {item.quantity} × {formatCurrency(item.priceSnapshot)}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {formatCurrency(item.priceSnapshot * item.quantity)}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Stack spacing={1}>
            <Row label="Subtotal" value={formatCurrency(subtotal)} />
            {discount > 0 ? (
              <Row label="Discount" value={`− ${formatCurrency(discount)}`} accent />
            ) : null}
            <Row
              label="Shipping"
              value={shippingFee === 0 ? "Free" : formatCurrency(shippingFee)}
            />
            <Row label="Tax (est.)" value={formatCurrency(tax)} />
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
        </Paper>
      </Box>
    </Container>
  );
}

function DeliveryOption({
  value,
  title,
  detail,
  price,
}: {
  value: string;
  title: string;
  detail: string;
  price: string;
}) {
  return (
    <FormControlLabel
      value={value}
      control={<Radio />}
      label={
        <Stack direction="row" justifyContent="space-between" sx={{ width: "100%" }}>
          <Box>
            <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
            <Typography variant="caption" color="text.secondary">
              {detail}
            </Typography>
          </Box>
          <Typography sx={{ fontWeight: 600, ml: 4 }}>{price}</Typography>
        </Stack>
      }
      sx={{
        m: 0,
        py: 1.5,
        px: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        mb: 1.5,
        width: "100%",
        ".MuiFormControlLabel-label": { width: "100%" },
      }}
    />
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
