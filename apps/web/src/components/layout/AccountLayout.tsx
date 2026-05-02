import {
  Box,
  Container,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LogoutIcon from "@mui/icons-material/Logout";
import { Outlet, useLocation, useNavigate, NavLink, Navigate } from "react-router-dom";
import { useLogout } from "@/hooks/auth/useLogout";
import { useMe } from "@/hooks/auth/useMe";
import { LoadingState } from "@/components/common/LoadingState";

const NAV = [
  { to: "/account/profile", label: "Profile", Icon: PersonOutlineIcon },
  { to: "/account/orders", label: "Orders", Icon: LocalMallOutlinedIcon },
  { to: "/account/addresses", label: "Addresses", Icon: HomeOutlinedIcon },
  { to: "/account/wishlist", label: "Wishlist", Icon: FavoriteBorderIcon },
];

export function AccountLayout() {
  const { data: user, isLoading } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  const location = useLocation();

  if (isLoading) {
    return <LoadingState fullPage label="Checking your session…" />;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <Container sx={{ py: { xs: 3, md: 5 } }}>
      <Stack spacing={1} mb={4}>
        <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 } }}>
          My account
        </Typography>
        <Typography color="text.secondary">
          Hi {user?.name} — manage your profile, orders, and saved items.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, md: 4 },
          gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
          alignItems: "flex-start",
        }}
      >
        <Paper variant="outlined" sx={{ p: 1 }}>
          <List disablePadding>
            {NAV.map(({ to, label, Icon }) => (
              <ListItem key={to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={to}
                  end
                  sx={{
                    borderRadius: 1.5,
                    "&.active": {
                      backgroundColor: "rgba(184,32,46,0.08)",
                      color: "primary.main",
                      "& .MuiListItemIcon-root": { color: "primary.main" },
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
            <ListItem disablePadding sx={{ mt: 1 }}>
              <ListItemButton
                onClick={async () => {
                  await logout.mutateAsync().catch(() => undefined);
                  navigate("/");
                }}
                sx={{ borderRadius: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Sign out"
                  primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Paper>

        <Box>
          <Outlet />
        </Box>
      </Box>
    </Container>
  );
}
