export default function OwnerPolicies() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Owner Policies</h1>

      <p className="text-muted-foreground mb-6">
        Property owners listing homes on Collive Residence must follow our
        platform guidelines.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        <li>All listings must be genuine and accurate.</li>
        <li>Pricing and availability must be kept up to date.</li>
        <li>Owners must respond to student inquiries promptly.</li>
        <li>Any fraudulent activity will result in account suspension.</li>
      </ul>
    </div>
  );
}
