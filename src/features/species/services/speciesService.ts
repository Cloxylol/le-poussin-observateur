import { db } from '../../../db/database';
import type { BirdSpecies } from '../types';
import { matchesSearch } from '../../../lib/search';

export const speciesService = {
  async getSpecies(): Promise<BirdSpecies[]> {
    return db.species.toArray();
  },

  async getSpeciesById(id: string): Promise<BirdSpecies | undefined> {
    return db.species.get(id);
  },

  async searchSpecies(query: string): Promise<BirdSpecies[]> {
    if (!query.trim()) return this.getSpecies();
    return db.species
      .filter((s) => matchesSearch(s.commonName, query) || matchesSearch(s.scientificName, query))
      .toArray();
  }
};

export default speciesService;
