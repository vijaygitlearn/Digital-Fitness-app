import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard/nav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user has completed onboarding
  const { data: fitnessProfile } = await supabase
    .from("fitness_profiles")
    .select("id")
    .eq("user_id", user.id)
    .single()

  if (!fitnessProfile) {
    redirect("/onboarding")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav userId={user.id} />
      <main className="pb-20 md:pb-0 md:pl-64">
        {children}
      </main>
    </div>
  )
}
