import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  Search as SearchIcon, 
  MapPin, 
  Filter, 
  GraduationCap, 
  Star, 
  ChevronDown, 
  Map as MapIcon, 
  LayoutGrid,
  Wifi,
  Wind,
  CheckCircle2
} from "lucide-react";
import prop1 from "../assets/property-1_1.jpg";
import prop2 from "../assets/property-1_2.jpg";
import prop3 from "../assets/property-1_3.jpg";
import prop4 from "../assets/property-1_4.jpg";

// Mock data with per week pricing and more details, inspired by Uniplaces
const mockListings = [
  { id: 1, title: "Bright single bedroom near Cidade Universitária", city: "Lisbon", priceWeek: 115, type: "Private Room", rating: 4.8, distance: "0.5 km", img: prop1, tags: ["WiFi", "Desk"], lat: 38.7490, lng: -9.1550 },
  { id: 2, title: "Modern Studio in Saldanha", city: "Lisbon", priceWeek: 215, type: "Entire Studio", rating: 4.9, distance: "1.2 km", img: prop2, tags: ["AC", "Balcony"], lat: 38.7350, lng: -9.1450 },
  { id: 3, title: "Shared Room in Student Residence", city: "Lisbon", priceWeek: 85, type: "Shared Room", rating: 4.2, distance: "0.3 km", img: prop3, tags: ["Gym", "Study Room"], lat: 38.7250, lng: -9.1350 },
  { id: 4, title: "Sunny Private Room in Downtown Baixa", city: "Lisbon", priceWeek: 150, type: "Private Room", rating: 4.7, distance: "2.0 km", img: prop4, tags: ["Elevator", "Furnished"], lat: 38.7110, lng: -9.1370 },
  { id: 5, title: "Premium Apartment in Principe Real", city: "Lisbon", priceWeek: 280, type: "Entire Apartment", rating: 5.0, distance: "1.8 km", img: prop1, tags: ["Fast WiFi", "Cleaning"], lat: 38.7160, lng: -9.1450 },
  { id: 6, title: "Cozy Room in Arroios Shared House", city: "Lisbon", priceWeek: 105, type: "Private Room", rating: 4.4, distance: "1.5 km", img: prop2, tags: ["Social", "Bills Inc."], lat: 38.7300, lng: -9.1350 },
];

export default function Search() {
  const [, setLocation] = useLocation();
  const [priceRange, setPriceRange] = useState([50, 500]);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Sub-header with Quick Filters */}
      <div className="sticky top-16 z-40 w-full border-b bg-background/95 backdrop-blur px-4 py-3">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            <Button variant="outline" size="sm" className="rounded-full gap-2 whitespace-nowrap">
              City <ChevronDown className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="sm" className="rounded-full gap-2 whitespace-nowrap">
              Price <ChevronDown className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="sm" className="rounded-full gap-2 whitespace-nowrap">
              Room Type <ChevronDown className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="sm" className="rounded-full gap-2 whitespace-nowrap">
              Amenities <ChevronDown className="h-3 w-3" />
            </Button>
            <div className="h-4 w-px bg-border mx-1 hidden md:block" />
            <Button variant="outline" size="sm" className="rounded-full gap-2 hidden md:flex">
              <Filter className="h-3 w-3" /> Filters
            </Button>
          </div>

          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button 
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2 rounded-md"
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid className="h-4 w-4" /> Grid
            </Button>
            <Button 
              variant={viewMode === 'map' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2 rounded-md"
              onClick={() => setViewMode('map')}
            >
              <MapIcon className="h-4 w-4" /> Map
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row gap-8 flex-1">
        {/* Sidebar Filters - Desktop Only */}
        <aside className="hidden md:block w-72 flex-shrink-0 space-y-8 h-fit sticky top-36">
          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Location</h3>
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search city or university..." className="pl-9 rounded-xl" />
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Price per week</h3>
              <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">€{priceRange[0]} - €{priceRange[1]}</span>
            </div>
            <Slider 
              defaultValue={[50, 500]} 
              max={1000} 
              step={10} 
              value={priceRange}
              onValueChange={setPriceRange}
              className="my-6"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground font-medium uppercase">
              <span>Min €50</span>
              <span>Max €1000</span>
            </div>
          </section>

          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Room Type</h3>
            <div className="space-y-3">
              {['Private Room', 'Entire Studio', 'Shared Room', 'Student Dorm'].map(type => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <Checkbox id={`type-${type}`} className="rounded-md" />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">{type}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Distance to University</h3>
            <div className="space-y-3">
              {['< 500m', '< 1km', '< 2km', '5km+'].map(dist => (
                <label key={dist} className="flex items-center gap-3 cursor-pointer group">
                  <Checkbox id={`dist-${dist}`} className="rounded-md" />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">{dist}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Popular Amenities</h3>
            <div className="space-y-3">
              {[
                { label: 'WiFi', icon: <Wifi className="h-4 w-4" /> },
                { label: 'AC', icon: <Wind className="h-4 w-4" /> },
                { label: 'Bills Inc.', icon: <CheckCircle2 className="h-4 w-4" /> }
              ].map(amenity => (
                <label key={amenity.label} className="flex items-center gap-3 cursor-pointer group">
                  <Checkbox id={`amenity-${amenity.label}`} className="rounded-md" />
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{amenity.icon}</span>
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">{amenity.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {viewMode === 'grid' ? (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold font-display tracking-tight">Stay in Lisbon</h1>
                  <p className="text-muted-foreground text-sm">{mockListings.length} results found for your search</p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm font-medium">
                  <span className="text-muted-foreground">Sort by:</span>
                  <button className="flex items-center gap-1 text-primary hover:underline">
                    Recommended <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockListings.map(prop => (
                  <div 
                    key={prop.id} 
                    className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer" 
                    onClick={() => setLocation(`/property/${prop.id}`)}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={prop.img} 
                        alt={prop.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className="bg-white/90 backdrop-blur-md text-foreground hover:bg-white/90 border-none shadow-sm font-bold text-[10px] uppercase">
                          {prop.type}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-xs font-bold border border-white/20">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {prop.rating}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg font-display tracking-tight leading-tight line-clamp-1">{prop.title}</h3>
                      </div>
                      
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {prop.city}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="flex items-center gap-1 font-medium text-foreground"><GraduationCap className="h-3.5 w-3.5 text-primary" /> {prop.distance}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {prop.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-muted rounded-md text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="pt-4 border-t border-border/50 flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-2xl font-black text-primary">€{prop.priceWeek}</span>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">per week</span>
                        </div>
                        <Button className="rounded-xl font-bold px-6 shadow-md shadow-primary/20">
                          Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Map View Placeholder */
            <div className="relative w-full h-[calc(100vh-250px)] rounded-3xl overflow-hidden bg-muted border border-border/50 shadow-inner">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-background/40 via-muted to-muted">
                <div className="bg-background/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 max-w-md">
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                    <MapIcon className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4 font-display">Interactive Map</h2>
                  <p className="text-muted-foreground mb-6">
                    Visualize all {mockListings.length} properties in Barcelona to find the perfect location relative to your campus.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {mockListings.map(p => (
                      <div key={p.id} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white shadow-lg animate-pulse" style={{ animationDelay: `${p.id * 200}ms` }}>
                        €{p.priceWeek}
                      </div>
                    ))}
                  </div>
                  <Button className="mt-8 w-full font-bold py-6 rounded-2xl">Load Map Data</Button>
                </div>
              </div>
              
              {/* Fake Map Elements */}
              <div className="absolute top-1/4 left-1/3 w-12 h-12 bg-primary rounded-full opacity-20 animate-ping" />
              <div className="absolute top-2/3 right-1/4 w-8 h-8 bg-secondary rounded-full opacity-20 animate-ping" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
