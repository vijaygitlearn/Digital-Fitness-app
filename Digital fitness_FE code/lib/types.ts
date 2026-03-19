export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced' | 'professional'
export type WorkoutTime = 'morning' | 'afternoon' | 'evening'
export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say'
export type GoalType = 'weight_loss' | 'muscle_gain' | 'endurance' | 'flexibility' | 'general_fitness' | 'strength'
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'abs' | 'full_body'
export type FocusArea = 'chest_back' | 'arms_shoulders' | 'legs_abs' | 'rest' | 'full_body' | 'cardio'
export type PhotoType = 'before' | 'after' | 'progress'
export type ReminderType = 'sleep' | 'pre_workout' | 'morning_motivation'

export interface Profile {
  id: string
  email: string | null
  first_name: string | null
  last_name: string | null
  date_of_birth: string | null
  gender: Gender | null
  height_cm: number | null
  weight_kg: number | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface FitnessGoal {
  id: string
  user_id: string
  goal_type: GoalType
  target_weight_kg: number | null
  target_date: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface FitnessProfile {
  id: string
  user_id: string
  fitness_level: FitnessLevel
  workout_frequency: number
  preferred_workout_time: WorkoutTime
  health_conditions: string[]
  injuries: string[]
  equipment_available: string[]
  created_at: string
  updated_at: string
}

export interface Exercise {
  id: string
  name: string
  description: string | null
  instructions: string[]
  muscle_group: MuscleGroup
  secondary_muscles: string[]
  difficulty: FitnessLevel
  equipment_needed: string[]
  image_url: string | null
  video_url: string | null
  calories_per_rep: number | null
  created_at: string
}

export interface TrainingPlan {
  id: string
  user_id: string
  name: string
  description: string | null
  difficulty: FitnessLevel
  duration_weeks: number
  is_active: boolean
  start_date: string | null
  end_date: string | null
  created_at: string
  updated_at: string
}

export interface WorkoutDay {
  id: string
  training_plan_id: string
  day_of_week: number
  focus_area: FocusArea
  is_rest_day: boolean
  created_at: string
}

export interface WorkoutExercise {
  id: string
  workout_day_id: string
  exercise_id: string
  sets: number
  reps: number
  rest_seconds: number
  order_index: number
  notes: string | null
  created_at: string
  exercise?: Exercise
}

export interface WorkoutLog {
  id: string
  user_id: string
  workout_day_id: string | null
  workout_date: string
  duration_minutes: number | null
  calories_burned: number | null
  notes: string | null
  completed: boolean
  created_at: string
}

export interface ProgressPhoto {
  id: string
  user_id: string
  training_plan_id: string | null
  photo_url: string
  photo_type: PhotoType
  taken_at: string
  notes: string | null
  created_at: string
}

export interface UserMetric {
  id: string
  user_id: string
  weight_kg: number | null
  body_fat_percentage: number | null
  muscle_mass_kg: number | null
  chest_cm: number | null
  waist_cm: number | null
  hips_cm: number | null
  arms_cm: number | null
  thighs_cm: number | null
  recorded_at: string
  created_at: string
}

export interface Streak {
  id: string
  user_id: string
  current_streak: number
  longest_streak: number
  last_workout_date: string | null
  total_workouts: number
  created_at: string
  updated_at: string
}

export interface Reminder {
  id: string
  user_id: string
  reminder_type: ReminderType
  reminder_time: string
  is_enabled: boolean
  created_at: string
  updated_at: string
}

export interface OnboardingData {
  // Step 1: Personal Info
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: Gender
  // Step 2: Body Metrics
  heightCm: number
  weightKg: number
  // Step 3: Fitness Goals
  goalType: GoalType
  targetWeightKg?: number
  targetDate?: string
  // Step 4: Fitness Level
  fitnessLevel: FitnessLevel
  // Step 5: Health & Limitations
  healthConditions: string[]
  injuries: string[]
  // Step 6: Preferences
  workoutFrequency: number
  preferredWorkoutTime: WorkoutTime
  equipmentAvailable: string[]
}
