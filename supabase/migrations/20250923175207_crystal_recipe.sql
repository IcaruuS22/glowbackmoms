/*
  # Create completed tips tracking table

  1. New Tables
    - `completed_tips`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `tip_id` (text, tip identifier)
      - `completed_date` (date)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `completed_tips` table
    - Add policy for users to manage their own completed tips
    
  3. Constraints
    - Unique constraint on user_id + tip_id + completed_date combination
*/

CREATE TABLE IF NOT EXISTS completed_tips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  tip_id text NOT NULL,
  completed_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, tip_id, completed_date)
);

ALTER TABLE completed_tips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own completed tips"
  ON completed_tips
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Index for better query performance
CREATE INDEX IF NOT EXISTS idx_completed_tips_user_date 
  ON completed_tips(user_id, completed_date DESC);