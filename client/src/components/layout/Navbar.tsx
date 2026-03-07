import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { User, Menu, Home as HomeIcon, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export function Navbar() {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    await logout();
    toast({ title: "Logged out", description: "See you next time!" });
    navigate("/");
  };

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
          <Link href="/dashboard/owner" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/dashboard/owner' ? 'text-primary' : 'text-muted-foreground'}`}>
            List a Property
          </Link>
          <span className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary cursor-pointer">
            How it works
          </span>
        </nav>

        <div className="flex items-center gap-4">
          {!user ? (
            <div className="hidden md:flex gap-2">
              <Link href="/login" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold h-9 px-4 py-2 hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="button-nav-login">
                Log in
              </Link>
              <Link href="/signup" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold h-9 px-4 py-2 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors" data-testid="button-nav-signup">
                Sign up
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 rounded-full border shadow-sm px-3" data-testid="button-user-menu">
                    <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <span className="text-sm font-medium max-w-[120px] truncate">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px]">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span data-testid="text-user-name">{user.name}</span>
                      <span className="text-xs font-normal text-muted-foreground" data-testid="text-user-email">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === "student" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/student" className="w-full cursor-pointer" data-testid="link-student-dashboard">My Bookings</Link>
                    </DropdownMenuItem>
                  )}
                  {user.role === "owner" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/owner" className="w-full cursor-pointer" data-testid="link-owner-dashboard">My Properties</Link>
                    </DropdownMenuItem>
                  )}
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="w-full cursor-pointer">Admin Panel</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600" data-testid="button-logout">
                    <LogOut className="h-4 w-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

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
              <DropdownMenuItem asChild>
                <Link href="/dashboard/owner" className="w-full cursor-pointer">List a Property</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {!user ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/login" className="w-full cursor-pointer">Log in</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/signup" className="w-full cursor-pointer">Sign up</Link>
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  {user.role === "student" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/student" className="w-full cursor-pointer">My Bookings</Link>
                    </DropdownMenuItem>
                  )}
                  {user.role === "owner" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/owner" className="w-full cursor-pointer">My Properties</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Log out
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
