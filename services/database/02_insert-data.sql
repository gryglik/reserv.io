-- Active: 1747319992060@@127.0.0.1@5432@BD2-DB
BEGIN;
INSERT INTO service_type (name, image_path) VALUES ('Fryzjer', 'fryzjer.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Barber', 'barber.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Paznokcie', 'paznokcie.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Brwi i rzęsy', 'brwi-rzesy.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Salon kosmetyczny', 'salon.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Masaż', 'masaz.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Inne', 'inne.jpg');

INSERT INTO "user"(name, surname, phone, email) VALUES ('testname', 'testsurname', 'testphone', 'test@email.com');

INSERT INTO user_credentials(user_id, hashed_password) VALUES (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');

INSERT INTO "user" (name, surname, phone, email, permissions_id) VALUES ('John', 'Doe', '1234567890', '', NULL), ('Maria', 'Smert', '1234567890', 'maria@wp.pl', NULL);

INSERT INTO "owner" (user_id) VALUES (1);

INSERT INTO "address" (street_name, street_number, postcode, city, country) VALUES('Kwiatowa', '12A', '00-001', 'Warszawa', 'Polska');

INSERT INTO "salon" (name, image_paths, type, description, phone, owner_id, address_id) VALUES
('Wolę kręcone', '["wole_krecone.jpg"]', 'fryzjer', 'Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone', '+48 123 456 789', 1, 1);

INSERT INTO "service" (name, description, cost, "time", service_type_id, salon_id) VALUES
('Strzyżenie damskie Włosy do linii łopatek', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 190, '1g', 1, 1),
('Strzyżenie damskie Włosy do linii brody', 'Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja', 150, '1g', 1, 1);

INSERT INTO "specialist" (user_id, salon_id) VALUES (1, 1);

INSERT INTO "offer" (specialist_id, service_id) VALUES (1, 1);
COMMIT;