import axios from "axios";
import React from "react";

const BASE_URL = "https://api.themoviedb.org/3/";
const API_KEY = "59a230a1ebfb2b28ac40b0234e864160";

export const getTrendingMovies = async () => {
  return axios.get(`${BASE_URL}trending/all/day`, {
    params: { api_key: API_KEY },
  });
};

export const getMoviesByGenre = async (genreId: number) => {
  return axios.get(`${BASE_URL}discover/movie`, {
    params: { api_key: API_KEY, with_genres: genreId },
  });
};
