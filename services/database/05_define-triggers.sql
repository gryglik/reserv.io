-------------------------------------------------------------------
--            Populates review fields from appointment            --
-------------------------------------------------------------------

CREATE OR REPLACE FUNCTION trg_populate_review_fields()
RETURNS trigger AS $$
BEGIN
    IF NEW.client_id IS  NULL THEN
        SELECT c.id
        INTO NEW.client_id
        FROM client c JOIN appointment a ON a.client_id = c.id
        WHERE a.id = NEW.appointment_id;
    END IF;

    IF NEW.salon_id IS NULL THEN
        SELECT s.salon_id
        INTO NEW.salon_id
        FROM specialist s JOIN appointment a ON a.specialist_id = s.id
        WHERE a.id = NEW.appointment_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_fill_review_fields
BEFORE INSERT ON review
FOR EACH ROW
EXECUTE FUNCTION trg_populate_review_fields();

-------------------------------------------------------------------
--            Updates appointment's review_id field             --
-------------------------------------------------------------------

CREATE OR REPLACE FUNCTION trg_update_appointment_review_id()
RETURNS trigger AS $$
BEGIN
    UPDATE appointment
    SET review_id = NEW.id
    WHERE id = NEW.appointment_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_appointment_review_id
AFTER INSERT ON review
FOR EACH ROW
EXECUTE FUNCTION trg_update_appointment_review_id();

-------------------------------------------------------------------
--            Keeps user's name and surname in sync              --
-------------------------------------------------------------------

CREATE OR REPLACE FUNCTION update_user_name_surname()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.client
    SET 
        name = NEW.name,
        surname = NEW.surname
    WHERE user_id = NEW.id;

    UPDATE public.specialist
    SET 
        name = NEW.name,
        surname = NEW.surname
    WHERE user_id = NEW.id;

    UPDATE public.owner
    SET 
        name = NEW.name,
        surname = NEW.surname
    WHERE user_id = NEW.id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_user_name_surname
AFTER UPDATE OF name, surname ON public.user
FOR EACH ROW
EXECUTE FUNCTION update_user_name_surname();

-------------------------------------------------------------------
--         Populates user fields in client/owner/specialist      --
-------------------------------------------------------------------

CREATE OR REPLACE FUNCTION trg_populate_with_user_fields()
RETURNS trigger AS $$
BEGIN
    IF NEW.name IS NULL OR NEW.surname IS NULL THEN
        SELECT u.name, u.surname
        INTO NEW.name, NEW.surname
        FROM public.user u
        WHERE u.id = NEW.user_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_fill_user_fields_client
BEFORE INSERT ON public.client
FOR EACH ROW
EXECUTE FUNCTION trg_populate_with_user_fields();


CREATE TRIGGER trg_fill_user_fields_owner
BEFORE INSERT ON public.owner
FOR EACH ROW
EXECUTE FUNCTION trg_populate_with_user_fields();


CREATE TRIGGER trg_fill_user_fields_specialist
BEFORE INSERT ON public.specialist
FOR EACH ROW
EXECUTE FUNCTION trg_populate_with_user_fields();