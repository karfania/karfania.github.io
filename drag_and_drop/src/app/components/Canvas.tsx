import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { FloatingBlock, BlockData } from "./FloatingBlock";

interface CanvasProps {
  blocks: BlockData[];
  onBlockClick?: (block: BlockData) => void;
}

export function Canvas({ blocks, onBlockClick }: CanvasProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scale] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });

  // Center the view on the name block on mount
  useEffect(() => {
    const nameBlock = blocks.find((b) => b.type === "name");
    if (nameBlock && canvasRef.current) {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      const offsetX = viewportWidth / 2 - nameBlock.x - 128; // 128 is half of block width (256/2)
      const offsetY = viewportHeight / 2 - nameBlock.y - 128;
      
      setPosition({ x: offsetX, y: offsetY });
      setCenterOffset({ x: offsetX, y: offsetY });
    }
  }, [blocks]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.floating-block')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleRecenter = () => {
    setPosition(centerOffset);
  };

  // Draw connections between blocks
  const renderConnections = () => {
    const lines: JSX.Element[] = [];
    
    blocks.forEach((block) => {
      if (block.connections) {
        block.connections.forEach((targetId) => {
          const targetBlock = blocks.find((b) => b.id === targetId);
          if (targetBlock) {
            const startX = block.x + (block.type === "name" ? 128 : block.type === "photo" ? 96 : 80);
            const startY = block.y + (block.type === "name" ? 128 : block.type === "photo" ? 96 : 80);
            const endX = targetBlock.x + (targetBlock.type === "name" ? 128 : targetBlock.type === "photo" ? 96 : 80);
            const endY = targetBlock.y + (targetBlock.type === "name" ? 128 : targetBlock.type === "photo" ? 96 : 80);
            
            lines.push(
              <line
                key={`${block.id}-${targetId}`}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#ff0000"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.6"
              />
            );
          }
        });
      }
    });
    
    return lines;
  };

  return (
    <div
      ref={canvasRef}
      className="fixed inset-0 overflow-hidden bg-background cursor-move"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "tween", duration: isDragging ? 0 : 0.3 }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* SVG for connection lines */}
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          {renderConnections()}
        </svg>

        {/* Floating blocks */}
        {blocks.map((block) => (
          <div key={block.id} className="floating-block">
            <FloatingBlock
              block={block}
              scale={scale}
              onClick={() => onBlockClick?.(block)}
            />
          </div>
        ))}
      </motion.div>

      {/* Controls */}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRecenter}
          className="border-2 border-foreground bg-background text-foreground px-3 py-2 text-xs hover:bg-foreground hover:text-background"
        >
          [RECENTER]
        </motion.button>
      </div>

      {/* Instructions */}
      <div className="fixed bottom-4 left-4 border-2 border-foreground bg-background text-foreground px-3 py-2 text-xs max-w-xs">
        <div className="mb-1">CONTROLS:</div>
        <div className="text-[10px] text-muted-foreground">
          • CLICK + DRAG to explore<br />
          • HOVER blocks for details<br />
          • CLICK blocks to interact
        </div>
      </div>

      {/* Coordinates display */}
      <div className="fixed top-16 right-4 border-2 border-foreground bg-background text-foreground px-3 py-2 text-xs">
        <div className="text-[10px]">
          X: {Math.round(-position.x + centerOffset.x)}<br />
          Y: {Math.round(-position.y + centerOffset.y)}
        </div>
      </div>
    </div>
  );
}
