-- Active: 1747319992060@@127.0.0.1@5432@BD2-DB
BEGIN;

INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO image (path, images_id) VALUES ('fryzjer.jpg', 1);

INSERT INTO images DEFAULT VALUES RETURNING id;
INSERT INTO image (path, images_id) VALUES ('barber.jpg', 2);

INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO image (path, images_id) VALUES ('paznokcie.jpg', 3);

INSERT INTO images DEFAULT VALUES RETURNING id;  
INSERT INTO image (path, images_id) VALUES ('brwi-rzesy.jpg', 4);

INSERT INTO images DEFAULT VALUES RETURNING id;
INSERT INTO image (path, images_id) VALUES ('salon.jpg', 5);

INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO image (path, images_id) VALUES ('masaz.jpg', 6);

INSERT INTO images DEFAULT VALUES RETURNING id; 
INSERT INTO image (path, images_id) VALUES ('inne.jpg', 7);

INSERT INTO service_type (name, images_id) VALUES
('Fryzjer', 1),
('Barber', 2),
('Paznokcie', 3),
('Brwi i rzęsy', 4),
('Salon kosmetyczny', 5),
('Masaż', 6),
('Inne', 7);

INSERT INTO "user"(name, surname, phone, email) VALUES ('testname', 'testsurname', 'testphone', 'test@email.com');

INSERT INTO user_credentials(user_id, hashed_password) VALUES (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');

INSERT INTO "user" (name, surname, phone, email, permissions_id) VALUES ('John', 'Doe', '1234567890', '', NULL), ('Maria', 'Smert', '1234567890', 'maria@wp.pl', NULL);

INSERT INTO "owner" (user_id) VALUES (1);

INSERT INTO "address" (street_name, street_number, postcode, city, country) VALUES('Kwiatowa', '12A', '00-001', 'Warszawa', 'Polska');

INSERT INTO "salon" (name, images_id, type, description, phone, owner_id, address_id) VALUES
('Wolę kręcone', 1, 'fryzjer', 'Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone', '+48 123 456 789', 1, 1);

INSERT INTO "service" (name, description, cost, "time", service_type_id, salon_id) VALUES
('Strzyżenie damskie Włosy do linii łopatek', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 190, '1g', 1, 1),
('Strzyżenie damskie Włosy do linii brody', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 150, '1g', 1, 1);

INSERT INTO "specialist" (user_id, salon_id, images_id) VALUES (1, 1, 1);

INSERT INTO "offer" (specialist_id, service_id) VALUES (1, 1);

INSERT INTO "perrmissions" (manages_appointments, manages_salons, search) VALUES (true, true, true);
COMMIT;