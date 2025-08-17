import Image from 'next/image';
import * as Fa from "react-icons/fa";
import * as Rx from "react-icons/rx";
import * as Si from "react-icons/si";
import * as Md from "react-icons/md";
import * as Bi from "react-icons/bi";


// framer motion
import {motion} from "framer-motion";
import { fadeIn } from '../../variants';

// Mapping iconKey string => React Icon component (avec casse corrigée)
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
  vsCode: Bi.BiCodeAlt,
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
  merise: Bi.BiNetworkChart,
  deuxtup: Fa.FaProjectDiagram,
  
};

const SkillsSingle = ({ skills }) => {
  if (!skills) {
    return <p className="mt-20 text-xl text-center ">Skill not found.</p>;
  }

  return (
   
    <div className="w-screen h-screen overflow-y-auto bg-site page ">
      {/* Header */}
      <div>
        <p className="text-3xl font-bold text-center text-white sm:text-2xl mt-14 sm:mt-20 mb-7">
          {skills.category}
        </p>
      </div>

      {/* Skill groups */}
      <div className="grid-flow-col">
        {skills.skills.map((skillGroup) => (
          <div key={skillGroup.name}>
            <p className="text-3xl font-bold text-center text-white sm:text-2xl mt-14 sm:mt-20 mb-7">
              {skillGroup.name}
            </p>

            <div className="grid grid-cols-1 mt-12 sm:grid-cols-3 sm:gap-10">
              {skillGroup.technologies.map((technology) => {
                const IconComponent = technology.iconKey ? iconMap[technology.iconKey] : null;

                if (technology.iconKey && !IconComponent) {
                  console.warn(`Icône introuvable pour la clé: ${technology.iconKey}`);
                }

                return (
                  <div className="flex flex-col items-center mb-10 sm:mb-0 " key={technology.id || technology.title}>
                    {IconComponent ? (
                      <IconComponent className="text-6xl text-accent" />
                    ) : technology.img ? (
                      <Image
                        src={technology.img}
                        alt={technology.title}
                        width={100}
                        height={90}
                        className="text-white rounded-lg"
                      />
                    ) : null}

                    <p className="mt-2 text-center text-white">{technology.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    
    </div>
    
   

  );
};

export default SkillsSingle;
