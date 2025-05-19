-- Active: 1747319992060@@127.0.0.1@5432@BD2-DB
INSERT INTO service_type (name, image_path) VALUES ('Fryzjer', 'fryzjer.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Barber', 'barber.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Paznokcie', 'paznokcie.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Brwi i rzęsy', 'brwi-rzesy.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Salon kosmetyczny', 'salon.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Masaż', 'masaz.jpg');
INSERT INTO service_type (name, image_path) VALUES ('Inne', 'inne.jpg');

INSERT INTO "user"(name, surname, phone, email)
VALUES
  ('testname', 'testsurname', 'testphone', 'test@email.com');

INSERT INTO user_credentials(user_id, hashed_password)
VALUES
  (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');