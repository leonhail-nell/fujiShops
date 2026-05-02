import {
  AppBar,
  Box,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link as RouterLink, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useLogout } from "@/hooks/auth/useLogout";

const NAV = [
  { to: "/admin", label: "Dashboard", Icon: DashboardOutlinedIcon, end: true },
  { to: "/admin/products", label: "Products", Icon: Inventory2OutlinedIcon },
  { to: "/admin/orders", label: "Orders", Icon: LocalMallOutlinedIcon },
  { to: "/admin/customers", label: "Customers", Icon: GroupOutlinedIcon },
  { to: "/admin/coupons", label: "Coupons", Icon: LocalOfferOutlinedIcon },
];

const SIDEBAR_WIDTH = 240;

export function AdminLayout() {
  const navigate = useNavigate();
  const logout = useLogout();

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F2EC" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          backgroundColor: "secondary.main",
          color: "secondary.contrastText",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          position: "sticky",
          top: 0,
          alignSelf: "stretch",
          height: "100vh",
        }}
      >
        <Box sx={{ px: 3, py: 3 }}>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 700,
              color: "primary.contrastText",
            }}
          >
            fujiShops
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.55)", letterSpacing: "0.18em" }}>
            ADMIN
          </Typography>
        </Box>
        <List sx={{ px: 1, flexGrow: 1 }}>
          {NAV.map(({ to, label, Icon, end }) => (
            <ListItem key={to} disablePadding>
              <ListItemButton
                component={NavLink}
                to={to}
                end={end}
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  borderRadius: 1.5,
                  mb: 0.5,
                  "& .MuiListItemIcon-root": { color: "rgba(255,255,255,0.75)" },
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.06)",
                    color: "white",
                    "& .MuiListItemIcon-root": { color: "white" },
                  },
                  "&.active": {
                    backgroundColor: "primary.main",
                    color: "primary.contrastText",
                    "& .MuiListItemIcon-root": { color: "primary.contrastText" },
                    "&:hover": { backgroundColor: "primary.dark" },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ p: 1.5 }}>
          <ListItemButton
            component={RouterLink}
            to="/"
            sx={{
              color: "rgba(255,255,255,0.7)",
              borderRadius: 1.5,
              "&:hover": { color: "white", backgroundColor: "rgba(255,255,255,0.06)" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
              <OpenInNewIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="View storefront"
              primaryTypographyProps={{ fontSize: 13, fontWeight: 500 }}
            />
          </ListItemButton>
          <ListItemButton
            onClick={async () => {
              await logout.mutateAsync().catch(() => undefined);
              navigate("/");
            }}
            sx={{
              color: "rgba(255,255,255,0.7)",
              borderRadius: 1.5,
              "&:hover": { color: "white", backgroundColor: "rgba(255,255,255,0.06)" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Sign out"
              primaryTypographyProps={{ fontSize: 13, fontWeight: 500 }}
            />
          </ListItemButton>
        </Box>
      </Box>

      {/* Main */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          sx={{
            backgroundColor: "background.paper",
            borderBottom: "1px solid",
            borderColor: "divider",
            color: "text.primary",
          }}
          elevation={0}
        >
          <Toolbar sx={{ display: { xs: "flex", md: "none" } }}>
            <Typography sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "primary.main" }}>
              fujiShops admin
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <IconButton component={RouterLink} to="/" aria-label="Storefront">
              <OpenInNewIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Container sx={{ py: { xs: 3, md: 5 }, maxWidth: "1200px !important" }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
