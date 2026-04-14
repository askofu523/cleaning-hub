export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" }
] as const;

export const services = [
  {
    slug: "residential-home-cleaning",
    title: "Residential / Home Cleaning",
    description:
      "Consistent home cleaning tailored to busy households, leaving every room fresh, tidy, and comfortable.",
    icon: "Home"
  },
  {
    slug: "office-cleaning",
    title: "Office Cleaning",
    description:
      "Professional office cleaning that supports healthier teams, polished workspaces, and a stronger first impression.",
    icon: "Building2"
  },
  {
    slug: "carpet-cleaning",
    title: "Carpet Cleaning",
    description:
      "Deep carpet care that lifts dirt, odors, and stains while helping extend the life of your flooring.",
    icon: "Sparkles"
  },
  {
    slug: "sofa-upholstery-cleaning",
    title: "Sofa & Upholstery Cleaning",
    description:
      "Fabric-safe upholstery cleaning that restores freshness and removes trapped dust from sofas and soft furnishings.",
    icon: "Sofa"
  },
  {
    slug: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "Intensive top-to-bottom cleaning for spaces that need detailed attention beyond routine maintenance.",
    icon: "ShieldCheck"
  },
  {
    slug: "move-in-move-out-cleaning",
    title: "Move-In / Move-Out Cleaning",
    description:
      "Detailed move cleaning designed to help homes and rentals feel spotless, presentable, and ready for handover.",
    icon: "Truck"
  },
  {
    slug: "mattress-cleaning",
    title: "Mattress Cleaning",
    description:
      "Targeted mattress cleaning that helps remove dust, allergens, and buildup for a cleaner sleeping space.",
    icon: "BedDouble"
  },
  {
    slug: "window-cleaning",
    title: "Window Cleaning",
    description:
      "Clear, streak-free window cleaning for brighter rooms and a polished appearance inside and out.",
    icon: "PanelsTopLeft"
  },
  {
    slug: "laundry-services",
    title: "Laundry Services",
    description:
      "Reliable wash-and-fold support for homes and businesses that need convenient garment care.",
    icon: "Shirt"
  },
  {
    slug: "fumigation-pest-control",
    title: "Fumigation (Pest Control)",
    description:
      "Responsible pest control services that help protect homes and workplaces with practical treatment plans.",
    icon: "Bug"
  },
  {
    slug: "post-construction-cleaning",
    title: "Post-Construction Cleaning",
    description:
      "Thorough post-build cleanup for dust, debris, and finishing residue so your property is ready to use.",
    icon: "Hammer"
  },
  {
    slug: "toilet-washroom-cleaning",
    title: "Toilet / Washroom Cleaning",
    description:
      "Hygiene-focused washroom cleaning that keeps high-use facilities sanitized, fresh, and presentation-ready.",
    icon: "Droplets"
  }
] as const;

export const testimonials = [
  {
    name: "Mercy Wanjiru",
    role: "Homeowner, Kilimani",
    quote:
      "Africleaning made our apartment feel brand new. They were punctual, respectful, and incredibly detailed."
  },
  {
    name: "Brian Otieno",
    role: "Operations Lead, Westlands",
    quote:
      "We needed a dependable office cleaning partner and they delivered. The team is professional and easy to work with."
  },
  {
    name: "Faith Njeri",
    role: "Property Manager, Lavington",
    quote:
      "Their move-out cleaning helped us prepare units faster and impress new tenants right away."
  },
  {
    name: "Daniel Mwangi",
    role: "Retail Owner, Nairobi CBD",
    quote:
      "From carpets to washrooms, everything was handled with care. The service felt premium and efficient."
  }
] as const;

export const whyChooseUs = [
  "Professional and reliable team",
  "Attention to detail on every assignment",
  "Affordable and flexible service plans",
  "Customer satisfaction is always the priority",
  "Fresh, clean, comfortable spaces you can trust"
] as const;

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Book Quote", href: "#quote" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Admin Login", href: "/login" }
] as const;
