import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Dumbbell, 
  Target, 
  TrendingUp, 
  Calendar, 
  Flame, 
  Brain, 
  Camera,
  Bell,
  ChevronRight,
  Sparkles
} from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Weekly Workout Plans",
    description: "Structured 7-day routines targeting specific muscle groups with built-in rest days"
  },
  {
    icon: Target,
    title: "All Fitness Levels",
    description: "Programs from beginner to professional, adapting to your current fitness level"
  },
  {
    icon: Flame,
    title: "Streak Tracking",
    description: "Maintain motivation with streak scores for every 5 continuous workout days"
  },
  {
    icon: Brain,
    title: "AI Workout Summary",
    description: "Get intelligent insights and summaries of your training progress"
  },
  {
    icon: Camera,
    title: "Progress Photos",
    description: "Document your transformation with before and after photo comparisons"
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Sleep reminders, pre-workout notifications, and daily motivation"
  }
]

const workoutSplit = [
  { day: "Day 1-2", focus: "Chest & Back", color: "bg-primary" },
  { day: "Day 3-4", focus: "Arms & Shoulders", color: "bg-chart-2" },
  { day: "Day 5-6", focus: "Legs & Abs", color: "bg-chart-3" },
  { day: "Day 7", focus: "Rest & Recovery", color: "bg-muted" }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl text-foreground">FitFlow</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Fitness Training</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Transform Your Body with
            <span className="text-primary"> Personalized</span> Workouts
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Your digital fitness trainer that creates customized weekly workout routines, tracks your progress, and keeps you motivated with AI-powered insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/auth/sign-up">
                Start Your Journey
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8">
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Workout Split Preview */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Structured Weekly Training</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Each day targets specific muscle groups for optimal recovery and maximum gains
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {workoutSplit.map((item) => (
              <Card key={item.day} className="border-border bg-card overflow-hidden">
                <div className={`h-2 ${item.color}`} />
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">{item.day}</p>
                  <p className="font-semibold text-foreground">{item.focus}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Complete fitness tracking with smart features to accelerate your transformation
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border bg-card hover:bg-card/80 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Tracking Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Track Your Transformation</h2>
              <p className="text-muted-foreground mb-6">
                Upload progress photos at the start and end of each training plan. Watch your body transform and stay motivated by seeing real results.
              </p>
              <ul className="space-y-4">
                {[
                  "Before & after photo comparisons",
                  "Body metrics tracking over time",
                  "Visual progress charts",
                  "AI-generated workout summaries"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-3.5 h-3.5 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Camera className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Your transformation awaits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start?</h2>
          <p className="text-muted-foreground mb-8">
            Create your profile, set your goals, and get a personalized workout plan in minutes.
          </p>
          <Button size="lg" asChild className="text-lg px-8">
            <Link href="/auth/sign-up">
              Create Free Account
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">FitFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your digital fitness trainer for transformative results
          </p>
        </div>
      </footer>
    </div>
  )
}
