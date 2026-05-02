import {
  Box,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useDashboardStats } from "@/hooks/admin/useDashboardStats";
import { useListOrders } from "@/hooks/orders/useListOrders";
import { useListProducts } from "@/hooks/catalog/useListProducts";
import { formatCurrency, formatDate } from "@/utils/format";
import { SVGImage } from "@/components/product/SVGImage";
import type { PlaceholderColor } from "@/utils/placeholder";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";

const REVENUE = [4280, 5120, 4890, 6420, 7180, 6940, 8210];
const REVENUE_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function DashboardPage() {
  const statsQuery = useDashboardStats();
  const ordersQuery = useListOrders();
  const topProductsQuery = useListProducts({ sort: "rating", perPage: 5 });

  if (statsQuery.isLoading) return <LoadingState fullPage label="Loading dashboard…" />;
  if (statsQuery.error) {
    return <ErrorState error={statsQuery.error} onRetry={() => statsQuery.refetch()} />;
  }

  const stats = statsQuery.data!;
  const recentOrders = (ordersQuery.data ?? []).slice(0, 4);
  const topSellers = topProductsQuery.data?.data ?? [];
  // Reuse the top-products page to find low-stock items, sorted ascending.
  const lowStockItems = [...topSellers]
    .filter((p) => p.stock < 20)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Dashboard
          </Typography>
          <Typography color="text.secondary">
            Overview of your shop's last 7 days.
          </Typography>
        </Box>
        <Chip label={`Updated ${formatDate(new Date())}`} size="small" />
      </Stack>

      {/* KPI grid */}
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
        }}
      >
        <KPI
          label="Revenue"
          value={formatCurrency(stats.revenue30d)}
          delta="+12.4%"
          deltaPositive
          Icon={PaymentsOutlinedIcon}
        />
        <KPI
          label="Orders"
          value={stats.orders30d.toString()}
          delta="+8.1%"
          deltaPositive
          Icon={LocalMallOutlinedIcon}
        />
        <KPI
          label="Customers"
          value={stats.customers.toLocaleString()}
          delta="+3.2%"
          deltaPositive
          Icon={GroupOutlinedIcon}
        />
        <KPI
          label="Low stock"
          value={`${stats.lowStock}`}
          delta="-2 vs last wk"
          Icon={Inventory2OutlinedIcon}
          warning
        />
      </Box>

      {/* Chart + recent orders */}
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
        }}
      >
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={2}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Revenue, last 7 days
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Mon – Sun
            </Typography>
          </Stack>
          <RevenueChart />
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Recent orders
          </Typography>
          <Stack spacing={2}>
            {recentOrders.map((o) => (
              <Stack
                key={o.orderNumber}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {o.orderNumber}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(o.placedAt)} ·{" "}
                    {o.items.length} {o.items.length === 1 ? "item" : "items"}
                  </Typography>
                </Box>
                <Stack alignItems="flex-end">
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {formatCurrency(o.total)}
                  </Typography>
                  <Chip
                    size="small"
                    label={o.status}
                    color={
                      o.status === "delivered"
                        ? "success"
                        : o.status === "shipped"
                          ? "primary"
                          : "info"
                    }
                    sx={{ height: 20, fontSize: 11 }}
                  />
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>

      {/* Top sellers + low stock */}
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        }}
      >
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Top sellers
          </Typography>
          <Stack spacing={2}>
            {topSellers.map((p, i) => (
              <Stack key={p.id} direction="row" spacing={2} alignItems="center">
                <Typography
                  sx={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    color: "text.secondary",
                    width: 24,
                  }}
                >
                  {i + 1}
                </Typography>
                <Box sx={{ width: 48, flexShrink: 0 }}>
                  <SVGImage
                    label={p.name}
                    color={(p.images?.[0]?.path as PlaceholderColor) ?? "crimson"}
                    ratio="1 / 1"
                  />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                    {p.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {p.reviewCount ?? 0} reviews · {(p.rating ?? 0).toFixed(1)} ★
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
                  {formatCurrency(p.price)}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Low stock
          </Typography>
          <Stack spacing={2}>
            {lowStockItems.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Nothing critically low. ({stats.lowStock} below threshold across the catalog.)
              </Typography>
            ) : (
              lowStockItems.map((p) => (
                <Stack key={p.id} direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 48, flexShrink: 0 }}>
                    <SVGImage
                      label={p.name}
                      color={(p.images?.[0]?.path as PlaceholderColor) ?? "crimson"}
                      ratio="1 / 1"
                    />
                  </Box>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                      {p.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      SKU {p.sku}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    color={p.stock < 10 ? "error" : "warning"}
                    label={`${p.stock} left`}
                  />
                </Stack>
              ))
            )}
          </Stack>
        </Paper>
      </Box>
    </Stack>
  );
}

function KPI({
  label,
  value,
  delta,
  deltaPositive,
  warning,
  Icon,
}: {
  label: string;
  value: string;
  delta: string;
  deltaPositive?: boolean;
  warning?: boolean;
  Icon: React.ComponentType<{ fontSize?: "small" | "medium" | "large" }>;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}
        >
          {label}
        </Typography>
        <Box
          sx={{
            backgroundColor: warning ? "rgba(194,130,11,0.12)" : "rgba(184,32,46,0.08)",
            color: warning ? "warning.main" : "primary.main",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 1.5,
          }}
        >
          <Icon fontSize="small" />
        </Box>
      </Stack>
      <Typography variant="h4" sx={{ fontWeight: 700, mt: 1.5 }}>
        {value}
      </Typography>
      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1 }}>
        {deltaPositive ? (
          <TrendingUpIcon fontSize="small" sx={{ color: "success.main" }} />
        ) : warning ? null : (
          <TrendingDownIcon fontSize="small" sx={{ color: "error.main" }} />
        )}
        <Typography
          variant="caption"
          sx={{
            color: deltaPositive
              ? "success.main"
              : warning
                ? "text.secondary"
                : "error.main",
            fontWeight: 600,
          }}
        >
          {delta}
        </Typography>
        {!warning ? (
          <Typography variant="caption" color="text.secondary">
            vs prior period
          </Typography>
        ) : null}
      </Stack>
    </Paper>
  );
}

function RevenueChart() {
  const max = Math.max(...REVENUE);
  const width = 600;
  const height = 220;
  const padding = { top: 20, right: 20, bottom: 30, left: 50 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const pts = REVENUE.map((v, i) => ({
    x: padding.left + (innerW * i) / (REVENUE.length - 1),
    y: padding.top + innerH - (v / max) * innerH,
    v,
  }));
  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath =
    `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${padding.top + innerH} ` +
    `L ${pts[0].x.toFixed(1)} ${padding.top + innerH} Z`;

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="rev-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B8202E" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#B8202E" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Y gridlines */}
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={padding.left}
            x2={width - padding.right}
            y1={padding.top + innerH * (1 - f)}
            y2={padding.top + innerH * (1 - f)}
            stroke="rgba(0,0,0,0.06)"
            strokeDasharray="3 3"
          />
        ))}
        <path d={areaPath} fill="url(#rev-grad)" />
        <path d={linePath} fill="none" stroke="#B8202E" strokeWidth={2.5} strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={4} fill="#B8202E" />
            <text
              x={p.x}
              y={padding.top + innerH + 18}
              fontSize={11}
              textAnchor="middle"
              fill="#5A5A5A"
            >
              {REVENUE_LABELS[i]}
            </text>
          </g>
        ))}
        {/* Y-axis labels */}
        {[0, 0.5, 1].map((f) => (
          <text
            key={f}
            x={padding.left - 8}
            y={padding.top + innerH * (1 - f) + 4}
            fontSize={11}
            textAnchor="end"
            fill="#5A5A5A"
          >
            ${Math.round((max * f) / 100) / 10}k
          </text>
        ))}
      </svg>
    </Box>
  );
}
