export default function Help() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Help Center</h1>

      <p className="text-muted-foreground mb-6">
        Welcome to the Collive Residence Help Center. Here you can find answers
        to common questions about finding and booking student housing.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        How do I find housing?
      </h2>
      <p className="text-muted-foreground">
        Use the Find Housing search tool to explore available properties by
        city, price, and room type.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        Are listings verified?
      </h2>
      <p className="text-muted-foreground">
        Yes. We verify property listings before they are published to ensure
        students get safe and reliable accommodation.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Need more help?</h2>
      <p className="text-muted-foreground">
        Contact us at info@collivestudentaccommodation.com
      </p>
    </div>
  );
}
