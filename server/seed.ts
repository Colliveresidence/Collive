import { db } from "./db";
import { properties, users } from "@shared/schema";
import { sql } from "drizzle-orm";
import bcrypt from "bcryptjs";

const seedProperties = [
  {
    title: "Bright single bedroom near Cidade Universitária",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 115,
    roomType: "Private Room",
    description: "A cozy and bright single bedroom in a shared apartment, located just 5 minutes from Cidade Universitária. Fully furnished with a desk, wardrobe, and comfortable bed. Shared kitchen and bathroom with two other students. Bills included.",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    amenities: ["WiFi", "Desk", "Bills Included", "Furnished"],
    university: "University of Lisbon",
    distanceToUni: "0.5 km",
    rating: 4.8,
    reviewCount: 24,
  },
  {
    title: "Modern Studio in Saldanha",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 215,
    roomType: "Entire Studio",
    description: "Brand new studio apartment in the heart of Saldanha, one of Lisbon's most central neighborhoods. Features a fully equipped kitchenette, modern bathroom, and a spacious living/sleeping area with a queen bed. Walking distance to Instituto Superior Técnico.",
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    amenities: ["AC", "Balcony", "WiFi", "Washing Machine", "Elevator"],
    university: "Instituto Superior Técnico",
    distanceToUni: "1.2 km",
    rating: 4.9,
    reviewCount: 18,
  },
  {
    title: "Shared Room in Student Residence",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 85,
    roomType: "Shared Room",
    description: "Affordable shared room in a modern student residence near Universidade Nova. Share with one other student. Access to study rooms, gym, common areas and regular social events. Perfect for students on a budget who want to meet others.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    amenities: ["Gym", "Study Room", "Social Events", "Laundry"],
    university: "Universidade Nova de Lisboa",
    distanceToUni: "0.3 km",
    rating: 4.2,
    reviewCount: 42,
  },
  {
    title: "Sunny Private Room in Downtown Baixa",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 150,
    roomType: "Private Room",
    description: "Charming private room in a beautifully renovated apartment in Baixa, Lisbon's historic downtown. High ceilings, natural light, and traditional Portuguese tiles. Shared modern kitchen and bathroom. Close to all transport links.",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    amenities: ["Elevator", "Furnished", "WiFi", "Central Location"],
    university: "ISCTE - University Institute of Lisbon",
    distanceToUni: "2.0 km",
    rating: 4.7,
    reviewCount: 31,
  },
  {
    title: "Premium Apartment in Príncipe Real",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 280,
    roomType: "Entire Apartment",
    description: "Luxurious 1-bedroom apartment in the trendy Príncipe Real neighborhood. Features a fully equipped kitchen, spacious living room, private bathroom, and a small terrace with garden views. Walking distance to cafés, restaurants, and the botanical garden.",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    amenities: ["Fast WiFi", "Weekly Cleaning", "Terrace", "Dishwasher", "AC"],
    university: "University of Lisbon",
    distanceToUni: "1.8 km",
    rating: 5.0,
    reviewCount: 12,
  },
  {
    title: "Cozy Room in Arroios Shared House",
    city: "Lisbon",
    country: "Portugal",
    pricePerWeek: 105,
    roomType: "Private Room",
    description: "A warm and welcoming private room in a shared house in the multicultural Arroios neighborhood. Live with 3 other international students. Fully equipped shared kitchen, living room with TV, and garden terrace. Great public transport connections.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
    amenities: ["Garden", "Bills Included", "Furnished", "Laundry"],
    university: "Instituto Superior Técnico",
    distanceToUni: "1.5 km",
    rating: 4.4,
    reviewCount: 27,
  },
  {
    title: "Student Studio near Polytechnic Institute",
    city: "Barcelona",
    country: "Spain",
    pricePerWeek: 195,
    roomType: "Entire Studio",
    description: "Modern and compact studio apartment near Universitat Politècnica de Catalunya. Features a comfortable bed, study area, ensuite bathroom, and a small kitchenette. Perfect for focused students who want their own space.",
    imageUrl: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    amenities: ["WiFi", "AC", "Furnished", "Elevator"],
    university: "Universitat Politècnica de Catalunya",
    distanceToUni: "0.8 km",
    rating: 4.6,
    reviewCount: 15,
  },
  {
    title: "Double Room in Gracia Neighborhood",
    city: "Barcelona",
    country: "Spain",
    pricePerWeek: 135,
    roomType: "Private Room",
    description: "Spacious double room in the charming Gracia neighborhood. The apartment is shared with two other students. Enjoy the local markets, indie boutiques, and lively café culture right outside your door. 15 minutes by metro to UB campus.",
    imageUrl: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    amenities: ["Balcony", "WiFi", "Furnished", "Bills Included"],
    university: "University of Barcelona",
    distanceToUni: "2.5 km",
    rating: 4.5,
    reviewCount: 33,
  },
  {
    title: "Kreuzberg Loft near TU Berlin",
    city: "Berlin",
    country: "Germany",
    pricePerWeek: 160,
    roomType: "Private Room",
    description: "Stylish loft-style room in a converted factory building in Kreuzberg. High ceilings, exposed brick walls, and large windows. Shared with two creative professionals. Fast WiFi and dedicated workspace. 12-minute bike ride to TU Berlin campus.",
    imageUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    amenities: ["Fast WiFi", "Workspace", "Bike Storage", "Laundry"],
    university: "TU Berlin",
    distanceToUni: "2.0 km",
    rating: 4.8,
    reviewCount: 19,
  },
  {
    title: "Compact Studio in Mitte",
    city: "Berlin",
    country: "Germany",
    pricePerWeek: 190,
    roomType: "Entire Studio",
    description: "Minimalist studio apartment in central Mitte, Berlin. Includes a sleeping area, small kitchen with everything you need, and a private bathroom. Directly on the U-Bahn line, making all Berlin universities easily accessible.",
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
    amenities: ["Central", "WiFi", "Furnished", "Public Transport"],
    university: "Humboldt University",
    distanceToUni: "1.0 km",
    rating: 4.3,
    reviewCount: 22,
  },
  {
    title: "Canal-side Room in Jordaan",
    city: "Amsterdam",
    country: "Netherlands",
    pricePerWeek: 220,
    roomType: "Private Room",
    description: "Beautiful private room overlooking the canals in Amsterdam's historic Jordaan neighborhood. Share a spacious apartment with one other student. Dutch-style interior with modern amenities. 10 minutes by bike to University of Amsterdam.",
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    amenities: ["Canal View", "WiFi", "Furnished", "Bike Included"],
    university: "University of Amsterdam",
    distanceToUni: "1.5 km",
    rating: 4.9,
    reviewCount: 14,
  },
  {
    title: "Budget Student Pod in Amsterdam Zuid",
    city: "Amsterdam",
    country: "Netherlands",
    pricePerWeek: 130,
    roomType: "Dormitory",
    description: "Modern student housing pod in Amsterdam Zuid, near the VU campus. Each pod includes a single bed, storage, desk, and privacy curtain. Shared bathrooms and kitchen. Common areas include a study room and social lounge.",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    amenities: ["Study Room", "Social Lounge", "Laundry", "Bike Parking"],
    university: "VU Amsterdam",
    distanceToUni: "0.4 km",
    rating: 4.0,
    reviewCount: 56,
  },
];

export async function seedDatabase() {
  const existing = await db.select({ count: sql<number>`count(*)` }).from(properties);
  if (Number(existing[0].count) > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("Seeding database with property data...");

  const hashedPassword = await bcrypt.hash("password123", 10);

  const [owner] = await db.insert(users).values({
    name: "Maria Garcia",
    email: "maria@collive.com",
    password: hashedPassword,
    role: "owner",
  }).returning();

  await db.insert(users).values({
    name: "John Doe",
    email: "john@student.com",
    password: hashedPassword,
    role: "student",
  });

  for (const prop of seedProperties) {
    await db.insert(properties).values({
      ...prop,
      ownerId: owner.id,
    });
  }

  console.log(`Seeded ${seedProperties.length} properties and 2 users.`);
}
