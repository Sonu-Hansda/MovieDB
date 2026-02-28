import { Link } from "react-router-dom";
import type { IMovie } from "../../interfaces/movie";

interface IMovieList {
    movies: IMovie[];
    title: string;
}

const MovieList: React.FC<IMovieList> = (props:IMovieList) => {
  return (
    <div className="mb-10">
      <div className="text-white text-4xl mt-8 ml-8 p-3 w-max rounded-2xl">{props.title}</div>
      <div className="text-white mx-3 p-5 pl-6 rounded-2xl">
        <div className="flex gap-6 overflow-x-auto overflow-y-hidden cursor-pointer scrollbar-thin scrollbar-thumb-red-700 scrollbar-track-white">
          {props.movies.map((item: IMovie) => (
            <Link 
              key={item.id} 
              to={`/${item.category}/${item.id}`}
              className="flex-shrink-0"
            >
              <img
                className="h-[250px] w-[180px] object-cover rounded-lg hover:scale-105 transition-transform"
                src={item.src}
                alt={item.name}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;