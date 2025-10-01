/*
  # Create user profiles table

  1. New Tables
    - `user_profiles`
      - `id` (uuid, primary key, references auth.users)
      - `name` (text)
      - `height_cm` (integer)
      - `weight_kg` (numeric)
      - `goal_loss_kg` (numeric)
      - `weeks_postpartum` (text)
      - `delivery_type` (text)
      - `breastfeeding` (boolean)
      - `diastasis` (text)
      - `pelvic_floor_symptoms` (boolean)
      - `level` (text)
      - `time_per_day_min` (integer)
      - `equipment` (text array)
      - `diet` (text array)
      - `objectives` (text array)
      - `medical_disclaimer_accepted` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `user_profiles` table
    - Add policy for users to manage their own profile
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  height_cm integer NOT NULL,
  weight_kg numeric(5,2) NOT NULL,
  goal_loss_kg numeric(5,2) NOT NULL DEFAULT 0,
  weeks_postpartum text NOT NULL,
  delivery_type text NOT NULL,
  breastfeeding boolean DEFAULT false,
  diastasis text NOT NULL,
  pelvic_floor_symptoms boolean DEFAULT false,
  level text NOT NULL,
  time_per_day_min integer DEFAULT 10,
  equipment text[] DEFAULT '{}',
  diet text[] DEFAULT '{}',
  objectives text[] DEFAULT '{}',
  medical_disclaimer_accepted boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own profile"
  ON user_profiles
  FOR ALL
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();