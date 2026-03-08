export default function Cities() {
  const cities = [
    { name: "Berlin", country: "Germany", imageId: 10 },
    { name: "Munich", country: "Germany", imageId: 20 },
    { name: "Hamburg", country: "Germany", imageId: 30 },
    { name: "Frankfurt", country: "Germany", imageId: 40 },
    { name: "Heidelberg", country: "Germany", imageId: 50 },
    { name: "Paris", country: "France", imageId: 60 },
    { name: "Lyon", country: "France", imageId: 70 },
    { name: "Toulouse", country: "France", imageId: 80 },
    { name: "Grenoble", country: "France", imageId: 90 },
    { name: "Amsterdam", country: "Netherlands", imageId: 100 },
    { name: "Rotterdam", country: "Netherlands", imageId: 110 },
    { name: "Utrecht", country: "Netherlands", imageId: 120 },
    { name: "Leiden", country: "Netherlands", imageId: 130 },
    { name: "Milan", country: "Italy", imageId: 140 },
    { name: "Rome", country: "Italy", imageId: 150 },
    { name: "Bologna", country: "Italy", imageId: 160 },
    { name: "Florence", country: "Italy", imageId: 170 },
    { name: "Barcelona", country: "Spain", imageId: 180 },
    { name: "Madrid", country: "Spain", imageId: 190 },
    { name: "Valencia", country: "Spain", imageId: 200 },
    { name: "Granada", country: "Spain", imageId: 210 },
    { name: "Stockholm", country: "Sweden", imageId: 220 },
    { name: "Copenhagen", country: "Denmark", imageId: 230 },
    { name: "Helsinki", country: "Finland", imageId: 240 },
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
                  <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-300">
                    <img
                      src={`https://picsum.photos/400/250?random=${city.imageId}`}
                      alt={city.name}
                      width="400"
                      height="250"
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 flex items-end">
                      <div className="p-4 w-full">
                        <p className="font-bold text-white text-lg">{city.name}</p>
                        <p className="text-white/90 text-sm">{city.country}</p>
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
