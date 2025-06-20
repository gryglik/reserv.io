CREATE INDEX IF NOT EXISTS idx_offer_specialist_id
    ON public.offer (specialist_id);

CREATE INDEX IF NOT EXISTS idx_availability_specialist_id
    ON public.availability (specialist_id);

CREATE INDEX IF NOT EXISTS idx_appointment_specialist_id
    ON public.appointment (specialist_id);

CREATE INDEX IF NOT EXISTS idx_appointment_client_id
    ON public.appointment (client_id);

CREATE INDEX IF NOT EXISTS idx_service_salon_id
    ON public.service (salon_id);

CREATE INDEX IF NOT EXISTS idx_review_salon_id
    ON public.review (salon_id);