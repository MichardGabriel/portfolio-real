import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiShuffle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { workData as initialWorkData } from '../data/workData';
import WorkSingle from './WorkSingle';
import { SearchFilterBar } from './SearchFilterBar';

const shuffleArray = (array) => {
  let newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export const WorkSlider = () => {
  const [searchProject, setSearchProject] = useState('');
  const [selectProject, setSelectProject] = useState('');
  const [projects, setProjects] = useState(initialWorkData);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const randomizeProjects = () => setProjects(shuffleArray(projects));

  // Filtrage
  const filteredByTitle = projects.filter((p) =>
    p.title.toLowerCase().includes(searchProject.toLowerCase())
  );
  const filteredByCategory = filteredByTitle.filter((p) => {
    if (!selectProject) return true;
    return p.category.trim().toLowerCase() === selectProject.trim().toLowerCase();
  });

  return (
    <section className="flex flex-col items-center justify-center gap-8 p-4 min-h-auto">

      {/* Barre recherche + bouton Random */}
      <div 
      className="flex flex-col items-center justify-center w-full max-w-2xl gap-4 mb-3 sm:flex-row">
        <SearchFilterBar
          searchProject={searchProject}
          setSearchProject={setSearchProject}
          setSelectProject={setSelectProject}
          className="flex-grow min-w-[220px]"
        />
        <button
          className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white transition rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90"
          onClick={randomizeProjects}
        >
          <FiShuffle /> Random
        </button>
      </div>

      {/* Contenu Swiper */}
      {filteredByCategory.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-40 text-gray-300">
          <FiSearch className="w-12 h-12 mb-4 animate-pulse" />
          <p className="text-lg font-medium">Aucun projet trouvé</p>
        </div>
      ) : (
        <div 
        className="relative w-full max-w-7xl">

          {/* Flèches navigation */}
          <button
            ref={prevRef}
            className="absolute z-10 p-2 text-white -translate-y-1/2 bg-black bg-opacity-50 rounded-full top-1/2 left-2 hover:bg-opacity-80"
            aria-label="Précédent"
          >
            <FiChevronLeft />
          </button>
          <button
            ref={nextRef}
            className="absolute z-10 p-2 text-white -translate-y-1/2 bg-black bg-opacity-50 rounded-full top-1/2 right-8 hover:bg-opacity-80"
            aria-label="Suivant"
          >
            <FiChevronRight />
          </button>

          <Swiper
            spaceBetween={16}
            pagination={{ clickable: true }}
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              0: {        // Mobile
                slidesPerView: 1,
              },
              640: {      // Tablette
                slidesPerView: 2,
              },
              1024: {     // Desktop
                slidesPerView: 2,
              },
            }}
            className="w-full h-auto sm:h-[480px]"
          >
            {filteredByCategory.map((project) => (
              <SwiperSlide key={project.id} className="px-2">
                <div className="relative">
                  <WorkSingle {...project} />
                 
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
};

export default WorkSlider;
