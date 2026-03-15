"use client";
import { universities } from "../../../universities";
import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Search as SearchIcon,
  MapPin,
  Filter,
  Star,
  ChevronDown,
  Map as MapIcon,
  LayoutGrid,
  Wifi,
  Wind,
  CheckCircle2,
  X,
} from "lucide-react";
import { api } from "@/lib/api";
import type { Property } from "@shared/schema";

const CITIES = [
  { name: "Berlin", country: "Germany" },
  { name: "Munich", country: "Germany" },
  { name: "Hamburg", country: "Germany" },
  { name: "Frankfurt", country: "Germany" },
  { name: "Heidelberg", country: "Germany" },
  { name: "Paris", country: "France" },
  { name: "Lyon", country: "France" },
  { name: "Toulouse", country: "France" },
  { name: "Grenoble", country: "France" },
  { name: "Amsterdam", country: "Netherlands" },
  { name: "Rotterdam", country: "Netherlands" },
  { name: "Utrecht", country: "Netherlands" },
  { name: "Leiden", country: "Netherlands" },
  { name: "Milan", country: "Italy" },
  { name: "Rome", country: "Italy" },
  { name: "Bologna", country: "Italy" },
  { name: "Florence", country: "Italy" },
  { name: "Barcelona", country: "Spain" },
  { name: "Madrid", country: "Spain" },
  { name: "Valencia", country: "Spain" },
  { name: "Granada", country: "Spain" },
  { name: "Stockholm", country: "Sweden" },
  { name: "Copenhagen", country: "Denmark" },
  { name: "Helsinki", country: "Finland" },
];

const ROOM_TYPES = ["Private room", "Studio", "Shared room"];

export default function Search() {
  const [selectedCity, setSelectedCity] = useState<{
    name: string;
    country: string;
  } | null>(null);
  const [location, setLocation] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const cityParam = params.get("city");

  if (cityParam && !selectedCity) {
    const foundCity = CITIES.find(
      (c) => c.name.toLowerCase() === cityParam.toLowerCase(),
    );
    if (foundCity) {
      setSelectedCity(foundCity);
    }
  }
  const [priceRange, setPriceRange] = useState([200, 2500]);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);

    const query = value.toLowerCase();

    const cityMatches = CITIES.filter((c) =>
      c.name.toLowerCase().includes(query),
    );

    const universityMatches = universities.filter((u) =>
      u.name.toLowerCase().includes(query),
    );

    setSuggestions([...cityMatches, ...universityMatches]);
  };

  const handleSelect = (item: any) => {
    if (item.city) {
      const slug = item.name.toLowerCase().replace(/\s+/g, "-");
      setLocation(`/university/${slug}`);
    } else {
      setLocation(`/search?city=${item.name}`);
    }
  };

  const [selectedRoomTypes, setSelectedRoomTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const { data: properties, isLoading } = useQuery({
    queryKey: ["/api/properties", searchQuery],
    queryFn: () => api.getProperties(searchQuery || undefined),
  });

  // Calculate monthly price from weekly price (pricePerWeek * 4)
  const pricePerMonth = (price: number) => Math.round(price * 4);

  const filtered = (properties || []).filter((p) => {
    const monthlyPrice = pricePerMonth(p.pricePerWeek);
    const priceMatch =
      monthlyPrice >= priceRange[0] && monthlyPrice <= priceRange[1];

    const cityMatch =
      !selectedCity || p.city.toLowerCase() === selectedCity.name.toLowerCase();

    const roomTypeMatch =
      selectedRoomTypes.length === 0 ||
      selectedRoomTypes.some((type) =>
        p.roomType.toLowerCase().includes(type.toLowerCase()),
      );

    const amenitiesMatch =
      selectedAmenities.length === 0 ||
      selectedAmenities.every((amenity) =>
        p.amenities?.some((a) =>
          a.toLowerCase().includes(amenity.toLowerCase()),
        ),
      );

    return priceMatch && cityMatch && roomTypeMatch && amenitiesMatch;
  });
  const toggleRoomType = (type: string) => {
    setSelectedRoomTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity],
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="sticky top-16 z-40 w-full border-b bg-background/95 backdrop-blur px-4 py-3">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            {/* City Dropdown */}
            <DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2 whitespace-nowrap"
                data-testid="filter-city"
                asChild
              >
                <div className="cursor-pointer">
                  {selectedCity ? `${selectedCity.name}` : "City"}{" "}
                  <ChevronDown className="h-3 w-3" />
                </div>
              </Button>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Select City</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-64 overflow-y-auto">
                  {CITIES.map((city) => (
                    <DropdownMenuItem
                      key={city.name}
                      onClick={() =>
                        setSelectedCity(
                          selectedCity?.name === city.name ? null : city,
                        )
                      }
                      data-testid={`dropdown-city-${city.name}`}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{city.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {city.country}
                        </span>
                      </div>
                      {selectedCity?.name === city.name && (
                        <span className="text-primary">✓</span>
                      )}
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Price Dropdown */}
            <DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2 whitespace-nowrap"
                data-testid="filter-price"
                asChild
              >
                <div className="cursor-pointer">
                  Price <ChevronDown className="h-3 w-3" />
                </div>
              </Button>
              <DropdownMenuContent align="start" className="w-72">
                <DropdownMenuLabel>Price per month (€)</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="px-4 py-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-primary">
                      €{priceRange[0]} - €{priceRange[1]}
                    </span>
                  </div>
                  <Slider
                    defaultValue={[200, 2500]}
                    max={2500}
                    step={50}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="my-4"
                    data-testid="slider-price-dropdown"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground font-medium uppercase">
                    <span>Min €200</span>
                    <span>Max €2500</span>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Room Type Dropdown */}
            <DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2 whitespace-nowrap"
                data-testid="filter-room"
                asChild
              >
                <div className="cursor-pointer">
                  Room Type <ChevronDown className="h-3 w-3" />
                </div>
              </Button>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Select Room Type</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {ROOM_TYPES.map((type) => (
                  <DropdownMenuCheckboxItem
                    key={type}
                    checked={selectedRoomTypes.includes(type)}
                    onCheckedChange={() => toggleRoomType(type)}
                    data-testid={`dropdown-room-${type}`}
                  >
                    {type}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="h-4 w-px bg-border mx-1 hidden md:block" />
            <Button
              variant="outline"
              size="sm"
              className="rounded-full gap-2 hidden md:flex"
              data-testid="filter-all"
            >
              <Filter className="h-3 w-3" /> Filters
            </Button>
          </div>

          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 gap-2 rounded-md"
              onClick={() => setViewMode("grid")}
              data-testid="view-grid"
            >
              <LayoutGrid className="h-4 w-4" /> Grid
            </Button>
            <Button
              variant={viewMode === "map" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 gap-2 rounded-md"
              onClick={() => setViewMode("map")}
              data-testid="view-map"
            >
              <MapIcon className="h-4 w-4" /> Map
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row gap-8 flex-1">
        <aside className="hidden md:block w-72 flex-shrink-0 space-y-8 h-fit sticky top-36">
          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
              Location
            </h3>
            <div className="relative mb-4">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search city or university..."
                className="pl-9 rounded-xl"
                data-testid="input-search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {suggestions.length > 0 && (
                <div className="absolute bg-white border rounded-lg shadow-md mt-1 w-full z-50">
                  {suggestions.slice(0, 6).map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => handleSelect(item)}
                    >
                      {item.name}
                      <span className="text-xs text-gray-500 ml-2">
                        {item.city ? item.city : item.country}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {selectedCity && (
              <div className="mb-4 flex items-center justify-between gap-2 bg-primary/10 px-3 py-2 rounded-lg">
                <span className="text-sm font-medium text-primary">
                  {selectedCity.name}, {selectedCity.country}
                </span>
                <button
                  onClick={() => setSelectedCity(null)}
                  className="text-primary hover:bg-primary/20 p-1 rounded"
                  data-testid="clear-city-filter"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {CITIES.map((city) => (
                <label
                  key={city.name}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <Checkbox
                    checked={selectedCity?.name === city.name}
                    onCheckedChange={() =>
                      setSelectedCity(
                        selectedCity?.name === city.name ? null : city,
                      )
                    }
                    className="rounded-md"
                    data-testid={`checkbox-city-${city.name}`}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {city.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {city.country}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">
                Price per month
              </h3>
              <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">
                €{priceRange[0]} - €{priceRange[1]}
              </span>
            </div>
            <Slider
              defaultValue={[200, 2500]}
              max={2500}
              step={50}
              value={priceRange}
              onValueChange={setPriceRange}
              className="my-6"
              data-testid="slider-price"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground font-medium uppercase">
              <span>Min €200</span>
              <span>Max €2500</span>
            </div>
          </section>

          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
              Room Type
            </h3>
            <div className="space-y-3">
              {ROOM_TYPES.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <Checkbox
                    checked={selectedRoomTypes.includes(type)}
                    onCheckedChange={() => toggleRoomType(type)}
                    className="rounded-md"
                    data-testid={`checkbox-room-${type}`}
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
              Popular Amenities
            </h3>
            <div className="space-y-3">
              {[
                { label: "WiFi", icon: <Wifi className="h-4 w-4" /> },
                { label: "AC", icon: <Wind className="h-4 w-4" /> },
                {
                  label: "Bills Included",
                  icon: <CheckCircle2 className="h-4 w-4" />,
                },
              ].map((amenity) => (
                <label
                  key={amenity.label}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <Checkbox
                    checked={selectedAmenities.includes(amenity.label)}
                    onCheckedChange={() => toggleAmenity(amenity.label)}
                    className="rounded-md"
                    data-testid={`checkbox-amenity-${amenity.label}`}
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">
                      {amenity.icon}
                    </span>
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {amenity.label}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </aside>

        <div className="flex-1">
          {viewMode === "grid" ? (
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h1
                    className="text-2xl font-bold font-display tracking-tight"
                    data-testid="text-results-title"
                  >
                    {searchQuery
                      ? `Results for "${searchQuery}"`
                      : "All Listings"}
                  </h1>
                  <p
                    className="text-muted-foreground text-sm"
                    data-testid="text-results-count"
                  >
                    {isLoading
                      ? "Loading..."
                      : `${filtered.length} properties found`}
                  </p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm font-medium">
                  <span className="text-muted-foreground">Sort by:</span>
                  <button className="flex items-center gap-1 text-primary hover:underline">
                    Recommended <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="rounded-3xl overflow-hidden border">
                      <Skeleton className="aspect-[4/3] w-full" />
                      <div className="p-5 space-y-3">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-1/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((prop) => (
                    <div
                      key={prop.id}
                      className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={() => setLocation(`/property/${prop.id}`)}
                      data-testid={`card-property-${prop.id}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                        {prop.imageUrl ? (
                          <img
                            src={prop.imageUrl}
                            alt={prop.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            No Image
                          </div>
                        )}
                        <div className="absolute top-4 left-4 flex gap-2">
                          <Badge className="bg-white/90 backdrop-blur-md text-foreground hover:bg-white/90 border-none shadow-sm font-bold text-[10px] uppercase">
                            {prop.roomType}
                          </Badge>
                        </div>
                        {prop.rating && prop.rating > 0 && (
                          <div className="absolute bottom-4 left-4">
                            <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-xs font-bold border border-white/20">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              {prop.rating.toFixed(1)}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <h3
                          className="font-bold text-lg font-display tracking-tight leading-tight line-clamp-1"
                          data-testid={`text-title-${prop.id}`}
                        >
                          {prop.title}
                        </h3>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground my-2">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" /> {prop.city},{" "}
                            {prop.country}
                          </span>
                        </div>

                        {prop.amenities && prop.amenities.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {prop.amenities.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-muted rounded-md text-muted-foreground"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="pt-4 border-t border-border/50 flex justify-between items-center">
                          <div className="flex flex-col">
                            <span
                              className="text-2xl font-black text-primary"
                              data-testid={`text-price-${prop.id}`}
                            >
                              €{pricePerMonth(prop.pricePerWeek)}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                              per month
                            </span>
                          </div>
                          <Button
                            className="rounded-xl font-bold px-6 shadow-md shadow-primary/20"
                            data-testid={`button-view-${prop.id}`}
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!isLoading && filtered.length === 0 && (
                <div className="text-center py-24">
                  <SearchIcon className="h-12 w-12 text-muted-foreground mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-2">
                    No properties available yet
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Listings will appear here once properties are added to the
                    platform.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="relative w-full h-[calc(100vh-250px)] rounded-3xl overflow-hidden bg-muted border border-border/50 shadow-inner">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-background/40 via-muted to-muted">
                <div className="bg-background/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 max-w-md">
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                    <MapIcon className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4 font-display">
                    Interactive Map
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Visualize all {filtered.length} properties to find the
                    perfect location relative to your campus.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {filtered.slice(0, 6).map((p) => (
                      <div
                        key={p.id}
                        className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
                      >
                        €{pricePerMonth(p.pricePerWeek)}
                      </div>
                    ))}
                  </div>
                  <Button
                    className="mt-8 w-full font-bold py-6 rounded-2xl"
                    onClick={() => setViewMode("grid")}
                  >
                    Switch to Grid View
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
