"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  LogOut,
  HeartHandshake
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  {
    title: "Tableau de bord",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Projets",
    href: "/admin/projects",
    icon: FileText,
  },
  {
    title: "Dons",
    href: "/admin/donations",
    icon: HeartHandshake,
  },
  {
    title: "Utilisateurs",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Paramètres",
    href: "/admin/settings",
    icon: Settings,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full border-r bg-card w-64">
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-primary">ONG</span>Admin
        </Link>
      </div>
      
      <div className="flex-1 py-4 flex flex-col gap-1 px-3">
        {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
                <Link
                key={item.href}
                href={item.href}
                className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                    isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
                >
                <item.icon className="w-4 h-4" />
                {item.title}
                </Link>
            );
        })}
      </div>

      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10">
          <LogOut className="w-4 h-4" />
          Déconnexion
        </Button>
      </div>
    </div>
  );
}
