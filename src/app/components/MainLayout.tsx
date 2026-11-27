import { Outlet, useNavigate, useLocation } from "react-router";
import { useState } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  History, 
  Users, 
  Package, 
  Upload, 
  Download, 
  BarChart3, 
  UserCog, 
  Settings,
  Building2,
  LogOut,
  User,
  Menu,
  X
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { id: "document-creation", label: "Create Document", icon: FileText, path: "/document-creation" },
  { id: "document-history", label: "Document History", icon: History, path: "/document-history" },
  { id: "customer-management", label: "Customer Management", icon: Users, path: "/customer-management" },
  { id: "product-management", label: "Product Management", icon: Package, path: "/product-management" },
  { id: "import", label: "Import", icon: Upload, path: "/import" },
  { id: "export", label: "Export", icon: Download, path: "/export" },
  { id: "report", label: "Reports", icon: BarChart3, path: "/report" },
  { id: "user-management", label: "User Management", icon: UserCog, path: "/user-management" },
  { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate("/login");
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setSidebarOpen(false); // Close mobile sidebar after navigation
  };

  // Mobile bottom nav items (5 most important)
  const mobileNavItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { id: "document-creation", label: "Create", icon: FileText, path: "/document-creation" },
    { id: "document-history", label: "History", icon: History, path: "/document-history" },
    { id: "customer-management", label: "Customers", icon: Users, path: "/customer-management" },
    { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar - Fixed */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Building2 className="size-8 text-blue-600 mr-3" />
          <div>
            <div className="font-semibold text-sm">Aishah Trading</div>
            <div className="text-xs text-gray-500">Office Automation</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center px-6 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon className="size-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 mb-2">Logged in</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Avatar className="size-8 mr-2">
                <AvatarFallback className="bg-blue-100 text-blue-600">AD</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-medium">Admin User</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6">
          {/* Left: Menu button (mobile/tablet) + Title */}
          <div className="flex items-center gap-3">
            {/* Mobile/Tablet Hamburger Menu */}
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="size-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                  <Building2 className="size-8 text-blue-600 mr-3" />
                  <div>
                    <div className="font-semibold text-sm">Aishah Trading</div>
                    <div className="text-xs text-gray-500">Office Automation</div>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item.path)}
                        className={`w-full flex items-center px-6 py-3 text-sm transition-colors ${
                          isActive
                            ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Icon className="size-5 mr-3" />
                        {item.label}
                      </button>
                    );
                  })}
                </nav>

                {/* User info */}
                <div className="p-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">Logged in</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Avatar className="size-8 mr-2">
                        <AvatarFallback className="bg-blue-100 text-blue-600">AD</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">Admin User</div>
                        <div className="text-xs text-gray-500">Admin</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <h1 className="text-lg md:text-xl font-semibold text-gray-800 truncate">
              {menuItems.find(item => item.path === location.pathname)?.label || "Dashboard"}
            </h1>
          </div>

          {/* Right: Date + User Avatar */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden md:block text-sm text-gray-600">
              {new Date().toLocaleDateString("en-US", { 
                year: "numeric", 
                month: "long", 
                day: "numeric",
                weekday: "short"
              })}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <Avatar className="size-9">
                    <AvatarFallback className="bg-blue-100 text-blue-600">AD</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>Admin User</span>
                    <span className="text-xs font-normal text-gray-500">admin@aishah-trading.jp</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 size-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 size-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="mr-2 size-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 md:p-6 pb-20 md:pb-6">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
          <div className="flex items-center justify-around h-16">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex flex-col items-center justify-center gap-1 min-h-[44px] flex-1 ${
                    isActive ? "text-blue-600" : "text-gray-600"
                  }`}
                >
                  <Icon className="size-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}