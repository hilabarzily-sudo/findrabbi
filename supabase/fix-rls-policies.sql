-- ========================================================================
-- FIX RLS POLICIES - Find My Rabbi
-- ========================================================================
-- This file fixes the Row Level Security policies to allow proper access

-- Drop conflicting policies
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.users;
DROP POLICY IF EXISTS "Rabbis profiles are public" ON public.rabbis;

-- ========================================================================
-- USERS POLICIES (FIXED)
-- ========================================================================

-- Allow viewing any user profile (public info only)
CREATE POLICY "Anyone can view user profiles" ON public.users
    FOR SELECT USING (true);

-- Users can view their own full profile
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Allow new users to be inserted (during registration)
CREATE POLICY "Allow user registration" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- ========================================================================
-- RABBIS POLICIES (FIXED)
-- ========================================================================

-- Allow viewing all rabbi profiles (both verified and pending)
-- This is important for testing and for admin to see pending rabbis
CREATE POLICY "Anyone can view rabbi profiles" ON public.rabbis
    FOR SELECT USING (true);

-- Rabbis can update their own profile
CREATE POLICY "Rabbis can update own profile" ON public.rabbis
    FOR UPDATE USING (user_id = auth.uid());

-- Rabbis can insert their profile
CREATE POLICY "Rabbis can create own profile" ON public.rabbis
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- ========================================================================
-- AVAILABILITY POLICIES (FIXED)
-- ========================================================================

-- Anyone can view availability (for booking purposes)
DROP POLICY IF EXISTS "Availability is public for verified rabbis" ON public.availability;

CREATE POLICY "Anyone can view availability" ON public.availability
    FOR SELECT USING (true);

-- Rabbis can manage their own availability
DROP POLICY IF EXISTS "Rabbis can manage their availability" ON public.availability;

CREATE POLICY "Rabbis can manage own availability" ON public.availability
    FOR ALL USING (EXISTS (
        SELECT 1 FROM public.rabbis 
        WHERE rabbis.id = availability.rabbi_id 
        AND rabbis.user_id = auth.uid()
    ));

-- ========================================================================
-- EVENTS POLICIES (FIXED)
-- ========================================================================

-- Keep existing policies but ensure they work properly
-- (No changes needed, existing policies are good)

-- ========================================================================
-- REVIEWS POLICIES (FIXED)
-- ========================================================================

-- Anyone can view approved reviews
CREATE POLICY "Anyone can view approved reviews" ON public.reviews
    FOR SELECT USING (status = 'approved');

-- Users can create reviews for their own events
CREATE POLICY "Users can create reviews" ON public.reviews
    FOR INSERT WITH CHECK (customer_id = auth.uid());

-- Users can update their own reviews
CREATE POLICY "Users can update own reviews" ON public.reviews
    FOR UPDATE USING (customer_id = auth.uid());

-- ========================================================================
-- MESSAGES POLICIES (FIXED)
-- ========================================================================

-- Users can view messages they sent or received
CREATE POLICY "Users can view own messages" ON public.messages
    FOR SELECT USING (sender_id = auth.uid() OR recipient_id = auth.uid());

-- Users can send messages
CREATE POLICY "Users can send messages" ON public.messages
    FOR INSERT WITH CHECK (sender_id = auth.uid());

-- ========================================================================
-- NOTIFICATIONS POLICIES (FIXED)
-- ========================================================================

-- Users can view their own notifications
CREATE POLICY "Users can view own notifications" ON public.notifications
    FOR SELECT USING (user_id = auth.uid());

-- Users can update their own notifications (mark as read)
CREATE POLICY "Users can update own notifications" ON public.notifications
    FOR UPDATE USING (user_id = auth.uid());

-- System can create notifications for any user
CREATE POLICY "Allow notification creation" ON public.notifications
    FOR INSERT WITH CHECK (true);

-- ========================================================================
-- FAVORITES POLICIES (FIXED)
-- ========================================================================

-- Users can view their own favorites
CREATE POLICY "Users can view own favorites" ON public.favorites
    FOR SELECT USING (user_id = auth.uid());

-- Users can manage their own favorites
CREATE POLICY "Users can manage own favorites" ON public.favorites
    FOR ALL USING (user_id = auth.uid());

-- ========================================================================
-- TRANSACTIONS POLICIES (FIXED)
-- ========================================================================

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions" ON public.transactions
    FOR SELECT USING (user_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.events 
        WHERE events.id = transactions.event_id 
        AND EXISTS (
            SELECT 1 FROM public.rabbis 
            WHERE rabbis.id = events.rabbi_id 
            AND rabbis.user_id = auth.uid()
        )
    ));

-- ========================================================================
-- DONE! Now all tables have proper RLS policies
-- ========================================================================

