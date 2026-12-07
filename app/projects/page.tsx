import { Metadata } from 'next';
import SectionContainer from '@/components/common/SectionContainer';
import PageHeader from '@/components/common/PageHeader';
import ProjectCards from '@/components/projects/ProjectCard';

export const metadata: Metadata = {
	title: 'Projects | KIST Embodied AGI Research Group',
	description: 'Discover our pioneering research in embodied artificial general intelligence and human-robot interaction at KIST.',
};

export default function ProjectsPage() {
	return (
		<div className="pt-24">
			<SectionContainer>
				<PageHeader
					title="Recent Research Projects"
					description="Explore our research projects on embodied artificial general intelligence and human-robot interaction."
				/>

				<ProjectCards />
			</SectionContainer>
		</div>
	);
}