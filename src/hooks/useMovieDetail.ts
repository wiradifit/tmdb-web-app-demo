import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/lib/tmdb";

export function useMovieDetail(movieId: number) {
    return useQuery({
        queryKey: ["movie", movieId],
        queryFn: async () => {
            const res = await tmdb.get(`/movie/${movieId}`, {
                params: {
                    append_to_response: "credits,videos,images",
                },
            });
            return res.data;
        },
        staleTime: 1000 * 60 * 5,
        enabled: !!movieId, // prevents running with invalid id
    });
}
