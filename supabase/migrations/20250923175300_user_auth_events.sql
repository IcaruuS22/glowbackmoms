/*
  # Create user_auth_events table

  1. New Tables
    - `user_auth_events`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `event` (text) -- e.g., sign_up, sign_in, sign_out, password_reset
      - `email` (text)
      - `provider` (text)
      - `user_agent` (text)
      - `ip_address` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `user_auth_events`
    - Policies to allow users to insert/select their own events
*/

CREATE TABLE IF NOT EXISTS user_auth_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  event text NOT NULL CHECK (event IN ('sign_up','sign_in','sign_out','password_reset')),
  email text,
  provider text,
  user_agent text,
  ip_address text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_auth_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert their own auth events"
  ON user_auth_events
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own auth events"
  ON user_auth_events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);


