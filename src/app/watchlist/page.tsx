"use client";
import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import Navbar from "@/components/Navbar";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  [key: string]: any; 
}

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    const list: Movie[] = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setWatchlist(list);
  }, []);

  const removeFromWatchlist = (id: number) => {
    const updated = watchlist.filter((movie) => movie.id !== id);
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">My Watchlist</h1>
        <div className="flex flex-wrap gap-4">
          {watchlist.length > 0 ? (
            watchlist.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onRemove={removeFromWatchlist}
                isWatchlist={true}
              />
            ))
          ) : (
            <p>No movies in watchlist.</p>
          )}
        </div>
      </div>
    </div>
  );
}
