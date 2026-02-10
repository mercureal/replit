import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, Wallet, Bell, Menu, LogOut, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Mock auth state

  return (
    <nav className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background font-bold font-display text-xl">
              N
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden md:block">
              NEXUS <span className="text-primary">MARKET</span>
            </span>
          </a>
        </Link>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search accounts (e.g. Fortnite, Instagram, Netflix)..." 
            className="pl-9 bg-secondary/5 border-border/50 focus-visible:ring-primary/50"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 md:gap-4">
          <Link href="/marketplace">
            <Button variant="ghost" className="hidden lg:flex">Browse</Button>
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/seller/create">
                <Button size="sm" className="hidden md:flex bg-gradient-to-r from-primary to-secondary hover:opacity-90 border-0 text-white font-bold">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Sell Account
                </Button>
              </Link>

              <div className="flex items-center gap-1">
                <Link href="/wallet">
                  <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary shrink-0">
                    <Wallet className="h-5 w-5" />
                  </Button>
                </Link>
                
                <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary shrink-0">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full overflow-hidden border border-border/50 shrink-0">
                      <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                        alt="User" 
                        className="h-7 w-7 md:h-8 md:w-8"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 glass-card border-border/50">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span>CyberNinja</span>
                        <span className="text-xs text-muted-foreground font-normal">Level 5 Seller</span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")}>
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/wallet")}>
                      <span className="flex justify-between w-full items-center">
                        Wallet
                        <span className="text-xs text-primary font-mono">$1,240.50</span>
                      </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLocation("/profile")}>
                      Profile & Reviews
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/register">
                <Button>Sign up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
