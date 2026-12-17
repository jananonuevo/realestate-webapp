import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { useProjects } from '@/modules/projects/hooks/useProjects'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { ProjectCard } from '@/modules/projects/components/ProjectCard'
import { ProjectForm } from '@/modules/projects/components/ProjectForm'
import { useAuth } from '@/modules/auth/hooks/useAuth'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const debouncedSearch = useDebounce(searchTerm, 400)
  const { user } = useAuth()

  const { data: projects, isLoading, error } = useProjects(debouncedSearch)

  const renderProjectsContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="h-[380px] w-full" />
          ))}
        </div>
      )
    }

    if (error) {
      return (
        <Card className="bg-destructive/10 border-destructive/20">
          <CardContent className="p-8 text-center text-destructive">
            Failed to load projects.
          </CardContent>
        </Card>
      )
    }

    if (!projects?.length) {
      return (
        <Card className="bg-muted">
          <CardContent className="py-20 flex flex-col items-center text-center">
            <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-medium mb-2">No projects found</h3>
            <p className="text-muted-foreground">
              We couldn't find any projects matching "{searchTerm}"
            </p>
          </CardContent>
        </Card>
      )
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4 text-primary">
          All Projects
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Browse through our complete catalog of prime real estate locations.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              className="h-12 rounded-full pl-10 shadow-sm hover:shadow-md transition-shadow"
              placeholder="Search projects by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {user && (
            <Button
              size="lg"
              onClick={() => setIsAdding(true)}
              className="h-12 rounded-full font-semibold shadow-lg hover:shadow-primary/25"
            >
              <Plus size={20} />
              Add Project
            </Button>
          )}
        </div>
      </div>

      {isAdding && <ProjectForm onClose={() => setIsAdding(false)} />}

      {renderProjectsContent()}
    </div>
  )
}
