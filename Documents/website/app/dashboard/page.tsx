import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { QuoteStatus } from "@prisma/client";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { QuoteTable } from "@/components/dashboard/quote-table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const quotes = await prisma.quote.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });

  const stats = {
    total: quotes.length,
    new: quotes.filter((quote) => quote.status === QuoteStatus.NEW).length,
    booked: quotes.filter((quote) => quote.status === QuoteStatus.BOOKED).length,
    completed: quotes.filter((quote) => quote.status === QuoteStatus.COMPLETED).length
  };

  return (
    <div className="space-y-8">
      <DashboardHeader name={session.user.name} />

      <div className="grid gap-5 md:grid-cols-4">
        <Card className="rounded-[1.5rem]">
          <CardContent className="space-y-2 p-6">
            <Badge>Total</Badge>
            <p className="text-3xl font-semibold">{stats.total}</p>
            <p className="text-sm text-muted-foreground">All quote requests</p>
          </CardContent>
        </Card>
        <Card className="rounded-[1.5rem]">
          <CardContent className="space-y-2 p-6">
            <Badge variant="secondary">New</Badge>
            <p className="text-3xl font-semibold">{stats.new}</p>
            <p className="text-sm text-muted-foreground">Awaiting follow-up</p>
          </CardContent>
        </Card>
        <Card className="rounded-[1.5rem]">
          <CardContent className="space-y-2 p-6">
            <Badge>Booked</Badge>
            <p className="text-3xl font-semibold">{stats.booked}</p>
            <p className="text-sm text-muted-foreground">Confirmed service jobs</p>
          </CardContent>
        </Card>
        <Card className="rounded-[1.5rem]">
          <CardContent className="space-y-2 p-6">
            <Badge variant="outline">Completed</Badge>
            <p className="text-3xl font-semibold">{stats.completed}</p>
            <p className="text-sm text-muted-foreground">Closed successfully</p>
          </CardContent>
        </Card>
      </div>

      <QuoteTable quotes={quotes} />
    </div>
  );
}
