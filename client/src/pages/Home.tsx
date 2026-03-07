import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, MapPin, Building, GraduationCap, ArrowRight, ShieldCheck, Clock, HeartHandshake, Star } from "lucide-react";
import { useLocation } from "wouter";
import { api } from "@/lib/api";
import heroIllustration from "../assets/hero-illustration.png";
import city1 from "../assets/city-1_1.jpg";
import city2 from "../assets/city-1_2.jpg";
import city3 from "../assets/city-1_3.jpg";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchValue, setSearchValue] = useState("");

  const { data: featuredProperties = [], isLoading } = useQuery({
    queryKey: ["/api/properties"],
    queryFn: () => api.getProperties(),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation(`/search`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-36 overflow-hidden bg-background">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-secondary/10 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center rounded-full border bg-background/50 px-3 py-1 text-sm text-primary font-medium mb-6 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
                Trusted by 50,000+ students worldwide
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-foreground mb-6 leading-tight">
                Find Your <span className="text-primary">Student Home</span> Abroad
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                Safe, verified, and close to your university. Book your perfect accommodation before you even pack your bags.
              </p>

              {/* Search Box */}
              <div className="bg-card p-2 rounded-2xl shadow-xl max-w-3xl mx-auto lg:mx-0 border border-border/50">
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
                  <div className="flex-1 flex items-center bg-muted/50 rounded-xl px-4 py-3">
                    <Search className="h-5 w-5 text-muted-foreground mr-3" />
                    <Input 
                      type="text" 
                      placeholder="Search city, university, or country..." 
                      className="border-0 bg-transparent p-0 text-base focus-visible:ring-0 shadow-none h-auto"
                    />
                  </div>
                  <Button type="submit" size="lg" className="rounded-xl font-bold text-base h-auto py-3 md:py-0 px-8 shadow-md hover:shadow-lg transition-all">
                    Find Housing
                  </Button>
                </form>
              </div>
              
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm font-medium text-muted-foreground">
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-green-500" /> Verified Hosts</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-blue-500" /> 24/7 Support</span>
                <span className="flex items-center gap-1"><HeartHandshake className="h-4 w-4 text-red-500" /> Easy Booking</span>
              </div>
            </div>

            <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={heroIllustration} 
                  alt="Students studying together" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl border animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">1,200+ Cities</p>
                    <p className="text-xs text-muted-foreground">Across Europe & US</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-card rounded-2xl p-4 shadow-xl border animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Building className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">50k+ Rooms</p>
                    <p className="text-xs text-muted-foreground">Ready to book</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold font-display mb-2">Explore Popular Cities</h2>
              <p className="text-muted-foreground">Find the best student communities across the globe.</p>
            </div>
            <Button variant="ghost" className="hidden md:flex font-semibold hover:text-primary">
              See all cities <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Barcelona, Spain", img: city1, uni: "4 Universities", price: "From €450/mo" },
              { name: "Berlin, Germany", img: city2, uni: "6 Universities", price: "From €500/mo" },
              { name: "Amsterdam, Germany", img: city3, uni: "3 Universities", price: "From €600/mo" },
            ].map((city, i) => (
              <div key={i} className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-[4/3] w-full relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                  <img src={city.img} alt={city.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">{city.name}</h3>
                  <div className="flex gap-4 text-white/80 text-sm font-medium">
                    <span className="flex items-center gap-1"><GraduationCap className="h-4 w-4" /> {city.uni}</span>
                    <span>{city.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">Featured Student Accommodations</h2>
            <p className="text-muted-foreground">Handpicked spaces close to campus, ready for you to move in.</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="rounded-2xl overflow-hidden border">
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.slice(0, 6).map((prop) => (
                <div key={prop.id} className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all group cursor-pointer" onClick={() => setLocation(`/property/${prop.id}`)}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {prop.imageUrl ? (
                      <img src={prop.imageUrl} alt={prop.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                      €{prop.pricePerWeek}<span className="text-xs font-normal text-muted-foreground">/wk</span>
                    </div>
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                      {prop.roomType}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-1 truncate">{prop.title}</h3>
                    <p className="text-muted-foreground text-sm flex items-center gap-1 mb-4">
                      <MapPin className="h-3 w-3" /> {prop.city}, {prop.country}
                    </p>
                    {prop.amenities && (
                      <div className="flex gap-2 mb-5">
                        {prop.amenities.slice(0, 2).map(tag => (
                          <span key={tag} className="bg-muted px-2 py-1 rounded-md text-xs font-medium text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="pt-4 border-t border-border flex justify-between items-center">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <GraduationCap className="h-3 w-3" /> {prop.distanceToUni || "Near campus"}
                      </span>
                      {prop.rating && prop.rating > 0 && (
                        <span className="flex items-center text-xs font-bold text-orange-500">
                          <Star className="h-3 w-3 fill-current mr-1" /> {prop.rating.toFixed(1)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center">
            <Button size="lg" className="rounded-xl font-bold px-8 shadow-md" onClick={() => setLocation('/search')}>
              View All Accommodations
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Why Book With Collive?</h2>
            <p className="text-primary-foreground/80 text-lg">We take the stress out of finding your home away from home.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-primary-foreground/10 p-8 rounded-3xl backdrop-blur-sm border border-primary-foreground/20">
              <div className="bg-secondary text-secondary-foreground w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">100% Verified Places</h3>
              <p className="text-primary-foreground/80">Every listing is physically checked or verified by our team. What you see is what you get.</p>
            </div>
            <div className="bg-primary-foreground/10 p-8 rounded-3xl backdrop-blur-sm border border-primary-foreground/20">
              <div className="bg-secondary text-secondary-foreground w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 -transform rotate-3">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Booking</h3>
              <p className="text-primary-foreground/80">We hold your first month's rent until 48 hours after you move in to ensure everything is perfect.</p>
            </div>
            <div className="bg-primary-foreground/10 p-8 rounded-3xl backdrop-blur-sm border border-primary-foreground/20">
              <div className="bg-secondary text-secondary-foreground w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                <HeartHandshake className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Student Support</h3>
              <p className="text-primary-foreground/80">Our multi-lingual support team is here to help you 7 days a week, from booking to moving out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-muted rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Ready to find your student home?</h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                Join thousands of students who have already found their perfect accommodation with Collive.
              </p>
              <form
                className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-auto mt-6"
                onSubmit={async (e) => {
                  e.preventDefault();

                  const formData = new FormData(e.currentTarget);

                  await fetch("/api/student-lead", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      name: formData.get("name"),
                      email: formData.get("email"),
                      phone: formData.get("phone"),
                      university: formData.get("university"),
                      country: formData.get("country"),
                      message: formData.get("message"),
                      date: new Date().toISOString(),
                    }),
                  });
                 
                  alert("Thank you! Our accommodation team will contact you shortly.");
                }}
              >
                <h2 className="text-xl font-bold mb-4 text-center">
                  Find Student Accommodation
                </h2>

                <input
                  name="name"
                  placeholder="Full Name"
                  required
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  name="phone"
                  placeholder="Phone (+Country Code)"
                  required
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  name="university"
                  placeholder="University"
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  name="country"
                  placeholder="Country"
                  className="w-full border p-2 mb-3 rounded"
                />

                <textarea
                  name="message"
                  placeholder="Tell us your accommodation requirements"
                  className="w-full border p-2 mb-3 rounded"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white p-2 rounded-lg font-semibold"
                >
                  Submit
                </button>
              </form>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button size="lg" className="rounded-xl text-lg font-bold px-10 shadow-lg" onClick={() => setLocation('/search')}>
                  Find Your Home
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl text-lg font-bold px-10 bg-white" onClick={() => setLocation('/dashboard/owner')}>
                  List Your Property
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
