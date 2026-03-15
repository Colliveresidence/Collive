export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

      <p className="text-muted-foreground mb-4">
        Collive Residence values the privacy of its users. This policy explains
        how we collect, use, and protect your information when you use our
        platform.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        Information We Collect
      </h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-2">
        <li>Name and contact information</li>
        <li>Email address</li>
        <li>Housing preferences and search activity</li>
        <li>Payment information processed via Razorpay</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">How We Use Your Data</h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-2">
        <li>To provide housing search services</li>
        <li>To connect students with property owners</li>
        <li>To process transactions securely</li>
        <li>To improve the platform experience</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Payment Information</h2>
      <p className="text-muted-foreground">
        Payments made through the platform are securely processed by Razorpay.
        Collive Residence does not store sensitive payment card information.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Data Protection</h2>
      <p className="text-muted-foreground">
        We implement security measures to protect user information from
        unauthorized access or misuse.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Contact</h2>
      <p className="text-muted-foreground">
        For privacy-related questions contact:
        info@collivestudentaccommodation.com
      </p>
    </div>
  );
}
