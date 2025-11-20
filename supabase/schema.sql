-- Find My Rabbi Database Schema for Supabase
-- Version 1.0.0

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create custom types
CREATE TYPE user_type AS ENUM ('customer', 'rabbi', 'admin');
CREATE TYPE rabbi_denomination AS ENUM ('orthodox', 'conservative', 'reform', 'chabad', 'sephardic', 'modern_orthodox', 'haredi', 'other');
CREATE TYPE event_type AS ENUM ('wedding', 'brit', 'bar_mitzvah', 'bat_mitzvah', 'engagement', 'memorial', 'other');
CREATE TYPE event_status AS ENUM ('requested', 'quoted', 'accepted', 'declined', 'cancelled', 'completed');
CREATE TYPE availability_status AS ENUM ('available', 'booked', 'pending', 'blocked');
CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');
CREATE TYPE payment_status AS ENUM ('pending', 'succeeded', 'failed', 'refunded');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    phone TEXT UNIQUE,
    full_name TEXT NOT NULL,
    user_type user_type NOT NULL DEFAULT 'customer',
    profile_photo_url TEXT,
    locale TEXT DEFAULT 'he',
    two_fa_enabled BOOLEAN DEFAULT false,
    is_verified BOOLEAN DEFAULT false,
    status TEXT DEFAULT 'active',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rabbis detailed information
CREATE TABLE public.rabbis (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    ordination_year INTEGER,
    denomination rabbi_denomination,
    languages TEXT[] DEFAULT ARRAY['hebrew'],
    service_areas JSONB, -- GeoJSON polygons or city IDs
    location GEOGRAPHY(Point, 4326), -- PostGIS point for location
    base_prices JSONB DEFAULT '{}', -- {"wedding": 3500, "brit": 1500, ...}
    price_rules JSONB DEFAULT '{}', -- Complex pricing rules
    rating_avg DECIMAL(2,1) DEFAULT 0.0,
    reviews_count INTEGER DEFAULT 0,
    verified_status verification_status DEFAULT 'pending',
    documents JSONB DEFAULT '[]', -- Array of document URLs and metadata
    about TEXT,
    experience_years INTEGER,
    specialties TEXT[],
    kosher_supervision BOOLEAN DEFAULT true,
    travel_radius_km INTEGER DEFAULT 50,
    response_time_hours INTEGER DEFAULT 24,
    completion_rate DECIMAL(3,2) DEFAULT 0.00,
    cancellation_rate DECIMAL(3,2) DEFAULT 0.00,
    instant_booking BOOLEAN DEFAULT false,
    deposit_percentage INTEGER DEFAULT 30,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Events/Bookings (moved before availability to resolve foreign key dependency)
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    rabbi_id UUID REFERENCES public.rabbis(id) ON DELETE SET NULL,
    event_type event_type NOT NULL,
    event_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
    venue_address TEXT NOT NULL,
    venue_location GEOGRAPHY(Point, 4326),
    guest_count INTEGER,
    requirements TEXT,
    special_requests JSONB DEFAULT '{}',
    price_offered DECIMAL(10,2),
    agreed_price DECIMAL(10,2),
    deposit_amount DECIMAL(10,2),
    currency TEXT DEFAULT 'ILS',
    status event_status DEFAULT 'requested',
    rejection_reason TEXT,
    contract_url TEXT,
    signed_at TIMESTAMP WITH TIME ZONE,
    reminder_sent BOOLEAN DEFAULT false,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Availability calendar
CREATE TABLE public.availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rabbi_id UUID NOT NULL REFERENCES public.rabbis(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    status availability_status DEFAULT 'available',
    event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
    notes TEXT,
    recurring_pattern JSONB, -- For recurring availability
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(rabbi_id, date, start_time)
);

-- Reviews
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID UNIQUE NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    rabbi_id UUID NOT NULL REFERENCES public.rabbis(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    text TEXT,
    response TEXT, -- Rabbi's response
    verified BOOLEAN DEFAULT false,
    helpful_count INTEGER DEFAULT 0,
    reported BOOLEAN DEFAULT false,
    photos TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages/Chat
CREATE TABLE public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL,
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    recipient_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    attachments JSONB DEFAULT '[]',
    read_at TIMESTAMP WITH TIME ZONE,
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions/Payments
CREATE TABLE public.transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'ILS',
    status payment_status DEFAULT 'pending',
    provider TEXT NOT NULL, -- stripe, paypal, etc.
    provider_payment_id TEXT,
    provider_response JSONB,
    fee_amount DECIMAL(10,2),
    net_amount DECIMAL(10,2),
    refund_amount DECIMAL(10,2),
    refunded_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    payload JSONB DEFAULT '{}',
    sent_via TEXT[], -- email, sms, push
    read_at TIMESTAMP WITH TIME ZONE,
    clicked_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorites
CREATE TABLE public.favorites (
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    rabbi_id UUID NOT NULL REFERENCES public.rabbis(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (user_id, rabbi_id)
);

-- Search History
CREATE TABLE public.search_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    search_params JSONB NOT NULL,
    results_count INTEGER,
    selected_rabbi_id UUID REFERENCES public.rabbis(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit Log
CREATE TABLE public.audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_rabbis_denomination ON public.rabbis(denomination);
CREATE INDEX idx_rabbis_verified_status ON public.rabbis(verified_status);
CREATE INDEX idx_rabbis_rating ON public.rabbis(rating_avg DESC);
CREATE INDEX idx_rabbis_location ON public.rabbis USING GIST(location);
CREATE INDEX idx_rabbis_languages ON public.rabbis USING GIN(languages);

CREATE INDEX idx_availability_rabbi_date ON public.availability(rabbi_id, date);
CREATE INDEX idx_availability_status ON public.availability(status);
CREATE INDEX idx_availability_date ON public.availability(date);

CREATE INDEX idx_events_customer ON public.events(customer_id);
CREATE INDEX idx_events_rabbi ON public.events(rabbi_id);
CREATE INDEX idx_events_status ON public.events(status);
CREATE INDEX idx_events_datetime ON public.events(event_datetime);

CREATE INDEX idx_messages_conversation ON public.messages(conversation_id);
CREATE INDEX idx_messages_sender ON public.messages(sender_id);
CREATE INDEX idx_messages_recipient ON public.messages(recipient_id);
CREATE INDEX idx_messages_created ON public.messages(created_at DESC);

CREATE INDEX idx_reviews_rabbi ON public.reviews(rabbi_id);
CREATE INDEX idx_reviews_customer ON public.reviews(customer_id);
CREATE INDEX idx_reviews_rating ON public.reviews(rating);

CREATE INDEX idx_transactions_event ON public.transactions(event_id);
CREATE INDEX idx_transactions_user ON public.transactions(user_id);
CREATE INDEX idx_transactions_status ON public.transactions(status);

-- Create full-text search indexes
-- Note: Using 'simple' instead of 'hebrew' for better compatibility
CREATE INDEX idx_rabbis_about_search ON public.rabbis USING GIN(to_tsvector('simple', COALESCE(about, '')));
CREATE INDEX idx_users_name_search ON public.users USING GIN(to_tsvector('simple', full_name));

-- Row Level Security (RLS) Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rabbis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Public profiles are viewable by everyone" ON public.users
    FOR SELECT USING (true);

-- Rabbis policies
CREATE POLICY "Rabbis profiles are public" ON public.rabbis
    FOR SELECT USING (verified_status = 'verified');

CREATE POLICY "Rabbis can update their own profile" ON public.rabbis
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Rabbis can insert their profile" ON public.rabbis
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Availability policies
CREATE POLICY "Availability is public for verified rabbis" ON public.availability
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.rabbis 
        WHERE rabbis.id = availability.rabbi_id 
        AND rabbis.verified_status = 'verified'
    ));

CREATE POLICY "Rabbis can manage their availability" ON public.availability
    FOR ALL USING (EXISTS (
        SELECT 1 FROM public.rabbis 
        WHERE rabbis.id = availability.rabbi_id 
        AND rabbis.user_id = auth.uid()
    ));

-- Events policies
CREATE POLICY "Users can view their own events" ON public.events
    FOR SELECT USING (customer_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.rabbis 
        WHERE rabbis.id = events.rabbi_id 
        AND rabbis.user_id = auth.uid()
    ));

CREATE POLICY "Users can create events" ON public.events
    FOR INSERT WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Users can update their own events" ON public.events
    FOR UPDATE USING (customer_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.rabbis 
        WHERE rabbis.id = events.rabbi_id 
        AND rabbis.user_id = auth.uid()
    ));

-- Reviews policies
CREATE POLICY "Reviews are public" ON public.reviews
    FOR SELECT USING (verified = true);

CREATE POLICY "Users can create reviews for their completed events" ON public.reviews
    FOR INSERT WITH CHECK (
        customer_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM public.events 
            WHERE events.id = reviews.event_id 
            AND events.customer_id = auth.uid() 
            AND events.status = 'completed'
        )
    );

-- Messages policies
CREATE POLICY "Users can view their own messages" ON public.messages
    FOR SELECT USING (sender_id = auth.uid() OR recipient_id = auth.uid());

CREATE POLICY "Users can send messages" ON public.messages
    FOR INSERT WITH CHECK (sender_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON public.notifications
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications" ON public.notifications
    FOR UPDATE USING (user_id = auth.uid());

-- Favorites policies
CREATE POLICY "Users can view their own favorites" ON public.favorites
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can manage their favorites" ON public.favorites
    FOR ALL USING (user_id = auth.uid());

-- Functions and Triggers

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rabbis_updated_at BEFORE UPDATE ON public.rabbis
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_availability_updated_at BEFORE UPDATE ON public.availability
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON public.events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Update rabbi rating after review
CREATE OR REPLACE FUNCTION update_rabbi_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.rabbis
    SET 
        rating_avg = (
            SELECT AVG(rating)::DECIMAL(2,1)
            FROM public.reviews
            WHERE rabbi_id = NEW.rabbi_id AND verified = true
        ),
        reviews_count = (
            SELECT COUNT(*)
            FROM public.reviews
            WHERE rabbi_id = NEW.rabbi_id AND verified = true
        )
    WHERE id = NEW.rabbi_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_rabbi_rating_trigger
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION update_rabbi_rating();

-- Search function for rabbis
CREATE OR REPLACE FUNCTION search_rabbis(
    p_event_type event_type,
    p_date DATE,
    p_location GEOGRAPHY,
    p_radius_km INTEGER DEFAULT 50,
    p_min_price DECIMAL DEFAULT 0,
    p_max_price DECIMAL DEFAULT 999999,
    p_denominations rabbi_denomination[] DEFAULT NULL,
    p_languages TEXT[] DEFAULT NULL,
    p_min_rating DECIMAL DEFAULT 0
)
RETURNS TABLE (
    rabbi_id UUID,
    user_id UUID,
    full_name TEXT,
    denomination rabbi_denomination,
    languages TEXT[],
    distance_km DECIMAL,
    base_price DECIMAL,
    rating_avg DECIMAL,
    reviews_count INTEGER,
    is_available BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        r.id,
        r.user_id,
        u.full_name,
        r.denomination,
        r.languages,
        ST_Distance(r.location, p_location) / 1000 AS distance_km,
        (r.base_prices->>(p_event_type::TEXT))::DECIMAL AS base_price,
        r.rating_avg,
        r.reviews_count,
        EXISTS(
            SELECT 1 FROM public.availability a
            WHERE a.rabbi_id = r.id
            AND a.date = p_date
            AND a.status = 'available'
        ) AS is_available
    FROM public.rabbis r
    JOIN public.users u ON u.id = r.user_id
    WHERE 
        r.verified_status = 'verified'
        AND ST_DWithin(r.location, p_location, p_radius_km * 1000)
        AND (p_denominations IS NULL OR r.denomination = ANY(p_denominations))
        AND (p_languages IS NULL OR r.languages && p_languages)
        AND r.rating_avg >= p_min_rating
        AND (r.base_prices->>(p_event_type::TEXT))::DECIMAL BETWEEN p_min_price AND p_max_price
    ORDER BY distance_km, r.rating_avg DESC;
END;
$$ LANGUAGE plpgsql;

-- Create materialized view for rabbi statistics
CREATE MATERIALIZED VIEW rabbi_stats AS
SELECT 
    r.id AS rabbi_id,
    COUNT(DISTINCT e.id) AS total_events,
    COUNT(DISTINCT CASE WHEN e.status = 'completed' THEN e.id END) AS completed_events,
    COUNT(DISTINCT CASE WHEN e.status = 'cancelled' THEN e.id END) AS cancelled_events,
    AVG(CASE WHEN e.status = 'completed' THEN e.agreed_price END) AS avg_price,
    COUNT(DISTINCT DATE_TRUNC('month', e.event_datetime)) AS active_months,
    MAX(e.event_datetime) AS last_event_date
FROM public.rabbis r
LEFT JOIN public.events e ON e.rabbi_id = r.id
GROUP BY r.id;

CREATE UNIQUE INDEX ON rabbi_stats (rabbi_id);

-- Refresh materialized view function
CREATE OR REPLACE FUNCTION refresh_rabbi_stats()
RETURNS void AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY rabbi_stats;
END;
$$ LANGUAGE plpgsql;