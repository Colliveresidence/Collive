export default function HowToBook() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">How to Book</h1>

      <p className="text-muted-foreground mb-6">
        Booking student accommodation with Collive Residence is simple and
        secure.
      </p>

      <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
        <li>Search for available housing in your preferred city.</li>
        <li>Filter results based on price, room type, and amenities.</li>
        <li>Select a property and review the details.</li>
        <li>Send an inquiry or request booking.</li>
        <li>Confirm your stay with the property owner.</li>
      </ol>
    </div>
  );
}
