-- ========================================================================
-- SAMPLE RABBIS DATA - מותאם לסכימה הקיימת
-- ========================================================================
-- קובץ זה מותאם בדיוק לסכימה שיש לך ב-Supabase

-- ========================================================================
-- הוראות שימוש:
-- ========================================================================
-- 1. צור 10 משתמשים ב-Supabase Authentication
-- 2. העתק את ה-UUIDs שלהם
-- 3. החלף את ה-UUIDs למטה
-- 4. הרץ את הקובץ ב-SQL Editor

-- ========================================================================
-- רב 1: הרב אברהם כהן - תל אביב
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001'::uuid, -- החלף!
    2008,
    'orthodox',
    ARRAY['עברית', 'אנגלית', 'ספרדית'],
    '{"cities": ["תל אביב", "רמת גן", "גבעתיים"], "regions": ["מרכז"]}',
    ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326), -- תל אביב
    '{"wedding": 5000, "brit": 2000, "bar_mitzvah": 3000, "engagement": 1500}',
    4.9,
    127,
    'verified',
    'רב אורתודוכסי מנוסה עם 15 שנות ניסיון בעריכת טקסי חתונה מרגשים ומיוחדים. מתמחה בחתונות מסורתיות עם נגיעה מודרנית. כל חתונה היא ייחודית ומותאמת אישית לזוג.',
    15,
    ARRAY['חתונות', 'אירוסין', 'קידושין', 'שבע ברכות'],
    true,
    30,
    12,
    98.5,
    false,
    30
);

-- ========================================================================
-- רב 2: הרב דוד לוי - תל אביב
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002'::uuid, -- החלף!
    2013,
    'reform',
    ARRAY['עברית', 'אנגלית', 'צרפתית'],
    '{"cities": ["תל אביב", "הרצליה", "רעננה"], "regions": ["מרכז", "שרון"]}',
    ST_SetSRID(ST_MakePoint(34.7818, 32.0853), 4326),
    '{"wedding": 4000, "brit": 1800, "bar_mitzvah": 2500, "bat_mitzvah": 2500}',
    4.8,
    94,
    'verified',
    'רב רפורמי מתקדם שמאמין בחתונות שמשלבות מסורת ומודרניות. מתמחה ביצירת טקסים אישיים ומשמעותיים שמתאימים לזוג המתחתן. גישה פתוחה ומכבדת.',
    10,
    ARRAY['חתונות', 'בר מצווה', 'בת מצווה', 'טקסי מעבר'],
    false,
    40,
    24,
    96.0,
    true,
    25
);

-- ========================================================================
-- רב 3: הרב משה ישראלי - ירושלים
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003'::uuid, -- החלף!
    2003,
    'haredi',
    ARRAY['עברית', 'יידיש'],
    '{"cities": ["ירושלים", "בית שמש", "מודיעין עילית"], "regions": ["ירושלים והסביבה"]}',
    ST_SetSRID(ST_MakePoint(35.2137, 31.7683), 4326), -- ירושלים
    '{"wedding": 7000, "brit": 3000, "pidyon_haben": 1000, "bar_mitzvah": 4000}',
    5.0,
    156,
    'verified',
    'מוהל ורב חרדי מנוסה עם 20 שנות ניסיון. מבצע טקסי ברית מילה לפי ההלכה המדויקת ביותר, וגם מוביל חתונות חרדיות מהודרות. מומחה לכל פרטי ההלכה והמנהגים.',
    20,
    ARRAY['ברית מילה', 'חתונות', 'פדיון הבן', 'בר מצווה'],
    true,
    25,
    6,
    99.5,
    false,
    40
);

-- ========================================================================
-- רבה 4: הרבה שרה גולדברג - ירושלים
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004'::uuid, -- החלף!
    2015,
    'conservative',
    ARRAY['עברית', 'אנגלית', 'רוסית'],
    '{"cities": ["ירושלים", "בית שמש"], "regions": ["ירושלים והסביבה"]}',
    ST_SetSRID(ST_MakePoint(35.2137, 31.7683), 4326),
    '{"wedding": 3500, "bat_mitzvah": 2000, "naming": 800}',
    4.7,
    73,
    'verified',
    'רבה קונסרבטיבית שמתמחה בטקסי חתונה מיוחדים וטקסי מעבר לנשים. יוצרת חוויות רוחניות משמעותיות עם גישה שוויונית ומודרנית. מקדישה זמן לכל זוג ומשפחה.',
    8,
    ARRAY['חתונות', 'בת מצווה', 'טקסי מעבר', 'טקסי שמות'],
    true,
    35,
    18,
    95.0,
    true,
    20
);

-- ========================================================================
-- רב 5: הרב יוסף מזרחי - חיפה
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005'::uuid, -- החלף!
    2005,
    'sephardic',
    ARRAY['עברית', 'ערבית', 'צרפתית'],
    '{"cities": ["חיפה", "קריות", "עכו"], "regions": ["צפון", "חיפה והקריות"]}',
    ST_SetSRID(ST_MakePoint(34.9896, 32.7940), 4326), -- חיפה
    '{"wedding": 5500, "brit": 2200, "bar_mitzvah": 3200}',
    4.9,
    112,
    'verified',
    'רב ספרדי מנוסה המתמחה במנהגי עדות המזרח. מביא עושר של מסורות ומנגינות מרוקאיות ויווניות לטקסי החתונה. יוצר אווירה חמה ומשפחתית בכל אירוע.',
    18,
    ARRAY['חתונות', 'ברית מילה', 'שבע ברכות', 'אזכרות'],
    true,
    45,
    12,
    97.0,
    false,
    30
);

-- ========================================================================
-- רב 6: הרב אליהו בן דוד - באר שבע
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000006'::uuid, -- החלף!
    2011,
    'orthodox',
    ARRAY['עברית', 'אנגלית', 'אמהרית'],
    '{"cities": ["באר שבע", "אופקים", "נתיבות"], "regions": ["דרום", "נגב"]}',
    ST_SetSRID(ST_MakePoint(34.8119, 31.2530), 4326), -- באר שבע
    '{"wedding": 4200, "brit": 1900, "bar_mitzvah": 2800, "engagement": 1200}',
    4.8,
    67,
    'verified',
    'רב צעיר ואנרגטי המשלב מסורת עם גישה מודרנית. מתמחה ביצירת טקסים מרגשים וזכורים עבור כל המשפחה. מחובר לקהילה האתיופית והישראלית כאחד.',
    12,
    ARRAY['חתונות', 'ברית מילה', 'בר מצווה', 'פדיון הבן'],
    true,
    60,
    24,
    94.5,
    true,
    25
);

-- ========================================================================
-- רב 7: הרב יעקב גרינברג - נתניה
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000007'::uuid, -- החלף!
    2009,
    'orthodox',
    ARRAY['עברית', 'אנגלית', 'רוסית', 'אוקראינית'],
    '{"cities": ["נתניה", "רעננה", "כפר סבא"], "regions": ["שרון"]}',
    ST_SetSRID(ST_MakePoint(34.8594, 32.3215), 4326), -- נתניה
    '{"wedding": 4800, "engagement": 1400, "gittin": 2000}',
    4.6,
    89,
    'verified',
    'רב עם רקע בינלאומי המשרת קהילה מגוונת. דובר מספר שפות ומתמחה בחתונות עם משפחות ממדינות שונות. מביא ניסיון עשיר בייעוץ הלכתי למשפחות.',
    14,
    ARRAY['חתונות', 'אירוסין', 'גיטין', 'ייעוץ הלכתי'],
    true,
    35,
    18,
    93.0,
    false,
    30
);

-- ========================================================================
-- רב 8: הרב רוני אשכנזי - אילת
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000008'::uuid, -- החלף!
    2016,
    'reform',
    ARRAY['עברית', 'אנגלית', 'גרמנית'],
    '{"cities": ["אילת"], "regions": ["דרום", "ערבה"]}',
    ST_SetSRID(ST_MakePoint(34.9518, 29.5581), 4326), -- אילת
    '{"wedding": 6000, "beach_wedding": 7000, "renewal": 3000}',
    4.9,
    54,
    'verified',
    'רב המתמחה בחתונות ייחודיות באזור אילת והדרום. יוצר חוויות בלתי נשכחות עם רקע של מדבר וים. מתאים לזוגות שמחפשים משהו שונה ומיוחד.',
    7,
    ARRAY['חתונות', 'חתונות חופיים', 'טקסים חילוניים', 'חידוש נדרים'],
    false,
    20,
    24,
    96.5,
    true,
    35
);

-- ========================================================================
-- רב 9: הרב אריאל שפירא - ראשון לציון
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000009'::uuid, -- החלף!
    2014,
    'conservative',
    ARRAY['עברית', 'אנגלית'],
    '{"cities": ["ראשון לציון", "רחובות", "נס ציונה"], "regions": ["מרכז"]}',
    ST_SetSRID(ST_MakePoint(34.7913, 31.9730), 4326), -- ראשון לציון
    '{"bar_mitzvah": 2200, "bat_mitzvah": 2200, "pidyon_haben": 900}',
    4.7,
    48,
    'verified',
    'רב צעיר המתמחה בהכנת נערים ונערות לבר/בת מצווה. יוצר חוויה משמעותית ומחנכת לכל המשפחה. מקדיש זמן לימוד אישי ולהכנה יסודית.',
    9,
    ARRAY['בר מצווה', 'בת מצווה', 'פדיון הבן', 'הכנה לבר מצווה'],
    true,
    30,
    12,
    97.5,
    true,
    20
);

-- ========================================================================
-- רב 10: הרב חיים ברקוביץ - פתח תקווה
-- ========================================================================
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
    kosher_supervision,
    travel_radius_km,
    response_time_hours,
    completion_rate,
    instant_booking,
    deposit_percentage
) VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000010'::uuid, -- החלף!
    1998,
    'haredi',
    ARRAY['עברית', 'יידיש', 'אנגלית'],
    '{"cities": ["פתח תקווה", "בני ברק", "אלעד"], "regions": ["מרכז"]}',
    ST_SetSRID(ST_MakePoint(34.8878, 32.0873), 4326), -- פתח תקווה
    '{"wedding": 8000, "shidduchim": 1500, "counseling": 500}',
    5.0,
    203,
    'verified',
    'רב חרדי ותיק עם ניסיון עצום בהדרכת זוגות ועריכת חתונות מהודרות לפי מנהגי החסידות. מומחה לכל פרטי ההלכה. נחשב לאחד הרבנים המבוקשים ביותר במגזר החרדי.',
    25,
    ARRAY['חתונות', 'שידוכין', 'ייעוץ הלכתי', 'שבע ברכות'],
    true,
    20,
    6,
    99.8,
    false,
    40
);

-- ========================================================================
-- הערות חשובות:
-- ========================================================================
-- 1. ה-UUIDs (000...001, 000...002) הם placeholders
-- 2. צריך להחליף אותם ב-UUIDs אמיתיים מטבלת auth.users
-- 3. כל הרבנים מסומנים כ-'verified' לצורכי בדיקה
-- 4. המחירים ב-base_prices הם ב-JSON format
-- 5. ה-location משתמש ב-PostGIS (ST_SetSRID + ST_MakePoint)

-- ========================================================================
-- איך להשתמש:
-- ========================================================================
-- 1. צור 10 משתמשים ב-Supabase Dashboard > Authentication > Users
-- 2. לך ל-SQL Editor והרץ:
--    SELECT id, email FROM auth.users ORDER BY created_at DESC LIMIT 10;
-- 3. העתק את ה-UUIDs
-- 4. החלף את כל ה-00000000-0000-0000-0000-00000000000X למעלה
-- 5. הרץ את הקובץ הזה ב-SQL Editor
-- 6. רענן את האפליקציה - הרבנים אמורים להופיע!

-- ========================================================================

