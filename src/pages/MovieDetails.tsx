import React from "react";
import { useParams, Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";

const MovieDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { getMovieById } = useMovies();
    const movie = getMovieById(Number(id));

    if (!movie) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 text-center text-white">
                <h2 className="text-2xl mb-4">Movie not found</h2>
                <Link to="/" className="text-red-500 hover:underline">Return to Home</Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-[60px] text-white">
            <div className="flex flex-col md:flex-row gap-[30px] items-start justify-center">
                <div className="w-[200px] h-[250px] flex-shrink-0 bg-zinc-900 overflow-hidden">
                    <img src={movie.src} alt={movie.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col gap-[20px]">
                    <h1 className="text-[35px] font-bold">{movie.name}</h1>
                    <p className="text-[16px] text-zinc-400">Rating : {movie.rating} / 5</p>
                    <p className="text-[18px] leading-relaxed max-w-2xl">
                        {movie.desc}
                    </p>

                    <Link
                        to={`/video/${movie.category}/${movie.id}`}
                        className="bg-white text-black p-2 border-none font-bold no-underline text-center w-fit"
                    >
                        PLAY NOW
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;