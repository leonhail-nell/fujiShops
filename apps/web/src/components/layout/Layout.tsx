import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { SearchDialog } from "@/features/search/SearchDialog";

export function Layout() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer />
      {/* Drawers / overlays — mounted once at the layout level so any page can open them */}
      <CartDrawer />
      <SearchDialog />
    </Box>
  );
}
