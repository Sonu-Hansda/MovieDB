import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";
import { extractYouTubeVideoId, getYouTubeEmbedUrl } from "../utils/youtube";

const VideoPlay: React.FC = () => {
  const { category, id } = useParams<{ category: string; id: string }>();
  const navigate = useNavigate();
  const { getMovieById } = useMovies();

  const movieId = Number(id);
  const movie = getMovieById(movieId);

  // Handle missing movie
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

  // Extract YouTube video ID
  const videoId = extractYouTubeVideoId(movie.link);
  const embedUrl = videoId ? getYouTubeEmbedUrl(videoId) : null;

  return (
    <div className="min-h-screen flex flex-col">
      
      <div className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        {/* Video Player Section */}
        <div className="mb-8">
          <div className="bg-black rounded-xl overflow-hidden shadow-2xl">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={`${movie.name} - YouTube Video Player`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full aspect-video"
              />
            ) : (
              <div className="w-full aspect-video flex flex-col items-center justify-center bg-gray-900 text-white p-8">
                <svg className="w-16 h-16 text-red-500 mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <h3 className="text-xl font-bold mb-2">Video Not Available</h3>
                <p className="text-gray-400 text-center mb-4">
                  The video URL for this movie is invalid or unavailable.
                </p>
                <p className="text-sm text-gray-500">
                  URL: {movie.link || "No URL provided"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Movie Details Section */}
        <div className="rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{movie.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-red-700/20 px-3 py-1 rounded-full">
                  <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-bold text-white">{movie.rating}/5</span>
                </div>
                <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
                  {movie.category.charAt(0).toUpperCase() + movie.category.slice(1)}
                </span>
              </div>
            </div>

            <div className="mt-4 md:mt-0 flex gap-3">
              <Link
                to={`/${movie.category}/${movie.id}`}
                className="border border-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Details
              </Link>
              <button
                onClick={() => navigate("/")}
                className="bg-white text-black font-bold py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Home
              </button>
            </div>
          </div>

          <div className="pt-6">
            <h3 className="text-xl font-semibold text-white mb-3">Description</h3>
            <p className="text-gray-300 leading-relaxed">
              {movie.desc || "No description available for this movie."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlay;