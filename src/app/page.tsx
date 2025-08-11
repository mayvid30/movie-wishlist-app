"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import MovieCard from "@/components/MovieCard";
import Navbar from "@/components/Navbar";

interface Movie {
  id: number;
  title: string;
  poster_path?: string;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Fetch popular movies on mount
  useEffect(() => {
    const fetchPopularMovies = async () => {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
      );
      setPopular(res.data.results);
    };
    fetchPopularMovies();
  }, []);

  // Search movies
  const searchMovies = async () => {
    if (!query) return;
    const res = await axios.get(
      `https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${query}`
    );
    setMovies(res.data.results);
  };

  // Add to watchlist with toast
  const addToWatchlist = (movie: Movie) => {
    let list: Movie[] = JSON.parse(localStorage.getItem("watchlist") || "[]");
    if (!list.find((m) => m.id === movie.id)) {
      list.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(list));
      setToast(`✅ "${movie.title}" has been added to your watchlist`);
      setTimeout(() => setToast(null), 2000);
    } else {
      setToast(`⚠️ "${movie.title}" is already in your watchlist`);
      setTimeout(() => setToast(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="text"
            placeholder="Search for a movie..."
            className="w-full sm:w-96 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchMovies()}
          />
          <button
            onClick={searchMovies}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 shadow-md"
          >
            Search
          </button>
        </div>

        {/* Search Results */}
        {movies.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">Search Results</h2>
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
            >
              <AnimatePresence>
                {movies.map((movie) => (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MovieCard
                      movie={movie}
                      onAdd={addToWatchlist}
                      isWatchlist={false}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* Popular Movies */}
        {movies.length === 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">Popular Movies</h2>
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
            >
              <AnimatePresence>
                {popular.map((movie) => (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MovieCard
                      movie={movie}
                      onAdd={addToWatchlist}
                      isWatchlist={false}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm sm:text-base"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
