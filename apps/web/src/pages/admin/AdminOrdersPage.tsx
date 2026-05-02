import {
  Box,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useListOrders } from "@/hooks/orders/useListOrders";
import { formatCurrency, formatDate } from "@/utils/format";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

export function AdminOrdersPage() {
  const ordersQuery = useListOrders();
  const orders = ordersQuery.data ?? [];

  if (ordersQuery.isLoading) return <LoadingState />;
  if (ordersQuery.error) {
    return <ErrorState error={ordersQuery.error} onRetry={() => ordersQuery.refetch()} />;
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Orders
        </Typography>
        <Typography color="text.secondary">
          Manage and fulfill incoming orders.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ overflowX: "auto" }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Order</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Items</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow
                key={o.orderNumber}
                hover
                component={RouterLink}
                to={`/account/orders/${o.orderNumber}`}
                sx={{ textDecoration: "none", cursor: "pointer" }}
              >
                <TableCell sx={{ fontWeight: 600 }}>{o.orderNumber}</TableCell>
                <TableCell>{formatDate(o.placedAt)}</TableCell>
                <TableCell>{o.shippingAddress.recipientName}</TableCell>
                <TableCell>{o.items.length}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  {formatCurrency(o.total)}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    color={
                      o.status === "delivered"
                        ? "success"
                        : o.status === "shipped"
                          ? "primary"
                          : "info"
                    }
                    label={o.status}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  );
}
