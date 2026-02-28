import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useMovies } from "../../context/MovieContext";

const Movie: React.FC = () => {
  const { category, id } = useParams<{ category: string; id: string }>();
  const navigate = useNavigate();
  const { getMovieById } = useMovies();

  const movieId = Number(id);
  const movie = getMovieById(movieId);

  if (!movie || movie.category !== category) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-white p-8">
          <h2 className="text-3xl font-bold mb-4">Movie Not Found</h2>
          <p className="text-gray-400 mb-8 text-center max-w-md">
            The movie you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      
      <div className="flex-1 max-w-6xl mx-auto px-4 py-12">
        <div className="rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3 lg:w-1/4">
            <img 
              src={movie.src} 
              alt={movie.name}
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>

          {/* Movie Details */}
          <div className="flex-1 text-white">
            <h1 className="text-4xl font-bold mb-4">{movie.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center bg-red-700/20 px-3 py-1 rounded-full">
                <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-bold">{movie.rating}/5</span>
              </div>
              
              <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                {movie.category.charAt(0).toUpperCase() + movie.category.slice(1)}
              </span>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-3">Description</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {movie.desc || "No description available for this movie."}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to={`/video/${movie.category}/${movie.id}`}
                className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2 border-b-4 border-red-600"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Play Now
              </Link>

              <button
                onClick={() => navigate("/")}
                className="border border-gray-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movie;