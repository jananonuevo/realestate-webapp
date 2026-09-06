import { useState } from 'react'
import { useProjects } from '@/modules/projects/hooks/useProjects'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { ProjectCard } from '@/modules/projects/components/ProjectCard'
import { Search, Plus } from 'lucide-react'
import { useAuth } from '@/modules/auth/hooks/useAuth'
import { ProjectForm } from '@/modules/projects/components/ProjectForm'

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const debouncedSearch = useDebounce(searchTerm, 400)
  const { user } = useAuth()
  
  const { data: projects, isLoading, error } = useProjects(debouncedSearch)

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4 text-primary">All Projects</h1>
        <p className="text-lg text-muted-foreground mb-8">Browse through our complete catalog of prime real estate locations.</p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              className="flex h-12 w-full rounded-full border border-input bg-background px-4 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 shadow-sm transition-shadow hover:shadow-md"
              placeholder="Search projects by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {user && (
            <button 
              onClick={() => setIsAdding(true)}
              className="h-12 px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              <Plus size={20} />
              Add Project
            </button>
          )}
        </div>
      </div>

      {isAdding && (
        <ProjectForm onClose={() => setIsAdding(false)} />
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="rounded-xl border bg-card h-[380px] w-full" />
          ))}
        </div>
      ) : error ? (
        <div className="p-8 text-center text-destructive bg-destructive/10 rounded-xl">Failed to load projects.</div>
      ) : !projects?.length ? (
        <div className="text-center py-20 bg-muted rounded-xl flex flex-col items-center">
          <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-xl font-medium mb-2">No projects found</h3>
          <p className="text-muted-foreground">We couldn't find any projects matching "{searchTerm}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
