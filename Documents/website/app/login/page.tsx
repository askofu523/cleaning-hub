import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { LoginForm } from "@/components/auth/login-form";
import { authOptions } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="container grid min-h-screen items-center gap-12 py-16 lg:grid-cols-[1fr_0.9fr]">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
          Admin Access
        </p>
        <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-balance">
          Manage quote requests and booking progress from one place
        </h1>
        <p className="max-w-lg text-lg leading-8 text-muted-foreground">
          Sign in with your admin credentials or Google to access the Africleaning Services
          dashboard.
        </p>
      </div>
      <LoginForm showGoogle={Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)} />
    </main>
  );
}
