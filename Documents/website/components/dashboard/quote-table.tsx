"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { QuoteStatus } from "@prisma/client";
import { format } from "date-fns";
import { LoaderCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

type QuoteRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
  status: QuoteStatus;
  createdAt: Date;
};

const statuses: QuoteStatus[] = ["NEW", "CONTACTED", "BOOKED", "COMPLETED", "ARCHIVED"];

export function QuoteTable({ quotes }: { quotes: QuoteRow[] }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runAction(action: () => Promise<void>, id: string) {
    setPendingId(id);
    startTransition(async () => {
      await action();
      router.refresh();
      setPendingId(null);
    });
  }

  async function updateQuote(id: string, status: QuoteStatus) {
    await fetch(`/api/quote/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });
  }

  async function deleteQuote(id: string) {
    await fetch(`/api/quote/${id}`, {
      method: "DELETE"
    });
  }

  return (
    <Card className="rounded-[1.75rem] border-white/60 bg-white/85 shadow-sm dark:border-white/10 dark:bg-slate-950/70">
      <CardHeader>
        <CardTitle>Quote Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quotes.length ? (
              quotes.map((quote) => (
                <TableRow key={quote.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium">{quote.name}</p>
                      <p className="text-xs text-muted-foreground">{quote.phone}</p>
                      <p className="text-xs text-muted-foreground">{quote.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{quote.serviceType}</TableCell>
                  <TableCell className="max-w-[260px] text-sm text-muted-foreground">
                    {quote.message}
                  </TableCell>
                  <TableCell>
                    <Select
                      defaultValue={quote.status}
                      onValueChange={(value) =>
                        runAction(() => updateQuote(quote.id, value as QuoteStatus), quote.id)
                      }
                    >
                      <SelectTrigger className="min-w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{format(new Date(quote.createdAt), "dd MMM yyyy")}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => runAction(() => deleteQuote(quote.id), quote.id)}
                    >
                      {pendingId === quote.id && isPending ? (
                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="mr-2 h-4 w-4" />
                      )}
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No quote requests yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
