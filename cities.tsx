export default function Cities() {
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-4xl font-bold mb-10">All Cities</h1>

      <div className="space-y-10">
        {/* Germany */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Germany</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Berlin" className="block">
              <img
                src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80"
                alt="Berlin"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Berlin</p>
            </a>

            <a href="/search?city=Munich" className="block">
              <img
                src="https://images.unsplash.com/photo-1505765050516-f72dcac9c60b?w=800&q=80"
                alt="Munich"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Munich</p>
            </a>

            <a href="/search?city=Hamburg" className="block">
              <img
                src="https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&q=80"
                alt="Hamburg"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Hamburg</p>
            </a>

            <a href="/search?city=Frankfurt" className="block">
              <img
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&q=80"
                alt="Frankfurt"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Frankfurt</p>
            </a>
          </div>
        </div>

        {/* France */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">France</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Lyon" className="block">
              <img
                src="https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800&q=80"
                alt="Lyon"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Lyon</p>
            </a>

            <a href="/search?city=Toulouse" className="block">
              <img
                src="https://images.unsplash.com/photo-1580657018950-c7f7b3a6f6d9?w=800&q=80"
                alt="Toulouse"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Toulouse</p>
            </a>
          </div>
        </div>

        {/* Netherlands */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Netherlands</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Amsterdam" className="block">
              <img
                src="https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80"
                alt="Amsterdam"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Amsterdam</p>
            </a>

            <a href="/search?city=Rotterdam" className="block">
              <img
                src="https://images.unsplash.com/photo-1565610222536-ef125c59da2e?w=800&q=80"
                alt="Rotterdam"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Rotterdam</p>
            </a>

            <a href="/search?city=Utrecht" className="block">
              <img
                src="https://images.unsplash.com/photo-1590332760958-73d3a3a8c9e8?w=800&q=80"
                alt="Utrecht"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Utrecht</p>
            </a>

            <a href="/search?city=Leiden" className="block">
              <img
                src="https://images.unsplash.com/photo-1593338478072-9c9d8c4e1b43?w=800&q=80"
                alt="Leiden"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Leiden</p>
            </a>
          </div>
        </div>

        {/* Italy */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Italy</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Milan" className="block">
              <img
                src="https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80"
                alt="Milan"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Milan</p>
            </a>

            <a href="/search?city=Rome" className="block">
              <img
                src="https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80"
                alt="Rome"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Rome</p>
            </a>

            <a href="/search?city=Bologna" className="block">
              <img
                src="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80"
                alt="Bologna"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Bologna</p>
            </a>

            <a href="/search?city=Florence" className="block">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
                alt="Florence"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Florence</p>
            </a>
          </div>
        </div>

        {/* Spain */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Spain</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Madrid" className="block">
              <img
                src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80"
                alt="Madrid"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Madrid</p>
            </a>

            <a href="/search?city=Valencia" className="block">
              <img
                src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80"
                alt="Valencia"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Valencia</p>
            </a>

            <a href="/search?city=Granada" className="block">
              <img
                src="https://images.unsplash.com/photo-1591343395902-1b4d0c1c9f2b?w=800&q=80"
                alt="Granada"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Granada</p>
            </a>
          </div>
        </div>

        {/* Scandinavia */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Scandinavia</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Stockholm" className="block">
              <img
                src="https://images.unsplash.com/photo-1509358273865-91b24f79c3a5?w=800&q=80"
                alt="Stockholm"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Stockholm</p>
            </a>

            <a href="/search?city=Copenhagen" className="block">
              <img
                src="https://images.unsplash.com/photo-1500048993959-d23a436266cf?w=800&q=80"
                alt="Copenhagen"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Copenhagen</p>
            </a>

            <a href="/search?city=Helsinki" className="block">
              <img
                src="https://images.unsplash.com/photo-1559634889-1c2d9f6f5f9a?w=800&q=80"
                alt="Helsinki"
                className="w-full h-40 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Helsinki</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
