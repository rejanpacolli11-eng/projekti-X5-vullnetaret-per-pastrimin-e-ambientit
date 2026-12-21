USE ecocity_db;

INSERT INTO roles (role_name, description) VALUES
('Administrator','Menaxhon të gjitha të dhënat'),
('Koordinator','Menaxhon aktivitetet dhe regjistrimet'),
('Vullnetar','Mund të shohë aktivitetet dhe regjistrimin e vet'),
('Vizitor','Shikon informacionin publik'),
('Testues','Përdoret për testim demonstrues');

INSERT INTO users (role_id, full_name, email) VALUES
(1,'Admin Demo','admin@example.test'),
(2,'Koordinator Demo','koordinator@example.test'),
(3,'Arben Krasniqi','arben@example.test'),
(3,'Elira Berisha','elira@example.test'),
(4,'Vizitor Demo','vizitor@example.test');

INSERT INTO activities (title, category, capacity, activity_date, status) VALUES
('Pastrimi i parkut','Pastrimi',30,'2026-10-10','Planifikuar'),
('Mbjellja e pemëve','Gjelbërim',50,'2026-10-17','Planifikuar'),
('Dita e riciklimit','Riciklim',40,'2026-10-24','Aktiv'),
('Pastrimi i lumit','Pastrimi',25,'2026-11-01','Planifikuar'),
('Fushata ekologjike','Edukimi',100,'2026-11-08','Përfunduar');

INSERT INTO registrations (user_id, activity_id, registration_date, status) VALUES
(3,1,'2026-09-20','Aktiv'),
(4,2,'2026-09-21','Në pritje'),
(3,3,'2026-09-22','Aktiv'),
(4,4,'2026-09-23','Anuluar'),
(3,5,'2026-09-24','Aktiv');
