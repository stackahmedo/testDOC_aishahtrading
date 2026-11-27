import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import DocumentCreationPage from "./pages/DocumentCreationPage";
import DocumentHistoryPage from "./pages/DocumentHistoryPage";
import CustomerManagementPage from "./pages/CustomerManagementPage";
import ProductManagementPage from "./pages/ProductManagementPage";
import ImportPage from "./pages/ImportPage";
import ExportPage from "./pages/ExportPage";
import ReportPage from "./pages/ReportPage";
import UserManagementPage from "./pages/UserManagementPage";
import SettingsPage from "./pages/SettingsPage";
import MainLayout from "./components/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "document-creation", Component: DocumentCreationPage },
      { path: "document-history", Component: DocumentHistoryPage },
      { path: "customer-management", Component: CustomerManagementPage },
      { path: "product-management", Component: ProductManagementPage },
      { path: "import", Component: ImportPage },
      { path: "export", Component: ExportPage },
      { path: "report", Component: ReportPage },
      { path: "user-management", Component: UserManagementPage },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);
