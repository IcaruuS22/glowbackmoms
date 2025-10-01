/*
  # Create progress photos table

  1. New Tables
    - `progress_photos`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `photo_url` (text, Supabase storage URL)
      - `photo_type` (text, front/side/back)
      - `taken_date` (date)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `progress_photos` table
    - Add policy for users to manage their own photos
*/

CREATE TABLE IF NOT EXISTS progress_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  photo_url text NOT NULL,
  photo_type text DEFAULT 'front',
  taken_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE progress_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own progress photos"
  ON progress_photos
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Index for better query performance
CREATE INDEX IF NOT EXISTS idx_progress_photos_user_date 
  ON progress_photos(user_id, taken_date DESC);