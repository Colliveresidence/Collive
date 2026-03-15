export default function Pricing() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Pricing</h1>

      <p className="text-muted-foreground mb-6">
        Listing your property on Collive Residence is simple and transparent.
      </p>

      <div className="space-y-4 text-muted-foreground">
        <p>
          <strong>Basic Listing</strong> – Free
        </p>
        <p>
          <strong>Featured Listing</strong> – Premium placement on homepage
        </p>
        <p>
          <strong>Booking Commission</strong> – Small fee applied on successful
          bookings
        </p>
      </div>
    </div>
  );
}
