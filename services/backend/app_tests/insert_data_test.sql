INSERT INTO user (name, surname, phone, email, permissions_id)
VALUES
  ('testname', 'testsurname', 'testphone', 'test@email.com', 1);

INSERT INTO user (name, surname, phone, email, permissions_id)
VALUES
  ('testname2', 'testsurname2', 'testphone2', 'test@email.com2', 1);

INSERT INTO user_credentials(user_id, hashed_password)
VALUES
  (1, 'scrypt:32768:8:1$16wml1novyyNs8WH$f24ffca86b7bfcab03de0fdfbd4887cb54b784f49bbcc9849f9db047ced4de10bd361a445a27b7819fa3acb03db524a3b2eb08ff547e1a3aaf5b6ca4b5511018');

INSERT INTO images DEFAULT VALUES RETURNING id;  
INSERT INTO image (path, images_id) VALUES ('fryzjer.jpg', 1);
INSERT INTO service_type (name, images_id) VALUES ('Fryzjer', 1);

INSERT INTO address(street_name, street_number, postcode, city, country) VALUES ('teststreetname', '0', '00-000', 'testcity', 'testcountry');

INSERT INTO client(user_id, address_id) VALUES (1, 1);

INSERT INTO owner(user_id) VALUES (2);

INSERT INTO salon(name, type, description, phone, owner_id, address_id, images_id) VALUES
('testname', 'testtype', 'testdescription', 'testphone', 1, 1, 1);

-- INSERT INTO service_type (name, image_path) VALUES ('Fryzjer', 'fryzjer.jpg');


-- INSERT INTO specialist (user_id, salon_id, images_id) VALUES (1, 1, 1);

-- INSERT INTO timeslot (start_hourtime, end_hourtime) VALUES ('09:00', '10:00'), ('10:00', '11:00'), ('12:00', '13:00');
