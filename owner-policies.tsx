export default function OwnerPolicies() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Owner Policies</h1>

      <p className="text-muted-foreground mb-6">
        Property owners listing homes on Collive Residence must follow our
        platform policies.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        <li>Listings must be accurate and truthful.</li>
        <li>Photos must represent the actual property.</li>
        <li>Pricing must be transparent with no hidden fees.</li>
        <li>Owners must respond to student inquiries promptly.</li>
      </ul>
    </div>
  );
}
