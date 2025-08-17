import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from 'react-icons/hi2';
import { FiArrowDownCircle } from 'react-icons/fi';

const ProjectsBtn = () => {
  return (
    <div className="mx-auto xl:mx-0">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-start">
        {/* MY PROJECTS button */}
        <Link
          href={'/work'}
          className="relative w-[185px] flex justify-center items-center bg-circleStar bg-cover bg-center bg-no-repeat group"
        >
          <Image
            src={'/rounded-text.png'}
            width={141}
            height={148}
            alt=""
            className="animate-spin-slow w-full h-full max-w-[141px] max-h-[148px]"
          />
          <HiArrowRight className="absolute text-4xl transition-all duration-300 group-hover:translate-x-2" />
        </Link>

        {/* Download CV button */}
       
      </div>
    </div>
  );
};

export default ProjectsBtn;
