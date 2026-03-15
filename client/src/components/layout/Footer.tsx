import { Link } from "wouter";
import { HomeIcon, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 text-muted-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-foreground mb-4">
              <HomeIcon className="h-6 w-6 text-secondary" />
              Collive
            </Link>
            <p className="text-sm mb-4">
              Making studying abroad feel like home. The modern marketplace for student accommodation.
            </p>
            <div className="flex gap-4">
              <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <Facebook className="h-5 w-5" />
              </span>
              <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <Twitter className="h-5 w-5" />
              </span>
              <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <Instagram className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Students</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/search">Find Housing</Link></li>
              <li><Link href="/how-to-book">How to Book</Link></li>
              <li><Link href="/student-guides">Student Guides</Link></li>
              <li><Link href="/help">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Owners</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/list-property">List Your Property</Link></li>
              <li><Link href="/owner-policies">Owner Policies</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/owner-support">Owner Support</Link></li>
            </ul>
          </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Collive. All rights reserved.</p>
          <div className="flex gap-4">
            <span>English (US)</span>
            <span>EUR (€)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
