"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"
import { 
  Dumbbell, 
  User, 
  Activity, 
  Target, 
  Heart, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Check
} from "lucide-react"
import type { OnboardingData, Gender, GoalType, FitnessLevel, WorkoutTime } from "@/lib/types"

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Body Metrics", icon: Activity },
  { id: 3, title: "Fitness Goals", icon: Target },
  { id: 4, title: "Fitness Level", icon: Dumbbell },
  { id: 5, title: "Health Info", icon: Heart },
  { id: 6, title: "Preferences", icon: Settings },
]

const genderOptions: { value: Gender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
]

const goalOptions: { value: GoalType; label: string; description: string }[] = [
  { value: 'weight_loss', label: 'Weight Loss', description: 'Burn fat and get leaner' },
  { value: 'muscle_gain', label: 'Muscle Gain', description: 'Build size and strength' },
  { value: 'strength', label: 'Strength', description: 'Get stronger overall' },
  { value: 'endurance', label: 'Endurance', description: 'Improve stamina' },
  { value: 'general_fitness', label: 'General Fitness', description: 'Stay healthy and active' },
  { value: 'flexibility', label: 'Flexibility', description: 'Improve mobility' },
]

const fitnessLevelOptions: { value: FitnessLevel; label: string; description: string }[] = [
  { value: 'beginner', label: 'Beginner', description: 'New to working out or returning after a long break' },
  { value: 'intermediate', label: 'Intermediate', description: 'Consistent training for 6+ months' },
  { value: 'advanced', label: 'Advanced', description: 'Training seriously for 2+ years' },
  { value: 'professional', label: 'Professional', description: 'Competitive athlete or fitness professional' },
]

const workoutTimeOptions: { value: WorkoutTime; label: string }[] = [
  { value: 'morning', label: 'Morning (6am - 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
  { value: 'evening', label: 'Evening (5pm - 10pm)' },
]

const equipmentOptions = [
  'Dumbbells', 'Barbell', 'Pull-up Bar', 'Bench', 'Cable Machine', 
  'Resistance Bands', 'Kettlebell', 'None (Bodyweight only)'
]

const healthConditionOptions = [
  'None', 'Heart condition', 'High blood pressure', 'Diabetes', 
  'Asthma', 'Arthritis', 'Other'
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [data, setData] = useState<OnboardingData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'prefer_not_to_say',
    heightCm: 170,
    weightKg: 70,
    goalType: 'general_fitness',
    fitnessLevel: 'beginner',
    healthConditions: [],
    injuries: [],
    workoutFrequency: 4,
    preferredWorkoutTime: 'morning',
    equipmentAvailable: [],
  })
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUserId(user.id)
      // Pre-fill from user metadata
      if (user.user_metadata) {
        setData(prev => ({
          ...prev,
          firstName: user.user_metadata.first_name || '',
          lastName: user.user_metadata.last_name || '',
        }))
      }
    }
    getUser()
  }, [router, supabase])

  const updateData = <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => {
    setData(prev => ({ ...prev, [key]: value }))
  }

  const toggleArrayItem = (key: 'healthConditions' | 'injuries' | 'equipmentAvailable', item: string) => {
    setData(prev => {
      const array = prev[key]
      if (array.includes(item)) {
        return { ...prev, [key]: array.filter(i => i !== item) }
      }
      return { ...prev, [key]: [...array, item] }
    })
  }

  const handleComplete = async () => {
    if (!userId) return
    setLoading(true)

    try {
      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          first_name: data.firstName,
          last_name: data.lastName,
          date_of_birth: data.dateOfBirth,
          gender: data.gender,
          height_cm: data.heightCm,
          weight_kg: data.weightKg,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)

      if (profileError) throw profileError

      // Create fitness profile
      const { error: fitnessError } = await supabase
        .from('fitness_profiles')
        .insert({
          user_id: userId,
          fitness_level: data.fitnessLevel,
          workout_frequency: data.workoutFrequency,
          preferred_workout_time: data.preferredWorkoutTime,
          health_conditions: data.healthConditions,
          injuries: data.injuries,
          equipment_available: data.equipmentAvailable,
        })

      if (fitnessError) throw fitnessError

      // Create fitness goal
      const { error: goalError } = await supabase
        .from('fitness_goals')
        .insert({
          user_id: userId,
          goal_type: data.goalType,
          target_weight_kg: data.targetWeightKg || null,
          target_date: data.targetDate || null,
        })

      if (goalError) throw goalError

      // Record initial metrics
      const { error: metricsError } = await supabase
        .from('user_metrics')
        .insert({
          user_id: userId,
          weight_kg: data.weightKg,
        })

      if (metricsError) throw metricsError

      router.push('/dashboard')
    } catch (error) {
      console.error('Onboarding error:', error)
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 6))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const progress = (currentStep / 6) * 100

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-foreground">FitFlow Setup</h1>
            <p className="text-sm text-muted-foreground">Step {currentStep} of 6</p>
          </div>
        </div>

        {/* Progress */}
        <Progress value={progress} className="mb-8 h-2" />

        {/* Step Indicators */}
        <div className="flex justify-between mb-8">
          {steps.map((step) => (
            <div 
              key={step.id}
              className={`flex flex-col items-center gap-1 ${
                step.id === currentStep ? 'text-primary' : 
                step.id < currentStep ? 'text-success' : 'text-muted-foreground'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step.id === currentStep ? 'bg-primary text-primary-foreground' :
                step.id < currentStep ? 'bg-success text-success-foreground' : 'bg-muted'
              }`}>
                {step.id < currentStep ? <Check className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
              </div>
              <span className="text-xs hidden md:block">{step.title}</span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="border-border bg-card mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">{steps[currentStep - 1].title}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {currentStep === 1 && "Let's get to know you better"}
              {currentStep === 2 && "Help us personalize your workouts"}
              {currentStep === 3 && "What do you want to achieve?"}
              {currentStep === 4 && "How experienced are you?"}
              {currentStep === 5 && "Any health considerations?"}
              {currentStep === 6 && "Customize your experience"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <FieldGroup>
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>First Name</FieldLabel>
                    <Input
                      value={data.firstName}
                      onChange={(e) => updateData('firstName', e.target.value)}
                      className="bg-secondary"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Last Name</FieldLabel>
                    <Input
                      value={data.lastName}
                      onChange={(e) => updateData('lastName', e.target.value)}
                      className="bg-secondary"
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel>Date of Birth</FieldLabel>
                  <Input
                    type="date"
                    value={data.dateOfBirth}
                    onChange={(e) => updateData('dateOfBirth', e.target.value)}
                    className="bg-secondary"
                  />
                </Field>
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <div className="grid grid-cols-2 gap-2">
                    {genderOptions.map((option) => (
                      <Button
                        key={option.value}
                        type="button"
                        variant={data.gender === option.value ? 'default' : 'outline'}
                        className="justify-start"
                        onClick={() => updateData('gender', option.value)}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </Field>
              </FieldGroup>
            )}

            {/* Step 2: Body Metrics */}
            {currentStep === 2 && (
              <FieldGroup>
                <Field>
                  <FieldLabel>Height (cm)</FieldLabel>
                  <Input
                    type="number"
                    value={data.heightCm}
                    onChange={(e) => updateData('heightCm', Number(e.target.value))}
                    className="bg-secondary"
                    min={100}
                    max={250}
                  />
                </Field>
                <Field>
                  <FieldLabel>Weight (kg)</FieldLabel>
                  <Input
                    type="number"
                    value={data.weightKg}
                    onChange={(e) => updateData('weightKg', Number(e.target.value))}
                    className="bg-secondary"
                    min={30}
                    max={300}
                  />
                </Field>
              </FieldGroup>
            )}

            {/* Step 3: Fitness Goals */}
            {currentStep === 3 && (
              <div className="grid gap-3">
                {goalOptions.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant={data.goalType === option.value ? 'default' : 'outline'}
                    className="justify-start h-auto py-4 px-4"
                    onClick={() => updateData('goalType', option.value)}
                  >
                    <div className="text-left">
                      <div className="font-medium">{option.label}</div>
                      <div className="text-sm opacity-70">{option.description}</div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {/* Step 4: Fitness Level */}
            {currentStep === 4 && (
              <div className="grid gap-3">
                {fitnessLevelOptions.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant={data.fitnessLevel === option.value ? 'default' : 'outline'}
                    className="justify-start h-auto py-4 px-4"
                    onClick={() => updateData('fitnessLevel', option.value)}
                  >
                    <div className="text-left">
                      <div className="font-medium">{option.label}</div>
                      <div className="text-sm opacity-70">{option.description}</div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {/* Step 5: Health Info */}
            {currentStep === 5 && (
              <FieldGroup>
                <Field>
                  <FieldLabel>Health Conditions</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {healthConditionOptions.map((condition) => (
                      <Button
                        key={condition}
                        type="button"
                        size="sm"
                        variant={data.healthConditions.includes(condition) ? 'default' : 'outline'}
                        onClick={() => toggleArrayItem('healthConditions', condition)}
                      >
                        {condition}
                      </Button>
                    ))}
                  </div>
                </Field>
                <Field>
                  <FieldLabel>Current Injuries (optional)</FieldLabel>
                  <Input
                    placeholder="e.g., Lower back pain, knee injury"
                    value={data.injuries.join(', ')}
                    onChange={(e) => updateData('injuries', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                    className="bg-secondary"
                  />
                </Field>
              </FieldGroup>
            )}

            {/* Step 6: Preferences */}
            {currentStep === 6 && (
              <FieldGroup>
                <Field>
                  <FieldLabel>Workouts per Week</FieldLabel>
                  <div className="flex gap-2">
                    {[3, 4, 5, 6].map((num) => (
                      <Button
                        key={num}
                        type="button"
                        variant={data.workoutFrequency === num ? 'default' : 'outline'}
                        onClick={() => updateData('workoutFrequency', num)}
                      >
                        {num} days
                      </Button>
                    ))}
                  </div>
                </Field>
                <Field>
                  <FieldLabel>Preferred Workout Time</FieldLabel>
                  <div className="grid gap-2">
                    {workoutTimeOptions.map((option) => (
                      <Button
                        key={option.value}
                        type="button"
                        variant={data.preferredWorkoutTime === option.value ? 'default' : 'outline'}
                        className="justify-start"
                        onClick={() => updateData('preferredWorkoutTime', option.value)}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </Field>
                <Field>
                  <FieldLabel>Available Equipment</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {equipmentOptions.map((equipment) => (
                      <Button
                        key={equipment}
                        type="button"
                        size="sm"
                        variant={data.equipmentAvailable.includes(equipment) ? 'default' : 'outline'}
                        onClick={() => toggleArrayItem('equipmentAvailable', equipment)}
                      >
                        {equipment}
                      </Button>
                    ))}
                  </div>
                </Field>
              </FieldGroup>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          {currentStep < 6 ? (
            <Button onClick={nextStep}>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleComplete} disabled={loading}>
              {loading ? "Setting up..." : "Complete Setup"}
              <Check className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
