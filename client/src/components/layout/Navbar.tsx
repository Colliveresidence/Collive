import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, Home as HomeIcon, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const [location] = useLocation();
  const { user, isLoading, logout } = useAuth();

  const displayName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || "User"
    : "";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-primary">
          <HomeIcon className="h-6 w-6 text-secondary" />
          Collive
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/search" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/search' ? 'text-primary' : 'text-muted-foreground'}`}>
            Find Housing
          </Link>
          <span className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary cursor-pointer">
            How it works
          </span>
        </nav>

        <div className="flex items-center gap-4">
          {!isLoading && !user ? (
            <div className="hidden md:flex gap-2">
              <a href="/api/login" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold h-9 px-4 py-2 hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="button-nav-login">
                Log in
              </a>
              <a href="/api/login" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold h-9 px-4 py-2 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors" data-testid="button-nav-signup">
                Sign up
              </a>
            </div>
          ) : user ? (
            <div className="hidden md:flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 rounded-full border shadow-sm px-3" data-testid="button-user-menu">
                    {user.profileImageUrl ? (
                      <img src={user.profileImageUrl} alt="" className="h-7 w-7 rounded-full object-cover" />
                    ) : (
                      <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{initial}</span>
                      </div>
                    )}
                    <span className="text-sm font-medium max-w-[120px] truncate">{displayName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px]">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span data-testid="text-user-name">{displayName}</span>
                      {user.email && <span className="text-xs font-normal text-muted-foreground" data-testid="text-user-email">{user.email}</span>}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/student" className="w-full cursor-pointer">My Bookings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="w-full cursor-pointer">Admin Panel</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="w-full cursor-pointer text-red-600" data-testid="button-logout">
                      <LogOut className="h-4 w-4 mr-2" />
                      Log out
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : null}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuLabel>Menu</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/search" className="w-full cursor-pointer">Find Housing</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {!user ? (
                <DropdownMenuItem asChild>
                  <a href="/api/login" className="w-full cursor-pointer">Log in / Sign up</a>
                </DropdownMenuItem>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/student" className="w-full cursor-pointer">My Bookings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="w-full cursor-pointer text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Log out
                    </a>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
