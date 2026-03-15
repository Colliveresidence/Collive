import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

import { universities } from "../../../universities";
import { api } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Search,
  MapPin,
  Building,
  ArrowRight,
  ShieldCheck,
  Clock,
  HeartHandshake,
} from "lucide-react";

import city1 from "../assets/city-1_1.jpg";
import city2 from "../assets/city-1_2.jpg";
import city3 from "../assets/city-1_3.jpg";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchValue, setSearchValue] = useState("");

  const { data: featuredProperties = [] } = useQuery({
    queryKey: ["/api/properties"],
    queryFn: () => api.getProperties(),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const query = searchValue.trim().toLowerCase();

    if (!query) {
      setLocation("/search");
      return;
    }

    const cities = [
      "berlin",
      "munich",
      "paris",
      "amsterdam",
      "barcelona",
      "milan",
      "rome",
    ];

    const cityMatch = cities.find((c) => c === query);

    const uniMatch = universities.find((u) => u.name.toLowerCase() === query);

    if (cityMatch) {
      setLocation(`/search?city=${cityMatch}`);
      return;
    }

    if (uniMatch) {
      const slug = uniMatch.name.toLowerCase().replace(/\s+/g, "-");

      setLocation(`/university/${slug}`);
      return;
    }

    setLocation(`/search?q=${query}`);
  };

  const cities = [
    {
      name: "Barcelona, Spain",
      img: city1,
      uni: "4 Universities",
      price: "From €450/mo",
    },
    {
      name: "Berlin, Germany",
      img: city2,
      uni: "6 Universities",
      price: "From €500/mo",
    },
    {
      name: "Amsterdam, Netherlands",
      img: city3,
      uni: "3 Universities",
      price: "From €600/mo",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-36 overflow-hidden bg-background">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Find Your Home Away From Home
          </h1>

          <p className="text-lg text-muted-foreground mb-8">
            Discover verified student housing across Europe.
          </p>

          {/* SEARCH BAR */}
          <div className="bg-card p-2 rounded-2xl shadow-xl max-w-3xl">
            <form
              onSubmit={handleSearch}
              className="flex flex-col md:flex-row gap-2"
            >
              <div className="flex-1 flex items-center bg-muted rounded-xl px-4 py-3">
                <Search className="h-5 w-5 mr-3 text-muted-foreground" />

                <Input
                  type="text"
                  placeholder="Search city, university, or country..."
                  className="border-0 bg-transparent shadow-none"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>

              <Button type="submit" size="lg" className="rounded-xl px-8">
                Find Housing
              </Button>
            </form>
          </div>

          <div className="mt-6 flex gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              Verified Hosts
            </span>

            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-blue-500" />
              24/7 Support
            </span>

            <span className="flex items-center gap-1">
              <HeartHandshake className="h-4 w-4 text-red-500" />
              Easy Booking
            </span>
          </div>
        </div>
      </section>

      {/* POPULAR CITIES */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10">Explore Popular Cities</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cities.map((city, i) => (
              <Link key={i} href={`/search?city=${city.name.split(",")[0]}`}>
                <div className="group cursor-pointer rounded-2xl overflow-hidden shadow">
                  <img
                    src={city.img}
                    alt={city.name}
                    className="w-full h-60 object-cover"
                  />

                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-lg">{city.name}</h3>

                    <p className="text-sm text-muted-foreground">{city.uni}</p>

                    <p className="text-sm text-primary">{city.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/cities">
              <Button variant="outline" size="lg" className="rounded-xl">
                See More Cities <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* STUDENT LEAD FORM */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Get Personalized Housing Recommendations
          </h2>

          <div className="max-w-2xl mx-auto bg-card p-8 rounded-2xl shadow-lg">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                
                try {
                  const response = await fetch("/api/student-lead", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      name: formData.get("name"),
                      email: formData.get("email"),
                      countryCode: formData.get("countryCode"),
                      phoneNumber: formData.get("phoneNumber"),
                      university: formData.get("university"),
                      city: formData.get("city"),
                      budget: formData.get("budget"),
                      moveDate: formData.get("moveDate"),
                    }),
                  });

                  if (response.ok) {
                    alert("Thank you! We'll send recommendations to your email soon.");
                    (e.target as HTMLFormElement).reset();
                  }
                } catch (error) {
                  console.error("Error submitting form:", error);
                  alert("Error submitting form. Please try again.");
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  className="rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Country Code</label>
                  <Input
                    type="text"
                    name="countryCode"
                    placeholder="+1"
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Your phone number"
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">University</label>
                  <Input
                    type="text"
                    name="university"
                    placeholder="Your university"
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <Input
                    type="text"
                    name="city"
                    placeholder="City"
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget</label>
                  <Input
                    type="text"
                    name="budget"
                    placeholder="e.g., €400-600"
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Move Date</label>
                  <Input
                    type="date"
                    name="moveDate"
                    className="rounded-xl"
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full rounded-xl">
                Get Recommendations
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
