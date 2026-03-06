import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Search as SearchIcon, MapPin, Filter, GraduationCap, Building, Star, ChevronDown } from "lucide-react";
import prop1 from "../assets/property-1_1.jpg";
import prop2 from "../assets/property-1_2.jpg";
import prop3 from "../assets/property-1_3.jpg";
import prop4 from "../assets/property-1_4.jpg";

// Mock data
const mockListings = [
  { id: 1, title: "Modern Studio near Campus", location: "Eixample, Barcelona", price: 850, type: "Entire Studio", rating: 4.8, distance: "10 min walk", img: prop1, tags: ["WiFi", "Furnished"] },
  { id: 2, title: "Cozy Room in Shared Apartment", location: "Mitte, Berlin", price: 550, type: "Private Room", rating: 4.5, distance: "15 min transit", img: prop2, tags: ["Bills Inc.", "Balcony"] },
  { id: 3, title: "Student Residence Hall", location: "Zuid, Amsterdam", price: 720, type: "Dormitory", rating: 4.2, distance: "5 min walk", img: prop3, tags: ["Gym", "Study Room"] },
  { id: 4, title: "Sunny Room with Ensuite", location: "Gracia, Barcelona", price: 600, type: "Private Room", rating: 4.9, distance: "20 min transit", img: prop4, tags: ["AC", "Furnished"] },
  { id: 5, title: "Premium Student Studio", location: "Kreuzberg, Berlin", price: 950, type: "Entire Studio", rating: 5.0, distance: "12 min walk", img: prop1, tags: ["Fast WiFi", "Weekly Cleaning"] },
  { id: 6, title: "Budget Friendly Dorm", location: "Oost, Amsterdam", price: 450, type: "Shared Room", rating: 4.0, distance: "25 min bike", img: prop2, tags: ["Social Events", "Bills Inc."] },
];

export default function Search() {
  const [, setLocation] = useLocation();
  const [priceRange, setPriceRange] = useState([200, 1500]);
  
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-6">
        <div>
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Filter className="h-5 w-5" /> Filters</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Location / University</label>
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-9" />
              </div>
            </div>

            <div className="border-t pt-4">
              <label className="text-sm font-semibold mb-4 block flex justify-between">
                <span>Price Range</span>
                <span className="text-primary">€{priceRange[0]} - €{priceRange[1]}</span>
              </label>
              <Slider 
                defaultValue={[200, 1500]} 
                max={2000} 
                step={50} 
                value={priceRange}
                onValueChange={setPriceRange}
                className="my-4"
              />
            </div>

            <div className="border-t pt-4">
              <label className="text-sm font-semibold mb-3 block">Property Type</label>
              <div className="space-y-2">
                {['Private Room', 'Entire Studio', 'Shared Room', 'Student Dorm'].map(type => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox id={`type-${type}`} />
                    <label htmlFor={`type-${type}`} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <label className="text-sm font-semibold mb-3 block">Amenities</label>
              <div className="space-y-2">
                {['Furnished', 'Bills Included', 'WiFi', 'Washing Machine', 'AC/Heating'].map(amenity => (
                  <div key={amenity} className="flex items-center space-x-2">
                    <Checkbox id={`amenity-${amenity}`} />
                    <label htmlFor={`amenity-${amenity}`} className="text-sm leading-none">
                      {amenity}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full mt-4">Apply Filters</Button>
          </div>
        </div>
      </div>

      {/* Main Content - Results */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold font-display">Student Accommodations</h1>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by:</span>
            <Button variant="outline" size="sm" className="gap-2">Recommended <ChevronDown className="h-4 w-4" /></Button>
          </div>
        </div>

        <p className="text-muted-foreground mb-6">{mockListings.length} properties found matching your criteria</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockListings.map(prop => (
            <div key={prop.id} className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all group flex flex-col sm:flex-row cursor-pointer" onClick={() => setLocation(`/property/${prop.id}`)}>
              <div className="relative w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto">
                <img src={prop.img} alt={prop.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-[10px] font-semibold">
                  {prop.type}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-base line-clamp-1 flex-1 pr-2">{prop.title}</h3>
                    <div className="flex items-center text-sm font-bold text-orange-500">
                      <Star className="h-3 w-3 fill-current mr-1" /> {prop.rating}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs flex items-center gap-1 mb-3">
                    <MapPin className="h-3 w-3" /> {prop.location}
                  </p>
                  
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                    <GraduationCap className="h-3 w-3" /> {prop.distance} to Uni
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {prop.tags.map(tag => (
                      <span key={tag} className="bg-muted px-2 py-0.5 rounded text-[10px] font-medium text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="pt-3 border-t border-border mt-auto flex justify-between items-end">
                  <div>
                    <span className="text-lg font-bold text-primary">€{prop.price}</span>
                    <span className="text-xs text-muted-foreground">/mo</span>
                  </div>
                  <Button size="sm" className="h-8">View</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination placeholder */}
        <div className="flex justify-center mt-10">
          <div className="flex gap-2">
            <Button variant="outline" size="icon" disabled>&lt;</Button>
            <Button variant="default" size="icon">1</Button>
            <Button variant="outline" size="icon">2</Button>
            <Button variant="outline" size="icon">3</Button>
            <Button variant="outline" size="icon">&gt;</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
