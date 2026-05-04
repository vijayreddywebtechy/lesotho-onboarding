"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  CircleUserRound,
  Lock,
  Menu,
  Search,
  X,
} from "lucide-react";
import logo from "@/assets/images/logos/standardbank-logo.svg";

const globalLinks = [
  { label: "Global label 1", href: "#" },
  { label: "Global label 2", href: "#" },
  { label: "Global label 3", href: "#" },
  { label: "Global label 4", href: "#" },
  ];

const navLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Page 1", href: "/events" },
  { label: "Page 2", href: "/insights" },
  { label: "Page 3", href: "/qr-check-in" },
  { label: "Page 4", href: "/campaigns" },
];

const navLinkClass =
  "px-4 py-2.5 text-sm font-normal text-white transition-colors hover:bg-th-primary-500";
const navLinkActiveClass =
  "px-4 py-2.5 text-sm font-normal text-white font-medium bg-th-primary-500";

function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = () => router.push("/");

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-white">
        <div className="flex items-center justify-between h-10 px-3 md:px-6">
          <Link href="/" className="text-primary text-sm">
            <span className="font-medium">Product</span>Name
          </Link>
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Global links"
          >
            {globalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-th-gray-800 text-xs hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Bar */}
      <div className="bg-primary">
        <div className="px-3 md:px-6 flex items-center justify-between h-16">
          <Link href="/" aria-label="Home">
            <Image src={logo} alt="Standard Bank" height={40} priority />
          </Link>

          {/* Desktop user actions */}
          <div className="hidden md:flex items-center h-full">
            {/* <button
              type="button"
              aria-label="Search"
              className="h-full px-4 flex items-center text-white hover:bg-primary-900"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button> */}

            <button
              type="button"
              className="h-full p-4 flex items-center gap-2 text-white text-xs tracking-wider font-normal hover:bg-th-primary-900 transition-colors"
            >
              <CircleUserRound className="h-5 w-5" strokeWidth={1.5} />
              <span>Username</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            <button
              type="button"
              className="bg-th-primary-600 h-full p-4 flex items-center gap-2 text-white text-xs font-normal hover:bg-th-primary-900 transition-colors"
              onClick={handleSignOut}
            >
              <Lock className="h-5 w-5" strokeWidth={1.5} />
              <span>SIGN OUT</span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-white p-1"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-th-primary-600">
        <div className="px-3 md:px-6 hidden md:flex items-center justify-between">
          <nav className="flex items-center" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={
                  pathname === link.href ? navLinkActiveClass : navLinkClass
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="#" className={navLinkClass}>
            Quick link 1
          </Link>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-th-primary-600">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={
                  pathname === link.href ? navLinkActiveClass : navLinkClass
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#"
              className={navLinkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Quick link 1
            </Link>
          </nav>

          {/* Mobile user actions */}
          <div className="border-t border-white/20 px-4 py-3 flex items-center gap-4">
            <button
              type="button"
              className="flex items-center gap-2 text-white text-xs tracking-wide"
            >
              <CircleUserRound className="h-5 w-5" />
              <span>Username</span>
            </button>

            <div className="w-px h-6 bg-white/30" />

            <button
              type="button"
              className="flex items-center gap-2 text-white text-xs font-normal"
            >
              <Lock className="h-5 w-5" />
              <span>SIGN OUT</span>
            </button>
          </div>

          {/* Mobile global links */}
          <div className="border-t border-white px-4 py-3 flex flex-wrap gap-x-6 gap-y-2">
            {globalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-normal text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
