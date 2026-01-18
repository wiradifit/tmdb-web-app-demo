// app/movies/[id]/page.tsx
"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMovieDetail } from "@/hooks/useMovieDetail";
import { useParams } from "next/navigation";
import Image from "next/image";
import { IMAGE_BASE } from "@/lib/tmdb";

export default function MovieDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = Number(params.id);

    const { data, isLoading, error } = useMovieDetail(id);

    useEffect(() => {
        if (!id || Number.isNaN(id)) {
            // invalid id — navigate back
            router.back();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    if (isLoading) return <p className="p-4">Loading...</p>;
    if (error || !data) return <p className="p-4 text-red-600">Failed to load movie details.</p>;

    const poster = data.poster_path ? `${IMAGE_BASE}/w500${data.poster_path}` : null;

    return (
        <div className="min-h-screen bg-white">
            <header className="sticky top-0 bg-white z-30 border-b px-4 py-3 flex items-center gap-3">
                <button onClick={() => router.back()} className="px-2 py-1 text-black border rounded">Back</button>
                <h1 className="text-lg text-black font-semibold truncate">{data.title}</h1>
            </header>

            <main className="max-w-3xl mx-auto p-4">
                <div className="flex flex-col gap-6">
                    <div className="w-full rounded overflow-hidden shadow">
                        {poster ? (
                            <div className="relative h-[420px]">
                                <Image src={poster} alt={data.title} fill style={{ objectFit: "cover" }} />
                            </div>
                        ) : (
                            <div className="h-64 flex items-center justify-center bg-gray-100">No image</div>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-2xl text-black font-bold">{data.title}</h2>
                                <p className="text-sm text-gray-500">{data.release_date} • {data.runtime} min</p>
                            </div>
                            <div className="text-right">
                                <div className="text-xl text-black font-semibold">{data.vote_average?.toFixed(1)}</div>
                                <div className="text-sm text-gray-500">Rating</div>
                            </div>
                        </div>

                        <section className="mt-4">
                            <h3 className="text-black font-semibold">Overview</h3>
                            <p className="text-gray-700 mt-2">{data.overview || "No overview available."}</p>
                        </section>

                        <section className="mt-4">
                            <h3 className="text-black font-semibold">Genres</h3>
                            <div className="flex gap-2 mt-2 flex-wrap">
                                {data.genres?.map((g: any) => (
                                    <span key={g.id} className="px-2 py-1 text-black bg-gray-100 rounded text-sm">{g.name}</span>
                                ))}
                            </div>
                        </section>

                        {data.credits?.cast?.length > 0 && (
                            <section className="mt-4">
                                <h3 className="text-black font-semibold">Top Cast</h3>
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                    {data.credits.cast.slice(0, 6).map((c: any) => (
                                        <div key={c.cast_id || c.credit_id} className="text-sm">
                                            <div className="font-medium text-black">{c.name}</div>
                                            <div className="text-gray-500">{c.character}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.videos?.results?.length > 0 && (
                            <section className="mt-4">
                                <h3 className="text-black font-semibold">Videos</h3>
                                <div className="mt-2 space-y-2">
                                    {data.videos.results.slice(0, 3).map((v: any) => (
                                        <div key={v.id}>
                                            <a
                                                href={`https://www.youtube.com/watch?v=${v.key}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-sky-600 underline"
                                            >
                                                {v.name} ({v.type})
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
