// src/components/layouts/Topbar.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/authService";
import { LogOut, User } from "lucide-react";

export const Topbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const username = authService.getUsername() || "User";

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
    setIsOpen(false);
  };

  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-6 shadow-sm">
      <h1 className="text-lg font-semibold text-foreground">
        InboundHQ – Clearbench Workbench
      </h1>

      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="relative h-9 w-9 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Avatar className="w-9 h-9 cursor-pointer">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                {getInitials(username)}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <div className="flex items-center justify-start gap-2 p-2">
            <div className="flex flex-col space-y-1 leading-none">
              <p className="font-medium text-sm">{username}</p>
              <p className="text-xs text-muted-foreground">Logged in</p>
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="text-red-600">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};