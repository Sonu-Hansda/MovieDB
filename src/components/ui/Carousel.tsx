import { useState } from "react";
import { Link } from "react-router-dom";

const Carousel = () => {
  const carouselItems = [
    {
      id: 101,
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/becde9169107197.64473cc648ca2.jpg",
      title: "Creed III",
      rating: "4.5",
      category: "action",
      description: "The next chapter in the legendary Creed franchise"
    },
    {
      id: 102,
      image: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/listing/xxlarge/john-wick-chapter-4-et00311714-1679379542.jpg",
      title: "John Wick: Chapter 4",
      rating: "4.8",
      category: "action",
      description: "The epic conclusion to John Wick's journey"
    },
    {
      id: 103,
      image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/3BSxAjiporlwQTWzaHZ9Yrl5C9D.jpg",
      title: "AKA",
      rating: "4.1",
      category: "action",
      description: "A special ops agent's morality is tested"
    },
    {
      id: 104,
      image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg",
      title: "Train to Busan",
      rating: "4.8",
      category: "action",
      description: "Zombie survival on a speeding train"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselItems.length) % carouselItems.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentItem = carouselItems[currentIndex];

  return (
    <div className="relative p-5 pb-12 mx-auto mt-3 rounded-lg w-full mb-15">
      <h1 className="text-center text-white text-5xl font-bold mx-auto mb-8 p-3 w-max rounded-2xl">
        Top Movies
      </h1>
      
      <div className="relative mx-auto flex items-center justify-center group">
        {/* Left Arrow - Hidden on mobile */}
        <button
          onClick={prevSlide}
          className="absolute left-4 z-10 h-12 w-12 bg-red-700/90 text-white p-3 rounded-full cursor-pointer font-bold hover:bg-red-800 hover:scale-110 transition-all duration-300 shadow-2xl hidden sm:block"
          aria-label="Previous slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {/* Carousel Image with Overlay - Wider container */}
        <div 
          className="relative overflow-hidden rounded-2xl shadow-2xl group w-[95vw] max-w-[1200px]"
          onTouchStart={(e) => {
            const touchStartX = e.touches[0].clientX;
            const handleTouchEnd = (endEvent: TouchEvent) => {
              const touchEndX = endEvent.changedTouches[0].clientX;
              const diff = touchStartX - touchEndX;
              
              if (Math.abs(diff) > 50) { // Minimum swipe distance
                if (diff > 0) {
                  nextSlide(); // Swipe left
                } else {
                  prevSlide(); // Swipe right
                }
              }
              
              document.removeEventListener('touchend', handleTouchEnd);
            };
            
            document.addEventListener('touchend', handleTouchEnd as any);
          }}
        >
          <Link to={`/action/${currentItem.id}`} className="block">
            <img 
              className="w-full h-[500px] object-cover object-top transition-transform duration-700 group-hover:scale-105 md:h-[400px] sm:h-[300px]" 
              src={currentItem.image}
              alt={currentItem.title}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
            
            {/* Movie Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform transition-transform duration-500 group-hover:translate-y-0">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-3">
                  <span className="bg-red-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {currentItem.category.toUpperCase()}
                  </span>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xl font-bold">{currentItem.rating}/5</span>
                  </div>
                </div>
                
                <h2 className="text-4xl font-bold mb-3">{currentItem.title}</h2>
                <p className="text-lg text-gray-200 mb-6">{currentItem.description}</p>
                
                <button className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Watch Now
                </button>
              </div>
            </div>
          </Link>
        </div>

        {/* Right Arrow - Hidden on mobile */}
        <button
          onClick={nextSlide}
          className="absolute right-4 z-10 h-12 w-12 bg-red-700/90 text-white p-3 rounded-full cursor-pointer font-bold hover:bg-red-800 hover:scale-110 transition-all duration-300 shadow-2xl hidden sm:block"
          aria-label="Next slide"
        >
          <svg
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-8 space-x-3">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'w-8 bg-red-700' 
                : 'w-3 bg-gray-600 hover:bg-gray-500'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;