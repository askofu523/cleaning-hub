import Link from "next/link";
import { MessageCircleMore } from "lucide-react";

export function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/254723559525"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-soft transition hover:scale-105 hover:bg-emerald-600"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircleMore className="h-6 w-6" />
    </Link>
  );
}
