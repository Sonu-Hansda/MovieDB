import React, { type ChangeEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useMovies } from "../../context/MovieContext";
import FormInput from "../ui/FormInput";
import FormSelect from "../ui/FormSelect";
import FormTextarea from "../ui/FormTextarea";
import { validateForm, isFormValid } from "../../utils/validation";

const CATEGORY_OPTIONS = [
  { value: "action", label: "Action" },
  { value: "marvel", label: "Marvel" },
];

const AddMovie: React.FC = () => {
  const navigate = useNavigate();
  const { addMovie } = useMovies();

  const [formData, setFormData] = useState({
    id: "",
    src: "",
    name: "",
    desc: "",
    rating: "",
    category: CATEGORY_OPTIONS[0].value,
    link: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      addMovie({
        src: formData.src,
        name: formData.name,
        desc: formData.desc,
        rating: formData.rating,
        category: formData.category,
        link: formData.link,
      });

      alert(`Movie "${formData.name}" added successfully under "${formData.category}" category!`);

      setFormData({
        id: "",
        src: "",
        name: "",
        desc: "",
        rating: "",
        category: CATEGORY_OPTIONS[0].value,
        link: "",
      });
      setErrors({});

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      console.error("Error adding movie:", error);
      alert("Failed to add movie. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-center text-white text-4xl font-bold mb-2">Add New Movie</h1>
      <p className="text-center text-gray-400 mb-8">Fill in the details below to add a new movie to the database</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <FormInput
              id="id"
              name="id"
              type="number"
              label="Movie ID"
              value={formData.id}
              onChange={handleInputChange}
              placeholder="Enter unique movie ID"
              error={errors.id}
              required
            />

            <FormInput
              id="src"
              name="src"
              type="url"
              label="Movie Poster URL"
              value={formData.src}
              onChange={handleInputChange}
              placeholder="https://example.com/movie-poster.jpg"
              error={errors.src}
              required
            />

            <FormInput
              id="name"
              name="name"
              type="text"
              label="Movie Name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter movie title"
              error={errors.name}
              required
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <FormInput
              id="rating"
              name="rating"
              type="number"
              label="Rating (1-5)"
              value={formData.rating}
              onChange={handleInputChange}
              placeholder="4.5"
              error={errors.rating}
              required
              min="1"
              max="5"
              step="0.1"
            />

            <FormSelect
              id="category"
              name="category"
              label="Category"
              value={formData.category}
              onChange={handleInputChange}
              options={CATEGORY_OPTIONS}
              error={errors.category}
              required
            />

            <FormInput
              id="link"
              name="link"
              type="url"
              label="YouTube Video URL"
              value={formData.link}
              onChange={handleInputChange}
              placeholder="https://youtube.com/watch?v=..."
              error={errors.link}
              required
            />
          </div>

          {/* Description - Spans two columns */}
          <FormTextarea
            id="desc"
            name="desc"
            label="Movie Description"
            value={formData.desc}
            onChange={handleInputChange}
            placeholder="Enter movie plot summary"
            rows={4}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-8">
          <button
            type="submit"
            disabled={isSubmitting || !isFormValid(formData)}
            className={`px-8 py-4 font-bold rounded-lg transition-all duration-300 flex items-center gap-3 ${
              isSubmitting || !isFormValid(formData)
                ? "bg-gray-700 cursor-not-allowed text-gray-400"
                : "bg-white text-black hover:bg-gray-200 hover:scale-105 active:scale-95"
            }`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding Movie...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 3a1 1 0 00-1 1v5H4a1 1 0 100 2h5v5a1 1 0 102 0v-5h5a1 1 0 100-2h-5V4a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Add Movie
              </>
            )}
          </button>
        </div>
      </form>

      {/* Database Link */}
      <Link 
        to="/movie-database" 
        className="fixed bottom-6 right-6 bg-white text-black font-bold py-3 px-6 border-b-4 border-red-700 hover:bg-gray-200 transition-colors no-underline rounded-lg"
      >
        Movie Database
      </Link>
    </div>
  );
};

export default AddMovie;