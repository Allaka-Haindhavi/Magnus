-- Seed data for Magnus Employee module
USE magnus_db;

INSERT IGNORE INTO employees
  (first_name, last_name, email, mobile_number, date_of_birth, gender, address, country, city, is_other_city, skills)
VALUES
  ('Aarav', 'Sharma', 'aarav.sharma@example.com', '9876543210', '1994-05-14', 'Male', '12 MG Road, Madhapur', 'India', 'Hyderabad', 0, JSON_ARRAY('QA-Automation', 'WebServices')),
  ('Priya', 'Nair', 'priya.nair@example.com', '9845012345', '1995-08-22', 'Female', '45 Indiranagar 2nd Stage', 'India', 'Bengaluru', 0, JSON_ARRAY('Full Stack Developer', 'AWS')),
  ('John', 'Miller', 'john.miller@example.com', '5551234567', '1990-11-03', 'Male', '742 Evergreen Terrace', 'USA', 'New York', 0, JSON_ARRAY('DevOps', 'AWS', 'Middleware')),
  ('Emily', 'Clark', 'emily.clark@example.com', '4165550199', '1993-02-19', 'Female', '88 King Street West', 'Canada', 'Toronto', 0, JSON_ARRAY('QA-Automation', 'DevOps')),
  ('Rohan', 'Verma', 'rohan.verma@example.com', '9123456780', '1996-07-09', 'Male', '210 Banjara Hills', 'India', 'Pune', 0, JSON_ARRAY('Full Stack Developer', 'WebServices')),
  ('Sophia', 'Brown', 'sophia.brown@example.com', '4477009001', '1992-12-30', 'Female', '14 Baker Street', 'UK', 'London', 0, JSON_ARRAY('Middleware', 'AWS')),
  ('Vikram', 'Patel', 'vikram.patel@example.com', '9988776655', '1991-04-17', 'Male', '56 SG Highway', 'India', 'Ahmedabad', 1, JSON_ARRAY('DevOps', 'Full Stack Developer')),
  ('Meera', 'Reddy', 'meera.reddy@example.com', '9001122334', '1997-09-25', 'Female', '90 Jubilee Hills', 'India', 'Hyderabad', 0, JSON_ARRAY('QA-Automation', 'WebServices'));
