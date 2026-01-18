import { useQuery } from "@tanstack/react-query";
import { tmdb, MovieListResponse } from "@/lib/tmdb";

export type MoviesCategory = "now_playing" | "popular" | "top_rated";

async function fetchMovies(category: MoviesCategory) {
    const res = await tmdb.get<MovieListResponse>(`/movie/${category}`, {
        params: { page: 1 },
    });

    // return only first 15 items
    return res.data.results.slice(0, 15);
}

export function useMovies(category: MoviesCategory) {
    return useQuery({
        queryKey: ["movies", category],
        queryFn: () => fetchMovies(category),
        staleTime: 1000 * 60 * 2,
        gcTime: 1000 * 60 * 10, // cacheTime → gcTime in v5
    });
}
