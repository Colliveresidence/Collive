import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, Plus, Users, Wallet, TrendingUp, Bell, MapPin } from "lucide-react";
import prop1 from "../assets/property-1_1.jpg";

export default function OwnerDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-display">Owner Dashboard</h1>
          <p className="text-muted-foreground">Manage your properties and bookings</p>
        </div>
        <Button className="gap-2 shadow-md">
          <Plus className="h-4 w-4" /> Add New Property
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-primary-foreground/80 text-sm font-medium mb-1">Total Earnings</p>
                <h3 className="text-3xl font-bold">€12,450</h3>
              </div>
              <div className="bg-primary-foreground/20 p-2 rounded-lg">
                <Wallet className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-300 font-medium">
              <TrendingUp className="h-4 w-4 mr-1" /> +15% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Active Properties</p>
                <h3 className="text-3xl font-bold">3</h3>
              </div>
              <div className="bg-muted p-2 rounded-lg text-muted-foreground">
                <Building className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Current Tenants</p>
                <h3 className="text-3xl font-bold">5</h3>
              </div>
              <div className="bg-muted p-2 rounded-lg text-muted-foreground">
                <Users className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Pending Requests</p>
                <h3 className="text-3xl font-bold text-orange-500">2</h3>
              </div>
              <div className="bg-orange-100 p-2 rounded-lg text-orange-500">
                <Bell className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="properties">
            <TabsList>
              <TabsTrigger value="properties">My Properties</TabsTrigger>
              <TabsTrigger value="requests">Booking Requests</TabsTrigger>
              <TabsTrigger value="tenants">Tenants</TabsTrigger>
            </TabsList>
            
            <TabsContent value="properties" className="space-y-4 mt-6">
              <Card className="overflow-hidden hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 aspect-video sm:aspect-auto">
                    <img src={prop1} alt="Property" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">Modern Studio near Campus</h3>
                        <p className="text-muted-foreground text-sm flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> Eixample, Barcelona
                        </p>
                      </div>
                      <span className="font-bold text-lg text-primary">€850<span className="text-sm font-normal text-muted-foreground">/mo</span></span>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-2 py-1 rounded border border-green-200">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Occupied until Jan 2025
                      </div>
                    </div>
                    
                    <div className="mt-auto pt-4 flex gap-2 justify-end">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Calendar</Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* More properties would map here */}
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-muted/20">
                <Building className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-bold mb-1">List another property</h3>
                <p className="text-muted-foreground text-sm mb-4">Expand your portfolio to reach more students.</p>
                <Button>Add Property</Button>
              </div>
            </TabsContent>
            
            <TabsContent value="requests">
              <Card>
                <CardHeader>
                  <CardTitle>Booking Requests</CardTitle>
                  <CardDescription>Review and respond to pending inquiries.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">JD</div>
                        <div>
                          <p className="font-bold">John Doe <span className="text-sm font-normal text-muted-foreground">(University of Barcelona)</span></p>
                          <p className="text-sm text-muted-foreground">Wants to book <strong>Modern Studio</strong> (Sep 1 - Jan 31)</p>
                        </div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <Button variant="outline" className="flex-1 sm:flex-none border-red-200 text-red-600 hover:bg-red-50">Decline</Button>
                        <Button className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white">Accept</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="tenants">
              <Card>
                <CardHeader>
                  <CardTitle>Current Tenants</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Manage your current tenant relationships.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar/Notifications */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-5 w-5" /> Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border bg-card shadow-sm">
                    <p className="text-sm font-bold">New Booking Request</p>
                    <p className="text-xs text-muted-foreground">John D. requested your studio.</p>
                    <p className="text-[10px] text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                </div>
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border border-background bg-green-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border bg-card shadow-sm">
                    <p className="text-sm font-bold">Payment Received</p>
                    <p className="text-xs text-muted-foreground">€850 from Sarah M.</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Yesterday</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-5">
              <h3 className="font-bold mb-2 text-primary">Owner Tips</h3>
              <p className="text-sm text-muted-foreground mb-4">Adding high-quality photos increases booking requests by 40%.</p>
              <Button variant="link" className="p-0 h-auto text-primary">Read guide &rarr;</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
