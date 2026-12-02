'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, ShieldCheck, User, Globe, ArrowRight, Volume2 } from 'lucide-react';

// ============================================================
// 1. COUNTRY SPECIFIC WORD PUZZLES
// ============================================================

const AUSTRALIA_PUZZLE_WORDS = [
  {
    id: 1,
    word: 'BONDI',
    meaning: 'Iconic world-famous Sydney beach',
    grid: [
      ['B', 'O', 'N', 'D', 'I', 'S', 'U', 'R', 'F', 'W', 'A', 'V'],
      ['S', 'Y', 'D', 'N', 'E', 'Y', 'C', 'O', 'A', 'S', 'T', 'L'],
      ['P', 'A', 'C', 'I', 'F', 'I', 'C', 'B', 'L', 'U', 'E', 'S'],
      ['O', 'C', 'E', 'A', 'N', 'S', 'A', 'N', 'D', 'S', 'U', 'N'],
      ['C', 'O', 'O', 'G', 'E', 'E', 'T', 'R', 'A', 'I', 'L', 'S'],
      ['W', 'A', 'V', 'E', 'S', 'H', 'A', 'R', 'K', 'B', 'A', 'Y']
    ],
    solutionCoords: [
      { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }
    ]
  },
  {
    id: 2,
    word: 'SYDNEY',
    meaning: 'Harbour city & gateway to Australia',
    grid: [
      ['H', 'A', 'R', 'B', 'O', 'U', 'R', 'B', 'R', 'I', 'D', 'G'],
      ['S', 'Y', 'D', 'N', 'E', 'Y', 'O', 'P', 'E', 'R', 'A', 'H'],
      ['M', 'A', 'N', 'L', 'Y', 'F', 'E', 'R', 'R', 'Y', 'B', 'A'],
      ['D', 'A', 'R', 'L', 'I', 'N', 'G', 'P', 'O', 'R', 'T', 'S'],
      ['C', 'I circular', 'T', 'Y', 'P', 'A', 'R', 'K', 'S', 'K', 'Y', 'L'],
      ['B', 'O', 'T', 'A', 'N', 'I', 'C', 'G', 'A', 'R', 'D', 'E']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }
    ]
  },
  {
    id: 3,
    word: 'OUTBACK',
    meaning: 'The vast red wilderness of Australia',
    grid: [
      ['R', 'E', 'D', 'C', 'E', 'N', 'T', 'R', 'E', 'D', 'E', 'S'],
      ['O', 'U', 'T', 'B', 'A', 'C', 'K', 'U', 'L', 'U', 'R', 'U'],
      ['D', 'E', 'S', 'E', 'R', 'T', 'S', 'K', 'Y', 'S', 'U', 'N'],
      ['B', 'U', 'S', 'H', 'L', 'A', 'N', 'D', 'E', 'M', 'U', 'S'],
      ['K', 'A', 'T', 'A', 'T', 'J', 'U', 'T', 'A', 'R', 'O', 'C'],
      ['C', 'A', 'N', 'Y', 'O', 'N', 'R', 'I', 'D', 'G', 'E', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }
    ]
  },
  {
    id: 4,
    word: 'KOALA',
    meaning: 'Beloved native Australian tree-dwelling marsupial',
    grid: [
      ['E', 'U', 'C', 'A', 'L', 'Y', 'P', 'T', 'U', 'S', 'T', 'R'],
      ['K', 'O', 'A', 'L', 'A', 'B', 'R', 'A', 'N', 'C', 'H', 'E'],
      ['F', 'O', 'R', 'E', 'S', 'T', 'W', 'I', 'L', 'D', 'L', 'I'],
      ['S', 'L', 'E', 'E', 'P', 'Y', 'C', 'U', 'D', 'D', 'L', 'Y'],
      ['C', 'A', 'N', 'O', 'P', 'Y', 'T', 'R', 'E', 'E', 'T', 'O'],
      ['N', 'A', 'T', 'I', 'V', 'E', 'F', 'A', 'U', 'N', 'A', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }
    ]
  },
  {
    id: 5,
    word: 'BARRIER',
    meaning: 'Great Barrier Reef, largest coral reef system',
    grid: [
      ['C', 'O', 'R', 'A', 'L', 'S', 'E', 'A', 'T', 'U', 'R', 'T'],
      ['B', 'A', 'R', 'R', 'I', 'E', 'R', 'R', 'E', 'E', 'F', 'S'],
      ['M', 'A', 'R', 'I', 'N', 'E', 'L', 'I', 'F', 'E', 'D', 'I'],
      ['S', 'N', 'O', 'R', 'K', 'E', 'L', 'C', 'A', 'I', 'R', 'N'],
      ['T', 'R', 'O', 'P', 'I', 'C', 'A', 'L', 'O', 'C', 'E', 'A'],
      ['A', 'Q', 'U', 'A', 'W', 'O', 'N', 'D', 'E', 'R', 'L', 'A']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }
    ]
  }
];

const CANADA_PUZZLE_WORDS = [
  {
    id: 1,
    word: 'BANFF',
    meaning: 'Canada\'s first and most majestic National Park',
    grid: [
      ['B', 'A', 'N', 'F', 'F', 'P', 'A', 'R', 'K', 'L', 'A', 'K'],
      ['R', 'O', 'C', 'K', 'I', 'E', 'S', 'P', 'E', 'A', 'K', 'S'],
      ['L', 'O', 'U', 'I', 'S', 'E', 'W', 'A', 'T', 'E', 'R', 'S'],
      ['M', 'O', 'R', 'A', 'I', 'N', 'E', 'G', 'L', 'A', 'C', 'I'],
      ['A', 'L', 'B', 'E', 'R', 'T', 'A', 'T', 'R', 'A', 'I', 'L'],
      ['M', 'O', 'U', 'N', 'T', 'A', 'I', 'N', 'V', 'I', 'E', 'W']
    ],
    solutionCoords: [
      { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }
    ]
  },
  {
    id: 2,
    word: 'MAPLE',
    meaning: 'National symbol & sweet heritage of Canada',
    grid: [
      ['N', 'O', 'R', 'T', 'H', 'E', 'R', 'N', 'F', 'O', 'R', 'E'],
      ['M', 'A', 'P', 'L', 'E', 'S', 'Y', 'R', 'U', 'P', 'C', 'A'],
      ['F', 'L', 'A', 'G', 'L', 'E', 'A', 'F', 'S', 'U', 'G', 'A'],
      ['A', 'U', 'T', 'U', 'M', 'N', 'C', 'O', 'L', 'O', 'R', 'S'],
      ['C', 'A', 'N', 'A', 'D', 'I', 'A', 'N', 'T', 'R', 'E', 'E'],
      ['S', 'W', 'E', 'E', 'T', 'B', 'A', 'R', 'K', 'W', 'O', 'D']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }
    ]
  },
  {
    id: 3,
    word: 'TORONTO',
    meaning: 'Canada\'s bustling multicultural metropolis',
    grid: [
      ['C', 'N', 'T', 'O', 'W', 'E', 'R', 'S', 'K', 'Y', 'C', 'I'],
      ['T', 'O', 'R', 'O', 'N', 'T', 'O', 'L', 'A', 'K', 'E', 'O'],
      ['O', 'N', 'T', 'A', 'R', 'I', 'O', 'S', 'Q', 'U', 'A', 'R'],
      ['D', 'O', 'W', 'N', 'T', 'O', 'W', 'N', 'H', 'A', 'R', 'B'],
      ['M', 'E', 'T', 'R', 'O', 'P', 'O', 'L', 'I', 'S', 'C', 'A'],
      ['Y', 'O', 'N', 'G', 'E', 'S', 'T', 'R', 'E', 'E', 'T', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }
    ]
  },
  {
    id: 4,
    word: 'OTTAWA',
    meaning: 'Historic capital city of Canada on the Rideau Canal',
    grid: [
      ['P', 'A', 'R', 'L', 'I', 'A', 'M', 'E', 'N', 'T', 'H', 'I'],
      ['O', 'T', 'T', 'A', 'W', 'A', 'C', 'A', 'P', 'I', 'T', 'A'],
      ['R', 'I', 'D', 'E', 'A', 'U', 'C', 'A', 'N', 'A', 'L', 'S'],
      ['F', 'E', 'D', 'E', 'R', 'A', 'L', 'C', 'E', 'N', 'T', 'E'],
      ['N', 'A', 'T', 'I', 'O', 'N', 'A', 'L', 'M', 'U', 'S', 'E'],
      ['B', 'Y', 'W', 'A', 'R', 'D', 'M', 'A', 'R', 'K', 'E', 'T']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }
    ]
  }
];

const NEW_ZEALAND_PUZZLE_WORDS = [
  {
    id: 1,
    word: 'AOTEAROA',
    meaning: 'Land of the Long White Cloud (Māori name for NZ)',
    grid: [
      ['A', 'O', 'T', 'E', 'A', 'R', 'O', 'A', 'C', 'L', 'O', 'U'],
      ['N', 'E', 'W', 'Z', 'E', 'A', 'L', 'A', 'N', 'D', 'S', 'K'],
      ['M', 'A', 'O', 'R', 'I', 'H', 'E', 'R', 'I', 'T', 'A', 'G'],
      ['I', 'S', 'L', 'A', 'N', 'D', 'B', 'R', 'E', 'E', 'Z', 'E'],
      ['P', 'A', 'C', 'I', 'F', 'I', 'C', 'W', 'A', 'V', 'E', 'S'],
      ['K', 'I', 'W', 'I', 'L', 'A', 'N', 'D', 'S', 'U', 'N', 'S']
    ],
    solutionCoords: [
      { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 }
    ]
  },
  {
    id: 2,
    word: 'MILFORD',
    meaning: 'Eighth Wonder of the World in Fiordland',
    grid: [
      ['F', 'J', 'O', 'R', 'D', 'L', 'A', 'N', 'D', 'P', 'E', 'A'],
      ['M', 'I', 'L', 'F', 'O', 'R', 'D', 'S', 'O', 'U', 'N', 'D'],
      ['W', 'A', 'T', 'E', 'R', 'F', 'A', 'L', 'L', 'S', 'M', 'I'],
      ['M', 'I', 'T', 'R', 'E', 'P', 'E', 'A', 'K', 'H', 'I', 'K'],
      ['R', 'A', 'I', 'N', 'F', 'O', 'R', 'E', 'S', 'T', 'M', 'I'],
      ['C', 'R', 'U', 'I', 'S', 'E', 'F', 'E', 'R', 'R', 'Y', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }
    ]
  },
  {
    id: 3,
    word: 'KIWI',
    meaning: 'Flightless national icon & nickname of New Zealanders',
    grid: [
      ['N', 'O', 'C', 'T', 'U', 'R', 'N', 'A', 'L', 'B', 'I', 'R'],
      ['K', 'I', 'W', 'I', 'N', 'A', 'T', 'I', 'V', 'E', 'E', 'M'],
      ['S', 'I silver', 'L', 'V', 'E', 'R', 'F', 'E', 'R', 'N', 'B', 'U'],
      ['W', 'I', 'L', 'D', 'L', 'I', 'F', 'E', 'S', 'A', 'N', 'C'],
      ['F', 'O', 'R', 'E', 'S', 'T', 'B', 'U', 'S', 'H', 'K', 'I'],
      ['A', 'V', 'E', 'N', 'U', 'E', 'T', 'R', 'E', 'E', 'S', 'O']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }
    ]
  },
  {
    id: 4,
    word: 'AUCKLAND',
    meaning: 'The City of Sails, largest urban hub of New Zealand',
    grid: [
      ['H', 'A', 'U', 'R', 'A', 'K', 'I', 'G', 'U', 'L', 'F', 'B'],
      ['A', 'U', 'C', 'K', 'L', 'A', 'N', 'D', 'H', 'A', 'R', 'B'],
      ['S', 'A', 'I', 'L', 'I', 'N', 'G', 'B', 'O', 'A', 'T', 'S'],
      ['V', 'O', 'L', 'C', 'A', 'N', 'O', 'P', 'A', 'R', 'K', 'S'],
      ['S', 'K', 'Y', 'T', 'O', 'W', 'E', 'R', 'V', 'I', 'E', 'W'],
      ['W', 'A', 'I', 'H', 'E', 'K', 'E', 'W', 'I', 'N', 'E', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }, { r: 1, c: 7 }
    ]
  }
];

const UK_PUZZLE_WORDS = [
  {
    id: 1,
    word: 'LONDON',
    meaning: 'Historic capital of England and the United Kingdom',
    grid: [
      ['L', 'O', 'N', 'D', 'O', 'N', 'E', 'Y', 'E', 'C', 'I', 'T'],
      ['B', 'R', 'I', 'T', 'I', 'S', 'H', 'K', 'I', 'N', 'G', 'D'],
      ['T', 'H', 'A', 'M', 'E', 'S', 'R', 'I', 'V', 'E', 'R', 'O'],
      ['W', 'E', 'S', 'T', 'M', 'I', 'N', 'S', 'T', 'E', 'R', 'M'],
      ['S', 'O', 'H', 'O', 'P', 'I', 'C', 'C', 'A', 'D', 'I', 'L'],
      ['C', 'A', 'P', 'I', 'T', 'A', 'L', 'T', 'O', 'W', 'E', 'R']
    ],
    solutionCoords: [
      { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }
    ]
  },
  {
    id: 2,
    word: 'BIGBEN',
    meaning: 'Famous Great Bell of the clock at Westminster Palace',
    grid: [
      ['P', 'A', 'R', 'L', 'I', 'A', 'M', 'E', 'N', 'T', 'T', 'I'],
      ['B', 'I', 'G', 'B', 'E', 'N', 'C', 'L', 'O', 'C', 'K', 'S'],
      ['E', 'L', 'I', 'Z', 'A', 'B', 'E', 'T', 'H', 'T', 'O', 'W'],
      ['H', 'O', 'U', 'S', 'E', 'S', 'L', 'O', 'R', 'D', 'S', 'C'],
      ['C', 'H', 'I', 'M', 'E', 'B', 'E', 'L', 'L', 'T', 'I', 'M'],
      ['W', 'E', 'S', 'T', 'M', 'I', 'N', 'S', 'T', 'E', 'R', 'P']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }
    ]
  },
  {
    id: 3,
    word: 'THAMES',
    meaning: 'The historic river flowing through the heart of London',
    grid: [
      ['T', 'O', 'W', 'E', 'R', 'B', 'R', 'I', 'D', 'G', 'E', 'W'],
      ['T', 'H', 'A', 'M', 'E', 'S', 'W', 'A', 'T', 'E', 'R', 'S'],
      ['E', 'M', 'B', 'A', 'N', 'K', 'M', 'E', 'N', 'T', 'P', 'I'],
      ['S', 'O', 'U', 'T', 'H', 'B', 'A', 'N', 'K', 'W', 'A', 'L'],
      ['G', 'R', 'E', 'E', 'N', 'W', 'I', 'C', 'H', 'P', 'I', 'E'],
      ['R', 'I', 'V', 'E', 'R', 'B', 'O', 'A', 'T', 'C', 'R', 'U']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }
    ]
  },
  {
    id: 4,
    word: 'WINDSOR',
    meaning: 'Royal residence and the oldest occupied castle in Europe',
    grid: [
      ['R', 'O', 'Y', 'A', 'L', 'F', 'A', 'M', 'I', 'L', 'Y', 'C'],
      ['W', 'I', 'N', 'D', 'S', 'O', 'R', 'C', 'A', 'S', 'T', 'L'],
      ['B', 'E', 'R', 'K', 'S', 'H', 'I', 'R', 'E', 'K', 'I', 'N'],
      ['M', 'O', 'N', 'A', 'R', 'C', 'H', 'G', 'U', 'A', 'R', 'D'],
      ['H', 'I', 'S', 'T', 'O', 'R', 'I', 'C', 'F', 'O', 'R', 'T'],
      ['E', 'T', 'O', 'N', 'C', 'O', 'L', 'L', 'E', 'G', 'E', 'S']
    ],
    solutionCoords: [
      { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }
    ]
  }
];

// Country Background Images Map
const COUNTRY_BACKGROUNDS = {
  AU: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1920&q=80',
  CA: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1920&q=80',
  NZ: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80',
  UK: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80',
  GB: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80',
  TH: '/images/destinations/thailand-temple-puzzle-bg.jpg',
  MY: '/images/destinations/malaysia-puzzle-bg.jpg',
};

// Map code to words
function getPuzzleWordsByCountry(code) {
  const norm = (code || 'AU').toUpperCase();
  if (norm === 'CA') return CANADA_PUZZLE_WORDS;
  if (norm === 'NZ') return NEW_ZEALAND_PUZZLE_WORDS;
  if (norm === 'UK' || norm === 'GB') return UK_PUZZLE_WORDS;
  if (norm === 'TH') {
    return AUSTRALIA_PUZZLE_WORDS; // Fallback or Thai
  }
  return AUSTRALIA_PUZZLE_WORDS;
}

export function CountryWordSearchGame({
  onExit,
  onAllCompleted,
  countryCode = 'AU',
  countryName = 'Australia',
}) {
  const normCode = (countryCode || 'AU').toUpperCase();
  const puzzleWords = getPuzzleWordsByCountry(normCode);
  const totalWords = puzzleWords.length;

  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [selectedCoords, setSelectedCoords] = useState([]);
  const [isWordFound, setIsWordFound] = useState(false);
  const [showPreNotice, setShowPreNotice] = useState(true);

  const currentPuzzle = puzzleWords[currentWordIdx] || puzzleWords[0];
  const progressPercent = ((currentWordIdx + (isWordFound ? 1 : 0)) / totalWords) * 100;

  const bgImage = COUNTRY_BACKGROUNDS[normCode] || COUNTRY_BACKGROUNDS.AU;

  // Reset coordinates on word change
  useEffect(() => {
    setSelectedCoords([]);
    setIsWordFound(false);
  }, [currentWordIdx]);

  // Handle cell click
  const handleCellClick = (r, c) => {
    if (isWordFound) return;

    const alreadySelected = selectedCoords.some((coord) => coord.r === r && coord.c === c);

    let nextCoords;
    if (alreadySelected) {
      nextCoords = selectedCoords.filter((coord) => !(coord.r === r && coord.c === c));
    } else {
      nextCoords = [...selectedCoords, { r, c }];
    }

    setSelectedCoords(nextCoords);

    // Check if user found the target word
    if (nextCoords.length === currentPuzzle.solutionCoords.length) {
      const match = currentPuzzle.solutionCoords.every((sol) =>
        nextCoords.some((user) => user.r === sol.r && user.c === sol.c)
      );

      if (match) {
        setIsWordFound(true);

        setTimeout(() => {
          if (currentWordIdx + 1 < totalWords) {
            setCurrentWordIdx((prev) => prev + 1);
          } else {
            // All completed!
            if (onAllCompleted) onAllCompleted();
          }
        }, 1100);
      }
    }
  };

  const isCellSelected = (r, c) => selectedCoords.some((coord) => coord.r === r && coord.c === c);
  const isCellSolution = (r, c) => isWordFound && currentPuzzle.solutionCoords.some((coord) => coord.r === r && coord.c === c);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex flex-col justify-between p-4 sm:p-8 select-none bg-black text-white">
      {/* Background Image with Cinematic Tint */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />
      </div>

      {/* Top Header */}
      <header className="relative z-10 w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-md">
            amaravisa<span className="text-[#38BDF8]">.</span>
          </span>
          <div className="hidden sm:flex flex-col text-[8px] font-bold text-white/80 leading-none uppercase tracking-wider pl-1 border-l border-white/30">
            <span>VISAS</span>
            <span>ON TIME</span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onAllCompleted}
            className="text-xs font-semibold text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/20 transition cursor-pointer"
          >
            Skip to Status →
          </button>
          <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs ring-2 ring-white/20 shadow-md">
            <User className="w-4 h-4" />
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="relative z-10 flex flex-col items-center justify-center my-auto w-full max-w-xl mx-auto py-2">
        <AnimatePresence mode="wait">
          {showPreNotice ? (
            /* Pre-puzzle submitted notice */
            <motion.div
              key="prenotice"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 text-center text-white shadow-2xl flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/80 border border-white/30 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                <Sparkles className="w-7 h-7 text-white" />
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {countryName} Visa Dossier Submitted!
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-sm leading-relaxed">
                While we process your application with the government portal, test your knowledge with the {countryName} Word Search challenge!
              </p>

              <button
                type="button"
                onClick={() => setShowPreNotice(false)}
                className="mt-6 px-8 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition cursor-pointer flex items-center gap-2"
              >
                <span>Start Puzzle Game</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            /* Active Word Search Grid */
            <motion.div
              key="game"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full flex flex-col items-center text-center space-y-4"
            >
              {/* Clue Badge */}
              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-sky-400">
                  FIND THE WORD ({currentWordIdx + 1}/{totalWords})
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-md">
                  {currentPuzzle.word}
                </h3>
                <p className="text-xs text-slate-300 italic">
                  &ldquo;{currentPuzzle.meaning}&rdquo;
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-64 sm:w-80 h-1.5 rounded-full bg-white/20 overflow-hidden my-1">
                <motion.div
                  className="h-full bg-sky-400 rounded-full"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Letter Grid */}
              <div className="bg-black/50 backdrop-blur-md p-3 sm:p-4 rounded-3xl border border-white/15 shadow-2xl inline-block">
                <div className="grid grid-cols-12 gap-1 sm:gap-1.5">
                  {currentPuzzle.grid.map((row, r) =>
                    row.map((letter, c) => {
                      const selected = isCellSelected(r, c);
                      const solution = isCellSolution(r, c);

                      return (
                        <button
                          key={`${r}-${c}`}
                          type="button"
                          onClick={() => handleCellClick(r, c)}
                          className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg font-mono font-bold text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer ${
                            solution
                              ? 'bg-emerald-500 text-white scale-110 shadow-md shadow-emerald-500/50'
                              : selected
                              ? 'bg-[#3B82F6] text-white scale-105 shadow-md shadow-blue-500/40'
                              : 'bg-white/10 hover:bg-white/20 text-white/90'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Success celebration pill */}
              {isWordFound && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-lg"
                >
                  <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                  <span>Correct! Loading next word...</span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full flex items-center justify-between text-[11px] text-white/60">
        <span>amaravisa Explorer Quiz</span>
        <span>{countryName} Travel Guide</span>
      </footer>
    </div>
  );
}

export default CountryWordSearchGame;

