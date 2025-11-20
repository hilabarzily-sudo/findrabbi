-- ========================================================================
-- הוספת רבנים מהירה - ללא צורך ב-UUIDs!
-- ========================================================================
-- קובץ זה יוצר אוטומטית משתמשים ורבנים בבת אחת
-- פשוט תעתיק והדבק ב-SQL Editor!

-- ========================================================================
-- רב 1: הרב אברהם כהן - תל אביב
-- ========================================================================
DO $$
DECLARE
    new_user_id uuid;
BEGIN
    -- יצירת משתמש חדש (אם לא קיים)
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        created_at,
        updated_at,
        raw_user_meta_data,
        is_super_admin
    )
    SELECT
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'rabbi1@example.com',
        crypt('password123', gen_salt('bf')),
        now(),
        now(),
        now(),
        '{"full_name": "הרב אברהם כהן"}',
        false
    WHERE NOT EXISTS (
        SELECT 1 FROM auth.users WHERE email = 'rabbi1@example.com'
    )
    RETURNING id INTO new_user_id;

    -- אם המשתמש כבר קיים, קבל את ה-ID שלו
    IF new_user_id IS NULL THEN
        SELECT id INTO new_user_id FROM auth.users WHERE email = 'rabbi1@example.com';
    END IF;

    -- יצירת פרופיל משתמש ב-public.users
    INSERT INTO public.users (id, email, full_name, user_type, phone, locale)
    VALUES (
        new_user_id,
        'rabbi1@example.com',
        'הרב אברהם כהן',
        'rabbi',
        '050-1234567',
        'he'
    )
    ON CONFLICT (id) DO NOTHING;

    -- יצירת פרופיל רב
    INSERT INTO public.rabbis (
        id,
        user_id,
        ordination_year,
        denomination,
        languages,
        service_areas,
        location,
        base_prices,
        rating_avg,
        reviews_count,
        verified_status,
        about,
        experience_years,
        specialties,
        travel_radius_km
    ) VALUES (
        gen_random_uuid(),
        new_user_id,
        2008,
        'orthodox',
        ARRAY['עברית', 'אנגלית'],
        '{"cities": ["תל אביב", "רמת גן"]}',
        ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326),
        '{"wedding": 5000, "brit": 2000, "bar_mitzvah": 3000}',
        4.9,
        127,
        'verified',
        'רב אורתודוכסי מנוסה עם 15 שנות ניסיון בעריכת טקסי חתונה.',
        15,
        ARRAY['חתונות', 'ברית מילה', 'בר מצווה'],
        30
    )
    ON CONFLICT (user_id) DO NOTHING;

    RAISE NOTICE 'הרב אברהם כהן נוצר בהצלחה!';
END $$;

-- ========================================================================
-- רב 2: הרב דוד לוי - תל אביב
-- ========================================================================
DO $$
DECLARE
    new_user_id uuid;
BEGIN
    INSERT INTO auth.users (
        instance_id, id, aud, role, email, encrypted_password,
        email_confirmed_at, created_at, updated_at,
        raw_user_meta_data, is_super_admin
    )
    SELECT
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(), 'authenticated', 'authenticated',
        'rabbi2@example.com',
        crypt('password123', gen_salt('bf')),
        now(), now(), now(),
        '{"full_name": "הרב דוד לוי"}', false
    WHERE NOT EXISTS (
        SELECT 1 FROM auth.users WHERE email = 'rabbi2@example.com'
    )
    RETURNING id INTO new_user_id;

    IF new_user_id IS NULL THEN
        SELECT id INTO new_user_id FROM auth.users WHERE email = 'rabbi2@example.com';
    END IF;

    INSERT INTO public.users (id, email, full_name, user_type, phone, locale)
    VALUES (new_user_id, 'rabbi2@example.com', 'הרב דוד לוי', 'rabbi', '050-2345678', 'he')
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.rabbis (
        id, user_id, ordination_year, denomination, languages,
        service_areas, location, base_prices, rating_avg, reviews_count,
        verified_status, about, experience_years, specialties, travel_radius_km
    ) VALUES (
        gen_random_uuid(), new_user_id, 2013, 'reform',
        ARRAY['עברית', 'אנגלית', 'צרפתית'],
        '{"cities": ["תל אביב", "הרצליה"]}',
        ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326),
        '{"wedding": 4000, "bar_mitzvah": 2500}',
        4.8, 94, 'verified',
        'רב רפורמי המשלב מסורת ומודרניות.',
        10, ARRAY['חתונות', 'בר מצווה', 'בת מצווה'], 40
    )
    ON CONFLICT (user_id) DO NOTHING;

    RAISE NOTICE 'הרב דוד לוי נוצר בהצלחה!';
END $$;

-- ========================================================================
-- רב 3: הרב משה ישראלי - ירושלים
-- ========================================================================
DO $$
DECLARE
    new_user_id uuid;
BEGIN
    INSERT INTO auth.users (
        instance_id, id, aud, role, email, encrypted_password,
        email_confirmed_at, created_at, updated_at,
        raw_user_meta_data, is_super_admin
    )
    SELECT
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(), 'authenticated', 'authenticated',
        'rabbi3@example.com',
        crypt('password123', gen_salt('bf')),
        now(), now(), now(),
        '{"full_name": "הרב משה ישראלי"}', false
    WHERE NOT EXISTS (
        SELECT 1 FROM auth.users WHERE email = 'rabbi3@example.com'
    )
    RETURNING id INTO new_user_id;

    IF new_user_id IS NULL THEN
        SELECT id INTO new_user_id FROM auth.users WHERE email = 'rabbi3@example.com';
    END IF;

    INSERT INTO public.users (id, email, full_name, user_type, phone, locale)
    VALUES (new_user_id, 'rabbi3@example.com', 'הרב משה ישראלי', 'rabbi', '050-3456789', 'he')
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.rabbis (
        id, user_id, ordination_year, denomination, languages,
        service_areas, location, base_prices, rating_avg, reviews_count,
        verified_status, about, experience_years, specialties, travel_radius_km
    ) VALUES (
        gen_random_uuid(), new_user_id, 2003, 'haredi',
        ARRAY['עברית', 'יידיש'],
        '{"cities": ["ירושלים", "בית שמש"]}',
        ST_SetSRID(ST_MakePoint(35.2137, 31.7683), 4326),
        '{"wedding": 7000, "brit": 3000}',
        5.0, 156, 'verified',
        'מוהל ורב חרדי מנוסה עם 20 שנות ניסיון.',
        20, ARRAY['ברית מילה', 'חתונות'], 25
    )
    ON CONFLICT (user_id) DO NOTHING;

    RAISE NOTICE 'הרב משה ישראלי נוצר בהצלחה!';
END $$;

-- ========================================================================
-- בדיקה - הצג את כל הרבנים שנוצרו
-- ========================================================================
SELECT 
    r.id as rabbi_id,
    u.full_name,
    u.email,
    r.denomination,
    r.rating_avg,
    r.reviews_count,
    r.verified_status
FROM public.rabbis r
JOIN public.users u ON r.user_id = u.id
ORDER BY r.created_at DESC
LIMIT 10;

-- ========================================================================
-- הערות חשובות:
-- ========================================================================
-- 1. הסיסמה לכל הרבנים: password123
-- 2. אימיילים: rabbi1@example.com, rabbi2@example.com, rabbi3@example.com
-- 3. כולם verified ומוכנים לשימוש
-- 4. אם תריץ שוב, זה לא ייצור כפילויות (ON CONFLICT)
-- 5. אפשר להתחבר עם המשתמשים האלה מיד!

-- ========================================================================
-- אם צריך עוד רבנים - פשוט תשכפל את הבלוק ותשנה:
-- ========================================================================
-- 1. האימייל (rabbi4@example.com, rabbi5@example.com...)
-- 2. השם
-- 3. העיר והמיקום
-- 4. הפרטים האישיים

-- ========================================================================
-- DONE! 🎉
-- ========================================================================

