import Carousel from "../components/ui/Carousel";
import { Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";
import MovieList from "../components/business/MovieList";
import type { IMovie } from "../interfaces/movie";

const Home: React.FC = () => {
  const { movies } = useMovies();
  const title: string[] = ["Action", "Superhero"];

  const action: IMovie[] = movies.filter((item) => {
    return item.category === "action";
  });

  const superhero = movies.filter((item) => {
    return item.category === "marvel";
  });

  return (
    <div>
      <Carousel />
      <MovieList movies={action} title={title[0]} />
      <MovieList movies={superhero} title={title[1]} />
      <Link 
        to="/addmovie" 
        className="fixed bottom-7.5 right-7.5 w-15 h-15 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-50 hover:shadow-2xl hover:bg-gray-100"
        aria-label="Add new movie"
      >
        <span className="text-black text-[40px] font-bold flex items-center justify-center h-full w-full">+</span>
      </Link>
    </div>
  );
};

export default Home;