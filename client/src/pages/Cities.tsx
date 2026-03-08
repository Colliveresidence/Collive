export default function Cities() {
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-4xl font-bold mb-10">All Cities</h1>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-3">Germany</h2>
          <div className="flex gap-4 flex-wrap">
            <a href="/search?city=Berlin">Berlin</a>
            <a href="/search?city=Munich">Munich</a>
            <a href="/search?city=Frankfurt">Frankfurt</a>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">Spain</h2>
          <div className="flex gap-4 flex-wrap">
            <a href="/search?city=Barcelona">Barcelona</a>
            <a href="/search?city=Madrid">Madrid</a>
            <a href="/search?city=Valencia">Valencia</a>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">Netherlands</h2>
          <div className="flex gap-4 flex-wrap">
            <a href="/search?city=Amsterdam">Amsterdam</a>
            <a href="/search?city=Rotterdam">Rotterdam</a>
            <a href="/search?city=Utrecht">Utrecht</a>
          </div>
        </div>
      </div>
    </div>
  );
}
