CREATE OR REPLACE FUNCTION public.get_weekly_income(salon_id bigint, year int, week int)
RETURNS numeric AS $$
BEGIN
    RETURN (
        SELECT COALESCE(SUM(CAST(s.cost AS numeric)), 0)
        FROM public.appointment a
        JOIN public.service s ON a.service_id = s.id
        WHERE s.salon_id = get_weekly_income.salon_id
          AND EXTRACT('isoyear' FROM a.date) = get_weekly_income.year
          AND EXTRACT('week' FROM a.date) = get_weekly_income.week
          AND a.status = 'completed'
    );
END;
$$ LANGUAGE plpgsql STABLE;
