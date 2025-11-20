-- ========================================================================
-- SAMPLE RABBIS DATA - Find My Rabbi
-- ========================================================================
-- This file contains sample rabbi data for testing and demonstration
-- Run this AFTER creating a few user accounts manually

-- ========================================================================
-- IMPORTANT NOTES:
-- ========================================================================
-- 1. First, create user accounts in Supabase Auth Dashboard
-- 2. Then, get their UUIDs from the auth.users table
-- 3. Replace the UUIDs below with actual user IDs
-- 4. Or use this script AS IS for demonstration purposes

-- For demonstration, we'll use placeholder UUIDs
-- You need to replace these with actual user IDs from your auth.users table

-- ========================================================================
-- SAMPLE USERS (Create these first via Supabase Auth)
-- ========================================================================
-- Create these users manually in Supabase Dashboard > Authentication > Users
-- Or use the signup API

-- Rabbi 1: rabbi1@example.com / password123
-- Rabbi 2: rabbi2@example.com / password123
-- Rabbi 3: rabbi3@example.com / password123
-- etc.

-- ========================================================================
-- SAMPLE RABBIS - Tel Aviv Area
-- ========================================================================

-- Rabbi 1: הרב אברהם כהן - חתונות אורתודוקסיות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001'::uuid, -- Replace with actual user_id
    'orthodox',
    ARRAY['חתונות', 'אירוסין', 'קידושין'],
    ARRAY['סמיכה לרבנות', 'תעודת כשרות'],
    ARRAY['עברית', 'אנגלית', 'ספרדית'],
    15,
    '3000-8000',
    'רב מנוסה עם ניסיון של 15 שנה בעריכת טקסי חתונה מרגשים ומיוחדים. מתמחה בחתונות אורתודוקסיות מסורתיות עם נגיעה מודרנית. כל חתונה היא ייחודית ומותאמת אישית.',
    ARRAY['חתונות', 'אירוסין', 'שבע ברכות', 'קידושין', 'גיטין'],
    ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326), -- Tel Aviv
    'תל אביב',
    'verified',
    4.9,
    127,
    'https://i.pravatar.cc/300?img=12'
);

-- Rabbi 2: הרב דוד לוי - חתונות רפורמיות ומסורתיות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002'::uuid,
    'reform',
    ARRAY['חתונות', 'בר מצווה', 'בת מצווה'],
    ARRAY['סמיכה רפורמית'],
    ARRAY['עברית', 'אנגלית', 'צרפתית'],
    10,
    '2500-6000',
    'רב רפורמי מתקדם שמאמין בחתונות שמשלבות מסורת ומודרניות. מתמחה ביצירת טקסים אישיים ומשמעותיים שמתאימים לזוג המתחתן.',
    ARRAY['חתונות', 'בר/בת מצווה', 'ברית מילה', 'אזכרות'],
    ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326),
    'תל אביב',
    'verified',
    4.8,
    94,
    'https://i.pravatar.cc/300?img=33'
);

-- ========================================================================
-- SAMPLE RABBIS - Jerusalem Area
-- ========================================================================

-- Rabbi 3: הרב משה ישראלי - ברית מילה וחתונות חרדיות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003'::uuid,
    'haredi',
    ARRAY['ברית מילה', 'חתונות', 'פדיון הבן'],
    ARRAY['מוהל מוסמך', 'רב עיר'],
    ARRAY['עברית', 'יידיש'],
    20,
    '4000-10000',
    'מוהל ורב מנוסה עם 20 שנות ניסיון. מבצע טקסי ברית מילה לפי ההלכה המדויקת ביותר, וגם מוביל חתונות חרדיות מסורתיות.',
    ARRAY['ברית מילה', 'חתונות', 'פדיון הבן', 'בר מצווה'],
    ST_SetSRID(ST_MakePoint(35.2137, 31.7683), 4326), -- Jerusalem
    'ירושלים',
    'verified',
    5.0,
    156,
    'https://i.pravatar.cc/300?img=60'
);

-- Rabbi 4: הרבה שרה גולדברג - חתונות ליברליות וטקסי נשים
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004'::uuid,
    'conservative',
    ARRAY['חתונות', 'בת מצווה', 'טקסי מעבר'],
    ARRAY['סמיכה קונסרבטיבית'],
    ARRAY['עברית', 'אנגלית', 'רוסית'],
    8,
    '2000-5000',
    'רבה קונסרבטיבית שמתמחה בטקסי חתונה מיוחדים וטקסי מעבר לנשים. יוצרת חוויות רוחניות משמעותיות עם גישה שוויונית ומודרנית.',
    ARRAY['חתונות', 'בת מצווה', 'טקסי מעבר', 'אזכרות'],
    ST_SetSRID(ST_MakePoint(35.2137, 31.7683), 4326),
    'ירושלים',
    'verified',
    4.7,
    73,
    'https://i.pravatar.cc/300?img=47'
);

-- ========================================================================
-- SAMPLE RABBIS - Haifa Area
-- ========================================================================

-- Rabbi 5: הרב יוסף מזרחי - חתונות ספרדיות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005'::uuid,
    'orthodox',
    ARRAY['חתונות', 'ברית מילה', 'שבע ברכות'],
    ARRAY['רב קהילה', 'מוהל'],
    ARRAY['עברית', 'ערבית', 'צרפתית'],
    18,
    '3500-7500',
    'רב ספרדי מנוסה המתמחה במנהגי עדות המזרח. מביא עושר של מסורות ומנגינות מרוקאיות ויוונית לטקסי החתונה.',
    ARRAY['חתונות', 'ברית מילה', 'שבע ברכות', 'אזכרות'],
    ST_SetSRID(ST_MakePoint(34.9896, 32.7940), 4326), -- Haifa
    'חיפה',
    'verified',
    4.9,
    112,
    'https://i.pravatar.cc/300?img=51'
);

-- ========================================================================
-- SAMPLE RABBIS - Beer Sheva Area
-- ========================================================================

-- Rabbi 6: הרב אליהו בן דוד - כל סוגי האירועים
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000006'::uuid,
    'orthodox',
    ARRAY['חתונות', 'ברית מילה', 'בר מצווה'],
    ARRAY['סמיכה לרבנות', 'מוהל מוסמך'],
    ARRAY['עברית', 'אנגלית', 'אמהרית'],
    12,
    '2500-6000',
    'רב צעיר ואנרגטי המשלב מסורת עם גישה מודרנית. מתמחה ביצירת טקסים מרגשים וזכורים עבור כל המשפחה.',
    ARRAY['חתונות', 'ברית מילה', 'בר מצווה', 'פדיון הבן'],
    ST_SetSRID(ST_MakePoint(34.8119, 31.2530), 4326), -- Beer Sheva
    'באר שבע',
    'verified',
    4.8,
    67,
    'https://i.pravatar.cc/300?img=68'
);

-- ========================================================================
-- SAMPLE RABBIS - Netanya Area
-- ========================================================================

-- Rabbi 7: הרב יעקב גרינברג - חתונות דתיות ומסורתיות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000007'::uuid,
    'orthodox',
    ARRAY['חתונות', 'אירוסין'],
    ARRAY['סמיכה לרבנות', 'דיין'],
    ARRAY['עברית', 'אנגלית', 'רוסית', 'אוקראינית'],
    14,
    '3000-7000',
    'רב עם רקע בינלאומי המשרת קהילה מגוונת. דובר מספר שפות ומתמחה בחתונות עם משפחות ממדינות שונות.',
    ARRAY['חתונות', 'אירוסין', 'גיטין', 'ייעוץ הלכתי'],
    ST_SetSRID(ST_MakePoint(34.8594, 32.3215), 4326), -- Netanya
    'נתניה',
    'verified',
    4.6,
    89,
    'https://i.pravatar.cc/300?img=13'
);

-- ========================================================================
-- SAMPLE RABBIS - Eilat Area
-- ========================================================================

-- Rabbi 8: הרב רוני אשכנזי - חתונות בנוף מדברי
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000008'::uuid,
    'reform',
    ARRAY['חתונות', 'חתונות חופיים'],
    ARRAY['סמיכה רפורמית'],
    ARRAY['עברית', 'אנגלית', 'גרמנית'],
    7,
    '4000-9000',
    'רב המתמחה בחתונות ייחודיות באזור אילת והדרום. יוצר חוויות בלתי נשכחות עם רקע של מדבר וים.',
    ARRAY['חתונות', 'חתונות חופיים', 'טקסים חילוניים', 'חידוש נדרים'],
    ST_SetSRID(ST_MakePoint(34.9518, 29.5581), 4326), -- Eilat
    'אילת',
    'verified',
    4.9,
    54,
    'https://i.pravatar.cc/300?img=56'
);

-- ========================================================================
-- SAMPLE RABBIS - Rishon LeZion Area
-- ========================================================================

-- Rabbi 9: הרב אריאל שפירא - בר מצווה ופדיון הבן
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000009'::uuid,
    'conservative',
    ARRAY['בר מצווה', 'בת מצווה', 'פדיון הבן'],
    ARRAY['סמיכה קונסרבטיבית', 'מורה למורשת'],
    ARRAY['עברית', 'אנגלית'],
    9,
    '1500-4000',
    'רב צעיר המתמחה בהכנת נערים ונערות לבר/בת מצווה. יוצר חוויה משמעותית ומחנכת לכל המשפחה.',
    ARRAY['בר מצווה', 'בת מצווה', 'פדיון הבן', 'הכנה לבר מצווה'],
    ST_SetSRID(ST_MakePoint(34.7913, 31.9730), 4326), -- Rishon LeZion
    'ראשון לציון',
    'verified',
    4.7,
    48,
    'https://i.pravatar.cc/300?img=25'
);

-- ========================================================================
-- SAMPLE RABBIS - Petah Tikva Area
-- ========================================================================

-- Rabbi 10: הרב חיים ברקוביץ - חתונות חרדיות מהודרות
INSERT INTO public.rabbis (
    id,
    user_id,
    denomination,
    specialties,
    certifications,
    languages,
    years_experience,
    base_price_range,
    about,
    services_offered,
    location,
    city,
    verified_status,
    rating_avg,
    rating_count,
    profile_image_url
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000010'::uuid,
    'haredi',
    ARRAY['חתונות', 'שידוכין', 'ייעוץ משפחתי'],
    ARRAY['רב שכונתי', 'משפיע'],
    ARRAY['עברית', 'יידיש', 'אנגלית'],
    25,
    '5000-12000',
    'רב חרדי ותיק עם ניסיון עצום בהדרכת זוגות ועריכת חתונות מהודרות לפי מנהגי החסידות. מומחה לכל פרטי ההלכה.',
    ARRAY['חתונות', 'שידוכין', 'ייעוץ הלכתי', 'שבע ברכות'],
    ST_SetSRID(ST_MakePoint(34.8878, 32.0873), 4326), -- Petah Tikva
    'פתח תקווה',
    'verified',
    5.0,
    203,
    'https://i.pravatar.cc/300?img=70'
);

-- ========================================================================
-- AVAILABILITY EXAMPLES (For first 3 rabbis)
-- ========================================================================

-- Add some sample availability for the next 3 months
-- Note: Replace rabbi_id values with actual IDs from the rabbis table

-- Example availability for various dates
-- You can expand this as needed

-- ========================================================================
-- NOTES:
-- ========================================================================
-- 1. The UUIDs above are placeholders (000...001, 000...002, etc.)
-- 2. You need to create actual user accounts first
-- 3. Then replace the user_id values with real UUIDs
-- 4. Profile images use pravatar.cc (placeholder service)
-- 5. Locations use real Israeli city coordinates
-- 6. All rabbis are marked as 'verified' for testing
-- 7. Ratings and review counts are sample data

-- ========================================================================
-- TO USE THIS FILE:
-- ========================================================================
-- 1. Create 10 user accounts via Supabase Dashboard
-- 2. Get their UUIDs from auth.users table
-- 3. Replace the placeholder UUIDs above
-- 4. Run this SQL in Supabase SQL Editor
-- 5. Check that rabbis appear in your app!

-- ========================================================================

