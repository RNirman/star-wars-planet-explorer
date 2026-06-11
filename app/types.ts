export interface Planet {
  name: string;
  diameter: string;
  terrain: string;
  population: string;
  climate?: string;
  gravity?: string;
  url?: string;
}

export interface PlanetsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Planet[];
}
