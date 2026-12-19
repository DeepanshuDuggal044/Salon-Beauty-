import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../data/studioConfig';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, items.length]);

  return (
    <section id="gallery" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              Visual Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-3">
              Beauty Gallery
            </h2>
            <p className="text-sm sm:text-base text-[#6B5D55] leading-relaxed">
              A glimpse into our sunlit atelier, hair artistry, bridal finishes, nail details, and calm treatment rooms. Select any photograph to view in full detail.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${item.title} (${item.category}) in lightbox`}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E6DCD2] bg-[#F3ECE4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08952]"
            >
              <SafeImage
                src={item.image}
                alt={`${item.title} — ${item.caption}`}
                objectPosition={item.objectPosition}
                loading="lazy"
                fallbackLabel={item.category}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1D1613]/80 via-[#1D1613]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
              />

              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFDF9]/90 text-[#261E1B] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#E6D4BC] mb-1">
                  {item.category}
                </p>
                <h3 className="font-serif text-xl text-[#FFFDF9] font-medium">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.title} gallery preview`}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-[#1A1411]/94 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E6DCD2] bg-[#FAF7F2]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E6C3B]">
                  {selectedItem.category} · {selectedIndex + 1} / {items.length}
                </p>
                <h3 className="font-serif text-xl font-medium text-[#261E1B]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 inline-flex items-center justify-center text-[#261E1B] hover:bg-[#F3ECE4] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1D1613] aspect-[16/10] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={selectedItem.image}
                alt={`${selectedItem.title} — ${selectedItem.caption}`}
                objectPosition={selectedItem.objectPosition}
                loading="eager"
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#261E1B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFDF9]/90 hover:bg-[#FFFDF9] text-[#261E1B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 bg-[#FAF7F2] border-t border-[#E6DCD2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-[#6B5D55]">{selectedItem.caption}</p>
              <span className="text-xs text-[#8E6C3B] whitespace-nowrap">
                Use arrow keys or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
