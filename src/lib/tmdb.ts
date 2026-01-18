// src/lib/tmdb.ts
import axios from "axios";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
export const IMAGE_BASE = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || "https://image.tmdb.org/t/p";

export const tmdb = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    params: {
        api_key: API_KEY,
        language: "en-US",
    },
    timeout: 10000,
});

export type MovieSummary = {
    id: number;
    title: string;
    poster_path: string | null;
    overview: string;
    vote_average: number;
    release_date?: string;
};

export type MovieListResponse = {
    page: number;
    results: MovieSummary[];
    total_pages: number;
    total_results: number;
};
