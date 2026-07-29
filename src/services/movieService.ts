// src/services/movieService.ts
import axios from "axios";
import type { Movie } from "../types/movie";

interface TmdbResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const apiClient = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response = await apiClient.get<TmdbResponse>("/search/movie", {
    params: {
      query: query,
      include_adult: false,
      language: "en-US",
      page: 1,
    },
  });
  return response.data.results;
};
