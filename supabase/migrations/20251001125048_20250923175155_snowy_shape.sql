/*
  # Create weight tracking history table

  1. New Tables
    - `weight_history`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `weight_kg` (numeric)
      - `recorded_date` (date)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `weight_history` table
    - Add policy for users to manage their own weight history
*/

CREATE TABLE IF NOT EXISTS weight_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  weight_kg numeric(5,2) NOT NULL,
  recorded_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE weight_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own weight history"
  ON weight_history
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Index for better query performance
CREATE INDEX IF NOT EXISTS idx_weight_history_user_date 
  ON weight_history(user_id, recorded_date DESC);