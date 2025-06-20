CREATE OR REPLACE PROCEDURE delete_cancelled_appointments()
LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM appointment
    WHERE status = 'cancelled';
END;
$$;