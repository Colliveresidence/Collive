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
              <li><a href="#" className="opacity-50 cursor-not-allowed">How to Book</a></li>
              <li><a href="#" className="opacity-50 cursor-not-allowed">Student Guides</a></li>
              <li><a href="#" className="opacity-50 cursor-not-allowed">Help Center</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Owners</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/dashboard/owner">List Your Property</Link></li>
              <li><a href="#" className="opacity-50 cursor-not-allowed">Owner Policies</a></li>
              <li><a href="#" className="opacity-50 cursor-not-allowed">Pricing</a></li>
              <li><a href="#" className="opacity-50 cursor-not-allowed">Owner Support</a></li>
            </ul>
          </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href="#" className="opacity-50 cursor-not-allowed">About Us</a></li>
            <li><a href="#" className="opacity-50 cursor-not-allowed">Careers</a></li>
            <li><a href="#" className="opacity-50 cursor-not-allowed">Terms of Service</a></li>
            <li><a href="#" className="opacity-50 cursor-not-allowed">Privacy Policy</a></li>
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
