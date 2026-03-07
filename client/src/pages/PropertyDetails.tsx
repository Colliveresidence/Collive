import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MapPin, Star, Share, Heart, GraduationCap, CheckCircle2, ShieldCheck, Wifi, Tv, Coffee, Wind, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import prop1 from "../assets/property-1_1.jpg";
import prop2 from "../assets/property-1_2.jpg";
import prop3 from "../assets/property-1_3.jpg";
import prop4 from "../assets/property-1_4.jpg";
import hostAvatar from "../assets/avatar-host.png";

export default function PropertyDetails() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Entire Studio</span>
            <span className="flex items-center text-sm font-bold text-orange-500">
              <Star className="h-4 w-4 fill-current mr-1" /> 4.8 (24 reviews)
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">Modern Studio near Campus</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4" /> Eixample, Barcelona, Spain
            <span className="text-xs border-l pl-2 ml-1">Verified Location <ShieldCheck className="h-3 w-3 inline text-green-500" /></span>
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Share className="h-4 w-4 mr-2" /> Share</Button>
          <Button variant="outline" size="sm"><Heart className="h-4 w-4 mr-2" /> Save</Button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 h-[400px] md:h-[500px]">
        <div className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden">
          <img src={prop1} alt="Main view" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="hidden md:block rounded-2xl overflow-hidden">
          <img src={prop2} alt="Bedroom" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="hidden md:block rounded-2xl overflow-hidden">
          <img src={prop3} alt="Kitchen" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="hidden md:block md:col-span-2 rounded-2xl overflow-hidden">
          <img src={prop4} alt="Living space" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Main Content */}
        <div className="lg:w-2/3">
          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 p-6 bg-muted/30 rounded-2xl mb-8">
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Room Type</span>
              <span className="font-bold flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Entire Place</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Capacity</span>
              <span className="font-bold">1-2 People</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Bathrooms</span>
              <span className="font-bold">1 Private</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Minimum Stay</span>
              <span className="font-bold">3 Months</span>
            </div>
          </div>

          {/* Universities */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 font-display">Distance to Universities</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 border rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">University of Barcelona</span>
                </div>
                <span className="text-sm text-muted-foreground font-medium bg-muted px-3 py-1 rounded-full">10 min walk</span>
              </div>
              <div className="flex justify-between items-center p-3 border rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">Pompeu Fabra University</span>
                </div>
                <span className="text-sm text-muted-foreground font-medium bg-muted px-3 py-1 rounded-full">15 min transit</span>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 font-display">About this place</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to your perfect student home in the heart of Barcelona! This newly renovated studio apartment offers everything you need for a comfortable stay during your studies.
              <br/><br/>
              The space features a comfortable double bed, a dedicated study area with a spacious desk and ergonomic chair, and high-speed Wi-Fi. The modern kitchenette is fully equipped with an induction stove, microwave, fridge, and all necessary utensils.
              <br/><br/>
              Located in the safe and vibrant Eixample neighborhood, you'll be surrounded by cafes, supermarkets, and excellent public transport connections.
            </p>
          </div>

          <Separator className="my-8" />

          {/* Amenities */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 font-display">What this place offers</h2>
            <div className="grid grid-cols-2 gap-y-4">
              <div className="flex items-center gap-3 text-muted-foreground"><Wifi className="h-5 w-5" /> Fast WiFi (300 Mbps)</div>
              <div className="flex items-center gap-3 text-muted-foreground"><Tv className="h-5 w-5" /> Smart TV</div>
              <div className="flex items-center gap-3 text-muted-foreground"><Coffee className="h-5 w-5" /> Fully Equipped Kitchen</div>
              <div className="flex items-center gap-3 text-muted-foreground"><Wind className="h-5 w-5" /> Air Conditioning</div>
              <div className="flex items-center gap-3 text-muted-foreground"><CheckCircle2 className="h-5 w-5" /> Washing Machine</div>
              <div className="flex items-center gap-3 text-muted-foreground"><CheckCircle2 className="h-5 w-5" /> Dedicated Workspace</div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Host Info */}
          <div className="flex items-center gap-4 mb-8">
            <img src={hostAvatar} alt="Host" className="w-16 h-16 rounded-full border-2 border-primary/20" />
            <div>
              <h3 className="font-bold text-lg flex items-center gap-2">Hosted by Maria <ShieldCheck className="h-4 w-4 text-green-500" /></h3>
              <p className="text-sm text-muted-foreground">Joined in 2021 • 15 Bookings</p>
            </div>
            <Button variant="outline" className="ml-auto hidden sm:flex">Contact Host</Button>
          </div>

        </div>

        {/* Sidebar - Booking Widget */}
        <div className="lg:w-1/3">
          <div className="bg-card border shadow-lg rounded-2xl p-6 sticky top-24">
            <div className="mb-6">
              <span className="text-3xl font-bold text-primary">€850</span>
              <span className="text-muted-foreground"> / month</span>
              <div className="mt-2 text-sm text-green-600 font-medium flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Bills included
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm font-semibold mb-1 block">Move-in Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div>
                <label className="text-sm font-semibold mb-1 block">Duration</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option>1 Semester (4-5 months)</option>
                  <option>2 Semesters (9-10 months)</option>
                  <option>Full Year (12 months)</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-semibold mb-1 block">Message to Host (Optional)</label>
                <Textarea 
                  placeholder="Introduce yourself and share why you're visiting..."
                  className="resize-none h-24"
                />
              </div>
            </div>

            <Button className="w-full text-lg py-6 font-bold mb-4 shadow-md bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Request to Book
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mb-6">
              You won't be charged yet.
            </p>

            <div className="space-y-2 text-sm border-t pt-4">
              <div className="flex justify-between">
                <span>Monthly Rent</span>
                <span className="font-medium">€850</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee (One-time)</span>
                <span className="font-medium">€99</span>
              </div>
              <div className="flex justify-between">
                <span>Security Deposit</span>
                <span className="font-medium">€850</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-bold text-base">
                <span>Total Move-in Cost</span>
                <span className="text-primary">€1,799</span>
              </div>
            </div>
            
            <div className="mt-6 bg-blue-50 text-blue-800 p-3 rounded-xl text-sm flex gap-3 items-start">
              <ShieldCheck className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <p>Your first payment is safe. We only transfer it to the host 48h after you move in.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
