
export type NumberStatus = 'available' | 'reserved' | 'sold';

export interface RaffleNumber {
  id: string;
  number: string;
  status: NumberStatus;
  participantName?: string;
  participantPhone?: string;
}

export interface Prize {
  position: number;
  description: string;
  winner?: {
    number: string;
    name: string;
  };
}

export interface RaffleConfig {
  title: string;
  description: string;
  price: number;
  totalNumbers: number;
  drawDate: string;
  pixKey: string;
  pixName: string;
}

export interface RaffleResult {
  drawDate: string;
  winners: Prize[];
}

export interface AppState {
  numbers: RaffleNumber[];
  prizes: Prize[];
  config: RaffleConfig;
  results: RaffleResult | null;
}
