export default function Cities() {
  const cities = [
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

  const groupedByCountry = cities.reduce((acc, city) => {
    if (!acc[city.country]) {
      acc[city.country] = [];
    }
    acc[city.country].push(city);
    return acc;
  }, {} as Record<string, typeof cities>);

  const getImageUrl = (cityName: string) => {
    return `https://source.unsplash.com/400x250/?${cityName},city`;
  };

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
                  <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-200">
                    <img
                      src={getImageUrl(city.name)}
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
