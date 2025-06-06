-- Active: 1747319992060@@127.0.0.1@5432@BD2-DB
BEGIN;


-- Image groups
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 


-- Actual images
INSERT INTO image (path, images_id) VALUES
    ('fryzjer.jpg', 1),
    ('barber.jpg', 2),
    ('paznokcie.jpg', 3),
    ('brwi-rzesy.jpg', 4),
    ('salon.jpg', 5),
    ('masaz.jpg', 6),
    ('inne.jpg', 7);


-- Service types
INSERT INTO service_type (name, images_id) VALUES
    ('Fryzjer', 1),
    ('Barber', 2),
    ('Paznokcie', 3),
    ('Brwi i rzęsy', 4),
    ('Salon kosmetyczny', 5),
    ('Masaż', 6),
    ('Inne', 7);


-- Permission dictionary
INSERT INTO "permissions" (salon_management, availability_management, booking, searching) VALUES 
    (true, true, true, true),   -- Owner permissions
    (false, true, true, true),  -- Specialist permissions
    (false, false, true, true); -- Client permissions


-- Users for different roles
INSERT INTO "user" (name, surname, phone, email, permissions_id) VALUES
    ('Jan', 'Kowalski', '+48 123 456 789', 'jan@email.com', 1),             -- Owner 1
    ('Anna', 'Nowak', '+48 234 567 890', 'anna@email.com', 2),              -- Owner 1's salon specialist
    ('Piotr', 'Wiśniewski', '+48 345 678 901', 'piotr@email.com', 2),       -- Owner 1's salon specialist
    ('Zofia', 'Kowal', '+48 234 567 890', 'zofia@email.com', 2),            -- Owner 1's salon specialist
    ('Katarzyna', 'Wójcik', '+48 456 789 012', 'katarzyna@email.com', 1),   -- Owner 2
    ('Tomasz',      'Kowalczyk', '+48 567 890 123', 'tomasz@email.com', 2), -- Owner 2's salon specialist
    ('Agnieszka', 'Kamińska', '+48 678 901 234', 'agnieszka@email.com', 2), -- Owner 2's salon specialist
    ('Michał', 'Lewandowski', '+48 789 012 345', 'michal@email.com', 2),    -- Owner 2's salon specialist
    ('Ewa', 'Zielińska', '+48 890 123 456', 'ewa@email.com', 3),            -- Client 1
    ('Krzysztof', 'Szuman', '+48 901 234 567', 'krzysztof@email.com', 3);   -- Client 2


-- User credentials (all the same idk whats the unhasded version ask michal XD)
INSERT INTO user_credentials(user_id, hashed_password) VALUES 
    (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (2, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (3, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (4, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (5, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (6, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (7, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (8, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (9, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (10, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');


-- Owners
INSERT INTO "owner" (user_id) VALUES (1), (5);


-- Addresses - 2 for the clients, 2 for the salons
INSERT INTO "address" (street_name, street_number, postcode, city, country) VALUES
    ('Kwiatowa', '12A', '00-001', 'Warszawa', 'Polska'), 
    ('Słoneczna', '34', '00-002', 'Warszawa', 'Polska'),
    ('Leśna', '56B', '00-003', 'Warszawa', 'Polska'),
    ('Wiosenna', '78C', '00-004', 'Warszawa', 'Polska');


-- Clients
INSERT INTO "client" (user_id, address_id) VALUES (9, 1), (10, 2);


-- Salons
INSERT INTO "salon" (name, type, description, phone, owner_id, address_id, images_id) VALUES
    ('Wolę kręcone', 'fryzjer', 'Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone', '+48 223 456 789', 1, 3, 1),
    ('Boki krótko & Góra długo', 'barber', 'Można nam powierzyć swoje włosy i zarost', '+48 334 567 890', 2, 4, 2);


-- Services 
INSERT INTO "service" (name, description, cost, "time", service_type_id, salon_id) VALUES
    -- Services for salon 1
    ('Strzyżenie damskie Włosy do linii łopatek', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 190, '1g', 1, 1),
    ('Strzyżenie damskie Włosy do linii brody', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 150, '1g', 1, 1),
    -- Services for salon 2
    ('Strzyżenie włosów', 'Brak opisu', 120, '1g', 2, 2),
    ('Strzyżenie brody', 'Brak opisu', 100, '1g', 2, 2),
    ('Strzyżenie wąsów', 'Brak opisu', 50, '30m', 2, 2),
    ('Strzyżenie pakiet: włosy + broda + wąs', 'Brak opisu', 100, '1g', 2, 2),
    ('Stylizacja', 'Brak opisu', 50, '30m', 2, 2),
    ('Golenie maszynką', 'Brak opisu', 30, '30m', 2, 2);


-- Specialists
INSERT INTO "specialist" (user_id, salon_id, images_id) VALUES
    -- Salon 1 specialists
    (2, 1, 1), 
    (3, 1, 1),
    (4, 1, 1),
    -- Salon 2 specialists
    (6, 2, 2),
    (7, 2, 2),
    (8, 2, 2);

-- Offered services
INSERT INTO "offer" (specialist_id, service_id) VALUES 
    -- Salon 1
    (1, 1), (1, 2),
    (2, 1), (2, 2),
    (3, 1), (3, 2),
    -- Salon 2
    (4, 3), (4, 4), (4, 5), (4, 6),
    (5, 7),
    (5, 8);

COMMIT;