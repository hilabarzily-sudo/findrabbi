-- ========================================================================
-- FIX RLS POLICIES FOR USER REGISTRATION
-- ========================================================================
-- This script fixes the Row Level Security policies to allow:
-- 1. New users to register and create their profile
-- 2. Public access to read verified rabbis
-- 3. Users to manage their own data
-- ========================================================================

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view their own profile" ON users;
DROP POLICY IF EXISTS "Users can update their own profile" ON users;
DROP POLICY IF EXISTS "Public can view verified rabbis" ON users;
DROP POLICY IF EXISTS "Allow user registration" ON users;
DROP POLICY IF EXISTS "Users can insert their own profile" ON users;

DROP POLICY IF EXISTS "Public can view verified rabbis" ON rabbis;
DROP POLICY IF EXISTS "Rabbis can view their own profile" ON rabbis;
DROP POLICY IF EXISTS "Rabbis can update their own profile" ON rabbis;
DROP POLICY IF EXISTS "Allow rabbi registration" ON rabbis;

DROP POLICY IF EXISTS "Public can view rabbi availability" ON availability;
DROP POLICY IF EXISTS "Rabbis can manage their availability" ON availability;

-- ========================================================================
-- USERS TABLE POLICIES
-- ========================================================================

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- 1. Allow authenticated users to INSERT their own profile during registration
CREATE POLICY "Allow user registration" ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- 2. Users can view their own profile
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- 3. Users can update their own profile
CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 4. Public can view profiles of verified rabbis
CREATE POLICY "Public can view verified rabbis" ON users
  FOR SELECT
  TO public
  USING (
    user_type = 'rabbi' 
    AND is_verified = true
    AND status = 'active'
  );

-- ========================================================================
-- RABBIS TABLE POLICIES
-- ========================================================================

-- Enable RLS
ALTER TABLE rabbis ENABLE ROW LEVEL SECURITY;

-- 1. Allow authenticated users to INSERT their rabbi profile during registration
CREATE POLICY "Allow rabbi registration" ON rabbis
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 2. Public can view verified rabbis
CREATE POLICY "Public can view verified rabbis" ON rabbis
  FOR SELECT
  TO public
  USING (verified_status = 'verified');

-- 3. Rabbis can view their own profile (even if not verified)
CREATE POLICY "Rabbis can view their own profile" ON rabbis
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 4. Rabbis can update their own profile
CREATE POLICY "Rabbis can update their own profile" ON rabbis
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ========================================================================
-- AVAILABILITY TABLE POLICIES
-- ========================================================================

-- Enable RLS
ALTER TABLE availability ENABLE ROW LEVEL SECURITY;

-- 1. Public can view available slots for verified rabbis
CREATE POLICY "Public can view rabbi availability" ON availability
  FOR SELECT
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = availability.rabbi_id 
      AND rabbis.verified_status = 'verified'
    )
  );

-- 2. Rabbis can manage their own availability (view, insert, update, delete)
CREATE POLICY "Rabbis can manage their availability" ON availability
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = availability.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = availability.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  );

-- ========================================================================
-- EVENTS TABLE POLICIES
-- ========================================================================

-- Enable RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Customers can view their own events" ON events;
DROP POLICY IF EXISTS "Rabbis can view events assigned to them" ON events;
DROP POLICY IF EXISTS "Customers can create events" ON events;
DROP POLICY IF EXISTS "Customers and Rabbis can update their events" ON events;

-- 1. Customers can view their own events
CREATE POLICY "Customers can view their own events" ON events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_id);

-- 2. Rabbis can view events assigned to them
CREATE POLICY "Rabbis can view events assigned to them" ON events
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = events.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  );

-- 3. Customers can create events
CREATE POLICY "Customers can create events" ON events
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

-- 4. Customers and Rabbis can update their events
CREATE POLICY "Customers and Rabbis can update their events" ON events
  FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = customer_id 
    OR EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = events.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  );

-- ========================================================================
-- REVIEWS TABLE POLICIES
-- ========================================================================

-- Enable RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view reviews" ON reviews;
DROP POLICY IF EXISTS "Customers can create reviews" ON reviews;
DROP POLICY IF EXISTS "Rabbis can respond to reviews" ON reviews;

-- 1. Public can view all reviews
CREATE POLICY "Public can view reviews" ON reviews
  FOR SELECT
  TO public
  USING (true);

-- 2. Customers can create reviews for their events
CREATE POLICY "Customers can create reviews" ON reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

-- 3. Rabbis can respond to their reviews
CREATE POLICY "Rabbis can respond to reviews" ON reviews
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = reviews.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM rabbis 
      WHERE rabbis.id = reviews.rabbi_id 
      AND rabbis.user_id = auth.uid()
    )
  );

-- ========================================================================
-- SUCCESS MESSAGE
-- ========================================================================

DO $$
BEGIN
  RAISE NOTICE '========================================';
  RAISE NOTICE '✅ RLS POLICIES FIXED SUCCESSFULLY!';
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Users can now:';
  RAISE NOTICE '✓ Register and create profiles';
  RAISE NOTICE '✓ View verified rabbis';
  RAISE NOTICE '✓ Create and manage events';
  RAISE NOTICE '✓ Rabbis can manage availability';
  RAISE NOTICE '✓ Public can browse all data';
  RAISE NOTICE '========================================';
END $$;

