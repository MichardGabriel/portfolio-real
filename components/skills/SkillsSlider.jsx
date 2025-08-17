import { RxArrowTopRight } from "react-icons/rx";
import { skillsData } from "../data/skillsData"; 

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import * as Fa from "react-icons/fa";
import * as Rx from "react-icons/rx";
import * as Si from "react-icons/si";
import * as Md from "react-icons/md";
import { useRouter } from "next/router";

const iconMap = {
  html: Fa.FaHtml5,
  css: Fa.FaCss3,
  tailwind: Si.SiTailwindcss,
  react: Fa.FaReact,
  next: Si.SiNextdotjs,
  framer: Si.SiFramer,
  node: Fa.FaNodeJs,
  flask: Si.SiFlask,
  postgres: Si.SiPostgresql,
  mysql: Si.SiMysql,
  mongo: Si.SiMongodb,
  python: Fa.FaPython,
  java: Fa.FaJava,
  maven: Si.SiApachemaven,
  hibernate: Si.SiHibernate,
  flutter: Si.SiFlutter,
  win10: Fa.FaWindows,
  kali: Fa.FaLinux,
  ubuntu: Fa.FaUbuntu,
  centos: Fa.FaCentos,
  zorin: Si.SiZorin,
  truenas: Si.SiTruenas,
  pfsense: Si.SiPfsense,
  vsCode: Fa.FaCode,
  vmware: Si.SiVmware,
  wireshark: Si.SiWireshark,
  git: Si.SiGit,
  photoshop: Si.SiAdobephotoshop,
  illustrator: Si.SiAdobeillustrator,
  figma: Si.SiFigma,
  xd: Si.SiAdobexd,
  docker: Si.SiDocker,
  k8s: Si.SiKubernetes,
  jenkins: Si.SiJenkins,
  design: Rx.RxPencil2,
  development: Rx.RxDesktop,
  seo: Rx.RxArrowTopRight,
  system_admin: Md.MdSettings,
  network_admin: Fa.FaNetworkWired,
  devops: Md.MdSync,
  tools: Fa.FaTools,
};

export const SkillsSlider = () => {
  const router = useRouter();

  // Ajout de l'id ici
  const serviceData = skillsData.map(skill => {
    const IconComponent = iconMap[skill.iconKey] || null;
    return {
      id: skill.id,
      icon: IconComponent ? <IconComponent /> : null,
      title: skill.title,
      description: skill.category,
    };
  });

  const handleClick = (id) => {
    router.push(`/skills/${id}`);
  };

  return (
    <Swiper
      breakpoints={{
        320: { slidesPerView: 1, spaceBetween: 15 },
        640: { slidesPerView: 3, spaceBetween: 15 },
      }}
      freeMode={true}
      pagination={{ clickable: true }}
      modules={[FreeMode, Pagination]}
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item) => (
        <SwiperSlide key={item.id}>
          <div 
            onClick={() => handleClick(item.id)}
            className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300"
          >
            {/* icon */}
            <div className="mb-4 text-4xl text-accent">{item.icon}</div>

            {/* title & desc */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight className="transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SkillsSlider;
