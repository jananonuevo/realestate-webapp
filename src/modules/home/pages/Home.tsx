import { HeroSection } from '@/modules/home/components/HeroSection'
import { DeveloperSection } from '@/modules/home/components/DeveloperSection'
import { ProjectsGrid } from '@/modules/home/components/ProjectsGrid'
import { AboutMeSection } from '@/modules/home/components/AboutMeSection'

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HeroSection />
      <DeveloperSection />
      <ProjectsGrid />
      <AboutMeSection />
    </div>
  )
}
