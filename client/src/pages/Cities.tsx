export default function Cities() {
  const cities = [
    { name: "Berlin", country: "Germany", image: "https://images.unsplash.com/photo-1552182528-e5465bc4d63b?w=400&h=250&fit=crop&q=80" },
    { name: "Munich", country: "Germany", image: "https://images.unsplash.com/photo-1524405369122-cdb6e6143e70?w=400&h=250&fit=crop&q=80" },
    { name: "Hamburg", country: "Germany", image: "https://images.unsplash.com/photo-1548442328-2c5aa2d1dd18?w=400&h=250&fit=crop&q=80" },
    { name: "Frankfurt", country: "Germany", image: "https://images.unsplash.com/photo-1577720643272-265e434f7bdf?w=400&h=250&fit=crop&q=80" },
    { name: "Heidelberg", country: "Germany", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&h=250&fit=crop&q=80" },
    { name: "Paris", country: "France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=250&fit=crop&q=80" },
    { name: "Lyon", country: "France", image: "https://images.unsplash.com/photo-1578116505058-78c2592c9b0e?w=400&h=250&fit=crop&q=80" },
    { name: "Toulouse", country: "France", image: "https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=400&h=250&fit=crop&q=80" },
    { name: "Grenoble", country: "France", image: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=400&h=250&fit=crop&q=80" },
    { name: "Amsterdam", country: "Netherlands", image: "https://images.unsplash.com/photo-1489624814173-32ac344df46c?w=400&h=250&fit=crop&q=80" },
    { name: "Rotterdam", country: "Netherlands", image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e7?w=400&h=250&fit=crop&q=80" },
    { name: "Utrecht", country: "Netherlands", image: "https://images.unsplash.com/photo-1546521632-86e512191af1?w=400&h=250&fit=crop&q=80" },
    { name: "Leiden", country: "Netherlands", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&q=80" },
    { name: "Milan", country: "Italy", image: "https://images.unsplash.com/photo-1552832860-e9dc6b6b2a15?w=400&h=250&fit=crop&q=80" },
    { name: "Rome", country: "Italy", image: "https://images.unsplash.com/photo-1552832860-e9dc6b6b2a15?w=400&h=250&fit=crop&q=80" },
    { name: "Bologna", country: "Italy", image: "https://images.unsplash.com/photo-1527529482613-6981efb1901b?w=400&h=250&fit=crop&q=80" },
    { name: "Florence", country: "Italy", image: "https://images.unsplash.com/photo-1493027992990-0dce7a79a1e5?w=400&h=250&fit=crop&q=80" },
    { name: "Barcelona", country: "Spain", image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=250&fit=crop&q=80" },
    { name: "Madrid", country: "Spain", image: "https://images.unsplash.com/photo-1539520596817-31b14f3a0c5b?w=400&h=250&fit=crop&q=80" },
    { name: "Valencia", country: "Spain", image: "https://images.unsplash.com/photo-1581189549788-29c08f2a01fb?w=400&h=250&fit=crop&q=80" },
    { name: "Granada", country: "Spain", image: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=400&h=250&fit=crop&q=80" },
    { name: "Stockholm", country: "Sweden", image: "https://images.unsplash.com/photo-1518998053901-6f3ee8ac2db0?w=400&h=250&fit=crop&q=80" },
    { name: "Copenhagen", country: "Denmark", image: "https://images.unsplash.com/photo-1532274040911-5f39f7daf056?w=400&h=250&fit=crop&q=80" },
    { name: "Helsinki", country: "Finland", image: "https://images.unsplash.com/photo-1548442328-2c5aa2d1dd18?w=400&h=250&fit=crop&q=80" },
  ];

  const groupedByCountry = cities.reduce((acc, city) => {
    if (!acc[city.country]) {
      acc[city.country] = [];
    }
    acc[city.country].push(city);
    return acc;
  }, {} as Record<string, typeof cities>);

  return (
    <div className="container mx-auto py-20 px-4">
      <h1 className="text-4xl font-bold mb-10 text-center">All Cities</h1>

      <div className="space-y-12">
        {Object.entries(groupedByCountry).map(([country, citiesList]) => (
          <div key={country}>
            <h2 className="text-2xl font-semibold mb-6">{country}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {citiesList.map((city) => (
                <a key={city.name} href={`/search?city=${city.name}`} className="block group">
                  <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                      <div className="p-4 w-full">
                        <p className="font-bold text-white text-lg">{city.name}</p>
                        <p className="text-white/80 text-sm">{city.country}</p>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
