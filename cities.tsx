import frankfurt from "@/assets/cities/florian-wehde-1uWanm...jpg";
import munich from "@/assets/cities/heliao-WlfOn...jpg";
import berlin from "@/assets/cities/jan-philipp-thiele...jpg";

export default function Cities() {
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-4xl font-bold mb-10">All Cities</h1>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-3">Germany</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <a href="/search?city=Berlin" className="block">
              <img
                src={berlin}
                className="w-full h-40 object-cover rounded-xl shadow hover:shadow-lg hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Berlin</p>
            </a>

            <a href="/search?city=Munich" className="block">
              <img
                src={munich}
                className="w-full h-40 object-cover rounded-xl shadow hover:shadow-lg hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Munich</p>
            </a>

            <a href="/search?city=Frankfurt" className="block">
              <img
                src={frankfurt}
                className="w-full h-40 object-cover rounded-xl shadow hover:shadow-lg hover:scale-105 transition"
              />
              <p className="mt-2 font-medium">Frankfurt</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
