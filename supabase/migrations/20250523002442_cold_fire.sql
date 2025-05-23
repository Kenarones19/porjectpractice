/*
  # Initial Schema Setup

  1. New Tables
    - profiles
    - achievements
    - education
    - events
    - news

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Add policies for admin users
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  graduation_year integer NOT NULL,
  batch text,
  email text,
  phone text,
  address text,
  current_occupation text,
  company text,
  bio text,
  profile_image text,
  is_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  year integer NOT NULL,
  category text,
  created_at timestamptz DEFAULT now()
);

-- Create education table
CREATE TABLE IF NOT EXISTS education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles ON DELETE CASCADE NOT NULL,
  institution text NOT NULL,
  degree text NOT NULL,
  field_of_study text NOT NULL,
  start_year integer NOT NULL,
  end_year integer,
  is_ongoing boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  date timestamptz NOT NULL,
  location text NOT NULL,
  image_url text,
  registration_link text,
  created_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users NOT NULL
);

-- Create news table
CREATE TABLE IF NOT EXISTS news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL,
  image_url text,
  created_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users NOT NULL
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Achievements policies
CREATE POLICY "Achievements are viewable by everyone"
  ON achievements FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own achievements"
  ON achievements FOR ALL
  USING (auth.uid() IN (
    SELECT user_id FROM profiles WHERE id = profile_id
  ));

-- Education policies
CREATE POLICY "Education records are viewable by everyone"
  ON education FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own education records"
  ON education FOR ALL
  USING (auth.uid() IN (
    SELECT user_id FROM profiles WHERE id = profile_id
  ));

-- Events policies
CREATE POLICY "Events are viewable by everyone"
  ON events FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage events"
  ON events FOR ALL
  USING (
    auth.jwt() ->> 'role' = 'admin'
  );

-- News policies
CREATE POLICY "News is viewable by everyone"
  ON news FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage news"
  ON news FOR ALL
  USING (
    auth.jwt() ->> 'role' = 'admin'
  );

-- Create admin role function
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN (
    SELECT COALESCE(auth.jwt() ->> 'role' = 'admin', false)
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;