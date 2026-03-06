import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Building, ShieldAlert, Euro } from "lucide-react";

export default function AdminPanel() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-display mb-8">Admin Control Panel</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-primary/10 p-4 rounded-xl text-primary">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <h3 className="text-2xl font-bold">12,450</h3>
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
              <h3 className="text-2xl font-bold">3,842</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-xl text-green-600">
              <Euro className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Platform Revenue</p>
              <h3 className="text-2xl font-bold">€45,200</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-orange-100 p-4 rounded-xl text-orange-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Verifications</p>
              <h3 className="text-2xl font-bold text-orange-600">45</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Property Verifications</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Property</TableHead>
                    <TableHead>Host</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Studio in Eixample</TableCell>
                    <TableCell>Maria G.</TableCell>
                    <TableCell>Barcelona, Spain</TableCell>
                    <TableCell><Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Pending</Badge></TableCell>
                    <TableCell><a href="#" className="text-primary text-sm font-medium hover:underline">Review</a></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Shared Flat Room</TableCell>
                    <TableCell>Klaus W.</TableCell>
                    <TableCell>Berlin, Germany</TableCell>
                    <TableCell><Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Pending</Badge></TableCell>
                    <TableCell><a href="#" className="text-primary text-sm font-medium hover:underline">Review</a></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Student Dorm B</TableCell>
                    <TableCell>Campus Housing</TableCell>
                    <TableCell>Amsterdam, NL</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-800 hover:bg-green-100">Verified</Badge></TableCell>
                    <TableCell><a href="#" className="text-muted-foreground text-sm hover:underline">View</a></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="font-medium text-sm">Payment Gateway</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Operational</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="font-medium text-sm">Email Service</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Operational</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="font-medium text-sm">Identity Verification</span>
                <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Degraded</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
