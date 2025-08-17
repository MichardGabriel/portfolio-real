import Image from 'next/image';
import { FiClock, FiTag } from 'react-icons/fi';
import { workData } from '../../../components/data/workData';
import { motion } from 'framer-motion';
import { fadeIn } from '../../../variants';
function ProjectSingle(props) {
	return (
		<div className="w-screen h-screen overflow-y-auto bg-site page ">
			

			{/* Header */}
			<motion.div
			variants={fadeIn('up', 1)}
					initial="hidden" 
					animate="show"
					exit="hidden"
					
			>
				<p className="mt-10 text-3xl font-bold text-center text-white sm:text-4xl sm:mt-10">
					{props.project.ProjectHeader.title}
				</p>
				<div className="flex items-center justify-center py-3">
					<div className="flex items-center mr-20">
						<FiClock className="text-xl " />
						<p className="ml-2 leading-none text-white ">
							{props.project.ProjectHeader.publishDate}
						</p>
					</div>
					<div className="flex items-center">
						<FiTag className="w-4 h-4 " />
						<p className="ml-2 leading-none text-white ">
							{props.project.ProjectHeader.tags}
						</p>
					</div>
				</div>
			</motion.div>

			{/* Gallery */}
			<div className="grid grid-cols-1 mt-12 sm:grid-cols-3 sm:gap-10">
				{props.project.ProjectImages.map((project) => {
					return (
						<div className="mb-10 sm:mb-0" key={project.id}>
							<Image
								src={project.img}
								className="shadow-lg cursor-pointer rounded-xl sm:shadow-none"
								alt={project.title}
								key={project.id}
								
								width={100}
								height={90}
							/>
						</div>
					);
				})}
			</div>

			{/* Info */}
			<div className="block gap-0 sm:flex sm:gap-10 mt-14">
				<div className="w-full text-left sm:w-1/3">
					{/* Single project client details */}
					<div className="mb-7">
						<p className="mb-2 text-2xl font-semibold text-white ">
							{props.project.ProjectInfo.ClientHeading}
						</p>
						<ul className="leading-loose ">
							{props.project.ProjectInfo.CompanyInfo.map(
								(info) => {
									return (
										<li
									
											key={info.id}
										>
											<p className='text-white/80'> {info.title}: </p>
											<p
												href="https://qimpexx.com"
												className={
													info.title === 'Website' ||
													info.title === 'Phone'
														? 'hover:underline hover:text-indigo-500  cursor-pointer duration-300 text-white'
														: "text-white"
												}
												aria-label="Project Website and Phone"
											>
												{info.details}
											</p>
										</li>
									);
								}
							)}
						</ul>
					</div>

					{/* Single project objectives */}
					<div className="mb-7">
						<p className="mb-2 text-2xl font-semibold text-white ">
							{props.project.ProjectInfo.ObjectivesHeading}
						</p>
						<p className="text-white ">
							{props.project.ProjectInfo.ObjectivesDetails}
						</p>
					</div>

					{/* Single project technologies */}
					<div className="mb-7 ">
						<p className="mb-2 text-2xl font-semibold text-white ">
							{props.project.ProjectInfo.Technologies[0].title}
						</p>
						<p className="text-white ">
							{props.project.ProjectInfo.Technologies[0].techs.join(
								', '
							)}
						</p>
					</div>

					{/* Single project social sharing */}
					<div>
						<p className="mb-2 text-2xl font-semibold text-white ">
							{props.project.ProjectInfo.SocialSharingHeading}
						</p>
						
					</div>
				</div>

				{/*  Single project right section details */}
				<div className="w-full mt-10 text-left sm:w-2/3 sm:mt-0">
					<p className="text-2xl font-bold text-white mb-7">
						{props.project.ProjectInfo.ProjectDetailsHeading}
					</p>
					{props.project.ProjectInfo.ProjectDetails.map((details) => {
						return (
							<p
								key={details.id}
								className="mb-5 text-lg text-white font-general-regular "
							>
								{details.details}
							</p>
						);
					})}
				</div>
			</div>
		</div>
	);
}

export async function getServerSideProps({ query }) {
	const { id } = query;
	return {
		props: {
			project: workData.filter(
				(project) => project.id === parseInt(id)
			)[0],
		},
	};
}

export default ProjectSingle;
