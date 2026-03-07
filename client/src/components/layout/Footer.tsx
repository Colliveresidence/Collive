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
            <h3 className="font-semibold text-foreground mb-4">For Students</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/search" className="hover:text-primary transition-colors">Find Housing</Link></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">How to Book</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Student Guides</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Help Center</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">For Owners</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/dashboard/owner" className="hover:text-primary transition-colors">List Your Property</Link></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Owner Policies</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Pricing</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Owner Support</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-primary transition-colors cursor-pointer">About Us</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Careers</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span></li>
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
