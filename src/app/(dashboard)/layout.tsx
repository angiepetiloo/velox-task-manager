import { BottomNav } from "@/components/layout/bottom-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Second guard — if middleware was bypassed for any reason
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar — hidden on mobile, visible md+ */}
      <aside className="hidden md:flex md:w-64 md:flex-col shrink-0">
        <Sidebar />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <main className="flex-1 overflow-y-auto pb-[100px] md:pb-0">
          {children}
        </main>
      </div>

      {/* Bottom nav — visible on mobile only */}
      <BottomNav />
    </div>
  );
}
