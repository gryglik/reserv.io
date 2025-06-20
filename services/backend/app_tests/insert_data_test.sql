INSERT INTO images DEFAULT VALUES RETURNING id;  

INSERT INTO image (path, images_id) VALUES 
  ('test_path', 1);

INSERT INTO service_type (name, images_id) VALUES 
  ('Fryzjer', 1);

INSERT INTO "permissions" (salon_management, availability_management, booking, searching) VALUES 
  (true, true, true, true);

INSERT INTO user (name, surname, phone, email, permissions_id) VALUES
  ('test_name', 'test_surname', 'test_phone1', 'test_email1', 1), -- Owner
  ('test_name', 'test_surname', 'test_phone2', 'test_email2', 1), -- Specialist
  ('test_name', 'test_surname', 'test_phone3', 'test_email3', 1), -- Client
  ('test_name', 'test_surname', 'test_phone4', 'test_email4', 1); -- For creation of roles in insertion tests


INSERT INTO user_credentials(user_id, hashed_password) VALUES
  (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
  (2, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
  (3, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');


INSERT INTO owner(user_id) VALUES (1);

INSERT INTO address(street_name, street_number, postcode, city, country, latitude, longitude) VALUES
  ('test_streetname', 'test_streetnumber', 'test_postcode', 'test_city', 'test_country', 50, 50),
  ('Kwiatowa', '12A', '02-539', 'Warszawa', 'Polska', 52.204408, 21.012006),                  -- Mokotów
  ('Słoneczna', '34', '04-419', 'Warszawa', 'Polska', 52.234665, 21.074146),                  -- Praga Południe
  ('Jana Kasprowicza', ' 119/U7', '01-949', 'Warszawa', 'Polska', 52.289657, 20.931068);      -- Bielany Mickey Nails 1

INSERT INTO client(user_id, address_id) VALUES (3, 1);

INSERT INTO salon(name, type, description, phone, owner_id, address_id, images_id) VALUES
  ('test_salonname', 'test_salontype', 'test_salondescription', 'test_phone', 1, 1, 1);

INSERT INTO "service" (name, description, cost, "time", service_type_id, salon_id) VALUES
  ('test_name', 'test_description', 100, 'test_time', 1, 1),
  ('test_name', 'test_description', 200, 'test_time', 1, 1); -- For adding offer to specialist

INSERT INTO "specialist" (user_id, salon_id, images_id) VALUES (2, 1, 1);

INSERT INTO "offer" (specialist_id, service_id) VALUES (1, 1);

INSERT INTO "timeslot" (start_hourtime, end_hourtime) VALUES ('8:00', '9:00');

INSERT INTO "availability" (specialist_id, timeslot_id) VALUES (1, 1);

INSERT INTO "appointment" (status, deposit_status, date, client_id, specialist_id, service_id, timeslot_id) VALUES
  ('confirmed', 'paid', '2025-01-01', 1, 1, 1, 1),
  ('not confirmed', 'not paid', '2025-01-02', 1, 1, 1, 1),
  ('confirmed', 'paid', '2025-06-19', 1, 1, 1, 1);