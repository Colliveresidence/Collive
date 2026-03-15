export default function Pricing() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Pricing</h1>

      <p className="text-muted-foreground mb-6">
        Listing properties on Collive Residence is simple and transparent.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        <li>Basic listing: Free</li>
        <li>Featured property placement: Premium option</li>
        <li>Commission may apply for confirmed bookings</li>
      </ul>
    </div>
  );
}
