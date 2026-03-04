CREATE DATABASE IF NOT EXISTS suloskaja
DEFAULT CHARACTER SET utf8
COLLATE utf8_hungarian_ci;

CREATE TABLE kaja(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(255),
    ar INT NOT NULL,
    finomsag BOOLEAN NOT NULL,
    lejarat DATE NOT NULL,
    mennyiseg INT NOT NULL
)
INSERT INTO kaja (nev, ar, finomsag, lejarat, mennyiseg) VALUES
('Lángos', 500, true, '2024-12-31', 10),
('Pizzás csiga', 300, true, '2024-11-30', 20),
('Hamburger', 800, true, '2024-10-15', 15),
('Hot Dog', 400, true, '2024-09-30', 25),
('Sült krumpli', 200, true, '2024-08-31', 30);