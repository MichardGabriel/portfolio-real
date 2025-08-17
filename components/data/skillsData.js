import { v4 as uuidv4 } from 'uuid';
import Odoo from '../../public/odoo.png';
import Nagios from '../../public/nagios.png';
import Win16 from '../../public/windows 2016.png';
import Nmap from '../../public/nmap1.jpeg';
import JavaSwing from '../../public/swing.jpg';
import WampServer from '../../public/wamp.png';
import Gns3 from '../../public/gn3.png';
import UML from '../../public/uml.png';
import VisualParadigm from "../../public/para.png";
import Scrum from "../../public/scrum.png";

// Helper function modifiée : iconKey (string) ou img (string)

const createTech = (title, iconKeyOrImg) => {
  if (typeof iconKeyOrImg === "string") {
    return {
      id: uuidv4(),
      title,
      iconKey: iconKeyOrImg,
    };
  } else if (typeof iconKeyOrImg === "object" && iconKeyOrImg !== null) {
    return {
      id: uuidv4(),
      title,
      img: iconKeyOrImg,
    };
  } else {
    return {
      id: uuidv4(),
      title,
      iconKey: null,
    };
  }
};

// Liste des clés d'icônes valides
export const icons = {
  html: 'html',
  css: 'css',
  tailwind: 'tailwind',
  react: 'react',
  next: 'next',
  framer: 'framer',
  node: 'node',
  flask: 'flask',
  postgres: 'postgres',
  mysql: 'mysql',
  mongo: 'mongo',
  python: 'python',
  java: 'java',
  maven: 'maven',
  hibernate: 'hibernate',
  flutter: 'flutter',
  win10: 'win10',
  kali: 'kali',
  ubuntu: 'ubuntu',
  centos: 'centos',
  zorin: 'zorin',
  truenas: 'truenas',
  pfsense: 'pfsense',
  vsCode: 'vsCode',
  vmware: 'vmware',
  wireshark: 'wireshark',
  git: 'git',
  photoshop: 'photoshop',
  illustrator: 'illustrator',
  figma: 'figma',
  xd: 'xd',
  docker: 'docker',
  k8s: 'k8s',
  jenkins: 'jenkins',
  design: 'design',
  development: 'development',
  seo: 'seo',
  system_admin: 'system_admin',
  network_admin: 'network_admin',
  devops: 'devops',
  tools: 'tools',
  merise: "merise",
  deuxtup: "deuxtup",
  
};

export const skillsData = [
  {
    id: 1,
    title: 'Development',
    category: 'Development',
    iconKey: icons.development,
    skills: [
      {
        name: 'Front-end',
        technologies: [
          createTech('HTML5', icons.html),
          createTech('CSS3', icons.css),
          createTech('TailwindCSS', icons.tailwind),
          createTech('React.JS', icons.react),
          createTech('Next.JS', icons.next),
          createTech('Framer motion', icons.framer),
        ],
      },
      {
        name: 'Back-end',
        technologies: [
          createTech('Node.JS', icons.node),
          createTech('Next.JS', icons.next),
          createTech('Flask', icons.flask),
          createTech('PostgreSQL', icons.postgres),
          createTech('MySQL', icons.mysql),
          createTech('MongoDB', icons.mongo),
        ],
      },
      {
        name: 'Python',
        iconKey: icons.python,
        technologies: [createTech('Odoo', Odoo)],
      },
      {
        name: 'Java',
        iconKey: icons.java,
        technologies: [
          createTech('Java Swing', JavaSwing),
          createTech('Maven', icons.maven),
          createTech('ORM Hibernate', icons.hibernate),
        ],
      },
      {
        name: 'Mobile',
        technologies: [createTech('Flutter', icons.flutter)],
      },
    ],
  },
  {
    id: 2,
    title: 'System Administration',
    category: 'System Administration',
    iconKey: icons.system_admin,
    skills: [
      {
        name: 'Operating System',
        technologies: [
          createTech('Windows 10', icons.win10),
          createTech('Kali Linux', icons.kali),
          createTech('Ubuntu', icons.ubuntu),
          createTech('CentOS', icons.centos),
          createTech('Zorin OS', icons.zorin),
        ],
      },
      {
        name: 'Others',
        technologies: [
          createTech('TRUENAS', icons.truenas),
          createTech('Pfsense', icons.pfsense),
          createTech('Nagios', Nagios),
          createTech('Windows Server 2016', Win16),
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Network Administration',
    category: 'Network Administration',
    iconKey: icons.network_admin,
    skills: [
      {
        name: 'Protocols',
        technologies: ['HTTP/HTTPS', 'UDP', 'SNMP', 'SMTP', 'TCP/IP', 'FTP', 'DHCP', 'DNS', 'SSH']
          .map(proto => createTech(proto)),
      },
      {
        name: 'Networks',
        technologies: [
          'LAN/WAN/WLAN/VLAN',
          'NAT',
          'Routage IP/OSPF',
          'Firewall',
          'SAMBA,NFS,ZFS'
        ].map(net => createTech(net)),
      },
    ],
  },
  {
    id: 4,
    title: 'Tools',
    category: 'Tools',
    iconKey: icons.tools,
    skills: [
      {
        name: 'Tools',
        technologies: [
          createTech('Visual Studio Code', icons.vsCode),
          createTech('VMWARE Workstation', icons.vmware),
          createTech('GNS3', Gns3),
          createTech('Wireshark', icons.wireshark),
          createTech('nmap', Nmap),
          createTech('Git', icons.git),
          createTech('PostgreSQL', icons.postgres),
          createTech('WampServer', WampServer),
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Design',
    category: 'Design',
    iconKey: icons.design,
    skills: [
      {
        name: 'Tools',
        technologies: [
          createTech('Photoshop', icons.photoshop),
          createTech('Adobe Illustrator', icons.illustrator),
          createTech('Figma', icons.figma),
          createTech('Adobe XD', icons.xd),
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'SEO',
    category: 'SEO',
    iconKey: icons.seo,
    skills: [],
  },
  {
    id: 7,
    title: 'DevOPS',
    category: 'DevOPS',
    iconKey: icons.devops,
    skills: [
      {
        name: 'DevOPS',
        technologies: [
          createTech('Docker', icons.docker),
          createTech('Kubernetes', icons.k8s),
          createTech('Jenkins', icons.jenkins),
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Conception',
    category: 'Conception',
    iconKey: icons.development,
    skills: [
      {
        name: 'Method',
        technologies: [
          createTech('Agile(Scrum)', Scrum),
          createTech('UML', UML),
          createTech('ZTUP', icons.deuxtup),
          createTech('Merise', icons.merise),
        ],
      },
       {
        name: 'Tools',
        technologies: [
          createTech('Visual Paradigm', VisualParadigm),
          
        ],
      },
    ],
  },
];


