import { Planet, PlanetsResponse } from '../types';

// const SWAPI_BASE_URL = 'https://swapi.info/api/planets';
const SWAPI_BASE_URL = 'https://swapi.py4e.com/api/planets';

export async function getPlanets(page = 1, search = ''): Promise<PlanetsResponse> {
  const params = new URLSearchParams({ page: String(page) });

  if (search.trim()) {
    params.set('search', search.trim());
  }

  const response = await fetch(`${SWAPI_BASE_URL}/?${params.toString()}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error('Failed to load planets');
  }

  return response.json();
}

export async function getPlanetById(id: string): Promise<Planet> {
  const response = await fetch(`${SWAPI_BASE_URL}/${id}/`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error('Failed to load planet details');
  }

  return response.json();
}

export function extractPlanetId(url?: string) {
  if (!url) return null;

  const match = url.match(/\/planets\/(\d+)\/?$/);
  return match ? match[1] : null;
}
