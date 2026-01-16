import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/logout-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import Link from "next/link";

export async function ProtectedNav() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    redirect("/auth/login");
  }

  return (
    <nav className="w-full border-b border-border">
      <div className="container mx-auto flex justify-between items-center h-16 px-4">
        <Link href="/protected" className="text-lg font-semibold">
          Dashboard
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {data.claims.email}
          </span>
          <LogoutButton />
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}

