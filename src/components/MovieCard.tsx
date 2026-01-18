// src/components/MovieCard.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { IMAGE_BASE } from "@/lib/tmdb";
import { MovieSummary } from "@/lib/tmdb";
import RatingPill from "./RatingPill";

export default function MovieCard({ movie }: { movie: MovieSummary }) {
    const poster = movie.poster_path ? `${IMAGE_BASE}/w200${movie.poster_path}` : null;

    return (
        <Link href={`/movies/${movie.id}`} className="block">
            <div className="flex gap-4 p-4 border-b hover:bg-gray-50">
                <div className="flex-shrink-0 w-24 h-36 bg-gray-200 relative rounded">
                    {poster ? (
                        <Image src={poster} alt={movie.title} fill style={{ objectFit: "cover", borderRadius: 6 }} />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">No image</div>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg text-black font-semibold truncate">{movie.title}</h3>
                        <RatingPill rating={movie.vote_average} />
                    </div>
                    <p className="text-sm text-gray-500 mt-2 line-clamp-3">{movie.overview || "No description available."}</p>
                </div>
            </div>
        </Link>
    );
}
