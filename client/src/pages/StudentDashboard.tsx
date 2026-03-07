import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { api } from "@/lib/api";
import {
  Home, MessageSquare, CreditCard, Settings, User,
  Calendar, MapPin, Clock, Loader2, BookOpen, Search,
  CheckCircle2, AlertCircle, XCircle
} from "lucide-react";

type TabType = "bookings" | "messages" | "payment" | "profile";

export default function StudentDashboard() {
  const [, navigate] = useLocation();
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>("bookings");

  useEffect(() => {
    if (!authLoading && !user) {
      window.location.href = "/api/login";
    }
  }, [authLoading, user]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const displayName = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || "User";
  const initial = displayName.charAt(0).toUpperCase();

  const sidebarItems: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: "bookings", label: "My Bookings", icon: <Home className="h-5 w-5" /> },
    { key: "messages", label: "Messages", icon: <MessageSquare className="h-5 w-5" /> },
    { key: "payment", label: "Payment", icon: <CreditCard className="h-5 w-5" /> },
    { key: "profile", label: "Settings", icon: <Settings className="h-5 w-5" /> },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-card border rounded-2xl p-6 mb-6 text-center">
            {user.profileImageUrl ? (
              <img src={user.profileImageUrl} alt="" className="w-20 h-20 rounded-full object-cover mx-auto mb-4" />
            ) : (
              <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {initial}
              </div>
            )}
            <h2 className="font-bold text-lg font-display" data-testid="text-dashboard-name">{displayName}</h2>
            {user.email && <p className="text-muted-foreground text-sm" data-testid="text-dashboard-email">{user.email}</p>}
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4"
              onClick={() => setActiveTab("profile")}
              data-testid="button-edit-profile"
            >
              Edit Profile
            </Button>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full text-left ${
                  activeTab === item.key
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted"
                }`}
                data-testid={`button-tab-${item.key}`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          {activeTab === "bookings" && <BookingsTab />}
          {activeTab === "messages" && <MessagesTab />}
          {activeTab === "payment" && <PaymentTab />}
          {activeTab === "profile" && <ProfileTab />}
        </div>
      </div>
    </div>
  );
}

function BookingsTab() {
  const { data: bookings, isLoading } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: api.getMyBookings,
  });

  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-6" data-testid="text-bookings-title">My Bookings</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : bookings && bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-bold text-lg mb-2">No bookings yet</h3>
            <p className="text-muted-foreground text-center mb-6 max-w-sm">
              Explore student accommodations and send your first booking request.
            </p>
            <Link href="/search">
              <Button className="gap-2" data-testid="button-browse-housing">
                <Search className="h-4 w-4" /> Browse Housing
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function BookingCard({ booking }: { booking: any }) {
  const { data: property } = useQuery({
    queryKey: ["property", booking.propertyId],
    queryFn: () => api.getProperty(booking.propertyId),
    enabled: !!booking.propertyId,
  });

  const statusConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
    pending: { icon: <Clock className="h-4 w-4" />, color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
    confirmed: { icon: <CheckCircle2 className="h-4 w-4" />, color: "text-green-700", bg: "bg-green-50 border-green-200" },
    cancelled: { icon: <XCircle className="h-4 w-4" />, color: "text-red-700", bg: "bg-red-50 border-red-200" },
  };
  const status = statusConfig[booking.status || "pending"] || statusConfig.pending;

  return (
    <Card className="overflow-hidden hover:shadow-md transition-all" data-testid={`card-booking-${booking.id}`}>
      <div className="flex flex-col sm:flex-row">
        {property?.imageUrl && (
          <div className="w-full sm:w-48 aspect-video sm:aspect-auto flex-shrink-0">
            <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <div>
              <Badge variant="outline" className={`${status.bg} ${status.color} mb-2`}>
                <span className="flex items-center gap-1">{status.icon} {booking.status || "pending"}</span>
              </Badge>
              <h3 className="font-bold text-lg font-display">
                {property?.title || "Loading..."}
              </h3>
              {property && (
                <p className="text-muted-foreground text-sm flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {property.city}, {property.country}
                </p>
              )}
            </div>
            {property && (
              <div className="text-right">
                <span className="font-bold text-xl text-primary">€{property.pricePerWeek}</span>
                <p className="text-xs text-muted-foreground">/ week</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 my-4 p-4 bg-muted/50 rounded-xl">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Check-in</p>
              <p className="font-semibold flex items-center gap-1">
                <Calendar className="h-3 w-3" /> {new Date(booking.checkIn).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Check-out</p>
              <p className="font-semibold flex items-center gap-1">
                <Calendar className="h-3 w-3" /> {new Date(booking.checkOut).toLocaleDateString()}
              </p>
            </div>
          </div>

          {booking.message && (
            <p className="text-sm text-muted-foreground italic mb-3">"{booking.message}"</p>
          )}

          <div className="mt-auto flex gap-3">
            {property && (
              <Link href={`/property/${property.id}`}>
                <Button variant="outline" size="sm">View Property</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

function MessagesTab() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-6" data-testid="text-messages-title">Messages</h1>
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="font-bold text-lg mb-2">No messages yet</h3>
          <p className="text-muted-foreground text-center max-w-sm">
            When you send a booking request, your conversation with the host will appear here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function PaymentTab() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-6" data-testid="text-payment-title">Payment</h1>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" /> Payment Methods
            </CardTitle>
            <CardDescription>Manage your payment methods for booking accommodations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed rounded-xl p-8 text-center">
              <CreditCard className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-bold mb-1">No payment methods</h3>
              <p className="text-muted-foreground text-sm mb-4">Add a payment method to complete your bookings.</p>
              <Button variant="outline">Add Payment Method</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Your recent transactions and payment activity.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center py-6">
              <AlertCircle className="h-8 w-8 text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">No payment history to display.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ProfileTab() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
    }
  }, [user]);

  const updateMutation = useMutation({
    mutationFn: () => api.updateProfile({ firstName: firstName || undefined, lastName: lastName || undefined }),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["/api/auth/user"], updatedUser);
      toast({ title: "Profile updated", description: "Your changes have been saved." });
    },
    onError: () => {
      toast({ title: "Update failed", description: "Could not save your profile. Please try again.", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate();
  };

  if (!user) return null;

  const displayName = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email || "User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-6" data-testid="text-profile-title">Edit Profile</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" /> Profile Information
          </CardTitle>
          <CardDescription>Update your personal details below.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-8 p-4 bg-muted/50 rounded-xl">
            {user.profileImageUrl ? (
              <img src={user.profileImageUrl} alt="" className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xl font-bold">
                {initial}
              </div>
            )}
            <div>
              <p className="font-bold text-lg">{displayName}</p>
              {user.email && <p className="text-sm text-muted-foreground">{user.email}</p>}
              <p className="text-xs text-muted-foreground mt-1">
                Profile image is managed through your Replit account
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Your first name"
                  data-testid="input-first-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Your last name"
                  data-testid="input-last-name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={user.email || ""}
                disabled
                className="bg-muted"
                data-testid="input-email-disabled"
              />
              <p className="text-xs text-muted-foreground">Email is managed through your Replit account and cannot be changed here.</p>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                disabled={updateMutation.isPending}
                data-testid="button-save-profile"
              >
                {updateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
