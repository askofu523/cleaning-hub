import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { quickLinks } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-slate-950 text-slate-100">
      <div className="container grid gap-12 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Africleaning Services</h3>
          <p className="max-w-md text-sm text-slate-300">
            Premium cleaning services for homes, offices, and businesses across Nairobi,
            Kenya.
          </p>
          <div className="flex gap-3">
            <Link
              href="https://facebook.com"
              className="rounded-full border border-slate-800 p-2 transition hover:border-emerald-500 hover:text-emerald-400"
            >
              <Facebook className="h-4 w-4" />
            </Link>
            <Link
              href="https://instagram.com"
              className="rounded-full border border-slate-800 p-2 transition hover:border-blue-500 hover:text-blue-400"
            >
              <Instagram className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Quick Links
          </h4>
          <div className="flex flex-col gap-3 text-sm text-slate-300">
            {quickLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-300">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Contact
          </h4>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-emerald-400" />
            <span>0723 559525</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-blue-400" />
            <span>africleaningservice254@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
