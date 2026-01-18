// app/movies/page.tsx
"use client";
import React, { useState } from "react";
import TopTabBar from "@/components/TopTabBar";
import { useMovies, MoviesCategory } from "@/hooks/useMovies";
import MovieCard from "@/components/MovieCard";

const tabs: { key: MoviesCategory; label: string }[] = [
    { key: "now_playing", label: "Now Playing" },
    { key: "popular", label: "Popular" },
    { key: "top_rated", label: "Top Rated" },
];

export default function MoviesPage() {
    const [selected, setSelected] = useState<MoviesCategory>("now_playing");
    const { data, isLoading, error } = useMovies(selected);

    return (
        <div className="min-h-screen bg-white">
            <TopTabBar tabs={tabs} selected={selected} onSelect={(k) => setSelected(k as MoviesCategory)} />

            <main className="max-w-3xl mx-auto">
                <div className="px-4">
                    <h1 className="text-2xl text-black font-bold py-4 capitalize">{tabs.find(t => t.key === selected)?.label}</h1>

                    {isLoading && <p>Loading...</p>}
                    {error && <p className="text-red-600">Failed to load movies.</p>}
                    {data?.length === 0 && <p>No movies found.</p>}

                    <div className="divide-y">
                        {data?.map((m) => (
                            <MovieCard key={m.id} movie={m} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
