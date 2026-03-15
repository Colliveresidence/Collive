export default function About() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">About Collive Residence</h1>

      <p className="text-muted-foreground mb-4">
        Collive Residence is a platform designed to help students find safe,
        reliable and comfortable housing near universities across the world.
      </p>

      <p className="text-muted-foreground mb-4">
        Our mission is to simplify the housing search process for students by
        connecting them with verified property owners offering student-friendly
        accommodation.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">What We Do</h2>

      <ul className="list-disc pl-6 text-muted-foreground space-y-2">
        <li>Provide verified student housing listings</li>
        <li>Connect property owners with international students</li>
        <li>Offer transparent pricing and property information</li>
        <li>Support safe and secure housing bookings</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Our Vision</h2>

      <p className="text-muted-foreground">
        We aim to become a trusted global marketplace for student housing,
        helping students easily discover accommodation while enabling property
        owners to reach international tenants.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Contact</h2>

      <p className="text-muted-foreground">
        Email: info@collivestudentaccommodation.com
      </p>
    </div>
  );
}
