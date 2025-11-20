-- ========================================================================
-- הוספת זמינות לדוגמה לרבנים
-- ========================================================================
-- קובץ זה מוסיף זמינות לרבנים הקיימים במערכת
-- הרץ את זה אחרי שיצרת רבנים!

-- ========================================================================
-- הוראות:
-- ========================================================================
-- 1. וודא שיש רבנים בטבלת rabbis
-- 2. הרץ את הקובץ הזה ב-SQL Editor
-- 3. לך ל-/calendar ובחר תאריך עתידי
-- 4. אמור לראות רבנים זמינים!

-- ========================================================================
-- מחק זמינות ישנה (אופציונלי - אם רוצה להתחיל מחדש)
-- ========================================================================
-- DELETE FROM public.availability WHERE date < CURRENT_DATE + INTERVAL '1 month';

-- ========================================================================
-- הוסף זמינות אוטומטית לכל הרבנים
-- ========================================================================

-- הוסף זמינות ל-14 הימים הקרובים לכל רב
DO $$
DECLARE
    r RECORD;
    d DATE;
BEGIN
    -- עבור על כל הרבנים המאומתים
    FOR r IN 
        SELECT id FROM public.rabbis WHERE verified_status = 'verified'
    LOOP
        -- עבור על ה-14 ימים הקרובים
        FOR d IN 
            SELECT generate_series(
                CURRENT_DATE + 1, 
                CURRENT_DATE + 14, 
                '1 day'::interval
            )::date
        LOOP
            -- דלג על שבתות (יום 6)
            IF EXTRACT(DOW FROM d) != 6 THEN
                -- הוסף זמינות בוקר (9:00-13:00)
                INSERT INTO public.availability (
                    id,
                    rabbi_id,
                    date,
                    start_time,
                    end_time,
                    status,
                    notes
                ) VALUES (
                    gen_random_uuid(),
                    r.id,
                    d,
                    '09:00',
                    '13:00',
                    'available',
                    'זמינות אוטומטית - בוקר'
                )
                ON CONFLICT DO NOTHING;

                -- הוסף זמינות אחר הצהריים (15:00-19:00)
                INSERT INTO public.availability (
                    id,
                    rabbi_id,
                    date,
                    start_time,
                    end_time,
                    status,
                    notes
                ) VALUES (
                    gen_random_uuid(),
                    r.id,
                    d,
                    '15:00',
                    '19:00',
                    'available',
                    'זמינות אוטומטית - אחה"צ'
                )
                ON CONFLICT DO NOTHING;
            END IF;
        END LOOP;
        
        RAISE NOTICE 'הוספתי זמינות לרב: %', r.id;
    END LOOP;
    
    RAISE NOTICE 'סיימתי! נוספו זמינויות ל-14 הימים הקרובים';
END $$;

-- ========================================================================
-- בדיקה - הצג את הזמינות שנוספה
-- ========================================================================
SELECT 
    a.date,
    a.start_time,
    a.end_time,
    a.status,
    u.full_name as rabbi_name
FROM public.availability a
JOIN public.rabbis r ON a.rabbi_id = r.id
JOIN public.users u ON r.user_id = u.id
WHERE a.date >= CURRENT_DATE
ORDER BY a.date, a.start_time
LIMIT 20;

-- ========================================================================
-- סטטיסטיקות
-- ========================================================================
SELECT 
    COUNT(*) as total_slots,
    COUNT(DISTINCT rabbi_id) as rabbis_with_availability,
    COUNT(DISTINCT date) as days_with_availability,
    MIN(date) as first_available_date,
    MAX(date) as last_available_date
FROM public.availability
WHERE date >= CURRENT_DATE;

-- ========================================================================
-- הערות:
-- ========================================================================
-- 1. הסקריפט דולג על שבתות אוטומטית
-- 2. כל רב מקבל 2 משמרות ביום (בוקר ואחה"צ)
-- 3. הזמינות היא ל-14 הימים הקרובים
-- 4. אפשר להריץ שוב בלי בעיות (ON CONFLICT DO NOTHING)
-- 5. ללקוחות: בחרו תאריך בלוח השנה לראות רבנים זמינים!

-- ========================================================================
-- אם רוצים להוסיף זמינות ידנית לרב מסוים:
-- ========================================================================

/*
-- דוגמה: הוסף זמינות ידנית
INSERT INTO public.availability (
    id,
    rabbi_id,
    date,
    start_time,
    end_time,
    status,
    notes
) VALUES (
    gen_random_uuid(),
    'שים-UUID-של-רב'::uuid,  -- <-- שנה את זה!
    '2024-12-25',              -- תאריך
    '10:00',                   -- שעת התחלה
    '14:00',                   -- שעת סיום
    'available',
    'חתונה בלבד'
);
*/

-- ========================================================================
-- DONE! 🎉
-- עכשיו לך ל-/calendar ובחר תאריך!
-- ========================================================================

