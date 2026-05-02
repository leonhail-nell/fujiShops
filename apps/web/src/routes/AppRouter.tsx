import {
  createBrowserRouter,
  createHashRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { AccountLayout } from "@/components/layout/AccountLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { AdminRoute } from "@/routes/AdminRoute";
import { HomePage } from "@/pages/HomePage";
import { ProductListPage } from "@/pages/ProductListPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { CartPage } from "@/pages/CartPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { OrderSuccessPage } from "@/pages/OrderSuccessPage";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/account/ProfilePage";
import { OrdersPage } from "@/pages/account/OrdersPage";
import { OrderDetailPage } from "@/pages/account/OrderDetailPage";
import { AddressesPage } from "@/pages/account/AddressesPage";
import { WishlistPage } from "@/pages/account/WishlistPage";
import { DashboardPage } from "@/pages/admin/DashboardPage";
import { AdminProductsPage } from "@/pages/admin/AdminProductsPage";
import { AdminOrdersPage } from "@/pages/admin/AdminOrdersPage";
import { AdminPlaceholderPage } from "@/pages/admin/AdminPlaceholderPage";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductListPage /> },
      { path: "category/:slug", element: <ProductListPage /> },
      { path: "products/:slug", element: <ProductDetailPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "order/:orderNumber", element: <OrderSuccessPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        path: "account",
        element: <AccountLayout />,
        children: [
          { index: true, element: <Navigate to="/account/profile" replace /> },
          { path: "profile", element: <ProfilePage /> },
          { path: "orders", element: <OrdersPage /> },
          { path: "orders/:orderNumber", element: <OrderDetailPage /> },
          { path: "addresses", element: <AddressesPage /> },
          { path: "wishlist", element: <WishlistPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "products", element: <AdminProductsPage /> },
      { path: "orders", element: <AdminOrdersPage /> },
      {
        path: "customers",
        element: (
          <AdminPlaceholderPage
            title="Customers"
            description="Manage customer accounts and roles."
          />
        ),
      },
      {
        path: "coupons",
        element: (
          <AdminPlaceholderPage
            title="Coupons"
            description="Create and manage promo codes."
          />
        ),
      },
    ],
  },
];

// Use hash routing when the build is opened directly from the file system
// (file://) — otherwise React Router's browser history can't resolve nested
// paths and the user sees a blank page on refresh. Vite dev / served builds
// fall back to the standard browser router.
const isFileProtocol =
  typeof window !== "undefined" && window.location.protocol === "file:";

const router = isFileProtocol
  ? createHashRouter(routes)
  : createBrowserRouter(routes);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
