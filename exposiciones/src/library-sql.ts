export const librarySchema = [
  {
    name: 'libros',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'titulo', type: 'TEXT' },
      { name: 'autor', type: 'TEXT' },
    ],
  },
  {
    name: 'prestamos',
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'libro_id', type: 'INTEGER', key: 'FK' },
      { name: 'lector', type: 'TEXT' },
      { name: 'fecha_prestamo', type: 'TEXT' },
    ],
  },
];

export const librarySql = `PRAGMA foreign_keys = ON;

CREATE TABLE libros (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL
);

CREATE TABLE prestamos (
  id INTEGER PRIMARY KEY,
  libro_id INTEGER NOT NULL REFERENCES libros(id),
  lector TEXT NOT NULL,
  fecha_prestamo TEXT NOT NULL
);

INSERT INTO libros VALUES
  (7, 'La ciudad y los perros', 'Mario Vargas Llosa'),
  (9, 'El principito', 'Antoine de Saint-Exupéry'),
  (12, 'Ficciones', 'Jorge Luis Borges'),
  (14, 'La metamorfosis', 'Franz Kafka'),
  (17, 'Cien años de soledad', 'Gabriel García Márquez');

INSERT INTO prestamos VALUES
  (21, 7, 'Ana', '2026-09-02'),
  (22, 9, 'Luis', '2026-09-04'),
  (23, 9, 'Ana', '2026-09-08'),
  (24, 12, 'Elena', '2026-09-10'),
  (25, 9, 'Pablo', '2026-09-13'),
  (26, 7, 'Luis', '2026-09-18'),
  (27, 14, 'Elena', '2026-09-20'),
  (28, 12, 'Luis', '2026-10-01'),
  (29, 7, 'Pablo', '2026-10-03'),
  (30, 14, 'Luis', '2026-10-05'),
  (31, 12, 'Pablo', '2026-10-09'),
  (32, 14, 'Elena', '2026-10-12'),
  (33, 9, 'Luis', '2026-10-16'),
  (34, 14, 'Pablo', '2026-10-23');`;

const booksByAna = `SELECT l.titulo
FROM prestamos AS p
JOIN libros AS l ON p.libro_id = l.id
WHERE p.lector = 'Ana';`;

export const exercises = [
  {
    label: 'JOIN · Libros de Ana',
    prompt: 'Muestra los títulos de los libros que tomó prestados Ana. Devuelve una sola columna.',
    hint: 'Une prestamos.libro_id con libros.id y filtra por el nombre del lector.',
    starter: booksByAna,
    expected: booksByAna,
  },
  {
    label: 'GROUP BY · Préstamos por libro',
    prompt: 'Devuelve el título y la cantidad de préstamos de cada libro, incluidos los que nunca se prestaron.',
    hint: 'Parte de libros con LEFT JOIN y cuenta prestamos.id. COUNT(*) también cuenta la fila sin coincidencia.',
    starter: `SELECT titulo
FROM libros;`,
    expected: `SELECT l.titulo, COUNT(p.id) AS total
FROM libros AS l
LEFT JOIN prestamos AS p ON p.libro_id = l.id
GROUP BY l.id, l.titulo;`,
  },
  {
    label: 'CTE y ventana · Los 3 más prestados por mes',
    prompt: 'Devuelve mes (AAAA-MM), título, total de préstamos y puesto para los tres libros más prestados de cada mes. Desempata por título.',
    hint: 'Agrupa por mes con strftime y usa ROW_NUMBER() con PARTITION BY mes. Filtra el puesto en la consulta exterior.',
    starter: `SELECT strftime('%Y-%m', fecha_prestamo) AS mes, libro_id
FROM prestamos;`,
    expected: `WITH totales AS (
  SELECT strftime('%Y-%m', p.fecha_prestamo) AS mes, l.titulo, COUNT(*) AS total
  FROM prestamos AS p
  JOIN libros AS l ON p.libro_id = l.id
  GROUP BY mes, l.id, l.titulo
), ranking AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY mes ORDER BY total DESC, titulo
  ) AS puesto
  FROM totales
)
SELECT mes, titulo, total, puesto
FROM ranking
WHERE puesto <= 3
ORDER BY mes, puesto;`,
  },
  {
    label: 'Consulta libre',
    prompt: 'Explora la biblioteca o prueba tu propia consulta. Cada ejecución empieza con los datos iniciales.',
    starter: 'SELECT * FROM libros;',
  },
];
