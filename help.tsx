export default function Help() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Help Center</h1>

      <p className="text-muted-foreground mb-6">
        Need help finding accommodation or using our platform? This page answers
        the most common questions students and property owners have.
      </p>

      <div className="space-y-4 text-muted-foreground">
        <p>
          <strong>How do I find housing?</strong>
          <br />
          Use the search page to explore verified student homes by city,
          university proximity, and price.
        </p>

        <p>
          <strong>Are the properties verified?</strong>
          <br />
          Yes. We verify listings before they are shown to students.
        </p>

        <p>
          <strong>How do I contact a property owner?</strong>
          <br />
          Once you find a property you like, you can send an inquiry directly
          through the platform.
        </p>
      </div>
    </div>
  );
}
