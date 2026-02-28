import React, { createContext, useContext, useState, useEffect } from "react";
import type { IMovie } from "../interfaces/movie";
import moviesdb from "../assets/data";

interface MovieContextType {
  movies: IMovie[];
  addMovie: (movie: Omit<IMovie, "id">) => void;
  updateMovie: (id: number, updatedMovie: Partial<IMovie>) => void;
  deleteMovie: (id: number) => void;
  getMovieById: (id: number) => IMovie | undefined;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const MovieProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [movies, setMovies] = useState<IMovie[]>([]);

  useEffect(() => {
    const savedMovies = localStorage.getItem("sonu-movie-movies");
    if (savedMovies) {
      try {
        const parsedMovies = JSON.parse(savedMovies);
        setMovies(parsedMovies);
      } catch (error) {
        console.error("Error parsing saved movies:", error);
        // Fallback to default movies
        setMovies(moviesdb);
      }
    } else {
      setMovies(moviesdb);
    }
  }, []);

  useEffect(() => {
    if (movies.length > 0) {
      localStorage.setItem("sonu-movie-movies", JSON.stringify(movies));
    }
  }, [movies]);

  const addMovie = (movie: Omit<IMovie, "id">) => {
    const newId =
      movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
    const newMovie = { ...movie, id: newId };
    setMovies([...movies, newMovie]);
  };

  const updateMovie = (id: number, updatedMovie: Partial<IMovie>) => {
    const updatedMovies = movies.map((movie) =>
      movie.id === id ? { ...movie, ...updatedMovie } : movie,
    );
    setMovies(updatedMovies);
  };

  const deleteMovie = (id: number) => {
    const filteredMovies = movies.filter((movie) => movie.id !== id);
    setMovies(filteredMovies);
  };

  const getMovieById = (id: number) => {
    return movies.find((movie) => movie.id === id);
  };

  return (
    <MovieContext.Provider
      value={{ movies, addMovie, updateMovie, deleteMovie, getMovieById }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error("useMovies must be used within a MovieProvider");
  }
  return context;
};
