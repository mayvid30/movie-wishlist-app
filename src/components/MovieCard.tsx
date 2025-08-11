"use client";
import Image from "next/image";

interface Movie {
  id: number;
  title: string;
  poster_path?: string;
}

interface MovieCardProps {
  movie: Movie;
  onAdd?: (movie: Movie) => void;
  onRemove?: (id: number) => void;
  isWatchlist: boolean;
}

export default function MovieCard({
  movie,
  onAdd,
  onRemove,
  isWatchlist,
}: MovieCardProps) {
  return (
    <div className="bg-white rounded shadow p-3 w-60">
      {movie.poster_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={200}
          height={300}
          className="rounded"
        />
      )}
      <h2 className="mt-2 font-bold">{movie.title}</h2>
      {isWatchlist ? (
        <button
          onClick={() => onRemove && onRemove(movie.id)}
          className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
        >
          Remove
        </button>
      ) : (
        <button
          onClick={() => onAdd && onAdd(movie)}
          className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add to Watchlist
        </button>
      )}
    </div>
  );
}
