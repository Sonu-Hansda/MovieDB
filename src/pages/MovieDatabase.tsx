import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";
import type { IMovie } from "../interfaces/movie";

const ITEMS_PER_PAGE = 10;

const MovieDatabase: React.FC = () => {
  const { movies, deleteMovie, updateMovie } = useMovies();
  const [editingMovie, setEditingMovie] = useState<IMovie | null>(null);
  const [editForm, setEditForm] = useState<Partial<IMovie>>({});
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate pagination values
  const totalPages = Math.ceil(movies.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  
  // Get movies for current page
  const paginatedMovies = useMemo(() => {
    return movies.slice(startIndex, endIndex);
  }, [movies, startIndex, endIndex]);

  const handleEditClick = (movie: IMovie) => {
    setEditingMovie(movie);
    setEditForm({
      name: movie.name,
      category: movie.category,
      rating: movie.rating,
      desc: movie.desc,
      src: movie.src,
      link: movie.link,
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = () => {
    if (editingMovie && editForm) {
      updateMovie(editingMovie.id, editForm);
      setEditingMovie(null);
      setEditForm({});
      alert(`Movie "${editForm.name}" updated successfully!`);
    }
  };

  const handleCancelEdit = () => {
    setEditingMovie(null);
    setEditForm({});
  };

  const handleDelete = (movie: IMovie) => {
    if (window.confirm(`Are you sure you want to delete "${movie.name}"?`)) {
      deleteMovie(movie.id);
      alert(`Movie "${movie.name}" has been deleted.`);
      
      // Adjust page if we deleted the last item on the page
      if (paginatedMovies.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 rounded-lg border border-gray-700 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
      >
        &laquo; Prev
      </button>
    );

    // First page
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className="px-3 py-2 rounded-lg border border-gray-700 text-white hover:bg-gray-800 transition-colors"
        >
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="px-2 text-gray-500">
            ...
          </span>
        );
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 rounded-lg border transition-colors ${
            currentPage === i
              ? "bg-white text-black border-white font-bold"
              : "border-gray-700 text-white hover:bg-gray-800"
          }`}
        >
          {i}
        </button>
      );
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis2" className="px-2 text-gray-500">
            ...
          </span>
        );
      }
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className="px-3 py-2 rounded-lg border border-gray-700 text-white hover:bg-gray-800 transition-colors"
        >
          {totalPages}
        </button>
      );
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 rounded-lg border border-gray-700 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
      >
        Next &raquo;
      </button>
    );

    return pages;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Movie Database</h1>
            <p className="text-gray-400">
              Showing {startIndex + 1}-{Math.min(endIndex, movies.length)} of {movies.length} movies
            </p>
          </div>
          <Link
            to="/addmovie"
            className="mt-4 md:mt-0 bg-white text-black font-bold py-3 px-6 border-b-4 border-red-700 hover:bg-gray-200 transition-colors rounded-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 3a1 1 0 00-1 1v5H4a1 1 0 100 2h5v5a1 1 0 102 0v-5h5a1 1 0 100-2h-5V4a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Add New Movie
          </Link>
        </div>

        {/* Edit Form */}
        {editingMovie && (
          <div className="bg-gray-900/50 rounded-2xl p-6 mb-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Edit Movie: {editingMovie.name}</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-2 font-medium">Movie Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name || ""}
                    onChange={handleEditChange}
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">Category</label>
                  <select
                    name="category"
                    value={editForm.category || ""}
                    onChange={handleEditChange}
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  >
                    <option value="action">Action</option>
                    <option value="marvel">Marvel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">Rating (1-5)</label>
                  <input
                    type="number"
                    name="rating"
                    value={editForm.rating || ""}
                    onChange={handleEditChange}
                    min="1"
                    max="5"
                    step="0.1"
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-2 font-medium">Poster URL</label>
                  <input
                    type="url"
                    name="src"
                    value={editForm.src || ""}
                    onChange={handleEditChange}
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">YouTube URL</label>
                  <input
                    type="url"
                    name="link"
                    value={editForm.link || ""}
                    onChange={handleEditChange}
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 font-medium">Description</label>
                  <textarea
                    name="desc"
                    value={editForm.desc || ""}
                    onChange={handleEditChange}
                    rows={3}
                    className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-red-700"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={handleCancelEdit}
                className="border border-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="bg-white text-black font-bold py-2 px-6 border-b-4 border-red-700 hover:bg-gray-200 transition-colors rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Movies Table */}
        <div className="bg-gray-900/30 rounded-2xl overflow-hidden mb-8">
          <div className="overflow-x-auto table-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900/50">
                  <th className="p-4 text-left text-white font-bold">ID</th>
                  <th className="p-4 text-left text-white font-bold">Name</th>
                  <th className="p-4 text-left text-white font-bold">Category</th>
                  <th className="p-4 text-left text-white font-bold">Rating</th>
                  <th className="p-4 text-left text-white font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedMovies.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">
                      No movies found. Add your first movie!
                    </td>
                  </tr>
                ) : (
                  paginatedMovies.map((movie) => (
                    <tr key={movie.id} className="border-b border-gray-800 hover:bg-gray-900/20">
                      <td className="p-4 text-white font-mono">{movie.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={movie.src}
                            alt={movie.name}
                            className="w-12 h-16 object-cover rounded"
                          />
                          <div>
                            <div className="text-white font-medium">{movie.name}</div>
                            <div className="text-gray-400 text-sm truncate max-w-xs">
                              {movie.desc || "No description"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm capitalize">
                          {movie.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center">
                          <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-white font-bold">{movie.rating}/5</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditClick(movie)}
                            className="bg-white text-black border-b-4 border-red-600 font-bold py-2 px-4 rounded-md text-sm hover:scale-105 transition-all cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(movie)}
                            className="bg-red-700 text-white border-b-4 border-white font-bold py-2 px-4 rounded-md hover:scale-105 transition-all cursor-pointer text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {renderPagination()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDatabase;