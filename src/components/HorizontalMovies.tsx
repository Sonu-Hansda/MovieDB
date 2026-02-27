import type { IMovie } from "../interfaces/movie";

interface IHorizontalMovies{
    type: string;
    movies: IMovie[];
}

const HorizontalMovies = (props:IHorizontalMovies) => {
    return (
        <section className="max-w-6xl mx-auto my-8">
            <h2 className="text-2xl mb-4">{props.type}</h2>
            <div className="flex overflow-scroll h-60 gap-x-2.5">
                {props.movies.map(item=>(
                    <a>
                    <img className="h-60 w-56 object-cover" src={item.poster}/>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default HorizontalMovies;