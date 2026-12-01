const curriculum = {
  7: {
    label: 'Class 7',
    subtitle: 'Foundation Maths, Science & English (NCERT)',
    subjects: [
      {
        id: 'c7-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+7+Maths+full+chapter',
        pdfUrl: '/assets/sample-papers/mch1.pdf',
        chapters: [
          { key: 'c7-math-1', title: 'Integers', summary: 'Properties of addition, subtraction, multiplication and division of integers.' },
          { key: 'c7-math-2', title: 'Fractions and Decimals', summary: 'Operations on proper, improper, mixed fractions and decimal numbers.' },
          { key: 'c7-math-3', title: 'Simple Equations', summary: 'Setting up linear equations in one variable and solving by balancing.' },
          { key: 'c7-math-4', title: 'Lines and Angles', summary: 'Complementary, supplementary, adjacent, vertically opposite and parallel-line angles.' },
          { key: 'c7-math-5', title: 'The Triangle and its Properties', summary: 'Medians, altitudes, exterior angle theorem and Pythagoras property.' },
          { key: 'c7-math-6', title: 'Comparing Quantities', summary: 'Ratios, percentages, profit-loss and simple interest problems.' }
        ]
      },
      {
        id: 'c7-sci',
        name: 'Science',
        icon: '/assets/images/icon/physics.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+7+Science+full+chapter',
        pdfUrl: '/assets/sample-papers/s1.pdf',
        chapters: [
          { key: 'c7-sci-1', title: 'Nutrition in Plants & Animals', summary: 'Photosynthesis, heterotrophic nutrition and human digestive system.' },
          { key: 'c7-sci-2', title: 'Heat', summary: 'Clinical vs laboratory thermometers, conduction, convection and radiation.' },
          { key: 'c7-sci-3', title: 'Acids, Bases and Salts', summary: 'Natural indicators (litmus, turmeric, china rose) and neutralisation reactions.' },
          { key: 'c7-sci-4', title: 'Motion and Time', summary: 'Uniform/non-uniform motion, simple pendulum and distance-time graphs.' },
          { key: 'c7-sci-5', title: 'Electric Current and its Effects', summary: 'Circuit symbols, heating effect, fuse safety and electromagnets.' },
          { key: 'c7-sci-6', title: 'Light', summary: 'Reflection, concave/convex mirrors and lenses, splitting of white light.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 7 Foundation Set A', url: '/assets/sample-papers/s1.pdf' },
      { title: 'Class 7 Maths Practice Sheet', url: '/assets/sample-papers/mch1.pdf' }
    ]
  },
  8: {
    label: 'Class 8',
    subtitle: 'Middle School Concept Building (NCERT)',
    subjects: [
      {
        id: 'c8-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+8+Maths+full+chapter',
        pdfUrl: '/assets/sample-papers/mch2.pdf',
        chapters: [
          { key: 'c8-math-1', title: 'Rational Numbers', summary: 'Closure, commutativity, associativity and number-line representation.' },
          { key: 'c8-math-2', title: 'Linear Equations in One Variable', summary: 'Solving equations with variables on both sides and word problems.' },
          { key: 'c8-math-3', title: 'Understanding Quadrilaterals', summary: 'Angle sum of polygons, parallelograms, rhombus, rectangle and square.' },
          { key: 'c8-math-4', title: 'Squares and Square Roots', summary: 'Pythagorean triplets, prime factorisation and long-division square roots.' },
          { key: 'c8-math-5', title: 'Algebraic Expressions & Identities', summary: 'Standard identities (a+b)^2, (a-b)^2, a^2-b^2 and multiplication.' },
          { key: 'c8-math-6', title: 'Mensuration', summary: 'Area of trapezium, polygons and surface area/volume of cube, cuboid and cylinder.' }
        ]
      },
      {
        id: 'c8-sci',
        name: 'Science',
        icon: '/assets/images/icon/chemistry.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+8+Science+full+chapter',
        pdfUrl: '/assets/sample-papers/s2.pdf',
        chapters: [
          { key: 'c8-sci-1', title: 'Force and Pressure', summary: 'Contact vs non-contact forces, pressure = Force/Area and atmospheric pressure.' },
          { key: 'c8-sci-2', title: 'Friction', summary: 'Static, sliding and rolling friction; reducing and increasing friction.' },
          { key: 'c8-sci-3', title: 'Sound', summary: 'Vibrations, amplitude, frequency, pitch, loudness and audible range.' },
          { key: 'c8-sci-4', title: 'Chemical Effects of Electric Current', summary: 'Conductivity of liquids, LED testers and electroplating.' },
          { key: 'c8-sci-5', title: 'Combustion and Flame', summary: 'Ignition temperature, types of combustion, flame zones and calorific value.' },
          { key: 'c8-sci-6', title: 'Cell Structure and Microorganisms', summary: 'Prokaryotic vs eukaryotic cells, useful/harmful microbes and nitrogen cycle.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 8 Science Practice Set', url: '/assets/sample-papers/s2.pdf' },
      { title: 'Class 8 Maths Practice Sheet', url: '/assets/sample-papers/mch2.pdf' }
    ]
  },
  9: {
    label: 'Class 9',
    subtitle: 'High School Fundamentals (NCERT)',
    subjects: [
      {
        id: 'c9-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+9+Maths+full+chapter',
        pdfUrl: '/assets/sample-papers/mch3.pdf',
        chapters: [
          { key: 'c9-math-1', title: 'Number Systems', summary: 'Irrational numbers, real number operations and laws of exponents.' },
          { key: 'c9-math-2', title: 'Polynomials', summary: 'Zeros of a polynomial, remainder theorem, factor theorem and identities.' },
          { key: 'c9-math-3', title: 'Lines, Angles and Triangles', summary: 'Congruence rules (SAS, ASA, SSS, RHS) and angle-side inequalities.' },
          { key: 'c9-math-4', title: 'Circles', summary: 'Equal chords, perpendicular from centre and cyclic quadrilateral properties.' },
          { key: 'c9-math-5', title: 'Heron\'s Formula', summary: 'Area of triangle sqrt(s(s-a)(s-b)(s-c)) using semi-perimeter.' },
          { key: 'c9-math-6', title: 'Surface Areas and Volumes', summary: 'Right circular cone, sphere and hemisphere formulas.' }
        ]
      },
      {
        id: 'c9-sci',
        name: 'Science',
        icon: '/assets/images/icon/physics.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+9+Science+full+chapter',
        pdfUrl: '/assets/sample-papers/s3.pdf',
        chapters: [
          { key: 'c9-sci-1', title: 'Motion', summary: 'Distance, displacement, velocity, acceleration and three equations of motion.' },
          { key: 'c9-sci-2', title: 'Force and Laws of Motion', summary: 'Newton\'s three laws, inertia, momentum p = mv and conservation of momentum.' },
          { key: 'c9-sci-3', title: 'Gravitation', summary: 'Universal law of gravitation, free fall, mass vs weight and Archimedes\' principle.' },
          { key: 'c9-sci-4', title: 'Work and Energy', summary: 'Work done W = Fs cos(theta), kinetic energy, potential energy and power.' },
          { key: 'c9-sci-5', title: 'Atoms and Molecules', summary: 'Laws of chemical combination, atomic mass, mole concept and chemical formulae.' },
          { key: 'c9-sci-6', title: 'Structure of the Atom', summary: 'Thomson, Rutherford and Bohr models; valency, isotopes and isobars.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 9 Science Model Paper', url: '/assets/sample-papers/s3.pdf' },
      { title: 'Class 9 Maths Question Bank', url: '/assets/sample-papers/mch3.pdf' }
    ]
  },
  10: {
    label: 'Class 10',
    subtitle: 'Board Exam Preparation (NCERT)',
    subjects: [
      {
        id: 'c10-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+10+Maths+board+exam',
        pdfUrl: '/assets/sample-papers/mch1.pdf',
        chapters: [
          { key: 'c10-math-1', title: 'Real Numbers', summary: 'Fundamental theorem of arithmetic, HCF x LCM = a x b, irrationality proofs.' },
          { key: 'c10-math-2', title: 'Quadratic Equations', summary: 'Factorisation, quadratic formula and nature of roots via discriminant b^2 - 4ac.' },
          { key: 'c10-math-3', title: 'Arithmetic Progressions', summary: 'nth term a + (n-1)d and sum of first n terms S_n.' },
          { key: 'c10-math-4', title: 'Triangles', summary: 'Basic proportionality theorem (Thales) and similarity criteria (AA, SAS, SSS).' },
          { key: 'c10-math-5', title: 'Introduction to Trigonometry', summary: 'Trigonometric ratios, standard angles and identities sin^2 + cos^2 = 1.' },
          { key: 'c10-math-6', title: 'Statistics & Probability', summary: 'Mean, median, mode of grouped data and classical probability.' }
        ]
      },
      {
        id: 'c10-sci',
        name: 'Science',
        icon: '/assets/images/icon/chemistry.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+10+Science+board+exam',
        pdfUrl: '/assets/sample-papers/ch1.pdf',
        chapters: [
          { key: 'c10-sci-1', title: 'Chemical Reactions & Equations', summary: 'Balancing equations, combination, decomposition, displacement and redox.' },
          { key: 'c10-sci-2', title: 'Acids, Bases and Salts', summary: 'pH scale, chlor-alkali process, baking soda, washing soda and POP.' },
          { key: 'c10-sci-3', title: 'Carbon and its Compounds', summary: 'Covalent bonding, homologous series, IUPAC naming, ethanol and ethanoic acid.' },
          { key: 'c10-sci-4', title: 'Light: Reflection & Refraction', summary: 'Mirror/lens formula, magnification, Snell\'s law and power of lens.' },
          { key: 'c10-sci-5', title: 'Electricity', summary: 'Ohm\'s law V = IR, series/parallel resistance, Joule heating and electric power.' },
          { key: 'c10-sci-6', title: 'Magnetic Effects of Current', summary: 'Right-hand thumb rule, Fleming\'s left-hand rule and domestic circuits.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 10 Science Board Paper Set 1', url: '/assets/sample-papers/s1.pdf' },
      { title: 'Class 10 Science Board Paper Set 2', url: '/assets/sample-papers/s2.pdf' },
      { title: 'Class 10 Maths Practice Set', url: '/assets/sample-papers/mch1.pdf' }
    ]
  },
  11: {
    label: 'Class 11',
    subtitle: 'Senior Secondary PCM Stream (NCERT)',
    subjects: [
      {
        id: 'c11-phy',
        name: 'Physics',
        icon: '/assets/images/icon/physics.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+11+Physics+full+playlist',
        pdfUrl: '/assets/sample-papers/ph1.pdf',
        chapters: [
          { key: 'c11-phy-1', title: 'Units and Measurements', summary: 'SI units, dimensional analysis and error propagation.' },
          { key: 'c11-phy-2', title: 'Motion in a Straight Line & Plane', summary: 'Projectile motion, vectors, relative velocity and uniform circular motion.' },
          { key: 'c11-phy-3', title: 'Laws of Motion', summary: 'Free-body diagrams, friction, banking of roads and conservation of momentum.' },
          { key: 'c11-phy-4', title: 'Work, Energy and Power', summary: 'Work-energy theorem, conservative forces and elastic/inelastic collisions.' },
          { key: 'c11-phy-5', title: 'Thermodynamics', summary: 'Zeroth, First and Second laws; isothermal and adiabatic processes.' },
          { key: 'c11-phy-6', title: 'Oscillations and Waves', summary: 'SHM equations, simple pendulum, standing waves and Doppler effect.' }
        ]
      },
      {
        id: 'c11-chem',
        name: 'Chemistry',
        icon: '/assets/images/icon/chemistry.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+11+Chemistry+full+playlist',
        pdfUrl: '/assets/sample-papers/ch1.pdf',
        chapters: [
          { key: 'c11-chem-1', title: 'Some Basic Concepts & Mole Concept', summary: 'Molarity, molality, stoichiometry and limiting reagent.' },
          { key: 'c11-chem-2', title: 'Structure of Atom', summary: 'Quantum numbers, Aufbau principle, Pauli exclusion and Hund\'s rule.' },
          { key: 'c11-chem-3', title: 'Chemical Bonding', summary: 'VSEPR theory, hybridisation (sp, sp2, sp3) and molecular orbital theory.' },
          { key: 'c11-chem-4', title: 'Equilibrium', summary: 'Le Chatelier\'s principle, pH of weak acids/bases and buffer solutions.' },
          { key: 'c11-chem-5', title: 'Organic Chemistry Basic Principles', summary: 'IUPAC nomenclature, inductive/resonance effects and isomerism.' }
        ]
      },
      {
        id: 'c11-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+11+Maths+full+playlist',
        pdfUrl: '/assets/sample-papers/mch2.pdf',
        chapters: [
          { key: 'c11-math-1', title: 'Sets, Relations and Functions', summary: 'Venn diagrams, domain/range and types of functions.' },
          { key: 'c11-math-2', title: 'Trigonometric Functions', summary: 'Radian measure, compound angles and general trigonometric equations.' },
          { key: 'c11-math-3', title: 'Complex Numbers & Quadratic Equations', summary: 'Argand plane, modulus, conjugate and square roots.' },
          { key: 'c11-math-4', title: 'Permutations & Combinations', summary: 'nPr, nCr and counting principles.' },
          { key: 'c11-math-5', title: 'Limits and Derivatives', summary: 'Standard limits and first-principle differentiation.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 11 Physics Practice Paper', url: '/assets/sample-papers/ph1.pdf' },
      { title: 'Class 11 Chemistry Practice Paper', url: '/assets/sample-papers/ch1.pdf' },
      { title: 'Class 11 Maths Practice Paper', url: '/assets/sample-papers/mch2.pdf' }
    ]
  },
  12: {
    label: 'Class 12',
    subtitle: 'Board & Competitive Exam Prep (NCERT)',
    subjects: [
      {
        id: 'c12-phy',
        name: 'Physics',
        icon: '/assets/images/icon/physics.png',
        playlistUrl: 'https://www.youtube.com/watch?v=p-WdJxhx4so&list=PLKKfKV1b9e8pZWXiVLT4z7U2UszkR_CiJ',
        pdfUrl: '/assets/sample-papers/ph1.pdf',
        chapters: [
          { key: 'c12-phy-1', title: 'Electrostatics & Capacitance', summary: 'Coulomb\'s law, Gauss\'s theorem, electric potential and parallel-plate capacitors.' },
          { key: 'c12-phy-2', title: 'Current Electricity', summary: 'Drift velocity, Ohm\'s law, Kirchhoff\'s rules and Wheatstone bridge.' },
          { key: 'c12-phy-3', title: 'Magnetism & Electromagnetic Induction', summary: 'Biot-Savart law, Ampere\'s law, Faraday\'s laws and Lenz\'s law.' },
          { key: 'c12-phy-4', title: 'Alternating Current & EM Waves', summary: 'LCR series resonance, transformer and electromagnetic spectrum.' },
          { key: 'c12-phy-5', title: 'Ray & Wave Optics', summary: 'Lensmaker\'s formula, Young\'s double-slit interference and diffraction.' },
          { key: 'c12-phy-6', title: 'Semiconductors & Modern Physics', summary: 'Photoelectric effect, Bohr model, nuclei, p-n junction diode and rectifiers.' }
        ]
      },
      {
        id: 'c12-chem',
        name: 'Chemistry',
        icon: '/assets/images/icon/chemistry.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+12+Chemistry+full+playlist',
        pdfUrl: '/assets/sample-papers/ch1.pdf',
        chapters: [
          { key: 'c12-chem-1', title: 'Solutions & Electrochemistry', summary: 'Raoult\'s law, colligative properties, Nernst equation and conductance.' },
          { key: 'c12-chem-2', title: 'Chemical Kinetics', summary: 'Rate law, order vs molecularity, integrated rate equations and Arrhenius equation.' },
          { key: 'c12-chem-3', title: 'd & f-Block and Coordination Compounds', summary: 'Crystal field theory, Werner\'s theory, IUPAC naming and isomerism.' },
          { key: 'c12-chem-4', title: 'Haloalkanes, Alcohols & Aldehydes', summary: 'SN1/SN2 mechanisms, Aldol, Cannizzaro and named organic reactions.' },
          { key: 'c12-chem-5', title: 'Amines & Biomolecules', summary: 'Basicity of amines, Gabriel phthalimide synthesis, carbohydrates and proteins.' }
        ]
      },
      {
        id: 'c12-math',
        name: 'Mathematics',
        icon: '/assets/images/icon/math.png',
        playlistUrl: 'https://www.youtube.com/results?search_query=NCERT+Class+12+Maths+full+playlist',
        pdfUrl: '/assets/sample-papers/mch1.pdf',
        chapters: [
          { key: 'c12-math-1', title: 'Relations, Functions & Inverse Trig', summary: 'One-one, onto, equivalence relations and principal value branches.' },
          { key: 'c12-math-2', title: 'Matrices & Determinants', summary: 'Matrix algebra, adjoint, inverse and solving linear systems.' },
          { key: 'c12-math-3', title: 'Continuity, Differentiability & AOD', summary: 'Chain rule, maxima/minima and rate of change applications.' },
          { key: 'c12-math-4', title: 'Integrals & Differential Equations', summary: 'Integration by substitution/parts, definite integrals and linear ODEs.' },
          { key: 'c12-math-5', title: 'Vectors, 3D Geometry & Probability', summary: 'Dot/cross product, shortest distance between skew lines and Bayes\' theorem.' }
        ]
      }
    ],
    samplePapers: [
      { title: 'Class 12 Physics Sample Paper', url: '/assets/sample-papers/ph1.pdf' },
      { title: 'Class 12 Chemistry Notes & Paper', url: '/assets/sample-papers/ch1.pdf' },
      { title: 'Class 12 Maths Set 1', url: '/assets/sample-papers/mch1.pdf' },
      { title: 'Class 12 Maths Set 2', url: '/assets/sample-papers/mch2.pdf' },
      { title: 'Class 12 Maths Set 3', url: '/assets/sample-papers/mch3.pdf' },
      { title: 'Previous Year Practice Set 1', url: '/assets/sample-papers/s1.pdf' },
      { title: 'Previous Year Practice Set 2', url: '/assets/sample-papers/s2.pdf' },
      { title: 'Previous Year Practice Set 3', url: '/assets/sample-papers/s3.pdf' }
    ]
  }
};

module.exports = { curriculum };
