import { motion } from "motion/react";
import { BlockData } from "./FloatingBlock";
import { useState } from "react";

interface PhotosViewProps {
  photos: BlockData[];
}

export function PhotosView({ photos }: PhotosViewProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="border-2 border-foreground p-2 mb-6 bg-foreground text-background">
          <h1 className="text-sm">PHOTOS.JPG — {photos.length} IMAGES</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="border-2 border-foreground cursor-pointer hover:border-red-600"
              onClick={() => setSelectedPhoto(selectedPhoto === photo.id ? null : photo.id)}
            >
              <div className="aspect-square bg-secondary flex items-center justify-center">
                {photo.image ? (
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center text-xs">
                    <div className="text-2xl mb-2">📷</div>
                    <div>{photo.title}</div>
                  </div>
                )}
              </div>
              <div className="border-t-2 border-foreground p-2 bg-background">
                <div className="text-xs truncate">{photo.title}</div>
                {photo.subtitle && (
                  <div className="text-[10px] text-muted-foreground truncate">
                    {photo.subtitle}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-background bg-opacity-95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div className="border-2 border-foreground max-w-4xl w-full bg-background">
              <div className="border-b-2 border-foreground p-2 bg-secondary flex justify-between items-center">
                <span className="text-xs">
                  {photos.find((p) => p.id === selectedPhoto)?.title}
                </span>
                <button className="text-xs hover:underline" onClick={() => setSelectedPhoto(null)}>
                  [CLOSE]
                </button>
              </div>
              <div className="p-4">
                <div className="aspect-video bg-secondary flex items-center justify-center mb-4">
                  {photos.find((p) => p.id === selectedPhoto)?.image ? (
                    <img
                      src={photos.find((p) => p.id === selectedPhoto)?.image}
                      alt={photos.find((p) => p.id === selectedPhoto)?.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div className="text-4xl">📷</div>
                  )}
                </div>
                <div className="text-xs">
                  {photos.find((p) => p.id === selectedPhoto)?.content}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="border-2 border-foreground p-4 text-xs">
          <div className="mb-2">📊 GALLERY_STATS:</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-muted-foreground">Total Photos:</div>
              <div className="text-lg">{photos.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Categories:</div>
              <div className="text-lg">{new Set(photos.map((p) => p.subtitle)).size}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Format:</div>
              <div className="text-lg">JPG/PNG</div>
            </div>
            <div>
              <div className="text-muted-foreground">Updated:</div>
              <div className="text-lg">2024</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
