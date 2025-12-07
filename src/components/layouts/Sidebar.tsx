import { NavLink } from "@/components/NavLink";
import { LayoutDashboard, Layers, AlertCircle, Search, BarChart3, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Queues", icon: Layers, path: "/queues" },
  { title: "Exceptions", icon: AlertCircle, path: "/exceptions" },
  { title: "Search", icon: Search, path: "/search" },
  { title: "Analytics", icon: BarChart3, path: "/analytics" },
  { title: "Audit", icon: FileText, path: "/audit" },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-sidebar-foreground rounded-lg transition-colors hover:bg-sidebar-accent"
            activeClassName="bg-sidebar-accent text-primary"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
