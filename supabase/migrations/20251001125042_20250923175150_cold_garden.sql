/*
  # Create daily progress tracking table

  1. New Tables
    - `daily_progress`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `day` (integer, 1-21)
      - `mindset_completed` (boolean)
      - `workout_completed` (boolean)
      - `mindset_reflection` (text, optional)
      - `completed_date` (date)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `daily_progress` table
    - Add policy for users to manage their own progress
    
  3. Constraints
    - Unique constraint on user_id + day combination
*/

CREATE TABLE IF NOT EXISTS daily_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  day integer NOT NULL CHECK (day >= 1 AND day <= 21),
  mindset_completed boolean DEFAULT false,
  workout_completed boolean DEFAULT false,
  mindset_reflection text,
  completed_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, day)
);

ALTER TABLE daily_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own daily progress"
  ON daily_progress
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TRIGGER update_daily_progress_updated_at
  BEFORE UPDATE ON daily_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();