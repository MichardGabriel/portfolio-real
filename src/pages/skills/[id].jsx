import SkillsSingle from '../../../components/skills/SkillsSingle';
import { skillsData } from '../../../components/data/skillsData';

export async function getServerSideProps(context) {
  const { id } = context.params;

  // Trouve la compétence par id, parseInt car id dans URL est string
  const skill = skillsData.find(item => item.id === parseInt(id));

  if (!skill) {
    return {
      notFound: true,
    };
  }

  // On renvoie un objet JSON sérialisable
  return {
    props: {
      skills: skill,
    },
  };
}

const WorkDetailPage = ({ skills }) => {
  
  return <SkillsSingle skills={skills} />
   
  
  
          
};

export default WorkDetailPage;
