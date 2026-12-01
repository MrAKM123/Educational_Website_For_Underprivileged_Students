const quizzes = {
  Physics: {
    subject: 'Physics',
    description: 'Electricity, Optics, Mechanics & Modern Physics',
    questions: [
      {
        id: 'phy-1',
        question: 'What is the approximate order of magnitude of the resistance of a dry human body?',
        options: ['10 ohm', '10 kilo-ohm', '100 ohm', '104 ohm'],
        answerIndex: 1,
        explanation: 'Dry human skin offers a high electrical resistance typically around 10 kOhm (10^4 ohm).'
      },
      {
        id: 'phy-2',
        question: 'Charge carrier mobility is conventionally denoted by which symbol?',
        options: ['mu', 'v', 'cm', 'vm'],
        answerIndex: 0,
        explanation: 'Mobility (drift velocity per unit electric field) is denoted by the Greek letter mu.'
      },
      {
        id: 'phy-3',
        question: 'Which of the following is a non-ohmic device?',
        options: ['Standard copper wire', 'Constantan resistor', 'Nichrome coil', 'Semiconductor diode'],
        answerIndex: 3,
        explanation: 'A semiconductor diode has a non-linear V-I characteristic and does not obey Ohm\'s law.'
      },
      {
        id: 'phy-4',
        question: 'The opposition offered by the electrolyte of a cell to current flow through itself is called:',
        options: ['External resistance', 'Internal resistance', 'Shunt resistance', 'Inductive reactance'],
        answerIndex: 1,
        explanation: 'Internal resistance (r) arises from collisions of ions inside the cell\'s electrolyte.'
      },
      {
        id: 'phy-5',
        question: 'Electric current density J is a:',
        options: ['Dimensionless quantity', 'Scalar quantity', 'Vector quantity', 'Tensor of rank 2'],
        answerIndex: 2,
        explanation: 'While electric current I is scalar, current density J has both magnitude and direction (along E).'
      },
      {
        id: 'phy-6',
        question: 'The SI unit of magnetic flux is:',
        options: ['Tesla', 'Weber', 'Henry', 'Gauss'],
        answerIndex: 1,
        explanation: 'Magnetic flux is measured in Weber (Wb), where 1 Wb = 1 Tesla * m^2.'
      },
      {
        id: 'phy-7',
        question: 'Which phenomenon proves the transverse nature of light waves?',
        options: ['Interference', 'Diffraction', 'Polarisation', 'Dispersion'],
        answerIndex: 2,
        explanation: 'Only transverse waves can be polarised; longitudinal waves (like sound in air) cannot.'
      },
      {
        id: 'phy-8',
        question: 'In a step-up transformer, the number of turns in the secondary coil is:',
        options: ['Equal to primary', 'Less than primary', 'Greater than primary', 'Zero'],
        answerIndex: 2,
        explanation: 'Since V_s / V_p = N_s / N_p, stepping up voltage requires N_s > N_p.'
      }
    ]
  },
  Chemistry: {
    subject: 'Chemistry',
    description: 'Physical, Inorganic & Organic Chemistry (NCERT)',
    questions: [
      {
        id: 'chem-1',
        question: 'Which colligative property is preferred for determining the molar mass of proteins and polymers?',
        options: ['Relative lowering of vapour pressure', 'Elevation in boiling point', 'Depression in freezing point', 'Osmotic pressure'],
        answerIndex: 3,
        explanation: 'Osmotic pressure can be measured accurately at room temperature even for very dilute macromolecular solutions.'
      },
      {
        id: 'chem-2',
        question: 'What is the unit of the rate constant k for a zero-order reaction?',
        options: ['s^-1', 'mol L^-1 s^-1', 'L mol^-1 s^-1', 'L^2 mol^-2 s^-1'],
        answerIndex: 1,
        explanation: 'For zero order, rate = k [A]^0 = k, so k has the same units as rate: mol L^-1 s^-1.'
      },
      {
        id: 'chem-3',
        question: 'The pH of pure neutral water at 298 K is:',
        options: ['0', '5', '7', '14'],
        answerIndex: 2,
        explanation: 'At 298 K, [H+] = 10^-7 M in pure water, giving pH = -log10(10^-7) = 7.'
      },
      {
        id: 'chem-4',
        question: 'Which reagent distinguishes primary, secondary and tertiary alcohols via turbidity test?',
        options: ['Lucas reagent', 'Tollen\'s reagent', 'Fehling\'s solution', 'Benedict\'s reagent'],
        answerIndex: 0,
        explanation: 'Lucas reagent (conc. HCl + anhydrous ZnCl2) reacts immediately with 3-deg, in ~5 min with 2-deg, and not at room temp with 1-deg alcohols.'
      },
      {
        id: 'chem-5',
        question: 'In the periodic table, which element has the highest electronegativity?',
        options: ['Oxygen', 'Chlorine', 'Nitrogen', 'Fluorine'],
        answerIndex: 3,
        explanation: 'Fluorine has the highest Pauling electronegativity (~3.98) due to small size and high effective nuclear charge.'
      },
      {
        id: 'chem-6',
        question: 'Aldol condensation takes place in aldehydes and ketones that possess at least one:',
        options: ['Beta-hydrogen', 'Alpha-hydrogen', 'Aromatic ring', 'Ester group'],
        answerIndex: 1,
        explanation: 'An acidic alpha-hydrogen is required to form the nucleophilic enolate ion.'
      }
    ]
  },
  Mathematics: {
    subject: 'Mathematics',
    description: 'Algebra, Trigonometry, Calculus & Coordinate Geometry',
    questions: [
      {
        id: 'math-1',
        question: 'What is the value of sin^2(30 deg) + cos^2(30 deg)?',
        options: ['0', '1/2', '1', 'sqrt(3)/2'],
        answerIndex: 2,
        explanation: 'By the fundamental Pythagorean trigonometric identity, sin^2(theta) + cos^2(theta) = 1 for all theta.'
      },
      {
        id: 'math-2',
        question: 'If the discriminant b^2 - 4ac of a quadratic equation is zero, its roots are:',
        options: ['Real and distinct', 'Real and equal', 'Imaginary', 'Irrational'],
        answerIndex: 1,
        explanation: 'When D = 0, both roots equal -b / (2a).'
      },
      {
        id: 'math-3',
        question: 'What is the derivative of sin(x) with respect to x?',
        options: ['cos(x)', '-cos(x)', 'tan(x)', '-sin(x)'],
        answerIndex: 0,
        explanation: 'd/dx [sin(x)] = cos(x).'
      },
      {
        id: 'math-4',
        question: 'If A is a square matrix of order 3 and |A| = 5, then |2A| equals:',
        options: ['10', '20', '40', '80'],
        answerIndex: 2,
        explanation: 'For an n x n matrix, |kA| = k^n |A|. Here 2^3 * 5 = 8 * 5 = 40.'
      },
      {
        id: 'math-5',
        question: 'The sum of the first n natural numbers 1 + 2 + ... + n is:',
        options: ['n(n-1)/2', 'n(n+1)/2', 'n^2', '(n+1)^2 / 2'],
        answerIndex: 1,
        explanation: 'Using the AP sum formula with a=1, d=1 gives n(n+1)/2.'
      },
      {
        id: 'math-6',
        question: 'If a fair die is rolled once, what is the probability of getting a prime number?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        answerIndex: 2,
        explanation: 'Prime numbers on a die are {2, 3, 5} — 3 favourable outcomes out of 6, so 3/6 = 1/2.'
      }
    ]
  },
  Science: {
    subject: 'Science',
    description: 'Classes 7–10 General Science Practice',
    questions: [
      {
        id: 'sci-1',
        question: 'Which gas is released during photosynthesis by green plants?',
        options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
        answerIndex: 2,
        explanation: 'Plants use CO2 and water in sunlight to make glucose and release O2.'
      },
      {
        id: 'sci-2',
        question: 'Which organelle is called the powerhouse of the cell?',
        options: ['Ribosome', 'Golgi apparatus', 'Mitochondrion', 'Lysosome'],
        answerIndex: 2,
        explanation: 'Mitochondria generate cellular energy in the form of ATP.'
      },
      {
        id: 'sci-3',
        question: 'The normal human body temperature on the Celsius scale is approximately:',
        options: ['35 deg C', '37 deg C', '39 deg C', '98.6 deg C'],
        answerIndex: 1,
        explanation: 'Normal body temperature is 37 deg C (which equals 98.6 deg F).'
      },
      {
        id: 'sci-4',
        question: 'Which mirror is used as a rear-view mirror in vehicles to see a wider field of view?',
        options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'],
        answerIndex: 2,
        explanation: 'A convex mirror always forms an erect, diminished image with a wide field of view.'
      },
      {
        id: 'sci-5',
        question: 'Which acid is present in vinegar?',
        options: ['Citric acid', 'Acetic acid', 'Lactic acid', 'Tartaric acid'],
        answerIndex: 1,
        explanation: 'Vinegar is an aqueous solution containing ~5-8% acetic acid (ethanoic acid).'
      },
      {
        id: 'sci-6',
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Pascal', 'Watt', 'Newton'],
        answerIndex: 3,
        explanation: 'Force = mass x acceleration, measured in kg*m/s^2, called Newton (N).'
      }
    ]
  }
};

function getPublicQuizList() {
  return Object.values(quizzes).map((q) => ({
    subject: q.subject,
    description: q.description,
    questionCount: q.questions.length
  }));
}

function getQuizQuestionsForClient(subject) {
  const quiz = quizzes[subject];
  if (!quiz) return null;
  return {
    subject: quiz.subject,
    description: quiz.description,
    questions: quiz.questions.map(({ id, question, options }) => ({ id, question, options }))
  };
}

module.exports = {
  quizzes,
  getPublicQuizList,
  getQuizQuestionsForClient
};
