export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

      <p className="text-muted-foreground mb-4">
        Collive Residence values your privacy and is committed to protecting
        your personal information.
      </p>

      <ul className="list-disc pl-6 text-muted-foreground space-y-2">
        <li>
          We collect basic information such as name, email, and preferences for
          accommodation.
        </li>
        <li>Your information will never be sold to third parties.</li>
        <li>We use secure technologies to store and protect all user data.</li>
        <li>
          Information may be shared with property owners only when necessary for
          booking purposes.
        </li>
      </ul>
    </div>
  );
}
