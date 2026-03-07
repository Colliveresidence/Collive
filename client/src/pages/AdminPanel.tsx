import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Building, ShieldAlert, Euro } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminPanel() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
    queryFn: api.getStats,
  });

  const { data: properties = [], isLoading: propsLoading } = useQuery({
    queryKey: ["/api/properties"],
    queryFn: () => api.getProperties(),
  });

  const { data: bookings = [] } = useQuery({
    queryKey: ["/api/bookings"],
    queryFn: api.getBookings,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-display mb-8" data-testid="text-admin-title">Admin Control Panel</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-primary/10 p-4 rounded-xl text-primary">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <h3 className="text-2xl font-bold" data-testid="text-stat-users">
                {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.users || 0}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-xl text-blue-600">
              <Building className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Listings</p>
              <h3 className="text-2xl font-bold" data-testid="text-stat-properties">
                {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.properties || 0}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-xl text-green-600">
              <Euro className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Bookings</p>
              <h3 className="text-2xl font-bold" data-testid="text-stat-bookings">
                {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.bookings || 0}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-orange-100 p-4 rounded-xl text-orange-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Bookings</p>
              <h3 className="text-2xl font-bold text-orange-600" data-testid="text-stat-pending">
                {bookings.filter(b => b.status === "pending").length}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>All Properties ({properties.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {propsLoading ? (
                <div className="space-y-3">
                  {[1,2,3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Property</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Price/wk</TableHead>
                      <TableHead>Rating</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {properties.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium max-w-[200px] truncate">{p.title}</TableCell>
                        <TableCell>{p.city}, {p.country}</TableCell>
                        <TableCell><Badge variant="outline">{p.roomType}</Badge></TableCell>
                        <TableCell className="font-bold">€{p.pricePerWeek}</TableCell>
                        <TableCell>{p.rating?.toFixed(1) || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {bookings.length === 0 ? (
                <p className="text-muted-foreground text-sm">No bookings yet.</p>
              ) : (
                bookings.slice(0, 5).map(b => (
                  <div key={b.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{b.checkIn} to {b.checkOut}</p>
                      <p className="text-xs text-muted-foreground">Property: {b.propertyId?.slice(0, 8)}...</p>
                    </div>
                    <Badge variant="outline" className={
                      b.status === "confirmed" ? "bg-green-50 text-green-700 border-green-200" :
                      b.status === "cancelled" ? "bg-red-50 text-red-700 border-red-200" :
                      "bg-orange-50 text-orange-700 border-orange-200"
                    }>
                      {b.status}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="font-medium text-sm">Database</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Operational</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="font-medium text-sm">API Server</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Operational</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
