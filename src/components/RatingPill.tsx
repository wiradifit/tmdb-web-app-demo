// src/components/RatingPill.tsx
export default function RatingPill({ rating }: { rating: number }) {
    return (
        <div className="text-xs px-2 py-1 rounded bg-yellow-400 text-black font-medium">
            {rating ? rating.toFixed(1) : "—"}
        </div>
    );
}
