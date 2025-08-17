import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BiCodeAlt } from 'react-icons/bi';
import { FiEye} from 'react-icons/fi';
const WorkSingle = (props) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1, delay: 1 }}
			transition={{
				ease: 'easeInOut',
				duration: 0.7,
				delay: 0.15,
			}}
			className="overflow-y-auto "
		>
			
			<Link
				href="/work/[id]"
				as={'/work/' + props.id}
				aria-label="Single Project"
				passHref suppressHydrationWarning
			>
				<div className="mb-10 shadow-lg cursor-pointer rounded-xl hover:shadow-xl sm:mb-0 ">
					<div>
						<Image
							src={props.img}
							className="border-none rounded-t-xl"
							alt="Single Project"
							
							width={100}
							height={90}
						/>
				
					</div>
					<div className="px-4 py-6 text-center">
						<p className="mb-2 text-xl text-white md:text-2xl ">
							{props.title}
						</p>
						<span className="text-lg ">
							{props.category}
						</span>
					</div>
				</div>
			</Link>
			    

		</motion.div>
		
	);
};

export default WorkSingle;
