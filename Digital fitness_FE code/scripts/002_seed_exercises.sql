-- FitFlow Exercise Library Seed Data
-- Migration 002: Seed exercise library

-- Chest exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Push-ups', 'Classic bodyweight exercise for chest, shoulders, and triceps', 
  ARRAY['Start in a plank position with hands shoulder-width apart', 'Lower your body until chest nearly touches the floor', 'Push back up to starting position', 'Keep core tight throughout'],
  ARRAY['chest', 'triceps', 'shoulders'], 'chest', 'beginner', ARRAY['bodyweight']),

('Bench Press', 'Fundamental chest exercise using a barbell', 
  ARRAY['Lie on bench with feet flat on floor', 'Grip bar slightly wider than shoulder-width', 'Lower bar to mid-chest', 'Press bar up until arms are extended'],
  ARRAY['chest', 'triceps', 'shoulders'], 'chest', 'intermediate', ARRAY['barbell', 'bench']),

('Incline Dumbbell Press', 'Upper chest focused pressing movement', 
  ARRAY['Set bench to 30-45 degree incline', 'Hold dumbbells at shoulder level', 'Press weights up and together', 'Lower with control'],
  ARRAY['upper chest', 'shoulders', 'triceps'], 'chest', 'intermediate', ARRAY['dumbbells', 'incline bench']),

('Chest Flyes', 'Isolation exercise for chest muscles', 
  ARRAY['Lie on flat bench holding dumbbells above chest', 'Lower weights in arc motion to sides', 'Feel stretch in chest', 'Bring weights back together'],
  ARRAY['chest'], 'chest', 'beginner', ARRAY['dumbbells', 'bench']),

('Diamond Push-ups', 'Advanced push-up variation targeting inner chest and triceps', 
  ARRAY['Form diamond shape with hands under chest', 'Lower body keeping elbows close', 'Push back up', 'Maintain tight core'],
  ARRAY['chest', 'triceps'], 'chest', 'advanced', ARRAY['bodyweight']);

-- Back exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Pull-ups', 'Compound back exercise using body weight', 
  ARRAY['Hang from bar with overhand grip', 'Pull body up until chin over bar', 'Lower with control', 'Avoid swinging'],
  ARRAY['lats', 'biceps', 'upper back'], 'back', 'intermediate', ARRAY['pull-up bar']),

('Bent Over Rows', 'Fundamental rowing movement for back thickness', 
  ARRAY['Hinge at hips with slight knee bend', 'Pull barbell to lower chest', 'Squeeze shoulder blades', 'Lower with control'],
  ARRAY['lats', 'rhomboids', 'biceps'], 'back', 'intermediate', ARRAY['barbell']),

('Lat Pulldown', 'Machine exercise targeting the latissimus dorsi', 
  ARRAY['Sit with thighs under pads', 'Grip bar wider than shoulders', 'Pull bar to upper chest', 'Control the return'],
  ARRAY['lats', 'biceps'], 'back', 'beginner', ARRAY['cable machine']),

('Dumbbell Rows', 'Unilateral back exercise for balance and strength', 
  ARRAY['Place knee and hand on bench', 'Row dumbbell to hip', 'Keep back flat', 'Lower with control'],
  ARRAY['lats', 'rhomboids', 'biceps'], 'back', 'beginner', ARRAY['dumbbell', 'bench']),

('Deadlifts', 'Compound exercise for posterior chain', 
  ARRAY['Stand with feet hip-width apart', 'Hinge at hips to grip bar', 'Drive through heels to stand', 'Keep bar close to body'],
  ARRAY['lower back', 'glutes', 'hamstrings', 'traps'], 'back', 'advanced', ARRAY['barbell']);

-- Shoulder exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Overhead Press', 'Compound shoulder pressing movement', 
  ARRAY['Stand with barbell at shoulder height', 'Press bar overhead', 'Lock out arms at top', 'Lower with control'],
  ARRAY['shoulders', 'triceps'], 'shoulders', 'intermediate', ARRAY['barbell']),

('Lateral Raises', 'Isolation exercise for side deltoids', 
  ARRAY['Stand with dumbbells at sides', 'Raise arms to shoulder height', 'Lead with elbows', 'Lower slowly'],
  ARRAY['side delts'], 'shoulders', 'beginner', ARRAY['dumbbells']),

('Front Raises', 'Isolation for anterior deltoids', 
  ARRAY['Stand holding dumbbells in front of thighs', 'Raise one or both arms to shoulder height', 'Keep slight bend in elbows', 'Lower with control'],
  ARRAY['front delts'], 'shoulders', 'beginner', ARRAY['dumbbells']),

('Face Pulls', 'Exercise for rear delts and rotator cuff', 
  ARRAY['Set cable at face height', 'Pull rope to face', 'Spread hands apart at end', 'Squeeze rear delts'],
  ARRAY['rear delts', 'rotator cuff'], 'shoulders', 'beginner', ARRAY['cable machine']),

('Arnold Press', 'Dumbbell press with rotation for complete shoulder development', 
  ARRAY['Start with dumbbells at shoulders, palms facing you', 'Press up while rotating palms forward', 'Reverse motion on the way down', 'Control throughout'],
  ARRAY['shoulders', 'triceps'], 'shoulders', 'intermediate', ARRAY['dumbbells']);

-- Arm exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Bicep Curls', 'Classic arm exercise for bicep development', 
  ARRAY['Stand with dumbbells at sides', 'Curl weights to shoulders', 'Keep elbows stationary', 'Lower with control'],
  ARRAY['biceps'], 'arms', 'beginner', ARRAY['dumbbells']),

('Tricep Dips', 'Bodyweight exercise for tricep development', 
  ARRAY['Support body on parallel bars or bench', 'Lower body by bending elbows', 'Push back up to start', 'Keep core engaged'],
  ARRAY['triceps', 'chest', 'shoulders'], 'arms', 'intermediate', ARRAY['dip bars', 'bench']),

('Hammer Curls', 'Curl variation targeting brachialis', 
  ARRAY['Hold dumbbells with neutral grip', 'Curl weights keeping palms facing each other', 'Squeeze at top', 'Lower slowly'],
  ARRAY['biceps', 'brachialis'], 'arms', 'beginner', ARRAY['dumbbells']),

('Tricep Pushdowns', 'Cable exercise for tricep isolation', 
  ARRAY['Stand at cable machine with rope or bar', 'Push down until arms straight', 'Keep elbows at sides', 'Return with control'],
  ARRAY['triceps'], 'arms', 'beginner', ARRAY['cable machine']),

('Skull Crushers', 'Lying tricep extension exercise', 
  ARRAY['Lie on bench with EZ bar or dumbbells', 'Lower weight to forehead', 'Extend arms back up', 'Keep elbows pointed up'],
  ARRAY['triceps'], 'arms', 'intermediate', ARRAY['EZ bar', 'bench']);

-- Leg exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Squats', 'King of leg exercises for overall lower body', 
  ARRAY['Stand with feet shoulder-width apart', 'Lower until thighs parallel to floor', 'Keep chest up and knees tracking toes', 'Drive through heels to stand'],
  ARRAY['quads', 'glutes', 'hamstrings'], 'legs', 'intermediate', ARRAY['barbell', 'bodyweight']),

('Lunges', 'Unilateral leg exercise for balance and strength', 
  ARRAY['Step forward into lunge position', 'Lower back knee toward floor', 'Push through front heel to return', 'Alternate legs'],
  ARRAY['quads', 'glutes', 'hamstrings'], 'legs', 'beginner', ARRAY['bodyweight', 'dumbbells']),

('Leg Press', 'Machine exercise for quad and glute development', 
  ARRAY['Sit in leg press with feet shoulder-width', 'Lower platform with control', 'Press back up without locking knees', 'Keep lower back on pad'],
  ARRAY['quads', 'glutes'], 'legs', 'beginner', ARRAY['leg press machine']),

('Romanian Deadlifts', 'Hip hinge exercise for hamstrings and glutes', 
  ARRAY['Stand holding barbell or dumbbells', 'Hinge at hips pushing glutes back', 'Lower weight along legs', 'Drive hips forward to stand'],
  ARRAY['hamstrings', 'glutes', 'lower back'], 'legs', 'intermediate', ARRAY['barbell', 'dumbbells']),

('Calf Raises', 'Isolation exercise for calf muscles', 
  ARRAY['Stand on edge of step or platform', 'Rise up on toes as high as possible', 'Lower heels below platform level', 'Pause at bottom stretch'],
  ARRAY['calves'], 'legs', 'beginner', ARRAY['bodyweight', 'dumbbells']);

-- Ab exercises
INSERT INTO public.exercises (name, description, instructions, target_muscles, body_part, difficulty, equipment) VALUES
('Planks', 'Isometric core exercise for stability', 
  ARRAY['Support body on forearms and toes', 'Keep body in straight line', 'Engage core and glutes', 'Hold for prescribed time'],
  ARRAY['core', 'shoulders'], 'abs', 'beginner', ARRAY['bodyweight']),

('Crunches', 'Basic abdominal exercise', 
  ARRAY['Lie on back with knees bent', 'Curl shoulders off floor', 'Focus on contracting abs', 'Lower with control'],
  ARRAY['upper abs'], 'abs', 'beginner', ARRAY['bodyweight']),

('Leg Raises', 'Lower ab focused exercise', 
  ARRAY['Lie flat on back or hang from bar', 'Raise legs to vertical', 'Lower with control', 'Keep lower back pressed down if lying'],
  ARRAY['lower abs', 'hip flexors'], 'abs', 'intermediate', ARRAY['bodyweight', 'pull-up bar']),

('Russian Twists', 'Rotational core exercise', 
  ARRAY['Sit with knees bent, lean back slightly', 'Hold weight at chest', 'Rotate torso side to side', 'Keep core braced'],
  ARRAY['obliques', 'core'], 'abs', 'beginner', ARRAY['bodyweight', 'medicine ball']),

('Mountain Climbers', 'Dynamic core and cardio exercise', 
  ARRAY['Start in push-up position', 'Drive one knee toward chest', 'Quickly switch legs', 'Keep hips low and core tight'],
  ARRAY['core', 'hip flexors', 'shoulders'], 'abs', 'intermediate', ARRAY['bodyweight']),

('Bicycle Crunches', 'Dynamic ab exercise targeting obliques', 
  ARRAY['Lie on back with hands behind head', 'Bring opposite elbow to knee', 'Alternate sides in pedaling motion', 'Keep lower back pressed to floor'],
  ARRAY['abs', 'obliques'], 'abs', 'beginner', ARRAY['bodyweight']),

('Dead Bug', 'Core stability exercise', 
  ARRAY['Lie on back with arms up and knees at 90 degrees', 'Lower opposite arm and leg', 'Keep lower back pressed to floor', 'Return and alternate'],
  ARRAY['core', 'hip flexors'], 'abs', 'beginner', ARRAY['bodyweight']);
