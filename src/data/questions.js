// Fixed set of 15 questions (consistent per grade band) covering Math & Reading
// Grade bands: 1, 2, 3

export const QUESTIONS = {
  1: [
    // MATH (8 questions)
    {
      id: 1, subject: "Math", category: "Number Sense",
      question: "What number comes after 7?",
      options: ["6", "8", "9", "10"],
      answer: "8",
      standard: "1.NBT.1"
    },
    {
      id: 2, subject: "Math", category: "Addition",
      question: "What is 3 + 4?",
      options: ["5", "6", "7", "8"],
      answer: "7",
      standard: "1.OA.6"
    },
    {
      id: 3, subject: "Math", category: "Subtraction",
      question: "What is 9 - 3?",
      options: ["4", "5", "6", "7"],
      answer: "6",
      standard: "1.OA.6"
    },
    {
      id: 4, subject: "Math", category: "Number Sense",
      question: "Which number is the biggest?",
      options: ["12", "7", "19", "5"],
      answer: "19",
      standard: "1.NBT.3"
    },
    {
      id: 5, subject: "Math", category: "Shapes",
      question: "How many sides does a triangle have?",
      options: ["2", "3", "4", "5"],
      answer: "3",
      standard: "1.G.1"
    },
    {
      id: 6, subject: "Math", category: "Addition",
      question: "What is 5 + 5?",
      options: ["8", "9", "10", "11"],
      answer: "10",
      standard: "1.OA.6"
    },
    {
      id: 7, subject: "Math", category: "Measurement",
      question: "Which is longer — a school bus or a pencil?",
      options: ["Pencil", "School bus", "They are the same", "Can't tell"],
      answer: "School bus",
      standard: "1.MD.1"
    },
    {
      id: 8, subject: "Math", category: "Patterns",
      question: "What comes next? 2, 4, 6, ___",
      options: ["7", "8", "9", "10"],
      answer: "8",
      standard: "1.OA.5"
    },
    // READING (7 questions)
    {
      id: 9, subject: "Reading", category: "Phonics",
      question: "Which word rhymes with 'cat'?",
      options: ["dog", "bat", "cup", "run"],
      answer: "bat",
      standard: "RF.1.2"
    },
    {
      id: 10, subject: "Reading", category: "Vocabulary",
      question: "What does 'big' mean?",
      options: ["Small", "Fast", "Large", "Slow"],
      answer: "Large",
      standard: "L.1.4"
    },
    {
      id: 11, subject: "Reading", category: "Comprehension",
      question: "Sam has a red ball. He plays with it every day. What color is the ball?",
      options: ["Blue", "Green", "Red", "Yellow"],
      answer: "Red",
      standard: "RI.1.1"
    },
    {
      id: 12, subject: "Reading", category: "Phonics",
      question: "Which letter makes the sound at the start of 'sun'?",
      options: ["B", "S", "T", "M"],
      answer: "S",
      standard: "RF.1.3"
    },
    {
      id: 13, subject: "Reading", category: "Sight Words",
      question: "Which of these is a complete sentence?",
      options: ["The big dog.", "Runs fast.", "The dog runs.", "Blue sky"],
      answer: "The dog runs.",
      standard: "L.1.1"
    },
    {
      id: 14, subject: "Reading", category: "Comprehension",
      question: "Mia loves to read books. She reads before bed. When does Mia read?",
      options: ["At lunch", "In the morning", "Before bed", "At school"],
      answer: "Before bed",
      standard: "RL.1.1"
    },
    {
      id: 15, subject: "Reading", category: "Vocabulary",
      question: "Which word is the opposite of 'hot'?",
      options: ["Warm", "Cold", "Sunny", "Fast"],
      answer: "Cold",
      standard: "L.1.5"
    }
  ],
  2: [
    // MATH
    {
      id: 1, subject: "Math", category: "Addition",
      question: "What is 34 + 25?",
      options: ["57", "59", "61", "55"],
      answer: "59",
      standard: "2.NBT.5"
    },
    {
      id: 2, subject: "Math", category: "Subtraction",
      question: "What is 50 - 18?",
      options: ["28", "30", "32", "34"],
      answer: "32",
      standard: "2.NBT.5"
    },
    {
      id: 3, subject: "Math", category: "Number Sense",
      question: "What is the value of the 4 in 246?",
      options: ["4", "40", "400", "2"],
      answer: "40",
      standard: "2.NBT.1"
    },
    {
      id: 4, subject: "Math", category: "Measurement",
      question: "How many inches are in 1 foot?",
      options: ["10", "12", "6", "100"],
      answer: "12",
      standard: "2.MD.2"
    },
    {
      id: 5, subject: "Math", category: "Shapes",
      question: "How many sides does a rectangle have?",
      options: ["3", "5", "4", "6"],
      answer: "4",
      standard: "2.G.1"
    },
    {
      id: 6, subject: "Math", category: "Addition",
      question: "What is 47 + 36?",
      options: ["73", "83", "81", "75"],
      answer: "83",
      standard: "2.NBT.5"
    },
    {
      id: 7, subject: "Math", category: "Patterns",
      question: "What comes next? 5, 10, 15, ___",
      options: ["18", "19", "20", "25"],
      answer: "20",
      standard: "2.OA.3"
    },
    {
      id: 8, subject: "Math", category: "Word Problems",
      question: "Lily has 8 apples. She gives 3 to her friend. How many does she have left?",
      options: ["3", "4", "5", "6"],
      answer: "5",
      standard: "2.OA.1"
    },
    // READING
    {
      id: 9, subject: "Reading", category: "Vocabulary",
      question: "What does 'enormous' mean?",
      options: ["Very small", "Very large", "Very fast", "Very quiet"],
      answer: "Very large",
      standard: "L.2.4"
    },
    {
      id: 10, subject: "Reading", category: "Comprehension",
      question: "Tom woke up early. He saw snow outside. He put on his coat. Why did Tom put on his coat?",
      options: ["He was hot", "He was cold", "It was raining", "He was tired"],
      answer: "He was cold",
      standard: "RL.2.1"
    },
    {
      id: 11, subject: "Reading", category: "Phonics",
      question: "Which word has a silent 'e' at the end that makes the vowel say its name?",
      options: ["hop", "hope", "top", "stop"],
      answer: "hope",
      standard: "RF.2.3"
    },
    {
      id: 12, subject: "Reading", category: "Grammar",
      question: "Which sentence uses a period correctly?",
      options: ["I like dogs?", "I like dogs.", "I like dogs!", "I. like dogs"],
      answer: "I like dogs.",
      standard: "L.2.2"
    },
    {
      id: 13, subject: "Reading", category: "Comprehension",
      question: "Birds use their beaks to eat. Eagles have sharp beaks to catch fish. What do eagles eat?",
      options: ["Seeds", "Berries", "Fish", "Insects"],
      answer: "Fish",
      standard: "RI.2.1"
    },
    {
      id: 14, subject: "Reading", category: "Main Idea",
      question: "Dogs make great pets. They are loyal, friendly, and fun to play with. What is the MAIN IDEA?",
      options: ["Dogs are loud", "Dogs make great pets", "Dogs like to eat", "Dogs are small"],
      answer: "Dogs make great pets",
      standard: "RI.2.2"
    },
    {
      id: 15, subject: "Reading", category: "Vocabulary",
      question: "Which is a synonym for 'happy'?",
      options: ["Sad", "Joyful", "Angry", "Tired"],
      answer: "Joyful",
      standard: "L.2.5"
    }
  ],
  3: [
    // MATH
    {
      id: 1, subject: "Math", category: "Multiplication",
      question: "What is 6 × 7?",
      options: ["36", "42", "48", "54"],
      answer: "42",
      standard: "3.OA.7"
    },
    {
      id: 2, subject: "Math", category: "Division",
      question: "What is 24 ÷ 6?",
      options: ["3", "4", "5", "6"],
      answer: "4",
      standard: "3.OA.2"
    },
    {
      id: 3, subject: "Math", category: "Fractions",
      question: "Which fraction is equal to one-half?",
      options: ["1/3", "2/5", "2/4", "3/4"],
      answer: "2/4",
      standard: "3.NF.3"
    },
    {
      id: 4, subject: "Math", category: "Area",
      question: "A rectangle is 5 units long and 3 units wide. What is its area?",
      options: ["8", "10", "15", "16"],
      answer: "15",
      standard: "3.MD.7"
    },
    {
      id: 5, subject: "Math", category: "Number Sense",
      question: "What is 845 rounded to the nearest ten?",
      options: ["840", "845", "850", "800"],
      answer: "850",
      standard: "3.NBT.1"
    },
    {
      id: 6, subject: "Math", category: "Multiplication",
      question: "What is 8 × 9?",
      options: ["63", "72", "81", "56"],
      answer: "72",
      standard: "3.OA.7"
    },
    {
      id: 7, subject: "Math", category: "Word Problems",
      question: "A bag has 36 marbles. They are shared equally among 4 children. How many marbles does each child get?",
      options: ["6", "7", "8", "9"],
      answer: "9",
      standard: "3.OA.3"
    },
    {
      id: 8, subject: "Math", category: "Fractions",
      question: "Which fraction is the largest: 1/2, 1/4, or 1/3?",
      options: ["1/4", "1/3", "1/2", "They are equal"],
      answer: "1/2",
      standard: "3.NF.3"
    },
    // READING
    {
      id: 9, subject: "Reading", category: "Vocabulary",
      question: "What does 'curious' mean?",
      options: ["Bored", "Wanting to learn or know things", "Very tired", "Very angry"],
      answer: "Wanting to learn or know things",
      standard: "L.3.4"
    },
    {
      id: 10, subject: "Reading", category: "Comprehension",
      question: "Maria practiced piano every day for a month. At the recital she played perfectly. What helped Maria succeed?",
      options: ["Luck", "Natural talent", "Daily practice", "A good teacher"],
      answer: "Daily practice",
      standard: "RL.3.3"
    },
    {
      id: 11, subject: "Reading", category: "Main Idea",
      question: "Rainforests are home to over half of the world's plant and animal species. They also produce oxygen and help control weather. What is the passage mostly about?",
      options: ["Animals in danger", "Why rainforests are important", "How rain falls", "Types of trees"],
      answer: "Why rainforests are important",
      standard: "RI.3.2"
    },
    {
      id: 12, subject: "Reading", category: "Grammar",
      question: "Which sentence is written correctly?",
      options: [
        "she went to the store yesterday.",
        "She went to the store yesterday.",
        "She went to the store Yesterday.",
        "She Went to the store yesterday."
      ],
      answer: "She went to the store yesterday.",
      standard: "L.3.2"
    },
    {
      id: 13, subject: "Reading", category: "Inference",
      question: "Jake looked out the window and saw dark clouds. He grabbed his umbrella. Why did Jake grab his umbrella?",
      options: ["He was going swimming", "He thought it might rain", "He was going to play", "He forgot it outside"],
      answer: "He thought it might rain",
      standard: "RL.3.1"
    },
    {
      id: 14, subject: "Reading", category: "Text Structure",
      question: "Which text structure explains 'First this happened, then that happened, and finally this occurred'?",
      options: ["Compare/Contrast", "Problem/Solution", "Sequential/Chronological", "Cause/Effect"],
      answer: "Sequential/Chronological",
      standard: "RI.3.8"
    },
    {
      id: 15, subject: "Reading", category: "Vocabulary",
      question: "What is an antonym for 'ancient'?",
      options: ["Old", "Historic", "Modern", "Large"],
      answer: "Modern",
      standard: "L.3.5"
    }
  ]
};

export const COUNTY_STANDARDS = {
  "Fairfax County, VA": {
    description: "Fairfax County Public Schools (FCPS)",
    stateStandards: "Virginia SOL (Standards of Learning)",
    avgProficiencyTarget: 75,
    gradeNotes: {
      1: "Students expected to master basic addition/subtraction to 20, phonics, and sight words.",
      2: "Students expected to master 2-digit operations, measurement, and reading comprehension.",
      3: "Students expected to master multiplication/division facts, fractions, and reading analysis."
    }
  },
  "Montgomery County, MD": {
    description: "Montgomery County Public Schools (MCPS)",
    stateStandards: "Maryland College and Career Ready Standards",
    avgProficiencyTarget: 78,
    gradeNotes: {
      1: "Focus on counting, place value to 120, phonemic awareness, and decoding.",
      2: "Focus on 3-digit number operations, data/graphs, and informational text.",
      3: "Focus on multiplication fluency, fractions, geometry, and literary analysis."
    }
  },
  "Los Angeles County, CA": {
    description: "Los Angeles Unified School District (LAUSD)",
    stateStandards: "California Common Core State Standards",
    avgProficiencyTarget: 72,
    gradeNotes: {
      1: "Grade 1 builds place value to 120, basic operations, and foundational reading skills.",
      2: "Grade 2 targets 3-digit operations, measurement, and reading informational text.",
      3: "Grade 3 targets multiplication, fractions, area, and complex text analysis."
    }
  },
  "Harris County, TX": {
    description: "Houston Independent School District (HISD)",
    stateStandards: "Texas Essential Knowledge and Skills (TEKS)",
    avgProficiencyTarget: 73,
    gradeNotes: {
      1: "TEKS Grade 1: Number to 120, addition/subtraction to 20, phonics decoding.",
      2: "TEKS Grade 2: Addition/subtraction to 1000, time, money, and text comprehension.",
      3: "TEKS Grade 3: Multiplication/division, fractions, data analysis, and literary response."
    }
  },
  "Cook County, IL": {
    description: "Chicago Public Schools (CPS)",
    stateStandards: "Illinois Learning Standards (Common Core aligned)",
    avgProficiencyTarget: 70,
    gradeNotes: {
      1: "Grade 1 emphasizes place value, operations within 20, and foundational literacy.",
      2: "Grade 2 focuses on 3-digit operations, word problems, and reading fluency.",
      3: "Grade 3 requires multiplication fluency, fractions, and deeper reading comprehension."
    }
  }
};

export const YOUTUBE_RESOURCES = {
  Math: {
    "Number Sense": [
      { title: "Place Value Song – Math Antics", url: "https://www.youtube.com/watch?v=f_SRNOHpDVU" },
      { title: "Counting to 100 – Jack Hartmann", url: "https://www.youtube.com/watch?v=1NmO4KJJ2Lc" }
    ],
    "Addition": [
      { title: "Addition for Kids – Math Antics", url: "https://www.youtube.com/watch?v=AuX7nPBqDts" },
      { title: "Adding with Regrouping – Khan Academy", url: "https://www.youtube.com/watch?v=GBaHPND2QJ0" }
    ],
    "Subtraction": [
      { title: "Subtraction for Kids – Math Antics", url: "https://www.youtube.com/watch?v=qvMUJvQ5U5Q" },
      { title: "Borrowing & Subtraction – Khan Academy", url: "https://www.youtube.com/watch?v=cS2FHiVHCOs" }
    ],
    "Multiplication": [
      { title: "Multiplication Tables Song – Schoolhouse Rock", url: "https://www.youtube.com/watch?v=3to8CnVUcXI" },
      { title: "Learn Multiplication – Math Antics", url: "https://www.youtube.com/watch?v=mvOkMYCygps" }
    ],
    "Division": [
      { title: "Division for Kids – Math Antics", url: "https://www.youtube.com/watch?v=EGqULhMkbrY" },
      { title: "Basic Division – Khan Academy", url: "https://www.youtube.com/watch?v=AuYhZhF7PKs" }
    ],
    "Fractions": [
      { title: "Intro to Fractions – Math Antics", url: "https://www.youtube.com/watch?v=n0FZhQ_GkKw" },
      { title: "Fractions for Kids – Khan Academy", url: "https://www.youtube.com/watch?v=n0FZhQ_GkKw" }
    ],
    "Shapes": [
      { title: "2D Shapes for Kids – Math Antics", url: "https://www.youtube.com/watch?v=OV0TRpEkpRY" }
    ],
    "Measurement": [
      { title: "Measurement for Kids – Learn Bright", url: "https://www.youtube.com/watch?v=SbPFvBBldiQ" }
    ],
    "Area": [
      { title: "Area of a Rectangle – Khan Academy", url: "https://www.youtube.com/watch?v=A_XQGTp7y_8" }
    ],
    "Word Problems": [
      { title: "Math Word Problems – Math Antics", url: "https://www.youtube.com/watch?v=OR5kmVjLB3Q" }
    ],
    "Patterns": [
      { title: "Patterns for Kids – Numberock", url: "https://www.youtube.com/watch?v=GAlBvTVPMKM" }
    ]
  },
  Reading: {
    "Phonics": [
      { title: "Phonics Song – Kids TV 123", url: "https://www.youtube.com/watch?v=BELlZKpi1Zs" },
      { title: "Phonics with Jack Hartmann", url: "https://www.youtube.com/watch?v=oXnuKRGV8bM" }
    ],
    "Vocabulary": [
      { title: "Context Clues – Flocabulary", url: "https://www.youtube.com/watch?v=ZEhiWiFf2p0" },
      { title: "Synonyms & Antonyms – Grammar Songs", url: "https://www.youtube.com/watch?v=9DKJX0yCnTo" }
    ],
    "Comprehension": [
      { title: "Reading Comprehension Strategies – Homeschool Pop", url: "https://www.youtube.com/watch?v=yJiLuVqGFoM" },
      { title: "Finding the Main Idea – Flocabulary", url: "https://www.youtube.com/watch?v=LDmYNXbCR24" }
    ],
    "Main Idea": [
      { title: "Main Idea – Flocabulary", url: "https://www.youtube.com/watch?v=LDmYNXbCR24" }
    ],
    "Grammar": [
      { title: "Grammar for Kids – Schoolhouse Rock", url: "https://www.youtube.com/watch?v=HXd4YwTz0k8" }
    ],
    "Sight Words": [
      { title: "Sight Words – Jack Hartmann", url: "https://www.youtube.com/watch?v=0YuNcUE8Poo" }
    ],
    "Inference": [
      { title: "Making Inferences – Homeschool Pop", url: "https://www.youtube.com/watch?v=e9gkpHIOAFo" }
    ],
    "Text Structure": [
      { title: "Text Structure – Flocabulary", url: "https://www.youtube.com/watch?v=Ic3IhqO1RR8" }
    ]
  }
};

export const COGAT_RESOURCES = [
  { title: "CogAT Practice Test – TestPrep-Online", url: "https://www.testprep-online.com/cogat" },
  { title: "CogAT Level 7/8 Prep – YouTube", url: "https://www.youtube.com/watch?v=iS1bsMI1aCs" },
  { title: "Brain Teasers for Gifted Kids – YouTube", url: "https://www.youtube.com/watch?v=c3LCByXABT4" },
  { title: "Advanced Math Problems – Khan Academy", url: "https://www.khanacademy.org/math" }
];

export const PRACTICE_LINKS = {
  Math: [
    { title: "Khan Academy Math Practice", url: "https://www.khanacademy.org/math/early-math" },
    { title: "Math Playground", url: "https://www.mathplayground.com" },
    { title: "IXL Math Practice", url: "https://www.ixl.com/math" },
    { title: "Prodigy Math Game", url: "https://www.prodigygame.com" }
  ],
  Reading: [
    { title: "Khan Academy Reading Practice", url: "https://www.khanacademy.org/ela" },
    { title: "Starfall Reading", url: "https://www.starfall.com" },
    { title: "IXL Language Arts", url: "https://www.ixl.com/ela" },
    { title: "ReadWorks", url: "https://www.readworks.org" }
  ]
};
