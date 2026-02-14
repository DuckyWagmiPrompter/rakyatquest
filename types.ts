export interface SolutionStep {
  title: string;
  description: string;
  isCompleted?: boolean;
}

export interface Agency {
  name: string;
  type: string;
  distance?: string;
  rating?: string;
  description?: string;
}

export interface QuestSolution {
  title: string;
  summary: string;
  xpReward: number;
  estimatedSavings: string;
  steps: SolutionStep[];
  agencies: Agency[];
  impactScore: number;
}

export interface UserStats {
  level: number;
  xp: number;
  nextLevelXp: number;
  questsSolved: number;
  communitySavings: string;
}

export enum LocationState {
  JOHOR = 'Johor',
  KEDAH = 'Kedah',
  KELANTAN = 'Kelantan',
  MELAKA = 'Melaka',
  NEGERI_SEMBILAN = 'Negeri Sembilan',
  PAHANG = 'Pahang',
  PENANG = 'Penang',
  PERAK = 'Perak',
  PERLIS = 'Perlis',
  SABAH = 'Sabah',
  SARAWAK = 'Sarawak',
  SELANGOR = 'Selangor',
  TERENGGANU = 'Terengganu',
  KUALA_LUMPUR = 'Kuala Lumpur',
  LABUAN = 'Labuan',
  PUTRAJAYA = 'Putrajaya',
}
