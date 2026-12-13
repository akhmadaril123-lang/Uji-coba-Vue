CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  contact TEXT NOT NULL DEFAULT ''
);

INSERT INTO items(name, location, date, type) VALUES

('dompet hitam', 'area perkir kampus', '1 desember 2026', 'lost'),
('Botol Minum', 'Perpustakaan', '2 Desember 2026', 'found'),
('Earphone Wireless', 'Ruang Kelas', '2 Desember 2026', 'lost');