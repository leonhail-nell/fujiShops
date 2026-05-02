import { useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Link as MuiLink,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useGetCart } from "@/hooks/cart/useGetCart";
import { useLogout } from "@/hooks/auth/useLogout";
import { useMe } from "@/hooks/auth/useMe";
import { useListWishlist } from "@/hooks/wishlist/useListWishlist";
import { useListCategories } from "@/hooks/catalog/useListCategories";
import { useUIStore } from "@/store/uiStore";

export function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const { data: cart } = useGetCart();
  const itemCount = cart?.itemCount ?? 0;
  const { data: wishlist } = useListWishlist();
  const wishlistCount = wishlist?.length ?? 0;
  const { data: user } = useMe();
  const isAuthenticated = !!user;
  const logout = useLogout();
  const openCart = useUIStore((s) => s.openCart);
  const openSearch = useUIStore((s) => s.openSearch);
  const { data: categories = [] } = useListCategories();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          backdropFilter: "saturate(180%) blur(8px)",
          backgroundColor: "rgba(250, 247, 241, 0.85)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, gap: 2 }}>
            {isMobile ? (
              <IconButton
                onClick={() => setDrawerOpen(true)}
                edge="start"
                aria-label="Open menu"
              >
                <MenuIcon />
              </IconButton>
            ) : null}

            <MuiLink
              component={RouterLink}
              to="/"
              underline="none"
              color="inherit"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: { xs: 22, md: 26 },
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "primary.main",
              }}
            >
              fujiShops
            </MuiLink>

            {!isMobile ? (
              <Stack direction="row" spacing={3} sx={{ ml: 4, flexGrow: 1 }}>
                <NavLink to="/products">Shop all</NavLink>
                {categories.map((c) => (
                  <NavLink key={c.id} to={`/category/${c.slug}`}>
                    {c.name}
                  </NavLink>
                ))}
              </Stack>
            ) : (
              <Box sx={{ flexGrow: 1 }} />
            )}

            <Stack direction="row" spacing={0.5} alignItems="center">
              <IconButton onClick={openSearch} aria-label="Open search">
                <SearchIcon />
              </IconButton>

              {isAuthenticated ? (
                <>
                  <IconButton
                    component={RouterLink}
                    to="/account/wishlist"
                    aria-label="Wishlist"
                    sx={{ display: { xs: "none", sm: "inline-flex" } }}
                  >
                    <Badge badgeContent={wishlistCount} color="primary">
                      <FavoriteBorderIcon />
                    </Badge>
                  </IconButton>
                  <IconButton
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    aria-label="Account menu"
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: "primary.main",
                        fontSize: 14,
                      }}
                    >
                      {user?.name?.[0]?.toUpperCase() ?? "U"}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => setAnchorEl(null)}
                  >
                    <MenuItem disabled sx={{ opacity: 0.85, pointerEvents: "none" }}>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {user?.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {user?.email}
                        </Typography>
                      </Box>
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        navigate("/account/profile");
                      }}
                    >
                      My profile
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        navigate("/account/orders");
                      }}
                    >
                      My orders
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        navigate("/account/wishlist");
                      }}
                    >
                      Wishlist
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        navigate("/admin");
                      }}
                    >
                      Admin dashboard
                    </MenuItem>
                    <MenuItem
                      onClick={async () => {
                        setAnchorEl(null);
                        await logout.mutateAsync().catch(() => undefined);
                        navigate("/");
                      }}
                    >
                      Sign out
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  component={RouterLink}
                  to="/login"
                  size="small"
                  startIcon={<PersonOutlineIcon />}
                  sx={{ color: "text.primary", display: { xs: "none", sm: "inline-flex" } }}
                >
                  Sign in
                </Button>
              )}

              <IconButton onClick={openCart} aria-label="Open cart">
                <Badge badgeContent={itemCount} color="primary">
                  <ShoppingBagOutlinedIcon />
                </Badge>
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280, p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 700,
                color: "primary.main",
              }}
            >
              fujiShops
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close menu">
              <CloseIcon />
            </IconButton>
          </Stack>
          <List>
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to="/products"
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary="Shop all" />
              </ListItemButton>
            </ListItem>
            {categories.map((c) => (
              <ListItem key={c.id} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={`/category/${c.slug}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={c.name} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding sx={{ mt: 2 }}>
              <ListItemButton
                component={RouterLink}
                to={isAuthenticated ? "/account/profile" : "/login"}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText
                  primary={isAuthenticated ? "My account" : "Sign in"}
                />
              </ListItemButton>
            </ListItem>
            {isAuthenticated ? (
              <ListItem disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to="/account/wishlist"
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={`Wishlist (${wishlistCount})`} />
                </ListItemButton>
              </ListItem>
            ) : null}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <MuiLink
      component={RouterLink}
      to={to}
      underline="none"
      sx={{
        color: "text.primary",
        fontWeight: 500,
        fontSize: 14,
        position: "relative",
        py: 1,
        "&:hover": { color: "primary.main" },
      }}
    >
      {children}
    </MuiLink>
  );
}
