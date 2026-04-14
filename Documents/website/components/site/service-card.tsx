import Link from "next/link";
import {
  BedDouble,
  Bug,
  Building2,
  Droplets,
  Hammer,
  Home,
  PanelsTopLeft,
  ShieldCheck,
  Shirt,
  Sofa,
  Sparkles,
  Truck,
  type LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap: Record<string, LucideIcon> = {
  BedDouble,
  Bug,
  Building2,
  Droplets,
  Hammer,
  Home,
  PanelsTopLeft,
  ShieldCheck,
  Shirt,
  Sofa,
  Sparkles,
  Truck
};

export function ServiceCard({
  title,
  description,
  icon
}: {
  title: string;
  description: string;
  icon: string;
}) {
  const Icon = iconMap[icon] ?? Sparkles;

  return (
    <Card className="group h-full rounded-xl border-white/60 bg-white/70 transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-slate-900/70">
      <CardHeader className="space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/15 to-blue-500/15 text-emerald-600">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <Button asChild variant="outline" className="w-full">
          <Link href="#quote">Book Service</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
