import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { QuoteForm } from "@/components/site/quote-form";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { services, testimonials, whyChooseUs } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden">
          <div className="container grid gap-14 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
            <div className="space-y-8 animate-fade-up">
              <Badge className="w-fit">Trusted cleaning solutions in Nairobi</Badge>
              <div className="space-y-6">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
                  We deliver spotless environments through professional cleaning
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                  Africleaning Services helps homes, offices, and businesses stay fresh,
                  healthy, and polished with trusted service and attention to detail.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="#quote">
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#quote">Get Free Quote</Link>
                </Button>
              </div>
              <div className="grid gap-4 pt-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-border/70 bg-white/65 p-4 backdrop-blur dark:bg-slate-900/55">
                  <p className="text-3xl font-semibold">12+</p>
                  <p className="text-sm text-muted-foreground">Specialized service lines</p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-white/65 p-4 backdrop-blur dark:bg-slate-900/55">
                  <p className="text-3xl font-semibold">24/7</p>
                  <p className="text-sm text-muted-foreground">Responsive quote support</p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-white/65 p-4 backdrop-blur dark:bg-slate-900/55">
                  <p className="text-3xl font-semibold">100%</p>
                  <p className="text-sm text-muted-foreground">Commitment to satisfaction</p>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-up [animation-delay:120ms]">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 to-blue-500/20 blur-3xl" />
              <Card className="rounded-[2rem] border-white/70 bg-white/85 shadow-soft dark:border-white/10 dark:bg-slate-950/80">
                <CardContent className="p-8">
                  <div className="grid gap-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
                        <Sparkles className="mb-4 h-8 w-8 text-emerald-600" />
                        <h3 className="font-semibold">Residential excellence</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Routine and deep cleaning designed for healthier, more comfortable
                          homes.
                        </p>
                      </div>
                      <div className="rounded-2xl bg-blue-50 p-5 dark:bg-blue-950/30">
                        <ShieldCheck className="mb-4 h-8 w-8 text-blue-600" />
                        <h3 className="font-semibold">Commercial reliability</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Professional support for offices, retail spaces, and business
                          environments.
                        </p>
                      </div>
                    </div>
                    <div className="rounded-[1.5rem] border border-border/60 bg-background/90 p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                            Our promise
                          </p>
                          <h3 className="mt-3 text-2xl font-semibold">
                            Clean spaces that feel cared for
                          </h3>
                        </div>
                        <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 animate-float">
                          <Star className="h-6 w-6" />
                        </div>
                      </div>
                      <Separator className="my-6" />
                      <div className="grid gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span>Professional and reliable team</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span>Flexible solutions for homes and businesses</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span>Detail-driven service with lasting results</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="about" className="container py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="About Africleaning"
              title="Reliable cleaning services with a premium, human touch"
              description="Africleaning Services is a professional cleaning company dedicated to providing reliable, efficient, and high-quality cleaning solutions for residential, commercial, and office spaces."
            />
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="rounded-[1.5rem]">
                <CardContent className="space-y-3 p-6">
                  <h3 className="text-xl font-semibold">Mission</h3>
                  <p className="text-muted-foreground">
                    Deliver dependable, high-quality cleaning services that create clean,
                    healthy, and comfortable environments.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-[1.5rem]">
                <CardContent className="space-y-3 p-6">
                  <h3 className="text-xl font-semibold">Vision</h3>
                  <p className="text-muted-foreground">
                    To become a trusted and recognized cleaning service provider known for
                    reliability and customer satisfaction.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-[1.5rem] md:col-span-2">
                <CardContent className="space-y-4 p-6">
                  <h3 className="text-xl font-semibold">Core Values</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Professionalism", "Reliability", "Quality Service", "Customer Satisfaction"].map(
                      (value) => (
                        <Badge key={value} variant="secondary" className="px-4 py-2 text-sm">
                          {value}
                        </Badge>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="services" className="container py-20">
          <SectionHeading
            eyebrow="Services"
            title="Complete cleaning solutions built for homes, offices, and growing businesses"
            description="Explore our full range of service offerings, each designed to deliver practical value, comfort, and a consistently polished finish."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </section>

        <section id="why-us" className="container py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="A dependable partner for cleaner, healthier, more welcoming spaces"
                description="We combine professionalism, consistency, and practical flexibility so every cleaning engagement feels easy to trust."
              />
              <div className="grid gap-4">
                {whyChooseUs.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 rounded-2xl border border-border/70 bg-white/70 p-5 dark:bg-slate-900/60"
                  >
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-500" />
                    <p className="text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <Card className="rounded-[2rem] border-white/70 bg-gradient-to-br from-emerald-500 to-blue-600 text-white shadow-soft">
              <CardContent className="flex h-full flex-col justify-between gap-10 p-10">
                <div className="space-y-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                    Our Commitment
                  </p>
                  <h3 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                    We are committed to building lasting relationships by providing
                    dependable cleaning services and maintaining the highest standards.
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                    <p className="text-3xl font-semibold">Fast</p>
                    <p className="mt-2 text-sm text-white/80">Responsive quotes and flexible scheduling.</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                    <p className="text-3xl font-semibold">Trusted</p>
                    <p className="mt-2 text-sm text-white/80">Reliable service built on care, consistency, and quality.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="testimonials" className="container py-20">
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients in Nairobi say about working with us"
            description="Realistic feedback inspired by the kind of trust and consistency Africleaning Services is built to deliver."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="rounded-[1.5rem] border-white/70 bg-white/85 dark:border-white/10 dark:bg-slate-950/70"
              >
                <CardContent className="space-y-6 p-6">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="container py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Contact"
                title="Start with a quote and let us tailor the right service for your space"
                description="Tell us what you need and our team will follow up with a practical, affordable solution."
              />
              <div className="grid gap-4">
                <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-white/75 p-5 dark:bg-slate-900/60">
                  <Phone className="h-5 w-5 text-emerald-500" />
                  <span>0723 559525</span>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-white/75 p-5 dark:bg-slate-900/60">
                  <Mail className="h-5 w-5 text-blue-500" />
                  <span>africleaningservice254@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-white/75 p-5 dark:bg-slate-900/60">
                  <MapPin className="h-5 w-5 text-emerald-500" />
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>

            <Card id="quote" className="rounded-[2rem] border-white/70 bg-white/90 shadow-soft dark:border-white/10 dark:bg-slate-950/75">
              <CardContent className="p-8">
                <div className="mb-8 space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                    Quote Form
                  </p>
                  <h3 className="text-3xl font-semibold tracking-tight">Get your free quote</h3>
                  <p className="text-muted-foreground">
                    Share your details and the service you need. We&apos;ll respond with the next
                    steps.
                  </p>
                </div>
                <QuoteForm />
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
