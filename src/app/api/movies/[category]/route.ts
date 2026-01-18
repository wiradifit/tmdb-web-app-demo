import { NextResponse } from "next/server";

const TMDB_TOKEN = process.env.TMDB_READ_TOKEN;

export async function GET(
    _: Request,
    { params }: { params: Promise<{ category: string }> }
) {
    const { category } = await params;
    const res = await fetch(
        `https://api.themoviedb.org/3/movie/${category}`,
        {
            headers: {
                Authorization: `Bearer ${TMDB_TOKEN}`,
                "Content-Type": "application/json",
            },
            next: { revalidate: 60 }, // cache for 1 minute
        }
    );

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
}
