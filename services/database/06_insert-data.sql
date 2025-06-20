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
-- Image group for salons
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
-- Image group for specialists
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id;
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO images DEFAULT VALUES RETURNING id; 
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
    ('inne.jpg', 7),
-- Salon images
    ('salon1.jpeg', 8),
    ('salon2.jpeg', 9),
    ('salon3.jpeg', 10),
    ('salon4.jpeg', 11),
    ('salon5.jpeg', 12),
    ('salon5v2.jpeg', 12),
    ('salon6.jpeg', 13),
    ('salon6v2.jpeg', 13),
    ('salon7.jpeg', 14),
    ('salon8.jpeg', 15),
    ('salon8v2.jpeg', 15),
    ('salon9.jpeg', 16),
    ('salon10.jpeg', 17),
    ('salon10v2.jpeg', 17),
    ('salon11.jpeg', 18),
    ('salon11v2.jpeg', 18),
    ('salon12.jpeg', 19),
    ('salon12v2.jpeg', 19),
    ('salon12v3.jpeg', 19),
    ('salon13.jpeg', 20),
    ('salon14.jpeg', 21),
    ('salon15.jpeg', 22),
-- Specialist images
    ('specialist1.jpeg', 23),
    ('specialist2.jpeg', 24),
    ('specialist3.jpeg', 25),
    ('specialist4.jpeg', 26),
    ('specialist5.jpeg', 27),
    ('specialist6.jpeg', 28),
    ('specialist7.jpeg', 29),
    ('specialist8.jpeg', 30),
    ('specialist9.jpeg', 31),
    ('specialist10.jpeg', 32),
    ('specialist11.jpeg', 33),
    ('specialist12.jpeg', 34),
    ('specialist13.jpeg', 35),
    ('specialist14.jpeg', 36),
    ('specialist15.jpeg', 37),
    ('specialist16.jpeg', 38),
    ('specialist17.jpeg', 39),
    ('specialist18.jpeg', 40),
    ('specialist19.jpeg', 41),
    ('specialist20.jpeg', 42),
    ('specialist21.jpeg', 43),
    ('specialist22.jpeg', 44),
    ('specialist23.jpeg', 45),
    ('specialist24.jpeg', 46),
    ('specialist25.jpeg', 47),
    ('specialist26.jpeg', 48),
    ('specialist27.jpeg', 49),
    ('specialist28.jpeg', 50),
    ('specialist29.jpeg', 51),
    ('specialist30.jpeg', 52);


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
    ('Ewa', 'Zielińska', '+48 890 123 456', 'ewa@email.com', 3),                -- Client 1
    ('Krzysztof', 'Szuman', '+48 901 234 567', 'krzysztof_szuman@email.com', 3),-- Client 2
    ('Jan', 'Kowalski', '+48 123 456 789', 'jan@email.com', 1),                 -- Owner 1
    ('Anna', 'Nowak', '+48 234 567 890', 'anna_nowak@email.com', 2),            -- Owner 1's salon specialist
    ('Piotr', 'Wiśniewski', '+48 345 678 901', 'piotr@email.com', 2),           -- Owner 1's salon specialist
    ('Zofia', 'Kowal', '+48 234 567 890', 'zofia@email.com', 2),                -- Owner 1's salon specialist
    ('Katarzyna', 'Wójcik', '+48 456 789 012', 'katarzyna@email.com', 1),       -- Owner 2 - Barber
    ('Tomasz', 'Kowalczyk', '+48 567 890 123', 'tomasz@email.com', 2),          -- Owner 2's salon specialist 
    ('Mateusz', 'Kamiński', '+48 678 901 234', 'mateusz_kamien@email.com', 2),  -- Owner 2's salon specialist
    ('Michał', 'Lewandowski', '+48 789 012 345', 'michal@email.com', 2),        -- Owner 2's salon specialist
    ('Marian', 'Kulczyk', '+48 762 678 625', 'marian_kulczyk@email.com', 1),    -- Owner 3                       5 salons
    ('Tomasz', 'Kowalczyk', '+48 567 890 123', 'tomasz_kowal@email.com', 2),    -- Owner 3's salon specialist
    ('Agnieszka', 'Kamińska', '+48 678 901 234', 'agnieszka@email.com', 2),     -- Owner 3's salon specialist
    ('Michał', 'Lewandowski', '+48 789 012 345', 'michal_lewy@email.com', 2),   -- Owner 3's salon specialist
    ('Karolina', 'Nowak', '+48 123 456 789', 'karolina@email.com', 2),          -- Owner 3's salon specialist
    ('Paweł', 'Wiśniewski', '+48 234 567 890', 'pawel@email.com', 2),           -- Owner 3's salon specialist
    ('Ewa', 'Wójcik', '+48 345 678 901', 'ewa_wojcik@email.com', 2),            -- Owner 3's salon specialist
    ('Marcin', 'Krawczyk', '+48 456 789 012', 'marcin@email.com', 2),           -- Owner 3's salon specialist
    ('Anna', 'Zielińska', '+48 567 890 234', 'anna_zielinska@email.com', 2),    -- Owner 3's salon specialist
    ('Patryk', 'Szymański', '+48 678 901 345', 'patryk@email.com', 2),          -- Owner 3's salon specialist
    ('Joanna', 'Dąbrowska', '+48 789 012 456', 'joanna_dabrowska@email.com', 2),-- Owner 3's salon specialist   21
    ('Marlena', 'Waszczuk', '+48 456 789 012', 'mar_waszczuk@email.com', 1),    -- Owner 4 Fryzjer
    ('Milena', 'Sobczyk', '+48 231 890 123', 'milenas@email.com', 2),           -- Owner 4's salon specialist 
    ('Agnieszka', 'Bąk', '+48 678 901 234', 'agnieszkabak@email.com', 2),       -- Owner 4's salon specialist
    ('Tamara', 'Zodeń', '+48 456 789 012', 'tamarapraca@email.com', 1),         -- Owner 5 Fryzjer              
    ('Tamara', 'Zodeń', '+48 456 789 012', 'tamarafryzjer@email.com', 2),       -- Owner 5's salon specialist
    ('Lena', 'Sęk', '+48 111 789 012', 'lena_sek@email.com', 1),                -- Owner 6 Yoga
    ('Gurobi', 'Yen', '+48 231 891 123', 'gurobi_yen@email.com', 2),            -- Owner 6's salon specialist 
    ('Measen', 'Wang', '+48 678 901 234', 'measean@email.com', 2),              -- Owner 6's salon specialist
    ('Darek', 'Wilczyński', '+48 784 789 012', 'darek_wil@email.com', 1),       -- Owner 7 Masaż
    ('Dominik', 'Kotroń', '+48 231 897 123', 'dominik_kotron@email.com', 2),    -- Owner 7's salon specialist 
    ('Dawid', 'Orzeł', '+48 678 901 237', 'dawidorzel@email.com', 2),           -- Owner 7's salon specialist
    ('Dr Irena', 'Eris', '+48 190 789 082', 'drirenaeris@email.com', 1),        -- Owner 8 Kosmetyczka Eris    2 salons
    ('Zuzanna', 'Eris', '+48 281 851 167', 'zuzanna_eris@email.com', 2),        -- Owner 8's salon specialist 
    ('Alicja', 'Eris', '+48 281 801 967', 'alicja_eris@email.com', 2),          -- Owner 8's salon specialist 
    ('Fiona', 'Eris', '+48 261 801 167', 'fiona_eris@email.com', 2),            -- Owner 8's salon specialist 
    ('Melissa', 'Eris', '+48 281 801 167', 'mellisa_eris@email.com', 2),        -- Owner 8's salon specialist 
    ('Baraba', 'Misiun', '+48 190 789 012', 'barbaramis@email.com', 1),         -- Owner 9 Brwi i rzędy        2 salons
    ('Hanna', 'Mleczna', '+48 281 891 167', 'hanna_mleczna@email.com', 2),      -- Owner 9's salon specialist 
    ('Jadwiga', 'Augustowska', '+48 281 891 167', 'jadzia@email.com', 2),       -- Owner 9's salon specialist 
    ('Lilianna', 'Toruńska', '+48 201 871 967', 'lilianna_torunska@email.com', 2);-- Owner 9's salon specialist 


-- User credentials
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
    (10, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (11, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (12, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (13, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (14, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (15, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (16, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (17, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (18, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (19, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (20, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (21, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (22, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (23, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (24, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (25, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (26, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (27, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (28, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (29, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (30, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (31, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (32, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (33, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (34, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (35, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (36, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (37, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (38, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (39, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'), 
    (40, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018'),
    (41, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');



-- Owners
INSERT INTO "owner" (user_id) VALUES (3), (7), (11), (22), (25), (27), (30), (33), (38);


-- Addresses - 15 for the salons
INSERT INTO "address" (street_name, street_number, postcode, city, country, latitude, longitude) VALUES
    ('Kwiatowa', '12A', '02-539', 'Warszawa', 'Polska', 52.204408, 21.012006),                  -- Mokotów
    ('Słoneczna', '34', '04-419', 'Warszawa', 'Polska', 52.234665, 21.074146),                  -- Praga Południe
    ('Jana Kasprowicza', ' 119/U7', '01-949', 'Warszawa', 'Polska', 52.289657, 20.931068),      -- Bielany Mickey Nails 1
    ('Ludwika Kondratowicza', '22/U2', '03-285', 'Warszawa', 'Polska', 52.291742, 21.050724),   -- Białołęka Mickey Nails 2
    ('Stanisława Szobera', '5A', '01-318', 'Warszawa', 'Polska', 52.236275, 20.897586),         -- Bemowo Mickey Nails 3
    ('Powstańców Śląskich', '45 U17', '01-355', 'Warszawa', 'Polska',  52.229655, 20.913961),   -- Wola Mickey Nails 4
    ('aleja Stanów Zjednoczonych', '72 U10', '04-036', 'Warszawa', 'Polska', 52.243249, 21.085659),-- Praga Mickey Nails 5
    ('Beli Bartoka', '8', '02-787', 'Warszawa', 'Polska', 52.162419, 21.0285099),               -- Mokotów Healthy Hair
    ('Brzozowa', '10B', '02-789', 'Warszawa', 'Polska', 52.250976,  21.012166),                 -- Śródmieście
    ('Urocza', '16', '04-651', 'Warszawa', 'Polska', 52.220802, 21.145852),                     -- Wawer
    ('Giełdowa', '4E', '01-211', 'Warszawa', 'Polska', 52.230980, 20.976254),                   -- Wola sandroom masaż
    ('Freta', '41/43', '02-227', 'Warszawa', 'Polska', 52.252953, 21.007132),                   -- Śródmieście dr Irena Eris
    ('Żelazna', '51/53', '00-841', 'Warszawa', 'Polska', 52.231820, 20.99103),                  -- Wola dr Irena Eris
    ('Puławska', '14', '02-512', 'Warszawa', 'Polska', 52.208611, 21.021215),                   -- Mokotów Brwi i rzęsy
    ('Optyków', 'U1', '04-175', 'Warszawa', 'Polska', 52.232018, 21.109975);                    -- Praga Rzęsy bar

-- Clients
INSERT INTO "client" (user_id, address_id) VALUES (1, 1), (2, 2);


-- Salons
INSERT INTO "salon" (name, type, description, phone, owner_id, address_id, images_id) VALUES
    ('Wolę kręcone', 'fryzjer', 'Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone', '+48 223 456 789', 1, 1, 8),
    ('Boki krótko & Góra długo', 'barber', 'Można nam powierzyć swoje włosy i zarost', '+48 334 567 890', 2, 2, 9),
    ('Mickey Nails Bielany', 'paznokcie', 'Mickey Nails to profesjonalny salon paznokci oferujący szeroki zakres usług manicure i pedicure, które podkreślą piękno Twoich dłoni i stóp.'
    , '+48 334 567 890', 3, 3, 10),
    ('Mickey Nails Targówek', 'paznokcie', 'Mickey Nails to profesjonalny salon paznokci oferujący szeroki zakres usług manicure i pedicure, które podkreślą piękno Twoich dłoni i stóp.'
    , '+48 334 567 890', 3, 4, 11),
    ('Mickey Nails Bemowo', 'paznokcie', 'Mickey Nails to profesjonalny salon paznokci oferujący szeroki zakres usług manicure i pedicure, które podkreślą piękno Twoich dłoni i stóp.'
    , '+48 334 567 890', 3, 5, 12),
    ('Mickey Nails Wola', 'paznokcie', 'Mickey Nails to profesjonalny salon paznokci oferujący szeroki zakres usług manicure i pedicure, które podkreślą piękno Twoich dłoni i stóp.'
    , '+48 334 567 890', 3, 6, 13),
    ('Mickey Nails Praga', 'paznokcie', 'Mickey Nails to profesjonalny salon paznokci oferujący szeroki zakres usług manicure i pedicure, które podkreślą piękno Twoich dłoni i stóp.'
    , '+48 334 567 890', 3, 7, 14),
    ('Healthy Hair Fryzjer Ursynów', 'fryzjer', 'Zapraszamy wszystkich do naszego salonu, zwłaszcza jeśli wyjątkowo cenicie pielęgnacje i odżywienie waszych włosów. Nasi eksperci 
    zadbają oto i poradzą jak dbać o włosy w domowych warunkach.', '+48 666 567 800', 4, 8, 15),
    ('Hair Family Taisiia', 'fryzjer', 'Zapraszamy na profesjonalną usługę strzyżenia. Oferujemy szeroką ofertę fryzur dla dzieci, mężczyzn i kobiet.'
    , '+48 334 567 890', 5, 9, 16),
    ('Agi Yoga Studio', 'inne', 'Agi Joga Studio jest miejsem stworzonym z ogromną pasją jej właścicielki do Jogi. Miejsce w którym możesz wejść w głąb siebie i odpocząć sobie.'
    , '+48 530 560 820', 6, 10, 17),
    ('Sandroon masaż', 'masaż', 'Oferujemy profesjonalne usługi masażu, rozpoczynając od masażu klasycznego aż po masaż antycelluitowy - ostatnie odkrycie świata wellness.'
    , '+48 880 560 820', 7, 11, 18),
    ('Kosmetyczny Instytut Dr Irena Eris', 'salon kosmetyczny', 'Dr Irena Eris zawdzięcza swoją mocną pozycję niezmiennym wartościom, takim jak najwyższa jakość, uczciwość i 
    szacunek oraz nieustająca innowacyjność we wszelkich działaniach.', '+48 880 555 820', 8, 12, 19),  
    ('Kosmetyczny Instytut Dr Irena Eris', 'salon kosmetyczny', 'Dr Irena Eris zawdzięcza swoją mocną pozycję niezmiennym wartościom, takim jak najwyższa jakość, uczciwość i 
    szacunek oraz nieustająca innowacyjność we wszelkich działaniach.', '+48 880 555 890', 8, 13, 20), 
    ('Olha Novikova Brwi i Rzędy', 'brwi i rzęsy', 'Profesjanie wykonane, naturalnie wyglądające rzęsy tylko u nas.', '+48 880 577 820', 9, 14, 21),   
    ('Rzęsy bar', 'brwi i rzęsy', 'Profesjanie wykonane, naturalnie wyglądające rzęsy tylko u nas.', '+48 880 577 820', 9, 15, 22);

-- Services 
INSERT INTO "service" (name, description, cost, "time", service_type_id, salon_id) VALUES
    -- Services for salon 1
    ('Damskie włosy długie: strzyżenie', 'Mycie włosów i strzyżenie', 150, '1h', 1, 1),
    ('Damskie włosy długie: strzyżenie i stylizacja', 'Mycie włosów, strzyżenie i stylizacja', 250, '1.5h', 1, 1),
    -- Services for salon 2
    ('Strzyżenie włosów', 'Brak opisu', 120, '1h', 2, 2),
    ('Strzyżenie brody', 'Brak opisu', 100, '1h', 2, 2),
    ('Strzyżenie wąsów', 'Brak opisu', 50, '30m', 2, 2),
    ('Strzyżenie pakiet: włosy + broda + wąs', 'Brak opisu', 100, '1.5h', 2, 2),
    ('Stylizacja', 'Brak opisu', 50, '30m', 2, 2),
    ('Golenie maszynką', 'Brak opisu', 30, '30m', 2, 2),
     -- Services for salon 3 Mickey Nails           9
    ('Uzupełnienie', 'żelem/akrylem + hybryda', 90, '1h', 3, 3),
    ('Uzupełnienie', 'paznokci na tipsach + hybryda', 100, '1.5h', 3, 3),
    ('Manicure hybrydowy', 'wzorki + pielęgnacja', 80, '1h', 3, 3),
    ('Przedłużanie paznokci', 'na tipsach z hybrydą', 100, '1.5h', 3, 3),
    ('Przedłużanie paznokci', 'na szablonie', 120, '1.5h', 3, 3),
     -- Services for salon 4 Mickey Nails
    ('Uzupełnienie', 'żelem/akrylem + hybryda', 90, '1h', 3, 4),
    ('Uzupełnienie', 'paznokci na tipsach + hybryda', 100, '1.5h', 3, 4),
    ('Manicure hybrydowy', 'wzorki + pielęgnacja', 80, '1h', 3, 4),
    ('Przedłużanie paznokci', 'na tipsach z hybrydą', 100, '1.5h', 3, 4),
    ('Przedłużanie paznokci', 'na szablonie', 120, '1.5h', 3, 4),
    -- Services for salon 5 Mickey Nails
    ('Uzupełnienie', 'żelem/akrylem + hybryda', 90, '1h', 3, 5),
    ('Uzupełnienie', 'paznokci na tipsach + hybryda', 100, '1.5h', 3, 5),
    ('Manicure hybrydowy', 'wzorki + pielęgnacja', 80, '1h', 3, 5),
    ('Przedłużanie paznokci', 'na tipsach z hybrydą', 100, '1.5h', 3, 5),
    ('Przedłużanie paznokci', 'na szablonie', 120, '1.5h', 3, 5),
        -- Services for salon 6 Mickey Nails
    ('Uzupełnienie', 'żelem/akrylem + hybryda', 90, '1h', 3, 6),
    ('Uzupełnienie', 'paznokci na tipsach + hybryda', 100, '1.5h', 3, 6),
    ('Manicure hybrydowy', 'wzorki + pielęgnacja', 80, '1h', 3, 6),
    ('Przedłużanie paznokci', 'na tipsach z hybrydą', 100, '1.5h', 3, 6),
    ('Przedłużanie paznokci', 'na szablonie', 120, '1.5h', 3, 6),
        -- Services for salon 7 Mickey Nails
    ('Uzupełnienie', 'żelem/akrylem + hybryda', 90, '1h', 3, 7),
    ('Uzupełnienie', 'paznokci na tipsach + hybryda', 100, '1.5h', 3, 7),
    ('Manicure hybrydowy', 'wzorki + pielęgnacja', 80, '1h', 3, 7),
    ('Przedłużanie paznokci', 'na tipsach z hybrydą', 100, '1.5h', 3, 7),
    ('Przedłużanie paznokci', 'na szablonie', 120, '1.5h', 3, 7),
        -- Services for salon 8 Healthy hair
    ('Strzyżenie damskie - włosy długie', 'Usługa obejmuje konsultację, kąpiel włosów wraz z pielęgnacją dobraną na miarę potrzeb Twoich włosów. Następnie zajmiemy się strzyżeniem, modelowaniem,
     personalizowaniem strzyżenia, a skończymy na odpowiedniej stylizacji. Włosy długie przekraczają linię ramion.', 127.5, '1h', 1, 8),
    ('Strzyżenie damskie - włosy średnie', 'Usługa obejmuje konsultację, kąpiel włosów wraz z pielęgnacją dobraną na miarę potrzeb Twoich włosów. Następnie zajmiemy się strzyżeniem, modelowaniem,
     personalizowaniem strzyżenia, a skończymy na odpowiedniej stylizacji. Włosy długie przekraczają linię ramion.', 114.5, '1h', 1, 8),
    ('Strzyżenie grzywki', '', 34, '15m', 1, 8),
    ('Konsultacja', 'Pamiętaj, aby przed pierwszą wizytą umówić się na konsultację. Możesz skorzystać z niej bezpłatnie, umawiając się telefonicznie.
    W trakcie osobistej konsultacji doradzimy w doborze strzyżenia lub koloryzacji, a także sprawdzimy, czy Twoje włosy wymagają zabiegów regeneracyjnych', 12.75, '15min', 1, 8),
    ('Strzyżenie męskie', 'Usługa obejmuje konsultację, kąpiel włosów wraz z pielęgnacją dobraną na miarę potrzeb Twoich włosów. Następnie zajmiemy się strzyżeniem, modelowaniem,
     personalizowaniem strzyżenia, a skończymy na odpowiedniej stylizacji. Włosy długie przekraczają linię ramion.', 97, '55m', 1, 8),
        -- Services for salon 9 Taisiia
    ('Strzyżenie', 'dziecka do 6 lat', 60, '30m', 1, 9),
    ('Strzyżenie męskie', 'z maszynką i nożyczkami', 70, '30m', 1, 9),
    ('Strzyżenie damskie', 'Średna długość z myciem włosów', 90, '50m', 1, 9),
        -- Services for salon 10 Yoga
    ('Pojedyńcze zajęcia', 'Zapraszamy na stacjonarne zajęcia jogi, idealne zarówno dla początkujących, jak i zaawansowanych praktyków. Nasze zajęcia opierają się na tradycji Ashtanga Yoga, 
    z dostosowaniem poziomu trudności do indywidualnych potrzeb uczestników.', 95, '1h', 7, 10),
    ('Karnet miesięczny', 'Karnet miesięczny uprawnia do udziału we wszystkich sesjach jogi przez 30 dni od daty zakupu. Zapraszamy na stacjonarne zajęcia, które są idealne zarówno dla początkujących, 
    jak i zaawansowanych praktyków.', 650, '1h', 7, 10),
    ('Zajęcia online', 'Zajęcia jogi online prowadzone przez Agi Jensen – doświadczoną nauczycielkę z 20-letnią praktyką, certyfikowaną w Ashtanga Yoga Vinyasa RYT 500 (kurs u Basi Lipskiej).
    Praktyka opiera się na synchronizacji oddechu ujjayi z ruchem, co pogłębia koncentrację i płynność wykonywanych sekwencji.', 100, '1h', 7, 10),

    -- Services for salon 11 Massage
    ('Masaż klasyczny', 'Masaż klasyczny - to połączenie relaksu i terapii dla Twojego ciała. Pomaga rozluźnić napięte mięśnie, poprawia krążenie i redukuje ból. To idealny wybór zarówno dla osób aktywnych, 
    jak i tych, które potrzebują odprężenia po ciężkim dniu', 171, '1h', 6, 11),
    ('Masaż relaksacyjny', 'Masaż relaksacyjny - to idealny sposób na odprężenie i redukcję stresu. Delikatne ruchy rozluźniają napięte mięśnie, poprawiają krążenie i pomagają odzyskać wewnętrzną harmonię. 
    Ciepłe olejki i spokojna atmosfera sprawią, że poczujesz pełne odprężenie. ', 171, '1h', 6, 11),
    ('Masaż antycellulitowy', 'Masaż antycellulitowy - to intensywna terapia poprawiająca krążenie, redukująca cellulit i ujędrniająca skórę. Pomaga w rozbijaniu nagromadzonej tkanki tłuszczowej, wygładza ciało i modeluje sylwetkę. 
    Idealny dla osób, które chcą poprawić wygląd skóry i zwiększyć jej elastyczność.', 270, '1.5h', 6, 11),

    -- Services for salon 12 Dr Irena Eris
    ('Zabieg Oczyszczający Podstawowy', 'Oczyszczanie manualne twarzy', 270, '1.5h', 5, 12),
    ('Wodorowe Oczyszczanie', 'Doskonale usuwa zanieczyszczenia z porów, zaskórniki i przebarwienia. Dotlenia skórę, zapewnia efekt liftingu i głębokiego odżywienia dzięki wtłoczeniu aktywnych składników w głąb skóry.', 450, '1.5h', 5, 12),
    ('ESTHETIC of BEAUTY', 'Przełomowy zabieg liftingująco-biostymulujący na twarz, szyję i dekolt. Inspirowany osiągnięciami medycyny estetycznej z zakresu liftingu i stymulacji skóry. Innowacyjna formuła zawiera naturalne biostymulatory anty-aging 
    w kompleksach SpilanRetic-1 oraz SpilanRetic-2, które napinają i rewitalizują skórę już po jednej sesji.', 600, '2h', 5, 12),

    -- Services for salon 13 Dr Irena Eris
    ('Zabieg Oczyszczający Podstawowy', 'Oczyszczanie manualne twarzy', 270, '1.5h', 5, 13),
    ('Wodorowe Oczyszczanie', 'Doskonale usuwa zanieczyszczenia z porów, zaskórniki i przebarwienia. Dotlenia skórę, zapewnia efekt liftingu i głębokiego odżywienia dzięki wtłoczeniu aktywnych składników w głąb skóry.', 450, '1.5h', 5, 13),
    ('ESTHETIC of BEAUTY', 'Przełomowy zabieg liftingująco-biostymulujący na twarz, szyję i dekolt. Inspirowany osiągnięciami medycyny estetycznej z zakresu liftingu i stymulacji skóry. Innowacyjna formuła zawiera naturalne biostymulatory anty-aging 
    w kompleksach SpilanRetic-1 oraz SpilanRetic-2, które napinają i rewitalizują skórę już po jednej sesji.', 600, '2h', 5, 13),
    
    -- Services for salon 14 Brwi i Rzęsy
    ('Henna brwi', '', 50, '30m', 4, 14),
    ('Regulacja brwi', '', 45, '20m', 4, 14),
    ('Przedłużanie rzęs 1:1', 'uzupełnienie 130 do 2,5 tygodni', 150, '1.5h', 4, 14),
    ('Przedłużanie rzęs 2:1', 'uzupełnienie 140 do 2,5 tygodni', 160, '2h', 4, 14),
    ('Przedłużanie rzęs 3:1', 'uzupełnienie 150 do 2,5 tygodni', 170, '2.5h', 4, 14),
    ('Laminowanie rzęs', 'henna (farbka) + botox', 126, '1.5h', 4, 14),
    ('Laminowanie brwi', '', 90, '30m', 4, 14),
    ('Zdejmowanie rzęs', '', 40, '30m', 4, 14),
    ('Efekt Kim', '', 20, '5m', 4, 14),
    ('Mokry efekt', '', 10, '5m', 4, 14),
    ('Henna rzęs', '', 40, '40m', 4, 14),
    ('Henna brwi + regulacja', '', 80, '50m', 4, 14),

     -- Services for salon 15 Rzęsy Bar
    ('Przedłużanie rzęs 1:1', 'Klasyczne przedłużanie rzęs to proces zwiększania długości i grubości rzęs naturalnych za pomocą rzęs sztucznych. Zabieg polega na doklejeniu jednej rzęsy sztucznej do jednej rzęsy naturalnej, 
    co wizualnie zwiększa ich objętość.', 180, '2h', 4, 15),
    ('Przedłużanie rzęs 2:1', '2:1 (2D) czyli podwójna objętość - dwie sztuczne rzęsy na jedną naturalną', 190, '2h', 4, 15),
    ('Przedłużanie rzęs 3:1', '3:1 (3D) czyli podwójna objętość - trzy sztuczne rzęsy na jedną naturalną', 200, '2.5h', 4, 15),
    ('Laminowanie brwi', 'Laminowanie brwi to metoda pielęgnacji, która zapewnia gładkość, objętość i połysk. Za pomocą składników odżywczych włosy są nasycone przydatnymi substancjami, 
    poprawia się ich kondycja i wygląd.', 60, '30m', 4, 15),
    ('Regulacja brwi', 'pęseta + wosk', 50, '15m', 4, 15);


-- Specialists
INSERT INTO "specialist" (user_id, salon_id, images_id) VALUES
    -- Salon 1 specialists
    (4, 1, 23), 
    (5, 1, 24),
    (6, 1, 25),
    -- Salon 2 specialists
    (8, 2, 26),
    (9, 2, 27),
    (10, 2, 28),
    -- Salon 3 specialists
    (12, 3, 29),
    (13, 3, 30),
     -- Salon 4 specialists
    (14, 4, 31),
    (15, 4, 32),
     -- Salon 5 specialists
    (16, 5, 33),
    (17, 5, 34),
     -- Salon 6 specialists
    (18, 6, 35),
    (19, 6, 36),
     -- Salon 7 specialists
    (20, 7, 37),
    (21, 7, 38),
    -- Salon 8 specialists
    (23, 8, 39),
    (24, 8, 40),
    -- Salon 9 specialists
    (26, 9, 41),
    -- Salon 10 specialists yoga
    (28, 10, 42),
    (29, 10, 43),
     -- Salon 11 specialists massage
    (31, 11, 44),
    (32, 11, 45),
    -- Salon 12 specialists dr irena
    (34, 12, 46),
    (35, 12, 48),
     -- Salon 13 specialists
    (36, 13, 49),
    (37, 13, 50),
    -- Salon 14 specialists cometic
    (38, 14, 51),
    -- Salon 15 specialists 
    (39, 15, 51),
    (40, 15, 52);


-- Offered services
INSERT INTO "offer" (specialist_id, service_id) VALUES 
    -- Salon 1
    (1, 1),
    (2, 2),
    (3, 1), (3, 2),
    -- Salon 2
    (4, 3), (4, 4), (4, 5), (4, 6),
    (5, 7),
    (6, 5), (6, 8),
     -- Salon 3
    (7, 9), (7, 10), (7, 11), (7, 12),
    (8, 12), (8, 13),
     -- Salon 4
    (9, 14), (9, 15), (9, 16),
    (10, 16), (10, 17), (10, 18),
     -- Salon 5
    (11, 19), (11, 20), (11, 22), (11, 23),
    (12, 21), (12, 23),
     -- Salon 6
    (13, 25), (13, 27),
    (14, 26), (14, 27), (14, 28), (14, 24),
    -- Salon 7
    (15, 30), (15, 31), (15, 32), (15, 33),
    (16, 30), (16, 32),  (16, 33), (16, 29),
    -- Salon 8
    (17, 35), (17, 36), (17, 37),
    (18, 37), (18, 38),  (18, 34),
     -- Salon 9
    (19, 40), (19, 41), (17, 39),
    -- Salon 10
    (20, 43), (20, 44),
    (21, 42),
    -- Salon 11
    (22, 46), (22, 47), (22, 45),
    (23, 47),
    -- Salon 12
    (24, 49), (24, 50), 
    (25, 50), (25, 48),    
    -- Salon 13
    (26, 52), (26, 53), 
    (27, 52), (27, 51),
    -- Salon 14
    (28, 55), (28, 56), (28, 57), (28, 58), (28, 59), (28, 60), (28, 61), (28, 62), (28, 63), (28, 64), (28, 65), (28, 54),
    -- Salon 15
    (29, 67), (29, 68), (29, 66),
    (30, 70), (30, 69);


-- Timeslots
INSERT INTO "timeslot" (start_hourtime, end_hourtime) VALUES
    -- 30 minute timeslots 
    ('8:00', '8:30'), --1
    ('8:30', '9:00'), --2
    ('9:00', '9:30'), --3
    ('9:30', '10:00'), --4
    ('10:00', '10:30'), --5
    ('10:30', '11:00'), --6
    ('11:00', '11:30'), --7
    ('11:30', '12:00'), --8
    ('12:00', '12:30'), --9
    ('12:30', '13:00'), --10
    ('13:00', '13:30'), --11
    ('13:30', '14:00'), --12
    ('14:00', '14:30'), --13
    ('14:30', '15:00'), --14
    ('15:00', '15:30'), --15
    ('15:30', '16:00'), --16
    -- 30 minute timeslots
    ('8:00', '8:30'), --17
    ('8:30', '9:00'), --18
    ('9:00', '9:30'), --19
    ('9:30', '10:00'), --20
    ('10:00', '10:30'), --21
    ('10:30', '11:00'), --22
    ('11:00', '11:30'), --23
    ('11:30', '12:00'), --24
    ('12:00', '12:30'), --25
    ('12:30', '13:00'), --26
    ('13:00', '13:30'), --27
    ('13:30', '14:00'), --28
    ('14:00', '14:30'), --29
    ('14:30', '15:00'), --30
    ('15:00', '15:30'), --31
    ('15:30', '16:00'), --32
    -- 1 hour timeslots
    ('8:00', '9:00'), --33
    ('9:00', '10:00'), --34
    ('10:00', '11:00'), --35
    ('11:00', '12:00'), --36
    ('12:00', '13:00'), --37
    ('13:00', '14:00'), --38
    ('14:00', '15:00'), --39
    ('15:00', '16:00'), --40
    -- 2 hour timeslots
    ('8:00', '10:00'), --41
    ('10:00', '12:00'), --42
    ('12:00', '14:00'), --43
    ('14:00', '16:00'), --44
    -- 2.5 hour timeslots
    ('8:00', '10:30'), --45
    ('10:30', '13:00'), --46
    ('13:00', '15:30'), --47
    ('15:30', '18:00'); --48


-- Availability
INSERT INTO "availability" (specialist_id, timeslot_id) VALUES
    -- Salon 1
    -- Specialist 1 1 hours slots from 8:00 to 16:00
    (1, 17), (1, 18), (1, 19), (1, 20), (1, 21), (1, 22), (1, 23), (1, 24),
    -- Specialist 2&3 2 hours slots from 8:00 to 16:00
    (2, 25), (2, 26), (2, 27), (2, 28), 
    (3, 25), (3, 26), (3, 27), (3, 28),
    -- Salon 2
    -- Specialist 4 2 hour slots from 8:00 to 16:00 (haircut, beard or pack of all)
    (4, 25), (4, 26), (4, 27), (4, 28),
    -- Specialist 5 30 minute slots from 8:00 to 16:00 (stylizing)
    (5, 1), (5, 2), (5, 3), (5, 4), (5, 5), (5, 6), (5, 7), (5, 8),
    (5, 9), (5, 10), (5, 11), (5, 12), (5, 13), (5, 14), (5, 15), (5, 16),
    -- Specialist 6 30 minute slots from 8:00 to 16:00 (mustache or hair with machine)
    (6, 1), (6, 2), (6, 3), (6, 4), (6, 5), (6, 6), (6, 7), (6, 8),
    (6, 9), (6, 10), (6, 11), (6, 12), (6, 13), (6, 14), (6, 15), (6, 16),
    (7, 45), (7, 45), (7, 47), (7, 48),
    (8, 45), (8, 45), (8, 47), (8, 48),
    (9, 45), (9, 45), (9, 47), (9, 48),
    (10, 45), (10, 45), (10, 47), (10, 48),
    (11, 45), (11, 45), (11, 47), (11, 48),
    (12, 45), (12, 45), (12, 47), (12, 48),
    (13, 45), (13, 45), (13, 47), (13, 48),
    (14, 45), (14, 45), (14, 47), (14, 48),
    (15, 45), (15, 45), (15, 47), (15, 48),
    (16, 45), (16, 45), (16, 47), (16, 48),
    (17, 45), (17, 45), (17, 47), (17, 48),
    (18, 45), (18, 45), (18, 47), (18, 48),
    (19, 45), (19, 45), (19, 47), (19, 48),
    (20, 45), (20, 45), (20, 47), (20, 48),
    (21, 45), (21, 45), (21, 47), (21, 48),
    (22, 45), (22, 45), (22, 47), (22, 48),
    (23, 45), (23, 45), (23, 47), (23, 48),
    (24, 45), (24, 45), (24, 47), (24, 48),
    (25, 45), (25, 45), (25, 47), (25, 48),
    (26, 45), (26, 45), (26, 47), (26, 48),
    (27, 45), (27, 45), (27, 47), (27, 48),
    (28, 45), (28, 45), (28, 47), (28, 48),
    (29, 45), (29, 45), (29, 47), (29, 48),
    (30, 45), (30, 45), (30, 47), (30, 48);


-- -- Appointments
INSERT INTO "appointment" (status, deposit_status, date, client_id, specialist_id, service_id, timeslot_id) VALUES
    -- Client 1 appointments
    ('confirmed', 'paid', '2025-01-01', 1, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('pending', 'not_paid', '2025-01-01', 1, 2, 2, 25), -- Damskie włosy długie: strzyżenie i stylizacja
    ('cancelled', 'not_paid', '2025-01-01', 1, 3, 1, 18), -- Damskie włosy długie: strzyżenie
    -- Client 2 appointments
    ('confirmed', 'paid', '2025-01-01', 2, 4, 4, 26), -- Strzyżenie włosów
    ('pending', 'not_paid', '2025-01-01', 2, 5, 4, 1), -- Strzyżenie brody
    ('cancelled', 'not_paid', '2025-01-01', 2, 6, 5, 2), -- Strzyżenie wąsów
    
    -- Last week appointments for salon 1 and client 2 and one type of appointment
    ('confirmed', 'paid', '2025-06-14', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-15', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-15', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-16', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-16', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-16', 2, 1, 1, 19), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-17', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-17', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-18', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-18', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-19', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-19', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-19', 2, 1, 1, 19), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-20', 2, 1, 1, 17), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-20', 2, 1, 1, 18), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-20', 2, 1, 1, 19), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-20', 2, 1, 1, 20), -- Damskie włosy długie: strzyżenie
    ('confirmed', 'paid', '2025-06-20', 1, 1, 1, 1); -- Damskie włosy długie: strzyżenie

-- Reviews
INSERT INTO "review" (stars, comment, appointment_id, images_id) VALUES
    -- Client 1 reviews
    (5, 'Świetna obsługa i profesjonalne podejście do klienta. Polecam!', 1, 1), -- Damskie włosy długie: strzyżenie
    (4, 'Bardzo dobre strzyżenie, ale trochę za drogo.', 2, 2), -- Damskie włosy długie: strzyżenie i stylizacja
    (3, 'Nie jestem zadowolona z efektu końcowego.', 3, 3), -- Damskie włosy długie: strzyżenie
    -- Client 2 reviews
    (1, 'Nie polecam. Gość ogolił mnie na łyso.', 4, 4), -- Strzyżenie włosów
    (4, 'Dobra jakość usług, ale czas oczekiwania był długi.', 5, 5), -- Strzyżenie brody
    (2, 'Fajny salon.', 6, 6); -- Strzyżenie wąsów

COMMIT;
