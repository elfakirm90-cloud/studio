export const materias = [
  {
    id: 1,
    nombre: 'Mathématiques',
    descripcion: 'Modules couvrant l\'algèbre, la géométrie, et le calcul.',
  },
  {
    id: 2,
    nombre: 'Physique-Chimie',
    descripcion: 'Principes fondamentaux de la physique et de la chimie appliqués.',
  },
  {
    id: 3,
    nombre: 'Informatique',
    descripcion: 'Introduction à la programmation, aux algorithmes et aux bases de données.',
  },
  {
    id: 4,
    nombre: 'Français',
    descripcion: 'Analyse de textes, grammaire et techniques de communication.',
  },
];

export const exercices = [
  {
    id: 1,
    materia: 'Mathématiques',
    pregunta: 'Quelle est la valeur de x si 2x + 5 = 15?',
    opciones: ['3', '5', '7', '10'],
    respuestaCorrecta: '5',
    explicacion: 'Pour résoudre l\'équation, soustrayez 5 des deux côtés pour obtenir 2x = 10, puis divisez par 2 pour obtenir x = 5.',
  },
  {
    id: 2,
    materia: 'Physique-Chimie',
    pregunta: 'Quelle est la formule chimique de l\'eau?',
    opciones: ['CO2', 'O2', 'H2O', 'NaCl'],
    respuestaCorrecta: 'H2O',
    explicacion: 'L\'eau est composée de deux atomes d\'hydrogène (H) et d\'un atome d\'oxygène (O).',
  },
    {
    id: 3,
    materia: 'Informatique',
    pregunta: 'Quel langage est utilisé pour styliser les pages web?',
    opciones: ['HTML', 'JavaScript', 'Python', 'CSS'],
    respuestaCorrecta: 'CSS',
    explicacion: 'CSS (Cascading Style Sheets) est utilisé pour décrire la présentation d\'un document écrit en HTML.',
  },
];

export const examens = [
  {
    id: 'math-sim-1',
    annee: 2023,
    branche: 'Sciences',
    nom: 'Examen de Mathématiques (Simulation)',
    questions: [
      {
        pregunta: 'Simplifiez l\'expression : (x^2 * x^3) / x^4',
        opciones: ['x', 'x^2', 'x^5', '1'],
        respuestaCorrecta: 'x',
      },
      {
        pregunta: 'Quelle est la dérivée de f(x) = 3x^2 + 2x - 1?',
        opciones: ['6x', '6x + 2', '3x + 2', 'x^2 + x'],
        respuestaCorrecta: '6x + 2',
      },
      {
        pregunta: 'Calculez l\'intégrale de ∫(2x) dx.',
        opciones: ['x^2 + C', '2x^2 + C', 'x + C', '2 + C'],
        respuestaCorrecta: 'x^2 + C',
      },
    ],
  },
];

export const jeux = [
  {
    id: 'quiz-general',
    nom: 'Quiz de Culture Générale',
    descripcion: 'Testez vos connaissances sur divers sujets.',
    questions: [
        {
            pregunta: 'Quelle est la capitale du Maroc?',
            opciones: ['Casablanca', 'Marrakech', 'Rabat', 'Fès'],
            respuestaCorrecta: 'Rabat',
        },
        {
            pregunta: 'Qui a peint la Mona Lisa?',
            opciones: ['Vincent van Gogh', 'Pablo Picasso', 'Léonard de Vinci', 'Claude Monet'],
            respuestaCorrecta: 'Léonard de Vinci',
        },
        {
            pregunta: 'Combien de planètes y a-t-il dans notre système solaire?',
            opciones: ['7', '8', '9', '10'],
            respuestaCorrecta: '8',
        },
    ]
  },
];
