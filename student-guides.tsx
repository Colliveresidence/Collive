export default function StudentGuides() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Student Guides</h1>

      <p className="text-muted-foreground mb-6">
        Our guides help international students understand housing options,
        budgeting, and living in a new city.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        <li>How to find affordable student accommodation</li>
        <li>Understanding coliving and shared housing</li>
        <li>Budget planning for international students</li>
        <li>Tips for living in a new country</li>
      </ul>
    </div>
  );
}
