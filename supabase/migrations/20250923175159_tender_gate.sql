/*
  # Create daily water intake tracking table

  1. New Tables
    - `water_intake`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `intake_liters` (numeric)
      - `intake_date` (date)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `water_intake` table
    - Add policy for users to manage their own water intake
    
  3. Constraints
    - Unique constraint on user_id + intake_date combination
*/

CREATE TABLE IF NOT EXISTS water_intake (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  intake_liters numeric(4,2) DEFAULT 0,
  intake_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  
  UNIQUE(user_id, intake_date)
);

ALTER TABLE water_intake ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own water intake"
  ON water_intake
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TRIGGER update_water_intake_updated_at
  BEFORE UPDATE ON water_intake
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();