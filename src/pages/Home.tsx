import Carousel from "../components/Carousel";
import HorizontalMovies from "../components/HorizontalMovies";
import moviesdb from "../assets/moviesdb.json";

const Home = () => {
    return (
        <>
        <Carousel/>
      <HorizontalMovies movies={moviesdb.movies.filter((i)=>i.category == "action")} type="Action"/>
      <HorizontalMovies movies={moviesdb.movies.filter((i) => i.category == "superhero")} type="Superhero"/>
        </>
    );
}

export default Home;