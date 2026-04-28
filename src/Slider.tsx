import React, { useEffect, useState } from "react";
import { getTrendingMovies } from "./api";
import MovieCard from "./component/movie-cards/moviecard";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path: string;
  backdrop_path?: string;
  vote_average: number;
}

const Slider = () => {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const response = await getTrendingMovies();
      setTrendingMovies(response.data.results || []);
    };

    fetchMovies();
  }, []);
  console.log(trendingMovies);

  return (
    <>
      <h2 className="text-3xl font-bold underline">Trending movies</h2>
      <div
        style={{
          display: "flex",
          gap: "10px",
          overflowX: "auto",
        }}
      >
        {trendingMovies.map((trendingMovie, i) => (
          <MovieCard key={i} trendingMovie={trendingMovie} />
        ))}
      </div>
    </>
  );
};

export default Slider;
