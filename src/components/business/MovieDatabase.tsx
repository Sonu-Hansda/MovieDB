import React, { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import movies from "../../assets/data";

const MovieDatabase:React.FC = () => {
  const [length, setlength] = useState<number>(movies.length);
  useEffect(() => {}, [length]);
  const options = [
    {
      value: "action",
    },
    {
      value: "marvel",
    },
  ];
  const navigate = useNavigate();
  const [id, setId] = useState<string>("");
  const [imageURL, setImageURL] = useState<string>("");
  const [movieName, setMovieName] = useState<string>("");
  const [movieDescription, setMovieDescription] = useState<string>("");
  const [movieRating, setMovieRating] = useState<string>("");
  const [movieCategory, setMovieCategory] = useState(options[0].value);
  const [videoURL, setVideoURL] = useState<string>("");

  const [showForm, setShowForm] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showHeading, setShowHeading] = useState(false);

  const idHandler = (event:ChangeEvent<HTMLInputElement>) => {
    setId(event.target.value);
  };
  const imageURLHandler = (event:ChangeEvent<HTMLInputElement>) => {
    setImageURL(event.target.value);
  };
  const movieNameHandler = (event:ChangeEvent<HTMLInputElement>) => {
    setMovieName(event.target.value);
  };
  const movieDescriptionHandler = (event:ChangeEvent<HTMLTextAreaElement>) => {
    setMovieDescription(event.target.value);
  };
  const movieRatingHandler = (event:ChangeEvent<HTMLInputElement>) => {
    setMovieRating(event.target.value);
  };

  const movieCategoryHandler = (event:ChangeEvent<HTMLSelectElement>) => {
    setMovieCategory(event.target.value);
  };

  const videoURLHandler = (event:ChangeEvent<HTMLInputElement>) => {
    setVideoURL(event.target.value);
  };
  const submitHandler = () => {
    if (id == "" || imageURL == "" || movieName == "") {
      alert("Please Fill all the fields");
    } else {
      const obj = {
        id: Number(id),
        src: imageURL,
        name: movieName,
        desc: movieDescription,
        rating: movieRating,
        category: movieCategory,
        link: videoURL,
      };

      movies.push(obj);

      alert(`Movie "${movieName}" Added under "${movieCategory}" Category`);
      setId("");
      setImageURL("");
      setMovieName("");
      setMovieDescription("");
      setMovieRating("");
      setMovieCategory("");
      setVideoURL("");
      navigate("/");
    }
  };
  return (
    <div className="mx-auto text-white">

      <h1 className={`text-center text-white ${showHeading ? "" : "hidden"}`}>Edit Movie Details</h1>
      <div className={`text-white mx-auto w-[500px] flex flex-row items-start justify-center gap-4 p-5 sm:flex-col sm:items-center sm:w-[300px] ${showForm ? "" : "hidden"}`}>
        <div className="flex flex-col gap-4 w-[250px]">
          <input
            type="number"
            placeholder="Enter Movie ID"
            value={id}
            onChange={idHandler}
            className="p-2 text-lg"
          />
          <input
            type="text"
            placeholder="Enter Movie Image URL"
            value={imageURL}
            onChange={imageURLHandler}
            className="p-2 text-lg"
          />
          <input
            type="tex"
            placeholder="Enter Movie Name"
            value={movieName}
            onChange={movieNameHandler}
            className="p-2 text-lg"
          />
          <textarea
            cols={30}
            rows={5}
            placeholder="Enter Movie Description"
            value={movieDescription}
            onChange={movieDescriptionHandler}
            className="p-2 text-base"
          ></textarea>
        </div>
        <div className="flex flex-col gap-4 w-[250px]">
          <input
            type="number"
            placeholder="Enter Movie Rating"
            onChange={movieRatingHandler}
            value={movieRating}
            className="p-2 text-lg"
          />
          <select
            name="cars"
            id="cars"
            onChange={movieCategoryHandler}
            value={movieCategory}
            className="p-2 text-base"
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Enter Movie Link"
            onChange={videoURLHandler}
            value={videoURL}
            className="p-2 text-lg"
          />
        </div>
      </div>

      <div className={`border-none border-b-5 border-red-700 cursor-pointer p-2 font-black w-[200px] mx-auto my-3 mb-12 ${showButton ? "" : "hidden"}`} onClick={submitHandler}>
        Save
      </div>
      <h1 className="text-center">Movie Database</h1>
      <div className="w-max mx-auto">
        <div className="grid grid-cols-[50px_250px_70px_100px_70px_70px] gap-x-1 text-lg sm:grid-cols-[40px_100px_35px_50px_45px_55px] sm:text-sm sm:font-bold sm:grid-rows-[20px]">
          <div>ID</div>
          <div>Name</div>
          <div>Rating</div>
          <div>Category</div>
          <div></div>
          <div></div>
        </div>

        {movies.map((movie) => (
          <div className="grid grid-cols-[50px_250px_70px_100px_70px_70px] grid-rows-[50px] gap-y-5 gap-x-1 sm:grid-cols-[40px_100px_35px_50px_45px_55px]">
            <input value={movie.id} className="border-none border-b-2 border-red-700 text-lg sm:text-sm" />
            <input value={movie.name} className="border-none border-b-2 border-red-700 text-lg sm:text-sm" />
            <input value={movie.rating} className="border-none border-b-2 border-red-700 text-lg sm:text-sm" />
            <input value={movie.category} className="border-none border-b-2 border-red-700 text-lg sm:text-sm" />

            <button
              onClick={() => {
                setShowForm(true);
                setShowButton(true);
                setShowHeading(true);
                window.scroll(0, 0);
                setId(movie.id.toString());
                setImageURL(movie.src);
                setMovieName(movie.name);
                setMovieDescription(movie.desc);
                setMovieRating(movie.rating);
                setMovieCategory(movie.category);
                setVideoURL(movie.link);
              }}
              className="bg-red-700 text-white p-2 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => {
                movies.splice(
                  movies.findIndex((film) => film.id === movie.id),
                  1
                );
                setlength(movies.length);
                alert(`Movie "${movie.name}"  has been deleted`);
              }}
              className="bg-red-700 text-white p-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieDatabase;