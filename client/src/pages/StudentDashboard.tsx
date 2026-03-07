import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home, MessageSquare, FileText, Settings, CreditCard, Clock, CheckCircle2 } from "lucide-react";
import prop1 from "../assets/property-1_1.jpg";

export default function StudentDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-card border rounded-2xl p-6 mb-6 text-center">
            <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              JD
            </div>
            <h2 className="font-bold text-lg font-display">John Doe</h2>
            <p className="text-muted-foreground text-sm">University of Barcelona</p>
            <Button variant="outline" size="sm" className="w-full mt-4">Edit Profile</Button>
          </div>

          <nav className="space-y-1">
            <Link href="/dashboard/student">
              <a className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium">
                <Home className="h-5 w-5" /> My Bookings
              </a>
            </Link>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-xl font-medium transition-colors">
              <MessageSquare className="h-5 w-5" /> Messages
              <Badge className="ml-auto bg-primary">2</Badge>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-xl font-medium transition-colors">
              <FileText className="h-5 w-5" /> Documents
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-xl font-medium transition-colors">
              <CreditCard className="h-5 w-5" /> Payments
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-xl font-medium transition-colors">
              <Settings className="h-5 w-5" /> Settings
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold font-display mb-6">Dashboard</h1>
          
          <Tabs defaultValue="upcoming">
            <TabsList className="mb-6">
              <TabsTrigger value="upcoming">Upcoming Stays</TabsTrigger>
              <TabsTrigger value="past">Past Stays</TabsTrigger>
              <TabsTrigger value="saved">Saved Properties</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming" className="space-y-6">
              <Card className="overflow-hidden border-primary/20 shadow-md">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-1/3 aspect-[4/3] sm:aspect-auto">
                    <img src={prop1} alt="Property" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 mb-2">Payment Pending</Badge>
                        <h3 className="font-bold text-xl font-display">Modern Studio near Campus</h3>
                        <p className="text-muted-foreground text-sm">Eixample, Barcelona</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-xl text-primary">€850</span>
                        <p className="text-xs text-muted-foreground">/ month</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 my-6 p-4 bg-muted/50 rounded-xl">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Move-in Date</p>
                        <p className="font-semibold">Sep 1, 2024</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Move-out Date</p>
                        <p className="font-semibold">Jan 31, 2025</p>
                      </div>
                      <div className="col-span-2 flex items-center gap-2 text-sm text-primary font-medium mt-2">
                        <Clock className="h-4 w-4" /> 45 days until move-in
                      </div>
                    </div>
                    
                    <div className="mt-auto flex gap-3">
                      <Button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">Pay €1,799 via Stripe</Button>
                      <Button variant="outline" className="flex-1">Message Host</Button>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Next Step: Complete Payment</h4>
                  <p className="text-sm text-blue-800 mt-1 mb-3">Your host has accepted your booking request. Please complete the first month's payment and deposit via our secure Stripe integration to confirm your booking.</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="past">
              <Card>
                <CardHeader>
                  <CardTitle>Past Stays</CardTitle>
                  <CardDescription>You have no past stays recorded.</CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
            
            <TabsContent value="saved">
              <Card>
                <CardHeader>
                  <CardTitle>Saved Properties</CardTitle>
                  <CardDescription>Properties you have saved for later.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground py-8">Explore listings and click the heart icon to save them here.</p>
                  <div className="flex justify-center">
                    <Button variant="outline">Browse Housing</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
