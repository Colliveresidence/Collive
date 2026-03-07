import { useState } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Star, Share, Heart, GraduationCap, CheckCircle2, ShieldCheck, Wifi, Tv, Coffee, Wind, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";

export default function PropertyDetails() {
  const params = useParams<{ id: string }>();
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [message, setMessage] = useState("");

  const { data: property, isLoading } = useQuery({
    queryKey: ["/api/properties", params.id],
    queryFn: () => api.getProperty(params.id!),
    enabled: !!params.id,
  });

  const bookingMutation = useMutation({
    mutationFn: (data: any) => api.createBooking(data),
    onSuccess: () => {
      toast({ title: "Booking request sent!", description: "The host will review your inquiry shortly." });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to send booking request.", variant: "destructive" });
    },
  });

  const handleBooking = () => {
    if (!property || !date) return;
    const checkOut = new Date(date);
    checkOut.setMonth(checkOut.getMonth() + 5);
    bookingMutation.mutate({
      propertyId: property.id,
      userId: null,
      checkIn: format(date, "yyyy-MM-dd"),
      checkOut: format(checkOut, "yyyy-MM-dd"),
      status: "pending",
      message: message || null,
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-6">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-6 w-1/3" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px]">
          <Skeleton className="md:col-span-2 md:row-span-2 rounded-2xl" />
          <Skeleton className="hidden md:block rounded-2xl" />
          <Skeleton className="hidden md:block rounded-2xl" />
          <Skeleton className="hidden md:block md:col-span-2 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">Property not found</h2>
        <p className="text-muted-foreground">This listing may have been removed.</p>
      </div>
    );
  }

  const weeklyPrice = property.pricePerWeek;
  const monthlyEstimate = Math.round(weeklyPrice * 4.33);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">{property.roomType}</span>
            {property.rating && property.rating > 0 && (
              <span className="flex items-center text-sm font-bold text-orange-500">
                <Star className="h-4 w-4 fill-current mr-1" /> {property.rating.toFixed(1)} ({property.reviewCount} reviews)
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2" data-testid="text-property-title">{property.title}</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {property.city}, {property.country}
            <span className="text-xs border-l pl-2 ml-1">Verified Location <ShieldCheck className="h-3 w-3 inline text-green-500" /></span>
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" data-testid="button-share"><Share className="h-4 w-4 mr-2" /> Share</Button>
          <Button variant="outline" size="sm" data-testid="button-save"><Heart className="h-4 w-4 mr-2" /> Save</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 h-[400px] md:h-[500px]">
        <div className="rounded-2xl overflow-hidden bg-muted">
          {property.imageUrl ? (
            <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
          )}
        </div>
        <div className="hidden md:grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden bg-muted">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80" alt="Interior" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-muted">
            <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80" alt="Kitchen" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-muted col-span-2">
            <img src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80" alt="Living" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-2/3">
          <div className="flex flex-wrap gap-6 p-6 bg-muted/30 rounded-2xl mb-8">
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Room Type</span>
              <span className="font-bold flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> {property.roomType}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Price / Week</span>
              <span className="font-bold">€{weeklyPrice}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-sm">Est. Monthly</span>
              <span className="font-bold">€{monthlyEstimate}</span>
            </div>
            {property.distanceToUni && (
              <div className="flex flex-col">
                <span className="text-muted-foreground text-sm">Distance to Uni</span>
                <span className="font-bold">{property.distanceToUni}</span>
              </div>
            )}
          </div>

          {property.university && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 font-display">Nearest University</h2>
              <div className="flex justify-between items-center p-3 border rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">{property.university}</span>
                </div>
                <span className="text-sm text-muted-foreground font-medium bg-muted px-3 py-1 rounded-full">{property.distanceToUni}</span>
              </div>
            </div>
          )}

          <Separator className="my-8" />

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 font-display">About this place</h2>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
          </div>

          <Separator className="my-8" />

          {property.amenities && property.amenities.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 font-display">What this place offers</h2>
              <div className="grid grid-cols-2 gap-y-4">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary" /> {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-1/3">
          <div className="bg-card border shadow-lg rounded-2xl p-6 sticky top-24">
            <div className="mb-6">
              <span className="text-3xl font-bold text-primary" data-testid="text-property-price">€{weeklyPrice}</span>
              <span className="text-muted-foreground"> / week</span>
              <p className="text-sm text-muted-foreground mt-1">~€{monthlyEstimate} / month</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm font-semibold mb-1 block">Move-in Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal" data-testid="button-date-picker">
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
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" data-testid="select-duration">
                  <option>1 Semester (4-5 months)</option>
                  <option>2 Semesters (9-10 months)</option>
                  <option>Full Year (12 months)</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold mb-1 block">Message to Host (Optional)</label>
                <Textarea 
                  placeholder="Introduce yourself and share why you're visiting..."
                  className="resize-none h-24"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-testid="textarea-message"
                />
              </div>
            </div>

            <Button 
              className="w-full text-lg py-6 font-bold mb-4 shadow-md" 
              onClick={handleBooking}
              disabled={bookingMutation.isPending}
              data-testid="button-book"
            >
              {bookingMutation.isPending ? "Sending..." : "Request to Book"}
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mb-6">You won't be charged yet.</p>

            <div className="space-y-2 text-sm border-t pt-4">
              <div className="flex justify-between">
                <span>Weekly Rent</span>
                <span className="font-medium">€{weeklyPrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee (One-time)</span>
                <span className="font-medium">€99</span>
              </div>
              <div className="flex justify-between">
                <span>Security Deposit</span>
                <span className="font-medium">€{weeklyPrice * 4}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-bold text-base">
                <span>Total Move-in Cost</span>
                <span className="text-primary">€{weeklyPrice * 4 + weeklyPrice + 99}</span>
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
