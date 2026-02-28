import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/MovieContext";
import Movie from "./components/business/Movie";
import HomePage from "./pages/Home";
import ContactPage from "./pages/Contact";
import AboutPage from "./pages/About";
import MenuPage from "./pages/Menu";
import PageNotFound from "./pages/PageNotFound";
import VideoPlay from "./pages/VideoPlay";
import AddMoviePage from "./pages/AddMovie";
import MovieDatabase from "./pages/MovieDatabase";
import { Footer, Navbar } from "./components";

function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:category/:id" element={<Movie />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="*" element={<PageNotFound />} /> 
          <Route path="/video/:category/:id" element={<VideoPlay />} />
          <Route path="/addmovie" element={<AddMoviePage />} />
          <Route path="/movie-database" element={<MovieDatabase />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </MovieProvider>
  );
}

export default App;
