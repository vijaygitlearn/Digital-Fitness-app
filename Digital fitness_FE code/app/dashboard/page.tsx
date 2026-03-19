import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Dumbbell, 
  Flame, 
  Calendar, 
  TrendingUp, 
  ChevronRight,
  Play,
  Trophy,
  Clock,
  Target
} from "lucide-react"
import { MotivationalMessage } from "@/components/dashboard/motivational-message"
import { ReminderBanner } from "@/components/dashboard/reminder-banner"
import { StreakCard } from "@/components/dashboard/streak-card"
import { TodayWorkout } from "@/components/dashboard/today-workout"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch user data
  const [profileResult, streakResult, fitnessProfileResult, workoutLogsResult, trainingPlanResult] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('streaks').select('*').eq('user_id', user.id).single(),
    supabase.from('fitness_profiles').select('*').eq('user_id', user.id).single(),
    supabase.from('workout_logs')
      .select('*')
      .eq('user_id', user.id)
      .order('workout_date', { ascending: false })
      .limit(7),
    supabase.from('training_plans')
      .select('*, workout_days(*, workout_exercises(*, exercise:exercises(*)))')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .single()
  ])

  const profile = profileResult.data
  const streak = streakResult.data
  const fitnessProfile = fitnessProfileResult.data
  const recentWorkouts = workoutLogsResult.data || []
  const activePlan = trainingPlanResult.data

  const firstName = profile?.first_name || 'Athlete'
  const currentStreak = streak?.current_streak || 0
  const longestStreak = streak?.longest_streak || 0
  const totalWorkouts = streak?.total_workouts || 0

  // Get today's workout
  const today = new Date().getDay()
  const todayWorkout = activePlan?.workout_days?.find((day: { day_of_week: number }) => day.day_of_week === today)

  // Calculate weekly progress
  const thisWeekWorkouts = recentWorkouts.filter((log: { completed: boolean }) => log.completed).length

  return (
    <div className="p-4 md:p-8 pt-20 md:pt-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Welcome back, {firstName}!
            </h1>
            <p className="text-muted-foreground">
              {"Let's crush your fitness goals today"}
            </p>
          </div>
          {activePlan && (
            <Button asChild>
              <Link href="/dashboard/workout">
                <Play className="w-4 h-4 mr-2" />
                Start Workout
              </Link>
            </Button>
          )}
        </div>

        {/* Reminder Banner */}
        <ReminderBanner preferredTime={fitnessProfile?.preferred_workout_time} />

        {/* Motivational Message */}
        <MotivationalMessage firstName={firstName} currentStreak={currentStreak} />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StreakCard 
            currentStreak={currentStreak} 
            longestStreak={longestStreak} 
          />
          
          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-chart-2/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-chart-2" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{thisWeekWorkouts}/7</p>
                  <p className="text-xs text-muted-foreground">This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-chart-3/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-chart-3" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{totalWorkouts}</p>
                  <p className="text-xs text-muted-foreground">Total Workouts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-chart-4/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-chart-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground capitalize">{fitnessProfile?.fitness_level || 'N/A'}</p>
                  <p className="text-xs text-muted-foreground">Level</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Workout */}
        {activePlan ? (
          <TodayWorkout workoutDay={todayWorkout} planName={activePlan.name} />
        ) : (
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">No Active Training Plan</CardTitle>
              <CardDescription className="text-muted-foreground">
                Create your first training plan to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/dashboard/plan">
                  Create Training Plan
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Link href="/dashboard/progress">
            <Card className="border-border bg-card hover:bg-card/80 transition-colors cursor-pointer h-full">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">View Progress</h3>
                  <p className="text-sm text-muted-foreground">Track your metrics</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/photos">
            <Card className="border-border bg-card hover:bg-card/80 transition-colors cursor-pointer h-full">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Progress Photos</h3>
                  <p className="text-sm text-muted-foreground">Document your journey</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/plan">
            <Card className="border-border bg-card hover:bg-card/80 transition-colors cursor-pointer h-full">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Manage Plan</h3>
                  <p className="text-sm text-muted-foreground">Edit your schedule</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
