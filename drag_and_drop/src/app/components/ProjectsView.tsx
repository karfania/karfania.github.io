import { motion } from "motion/react";
import { BlockData } from "./FloatingBlock";
import { useState } from "react";

interface ProjectsViewProps {
  projects: BlockData[];
}

export function ProjectsView({ projects }: ProjectsViewProps) {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="border-2 border-foreground p-2 mb-6 bg-foreground text-background">
          <h1 className="text-sm">PROJECTS.DIR — {projects.length} FILES</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="border-2 border-foreground hover:bg-secondary cursor-pointer"
              onClick={() =>
                setSelectedProject(selectedProject === project.id ? null : project.id)
              }
            >
              <div className="border-b-2 border-foreground p-2 bg-secondary flex justify-between items-center">
                <span className="text-xs">
                  {selectedProject === project.id ? "▼" : "▶"} {project.title}
                </span>
                <span className="text-[10px] text-muted-foreground">{project.year}</span>
              </div>
              <div className="p-3">
                <div className="text-xs mb-3 leading-relaxed line-clamp-2">
                  {project.subtitle}
                </div>
                {project.tags && (
                  <div className="flex gap-1 flex-wrap">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="border border-foreground px-1 text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              {selectedProject === project.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="border-t-2 border-foreground p-3 bg-background"
                >
                  <div className="text-xs mb-3 leading-relaxed">{project.content}</div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ x: 2, y: 2 }}
                      className="border border-foreground px-2 py-1 text-[10px] hover:bg-foreground hover:text-background"
                    >
                      [DEMO]
                    </motion.button>
                    <motion.button
                      whileHover={{ x: 2, y: 2 }}
                      className="border border-foreground px-2 py-1 text-[10px] hover:bg-foreground hover:text-background"
                    >
                      [CODE]
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="border-2 border-foreground">
          <div className="border-b-2 border-foreground p-2 bg-secondary">
            <h3 className="text-xs">PROJECT_LIST.TXT</h3>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="text-left p-2 border-r-2 border-foreground">#</th>
                <th className="text-left p-2 border-r-2 border-foreground">NAME</th>
                <th className="text-left p-2 border-r-2 border-foreground hidden md:table-cell">
                  DESCRIPTION
                </th>
                <th className="text-left p-2 border-r-2 border-foreground hidden sm:table-cell">
                  YEAR
                </th>
                <th className="text-left p-2">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <tr
                  key={project.id}
                  className="border-b-2 border-foreground last:border-b-0 hover:bg-secondary"
                >
                  <td className="p-2 border-r-2 border-foreground">{index + 1}</td>
                  <td className="p-2 border-r-2 border-foreground">{project.title}</td>
                  <td className="p-2 border-r-2 border-foreground hidden md:table-cell">
                    {project.subtitle}
                  </td>
                  <td className="p-2 border-r-2 border-foreground hidden sm:table-cell">
                    {project.year}
                  </td>
                  <td className="p-2">
                    <span className="flex items-center gap-1">
                      <span className="blink text-red-600">●</span> LIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-foreground p-3 text-center">
            <div className="text-lg mb-1">{projects.length}</div>
            <div className="text-xs text-muted-foreground">PROJECTS</div>
          </div>
          <div className="border-2 border-foreground p-3 text-center">
            <div className="text-lg mb-1">
              {new Set(projects.flatMap((p) => p.tags || [])).size}
            </div>
            <div className="text-xs text-muted-foreground">TECHNOLOGIES</div>
          </div>
          <div className="border-2 border-foreground p-3 text-center">
            <div className="text-lg mb-1">50K+</div>
            <div className="text-xs text-muted-foreground">LINES_CODE</div>
          </div>
          <div className="border-2 border-foreground p-3 text-center">
            <div className="text-lg mb-1">99%</div>
            <div className="text-xs text-muted-foreground">UPTIME</div>
          </div>
        </div>
      </div>
    </div>
  );
}
