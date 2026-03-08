export default function Cities() {
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-4xl font-bold mb-10">All Cities</h1>

      <div className="space-y-12">
        {/* Germany */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Germany</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="/search?city=Berlin" className="block">
              <img
                src="https://source.unsplash.com/800x600/?berlin,germany,city"
                alt="Berlin"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Berlin</p>
            </a>

            <a href="/search?city=Munich" className="block">
              <img
                src="https://source.unsplash.com/800x600/?munich,germany"
                alt="Munich"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Munich</p>
            </a>

            <a href="/search?city=Hamburg" className="block">
              <img
                src="https://source.unsplash.com/800x600/?hamburg,germany"
                alt="Hamburg"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Hamburg</p>
            </a>

            <a href="/search?city=Frankfurt" className="block">
              <img
                src="https://source.unsplash.com/800x600/?frankfurt,germany"
                alt="Frankfurt"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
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
                src="https://source.unsplash.com/800x600/?lyon,france"
                alt="Lyon"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Lyon</p>
            </a>

            <a href="/search?city=Toulouse" className="block">
              <img
                src="https://source.unsplash.com/800x600/?toulouse,france"
                alt="Toulouse"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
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
                src="https://source.unsplash.com/800x600/?amsterdam,netherlands"
                alt="Amsterdam"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Amsterdam</p>
            </a>

            <a href="/search?city=Rotterdam" className="block">
              <img
                src="https://source.unsplash.com/800x600/?rotterdam,netherlands"
                alt="Rotterdam"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Rotterdam</p>
            </a>

            <a href="/search?city=Utrecht" className="block">
              <img
                src="https://source.unsplash.com/800x600/?utrecht,netherlands"
                alt="Utrecht"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Utrecht</p>
            </a>

            <a href="/search?city=Leiden" className="block">
              <img
                src="https://source.unsplash.com/800x600/?leiden,netherlands"
                alt="Leiden"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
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
                src="https://source.unsplash.com/800x600/?milan,italy"
                alt="Milan"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Milan</p>
            </a>

            <a href="/search?city=Rome" className="block">
              <img
                src="https://source.unsplash.com/800x600/?rome,italy"
                alt="Rome"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Rome</p>
            </a>

            <a href="/search?city=Bologna" className="block">
              <img
                src="https://source.unsplash.com/800x600/?bologna,italy"
                alt="Bologna"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Bologna</p>
            </a>

            <a href="/search?city=Florence" className="block">
              <img
                src="https://source.unsplash.com/800x600/?florence,italy"
                alt="Florence"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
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
                src="https://source.unsplash.com/800x600/?madrid,spain"
                alt="Madrid"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Madrid</p>
            </a>

            <a href="/search?city=Valencia" className="block">
              <img
                src="https://source.unsplash.com/800x600/?valencia,spain"
                alt="Valencia"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Valencia</p>
            </a>

            <a href="/search?city=Granada" className="block">
              <img
                src="https://source.unsplash.com/800x600/?granada,spain"
                alt="Granada"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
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
                src="https://source.unsplash.com/800x600/?stockholm,sweden"
                alt="Stockholm"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Stockholm</p>
            </a>

            <a href="/search?city=Copenhagen" className="block">
              <img
                src="https://source.unsplash.com/800x600/?copenhagen,denmark"
                alt="Copenhagen"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Copenhagen</p>
            </a>

            <a href="/search?city=Helsinki" className="block">
              <img
                src="https://source.unsplash.com/800x600/?helsinki,finland"
                alt="Helsinki"
                className="w-full h-44 object-cover rounded-xl shadow hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Helsinki</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
