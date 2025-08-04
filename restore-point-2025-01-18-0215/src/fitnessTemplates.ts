export interface FitnessTemplate {
  id: string;
  name: string;
  type: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  basePlan: string;
  coachingPrompts: string[];
}

export const fitnessTemplates: FitnessTemplate[] = [
  {
    id: 'yoga-beginner-30',
    name: '30-Day Beginner Yoga Challenge',
    type: 'yoga',
    duration: '30 days',
    difficulty: 'beginner',
    basePlan: `Week 1-2: Foundation Building
- Day 1-7: Sun Salutation A (5 rounds), Child's Pose (2 min), Corpse Pose (5 min)
- Day 8-14: Sun Salutation A & B (3 rounds each), Warrior I, II, III (30 sec each)

Week 3-4: Strength & Flexibility
- Day 15-21: Add Plank Pose (30 sec), Downward Dog (1 min), Tree Pose (30 sec each side)
- Day 22-30: Full sequence with longer holds and breathing focus

Daily Practice: 20-30 minutes
Focus: Building strength, flexibility, and mindfulness`,
    coachingPrompts: [
      'Focus on proper breathing throughout each pose',
      'Listen to your body - modify poses as needed',
      'Consistency is more important than perfection',
      'Celebrate small progress each day'
    ]
  },
  {
    id: 'strength-beginner-21',
    name: '21-Day Beginner Strength Challenge',
    type: 'strength',
    duration: '21 days',
    difficulty: 'beginner',
    basePlan: `Week 1: Foundation (3 days/week)
- Day 1, 3, 5: Push-ups (5-10), Squats (10-15), Planks (30 sec)
- Rest days: Light walking or stretching

Week 2: Building (4 days/week)
- Day 1, 3, 5, 7: Push-ups (8-12), Squats (12-18), Planks (45 sec), Lunges (10 each leg)

Week 3: Progress (5 days/week)
- Day 1, 3, 5, 7, 9: Push-ups (10-15), Squats (15-20), Planks (60 sec), Lunges (12 each leg), Glute Bridges (10)

Progressive overload: Increase reps or hold time each week`,
    coachingPrompts: [
      'Focus on form over quantity - quality reps build strength',
      'Rest 1-2 minutes between sets',
      'Track your progress - celebrate each improvement',
      'Stay hydrated and fuel your body properly'
    ]
  },
  {
    id: 'strength-intermediate-30',
    name: '30-Day Intermediate Strength & Fat Loss Challenge',
    type: 'strength',
    duration: '30 days',
    difficulty: 'intermediate',
    basePlan: `Week 1-2: Foundation & Fat Burning (4 days/week)
- Day 1: Upper Body Focus - Push-ups (15-20), Dips (8-12), Planks (60 sec), Mountain Climbers (30 sec)
- Day 3: Lower Body Focus - Squats (20-25), Lunges (15 each leg), Glute Bridges (15), Wall Sit (60 sec)
- Day 5: Full Body Circuit - Burpees (10), Push-ups (12-15), Squats (15-20), Planks (45 sec) - 3 rounds
- Day 7: Active Recovery - Light cardio + stretching

Week 3-4: Building Strength & Muscle (5 days/week)
- Day 1: Chest & Triceps - Push-ups (20-25), Diamond Push-ups (8-12), Planks (90 sec)
- Day 3: Legs & Glutes - Squats (25-30), Lunges (20 each leg), Glute Bridges (20), Jump Squats (10)
- Day 5: Back & Biceps - Pull-ups/Assisted Pull-ups (5-10), Inverted Rows (10-15), Superman Holds (30 sec)
- Day 7: Full Body HIIT - 30 sec work, 30 sec rest for 20 minutes
- Day 9: Core & Stability - Planks, Side Planks, Dead Bugs, Bird Dogs

Week 5-6: Advanced Strength & Fat Loss (5 days/week)
- Day 1: Power Upper Body - Explosive Push-ups (15), Pike Push-ups (10), Planks (120 sec)
- Day 3: Power Lower Body - Jump Squats (15), Bulgarian Split Squats (12 each), Single-leg Glute Bridges (15 each)
- Day 5: Full Body Strength - Deadlifts (with household items), Squats (30), Push-ups (25)
- Day 7: High-Intensity Fat Burn - 45 sec work, 15 sec rest for 25 minutes
- Day 9: Recovery & Mobility - Yoga flow + foam rolling

Progressive overload: Increase reps, add resistance, or extend workout duration`,
    coachingPrompts: [
      'Focus on compound movements for maximum muscle engagement and fat burn',
      'Maintain proper form while pushing your limits - quality over quantity',
      'Rest 2-3 minutes between sets for strength, 30-60 seconds for fat burning',
      'Track your progress and celebrate strength gains and fat loss milestones',
      'Stay consistent with nutrition - protein for muscle, deficit for fat loss'
    ]
  },
  {
    id: 'cardio-intermediate-14',
    name: '14-Day Cardio Boost Challenge',
    type: 'cardio',
    duration: '14 days',
    difficulty: 'intermediate',
    basePlan: `Week 1: Building Endurance
- Day 1: 20 min moderate jog/walk
- Day 2: 15 min HIIT (30 sec work, 30 sec rest)
- Day 3: 25 min steady-state cardio
- Day 4: Rest or light stretching
- Day 5: 20 min HIIT (45 sec work, 15 sec rest)
- Day 6: 30 min moderate cardio
- Day 7: Active recovery (walking, yoga)

Week 2: Increasing Intensity
- Day 8: 25 min HIIT (30 sec work, 30 sec rest)
- Day 9: 35 min steady-state cardio
- Day 10: 20 min HIIT (45 sec work, 15 sec rest)
- Day 11: Rest or light stretching
- Day 12: 30 min HIIT (30 sec work, 30 sec rest)
- Day 13: 40 min moderate cardio
- Day 14: Active recovery and celebration!`,
    coachingPrompts: [
      'Warm up properly before each session',
      'Listen to your body - adjust intensity as needed',
      'Stay consistent - even 20 minutes is better than nothing',
      'Recovery is just as important as training'
    ]
  },
  {
    id: 'running-beginner-30',
    name: '30-Day Running Foundation',
    type: 'running',
    duration: '30 days',
    difficulty: 'beginner',
    basePlan: `Week 1-2: Walk-Run Intervals
- Day 1, 3, 5: Walk 5 min, Run 1 min, Walk 5 min (repeat 3x)
- Day 2, 4, 6: Rest or light walking
- Day 7: Active recovery

Week 3-4: Building Running Time
- Day 8, 10, 12: Walk 3 min, Run 2 min, Walk 3 min (repeat 4x)
- Day 9, 11, 13: Rest or light walking
- Day 14: Active recovery

Week 5-6: Increasing Endurance
- Day 15, 17, 19: Walk 2 min, Run 3 min, Walk 2 min (repeat 5x)
- Day 16, 18, 20: Rest or light walking
- Day 21: Active recovery

Week 7-8: Continuous Running
- Day 22, 24, 26: Walk 1 min, Run 5 min, Walk 1 min (repeat 4x)
- Day 23, 25, 27: Rest or light walking
- Day 28: Active recovery

Final Days: Goal Achievement
- Day 29: 20 min continuous running
- Day 30: 25 min continuous running or 5K!`,
    coachingPrompts: [
      'Start slow - it\'s better to finish strong than burn out early',
      'Invest in good running shoes for comfort and injury prevention',
      'Stay hydrated before, during, and after runs',
      'Celebrate every milestone - you\'re building a new habit!'
    ]
  },
  {
    id: 'hiit-advanced-10',
    name: '10-Day HIIT Power Challenge',
    type: 'hiit',
    duration: '10 days',
    difficulty: 'advanced',
    basePlan: `Day 1-3: Foundation HIIT
- 30 sec work, 30 sec rest for 20 minutes
- Exercises: Burpees, Mountain Climbers, Jump Squats, Push-ups, Planks

Day 4-6: Intermediate HIIT
- 45 sec work, 15 sec rest for 25 minutes
- Exercises: Burpees, Mountain Climbers, Jump Squats, Push-ups, Planks, High Knees

Day 7-9: Advanced HIIT
- 60 sec work, 30 sec rest for 30 minutes
- Exercises: Burpees, Mountain Climbers, Jump Squats, Push-ups, Planks, High Knees, Jump Lunges

Day 10: Challenge Day
- 90 sec work, 30 sec rest for 35 minutes
- All exercises with maximum effort

Rest days: Light stretching, yoga, or walking`,
    coachingPrompts: [
      'Push your limits but maintain proper form',
      'Focus on explosive movements during work periods',
      'Use rest periods to recover fully for next round',
      'This is advanced - modify exercises if needed'
    ]
  }
];

export const getTemplateById = (id: string): FitnessTemplate | undefined => {
  return fitnessTemplates.find(template => template.id === id);
};

export const getTemplatesByType = (type: string): FitnessTemplate[] => {
  return fitnessTemplates.filter(template => template.type === type);
};

export const getTemplatesByDifficulty = (difficulty: string): FitnessTemplate[] => {
  return fitnessTemplates.filter(template => template.difficulty === difficulty);
}; 