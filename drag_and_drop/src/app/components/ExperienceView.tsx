import { motion } from "motion/react";
import { BlockData } from "./FloatingBlock";

interface ExperienceViewProps {
  experiences: BlockData[];
}

export function ExperienceView({ experiences }: ExperienceViewProps) {
  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="border-2 border-foreground p-2 mb-6 bg-foreground text-background">
          <h1 className="text-sm">EXPERIENCE.LOG</h1>
        </div>

        <div className="border-2 border-foreground mb-6">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b-2 border-foreground bg-secondary">
                <th className="text-left p-2 border-r-2 border-foreground">#</th>
                <th className="text-left p-2 border-r-2 border-foreground">POSITION</th>
                <th className="text-left p-2 border-r-2 border-foreground hidden md:table-cell">COMPANY</th>
                <th className="text-left p-2 border-r-2 border-foreground hidden sm:table-cell">YEAR</th>
                <th className="text-left p-2">SKILLS</th>
              </tr>
            </thead>
            <tbody>
              {experiences.map((exp, index) => (
                <motion.tr
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b-2 border-foreground last:border-b-0 hover:bg-secondary"
                >
                  <td className="p-2 border-r-2 border-foreground">{index + 1}</td>
                  <td className="p-2 border-r-2 border-foreground">{exp.title}</td>
                  <td className="p-2 border-r-2 border-foreground hidden md:table-cell">
                    {exp.subtitle}
                  </td>
                  <td className="p-2 border-r-2 border-foreground hidden sm:table-cell">
                    {exp.year}
                  </td>
                  <td className="p-2">
                    <div className="flex gap-1 flex-wrap">
                      {exp.tags?.map((tag) => (
                        <span key={tag} className="border border-foreground px-1 text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="border-2 border-foreground p-4"
            >
              <div className="border-b-2 border-foreground pb-2 mb-3">
                <h3 className="text-sm mb-1">{exp.title}</h3>
                <div className="text-xs text-muted-foreground">
                  {exp.subtitle} • {exp.year}
                </div>
              </div>
              <div className="text-xs mb-3 leading-relaxed">{exp.content}</div>
              {exp.tags && (
                <div className="flex gap-1 flex-wrap">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="border border-foreground px-2 py-1 text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-6 border-2 border-foreground p-4 text-xs">
          <div className="mb-2">📊 STATS:</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-muted-foreground">Total Roles:</div>
              <div className="text-lg">{experiences.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Years Active:</div>
              <div className="text-lg">5+</div>
            </div>
            <div>
              <div className="text-muted-foreground">Companies:</div>
              <div className="text-lg">{new Set(experiences.map((e) => e.subtitle)).size}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Skills Used:</div>
              <div className="text-lg">
                {new Set(experiences.flatMap((e) => e.tags || [])).size}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
