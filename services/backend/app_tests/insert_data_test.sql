INSERT INTO user(name, surname, phone, email, permissions_id)
VALUES
  ('testname', 'testsurname', 'testphone', 'test@email.com', 1);

INSERT INTO user_credentials(user_id, hashed_password)
VALUES
  (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');

INSERT INTO images DEFAULT VALUES RETURNING id;  
INSERT INTO image (path, images_id) VALUES ('fryzjer.jpg', 1);
INSERT INTO service_type (name, images_id) VALUES ('Fryzjer', 1);
