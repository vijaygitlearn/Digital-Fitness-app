-- FitFlow Database Schema
-- Migration 001: Create all tables

-- 1. Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  date_of_birth DATE,
  weight DECIMAL(5,2),
  height DECIMAL(5,2),
  email TEXT,
  phone TEXT,
  lifestyle TEXT CHECK (lifestyle IN ('desk_job', 'active_job', 'travel', 'mixed')),
  sleep_hours INTEGER,
  daily_calorie_intake INTEGER,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- 2. Fitness goals table
CREATE TABLE IF NOT EXISTS public.fitness_goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  goal_type TEXT NOT NULL CHECK (goal_type IN ('fat_loss', 'muscle_gain', 'strength', 'endurance', 'rehab', 'general_fitness')),
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.fitness_goals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fitness_goals_select_own" ON public.fitness_goals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "fitness_goals_insert_own" ON public.fitness_goals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "fitness_goals_update_own" ON public.fitness_goals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "fitness_goals_delete_own" ON public.fitness_goals FOR DELETE USING (auth.uid() = user_id);

-- 3. Fitness profiles table
CREATE TABLE IF NOT EXISTS public.fitness_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  fitness_level TEXT CHECK (fitness_level IN ('beginner', 'intermediate', 'advanced')),
  current_routine TEXT,
  injuries TEXT[],
  medical_conditions TEXT[],
  mobility_issues TEXT[],
  workout_preference TEXT CHECK (workout_preference IN ('gym', 'home', 'both')),
  cardio_vs_weights TEXT CHECK (cardio_vs_weights IN ('cardio', 'weights', 'both')),
  training_days_per_week INTEGER CHECK (training_days_per_week BETWEEN 1 AND 7),
  session_length_minutes INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.fitness_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fitness_profiles_select_own" ON public.fitness_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "fitness_profiles_insert_own" ON public.fitness_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "fitness_profiles_update_own" ON public.fitness_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "fitness_profiles_delete_own" ON public.fitness_profiles FOR DELETE USING (auth.uid() = user_id);

-- 4. Exercises table (library of all exercises)
CREATE TABLE IF NOT EXISTS public.exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  instructions TEXT[],
  target_muscles TEXT[],
  body_part TEXT CHECK (body_part IN ('chest', 'back', 'shoulders', 'arms', 'legs', 'abs', 'full_body')),
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  equipment TEXT[],
  image_url TEXT,
  video_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exercises are public read, admin write
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "exercises_select_all" ON public.exercises FOR SELECT TO authenticated USING (true);

-- 5. Training plans table
CREATE TABLE IF NOT EXISTS public.training_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  fitness_level TEXT CHECK (fitness_level IN ('beginner', 'intermediate', 'advanced')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.training_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "training_plans_select_own" ON public.training_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "training_plans_insert_own" ON public.training_plans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "training_plans_update_own" ON public.training_plans FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "training_plans_delete_own" ON public.training_plans FOR DELETE USING (auth.uid() = user_id);

-- 6. Workout days table
CREATE TABLE IF NOT EXISTS public.workout_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  training_plan_id UUID NOT NULL REFERENCES public.training_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL CHECK (day_number BETWEEN 1 AND 7),
  day_name TEXT NOT NULL,
  target_body_part TEXT CHECK (target_body_part IN ('chest_back', 'arms_shoulders', 'legs_abs', 'rest', 'full_body')),
  is_rest_day BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.workout_days ENABLE ROW LEVEL SECURITY;
CREATE POLICY "workout_days_select_own" ON public.workout_days FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM public.training_plans tp WHERE tp.id = training_plan_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_days_insert_own" ON public.workout_days FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.training_plans tp WHERE tp.id = training_plan_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_days_update_own" ON public.workout_days FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM public.training_plans tp WHERE tp.id = training_plan_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_days_delete_own" ON public.workout_days FOR DELETE 
  USING (EXISTS (
    SELECT 1 FROM public.training_plans tp WHERE tp.id = training_plan_id AND tp.user_id = auth.uid()
  ));

-- 7. Workout exercises (exercises within a workout day)
CREATE TABLE IF NOT EXISTS public.workout_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workout_day_id UUID NOT NULL REFERENCES public.workout_days(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
  sets INTEGER NOT NULL DEFAULT 3,
  reps TEXT NOT NULL DEFAULT '10',
  rest_seconds INTEGER DEFAULT 60,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.workout_exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "workout_exercises_select_own" ON public.workout_exercises FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM public.workout_days wd 
    JOIN public.training_plans tp ON tp.id = wd.training_plan_id 
    WHERE wd.id = workout_day_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_exercises_insert_own" ON public.workout_exercises FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.workout_days wd 
    JOIN public.training_plans tp ON tp.id = wd.training_plan_id 
    WHERE wd.id = workout_day_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_exercises_update_own" ON public.workout_exercises FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM public.workout_days wd 
    JOIN public.training_plans tp ON tp.id = wd.training_plan_id 
    WHERE wd.id = workout_day_id AND tp.user_id = auth.uid()
  ));
CREATE POLICY "workout_exercises_delete_own" ON public.workout_exercises FOR DELETE 
  USING (EXISTS (
    SELECT 1 FROM public.workout_days wd 
    JOIN public.training_plans tp ON tp.id = wd.training_plan_id 
    WHERE wd.id = workout_day_id AND tp.user_id = auth.uid()
  ));

-- 8. Workout logs (completed workouts)
CREATE TABLE IF NOT EXISTS public.workout_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  workout_day_id UUID NOT NULL REFERENCES public.workout_days(id) ON DELETE CASCADE,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  duration_minutes INTEGER,
  notes TEXT,
  ai_summary TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.workout_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "workout_logs_select_own" ON public.workout_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "workout_logs_insert_own" ON public.workout_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "workout_logs_update_own" ON public.workout_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "workout_logs_delete_own" ON public.workout_logs FOR DELETE USING (auth.uid() = user_id);

-- 9. Progress photos table
CREATE TABLE IF NOT EXISTS public.progress_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  training_plan_id UUID REFERENCES public.training_plans(id) ON DELETE SET NULL,
  photo_type TEXT NOT NULL CHECK (photo_type IN ('before', 'after', 'progress')),
  blob_pathname TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.progress_photos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "progress_photos_select_own" ON public.progress_photos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "progress_photos_insert_own" ON public.progress_photos FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "progress_photos_update_own" ON public.progress_photos FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "progress_photos_delete_own" ON public.progress_photos FOR DELETE USING (auth.uid() = user_id);

-- 10. User metrics table
CREATE TABLE IF NOT EXISTS public.user_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recorded_at TIMESTAMPTZ DEFAULT NOW(),
  weight DECIMAL(5,2),
  body_fat_percentage DECIMAL(4,1),
  measurements JSONB,
  strength_numbers JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_metrics_select_own" ON public.user_metrics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "user_metrics_insert_own" ON public.user_metrics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "user_metrics_update_own" ON public.user_metrics FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "user_metrics_delete_own" ON public.user_metrics FOR DELETE USING (auth.uid() = user_id);

-- 11. Streaks table
CREATE TABLE IF NOT EXISTS public.streaks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_workout_date DATE,
  milestone_5_days INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.streaks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "streaks_select_own" ON public.streaks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "streaks_insert_own" ON public.streaks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "streaks_update_own" ON public.streaks FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "streaks_delete_own" ON public.streaks FOR DELETE USING (auth.uid() = user_id);

-- 12. Reminders table
CREATE TABLE IF NOT EXISTS public.reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  morning_workout_time TIME,
  evening_workout_time TIME,
  sleep_reminder_enabled BOOLEAN DEFAULT TRUE,
  pre_workout_reminder_enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reminders_select_own" ON public.reminders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "reminders_insert_own" ON public.reminders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reminders_update_own" ON public.reminders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "reminders_delete_own" ON public.reminders FOR DELETE USING (auth.uid() = user_id);

-- Create trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', null)
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Also create a streak record
  INSERT INTO public.streaks (user_id)
  VALUES (new.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Also create a reminders record with defaults
  INSERT INTO public.reminders (user_id)
  VALUES (new.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
