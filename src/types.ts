export interface Guest {
  id: string;
  name: string;
  status: 'Attending' | 'Pending' | 'Declined';
  plusOne: boolean;
  plusOneName?: string;
}

export interface Drink {
  night: number;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string;
  isCustomizing?: boolean;
}

export interface SoireeConfig {
  hostName: string;
  soireeName: string;
  openingNightDate: string; // ISO format or string representation
  goldenHourTime: string; // e.g. "19:42"
}
