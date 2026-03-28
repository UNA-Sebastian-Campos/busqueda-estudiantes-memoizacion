// Listas base

const _firstNames = [
  // Grupo C 
  'Carlos',    'Carla',     'Camila',    'Catalina',  'Carmen',
  'Carolina',  'Carlota',   'Camilo',    'César',     'Claudia',
  'Cristian',  'Cristina',  'Consuelo',  'Claudio',   'Celia',

  // Grupo M
  'Miguel',    'María',     'Mario',     'Mariana',   'Marcos',
  'Marcela',   'Martina',   'Manuel',    'Manuela',   'Magdalena',
  'Mauricio',  'Mercedes',  'Miriam',    'Mónica',    'Marisol',

  // Grupo A
  'Ana',       'Andrés',    'Andrea',    'Ángel',     'Ángela',
  'Alejandro', 'Alejandra', 'Alberto',   'Alicia',    'Amanda',
  'Adriana',   'Adrián',    'Alfonso',   'Alfredo',   'Amalia',

  // Grupo L
  'Luis',      'Laura',     'Leonardo',  'Lucía',     'Luisa',
  'Lorenzo',   'Lorena',    'Liliana',   'Lina',      'Leandro',

  // Grupo J
  'José',      'Josefina',  'Jorge',     'Juliana',   'Juan',
  'Juana',     'Julián',    'Jaime',     'Jessica',   'Johanna',

  // Grupo P
  'Pedro',     'Paula',     'Patricia',  'Pablo',     'Pamela',
  'Paola',     'Pilar',

  // Grupo R
  'Roberto',   'Rosa',      'Rodrigo',   'Rebeca',    'Ricardo',
  'Raúl',      'Ramón',     'Raquel',    'Renata',

  // Grupo D
  'Diego',     'Diana',     'David',     'Daniela',   'Daniel',
  'Darío',

  // Grupo F
  'Fernando',  'Fernanda',  'Felipe',    'Francisco', 'Francisca',
  'Fabián',    'Fátima',

  // Grupo S
  'Santiago',  'Sandra',    'Sergio',    'Sofía',     'Sebastián',
  'Silvia',    'Susana',    'Simón',

  // Grupo V
  'Valentina', 'Valeria',   'Víctor',    'Victoria',  'Vicente',
  'Vanessa',

  // Grupo E
  'Elena',     'Eduardo',   'Esteban',   'Estela',    'Emilio',
  'Emilia',    'Enrique',   'Ema',

  // Grupo I
  'Isabel',    'Ignacio',   'Iván',      'Irene',

  // Grupo N
  'Natalia',   'Nicolás',   'Nicole',    'Nancy',     'Nelson',

  // Grupo T
  'Tomás',     'Teresa',    'Tatiana',

  // Grupo H
  'Hugo',      'Héctor',    'Helena',

  // Grupo G
  'Gloria',    'Gabriel',   'Gabriela',  'Gustavo',

  // Grupo B
  'Beatriz',   'Brenda',    'Bruno',     'Bárbara',

  // Grupo O
  'Óscar',     'Olga',      'Omar',      'Orlando'
];

const _lastNames = [
  'García',    'Martínez',  'López',     'González',  'Rodríguez',
  'Hernández', 'Pérez',     'Sánchez',   'Ramírez',   'Torres',
  'Flores',    'Rivera',    'Gómez',     'Díaz',      'Cruz',
  'Morales',   'Reyes',     'Gutiérrez', 'Ortiz',     'Vargas',
  'Castillo',  'Mendoza',   'Ramos',     'Jiménez',   'Moreno',
  'Álvarez',   'Romero',    'Herrera',   'Medina',    'Aguilar',
  'Castro',    'Ríos',      'Vega',      'Silva',     'Serrano',
  'Molina',    'Guerrero',  'Blanco',    'Delgado',   'Cabrera',
  'Fuentes',   'Rubio',     'Campos',    'Ibáñez',    'Lara',
  'Muñoz',     'Parra',     'Espinoza',  'Rojas',     'Suárez'
];

// ─── Generación de estudiantes

/**
 * Combina cada nombre con dos apellidos distintos (patrones desplazados)
 * para obtener nombres más realistas y variedad adicional en la búsqueda.
 * Se corta a MAX_STUDENTS para mantener el rendimiento demostrable.
 */
const MAX_STUDENTS = 50000;
const N = _lastNames.length; // 50

const students = [];

// Tres niveles: nombre × apellido1 × apellido2 (apellido1 ≠ apellido2)
// Capacidad máxima: 131 × 50 × 49 = 320 950 combinaciones únicas
outer:
for (let i = 0; i < _firstNames.length; i++) {
  for (let j = 0; j < N; j++) {
    for (let k = 0; k < N; k++) {
      if (k === j) continue; // evitar mismo apellido repetido
      students.push(`${_firstNames[i]} ${_lastNames[j]} ${_lastNames[k]}`);
      if (students.length >= MAX_STUDENTS) break outer;
    }
  }
}
