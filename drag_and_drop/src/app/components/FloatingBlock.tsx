import { motion } from "motion/react";
import { useState } from "react";

export interface BlockData {
  id: string;
  type: "name" | "project" | "experience" | "photo" | "skill" | "contact";
  title: string;
  subtitle?: string;
  content?: string;
  x: number;
  y: number;
  connections?: string[];
  image?: string;
  tags?: string[];
  year?: string;
  link?: string;
}

interface FloatingBlockProps {
  block: BlockData;
  scale: number;
  onClick?: () => void;
}

export function FloatingBlock({ block, scale, onClick }: FloatingBlockProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getBlockColor = () => {
    switch (block.type) {
      case "name":
        return "bg-foreground text-background border-foreground";
      case "project":
        return "bg-background text-foreground border-foreground";
      case "experience":
        return "bg-background text-foreground border-foreground";
      case "photo":
        return "bg-background border-foreground";
      case "skill":
        return "bg-background text-foreground border-foreground";
      case "contact":
        return "bg-background text-foreground border-foreground";
      default:
        return "bg-background text-foreground border-foreground";
    }
  };

  const getBlockSize = () => {
    if (block.type === "name") return "w-64 h-64";
    if (block.type === "photo") return "w-48 h-48";
    return "w-40 h-40";
  };

  return (
    <motion.div
      style={{
        position: "absolute",
        left: block.x,
        top: block.y,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: Math.random() * 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.05, rotate: isHovered ? 2 : 0 }}
        className={`${getBlockSize()} border-2 ${getBlockColor()} p-4 flex flex-col justify-between text-xs`}
      >
        {block.type === "name" ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-4xl mb-2 text-center leading-tight">
              {block.title}
            </div>
            {block.subtitle && (
              <div className="text-sm text-center opacity-80">{block.subtitle}</div>
            )}
            <div className="mt-4 blink">_</div>
          </div>
        ) : block.type === "photo" ? (
          <div className="h-full flex items-center justify-center">
            {block.image ? (
              <img src={block.image} alt={block.title} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <div className="mb-2">📷</div>
                <div>{block.title}</div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div>
              <div className="mb-1 break-words">
                {block.type === "project" && "▸ "}
                {block.type === "experience" && "● "}
                {block.type === "skill" && "◆ "}
                {block.type === "contact" && "@ "}
                {block.title}
              </div>
              {block.subtitle && (
                <div className="text-muted-foreground text-[10px]">{block.subtitle}</div>
              )}
              {block.year && (
                <div className="text-muted-foreground text-[10px] mt-1">[{block.year}]</div>
              )}
            </div>
            {block.tags && (
              <div className="flex gap-1 flex-wrap mt-2">
                {block.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-[9px] border border-current px-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </motion.div>
      
      {isHovered && block.content && block.type !== "name" && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 mt-2 w-64 border-2 border-foreground bg-background text-foreground p-3 text-xs z-50"
        >
          <div className="mb-2 border-b border-foreground pb-1">{block.title}</div>
          <div className="text-[10px] leading-relaxed">{block.content}</div>
          {block.link && (
            <div className="mt-2 text-[10px] hover:underline">→ VIEW MORE</div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
