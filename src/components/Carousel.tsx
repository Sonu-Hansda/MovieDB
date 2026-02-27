import moviedb from "../assets/moviesdb.json";
import { LeftArrow } from "../icons/ArrowLeft";
import { RightArrow } from "../icons/ArrowRight";
import type { IMovie } from "../interfaces/movie";


const Carousel: React.FC = () => {

    const items: IMovie[] = moviedb.movies;

return (
<section className="my-4">
    <h1 className="text-center text-4xl mb-4">Top Movies</h1>   
    <div className="max-w-6xl mx-auto flex items-center justify-between">
        <button className="bg-red-500 rounded-full p-2"><LeftArrow/></button>
        <img className="h-3xl w-3xl object-cover" src={items[0].coverImage}/>
        <button className="bg-red-500 rounded-full p-2"><RightArrow/></button>
        </div> 
</section>
);
}


export default Carousel;