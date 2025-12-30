import { motion } from "motion/react";
import { useState } from "react";

interface TopNavProps {
  currentView: "canvas" | "experience" | "projects" | "photos" | "contact";
  onNavigate: (view: "canvas" | "experience" | "projects" | "photos" | "contact") => void;
}

export function TopNav({ currentView, onNavigate }: TopNavProps) {
  const [time, setTime] = useState(new Date());

  // Update time every second
  setInterval(() => setTime(new Date()), 1000);

  const navItems = [
    { id: "canvas" as const, label: "[EXPLORE]" },
    { id: "experience" as const, label: "[EXPERIENCE]" },
    { id: "projects" as const, label: "[PROJECTS]" },
    { id: "photos" as const, label: "[PHOTOS]" },
    { id: "contact" as const, label: "[CONTACT]" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-foreground bg-background">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => onNavigate("canvas")}
            className="text-xs hover:underline flex items-center gap-1"
            whileTap={{ scale: 0.95 }}
          >
            <span className="blink text-red-600">●</span> PORTFOLIO.SYS
          </motion.button>
          <span className="text-xs text-muted-foreground">|</span>
          <span className="text-xs">
            {time.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            })}
          </span>
        </div>

        <div className="flex gap-6">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-xs hover:underline ${
                currentView === item.id ? "underline" : ""
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.button>
          ))}
        </div>
      </div>
    </nav>
  );
}
