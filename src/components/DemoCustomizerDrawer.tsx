import { useState, type ChangeEvent } from 'react';
import { Check, ImagePlus, RotateCcw, X } from 'lucide-react';
import type { StudioConfig } from '../data/studioConfig';
import { formatFileSize, optimizeImageFile } from '../utils/imageOptimizer';

interface DemoCustomizerDrawerProps {
  isOpen: boolean;
  config: StudioConfig;
  onUpdateConfig: (next: StudioConfig) => void;
  onResetConfig: () => void;
  onClose: () => void;
}

export function DemoCustomizerDrawer({
  isOpen,
  config,
  onUpdateConfig,
  onResetConfig,
  onClose,
}: DemoCustomizerDrawerProps) {
  const [uploadTarget, setUploadTarget] = useState<'hero' | 'about' | string>('hero');
  const [optimizationNote, setOptimizationNote] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setUploadError(null);
    setOptimizationNote(null);

    try {
      const result = await optimizeImageFile(file, { maxDimension: 1600, quality: 0.84 });

      if (uploadTarget === 'hero') {
        onUpdateConfig({ ...config, heroImage: result.dataUrl });
      } else if (uploadTarget === 'about') {
        onUpdateConfig({ ...config, aboutImage: result.dataUrl });
      } else if (uploadTarget.startsWith('staff:')) {
        const staffId = uploadTarget.replace('staff:', '');
        onUpdateConfig({
          ...config,
          staff: config.staff.map((member) =>
            member.id === staffId ? { ...member, customPhotoUrl: result.dataUrl } : member
          ),
        });
      }

      const savings = Math.max(
        0,
        Math.round(((result.originalBytes - result.optimizedBytes) / result.originalBytes) * 100)
      );
      setOptimizationNote(
        `Optimized to ${result.width}×${result.height} ${result.format} (${formatFileSize(
          result.originalBytes
        )} → ${formatFileSize(result.optimizedBytes)}, ${savings}% smaller).`
      );
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to optimize image.');
    } finally {
      setIsProcessing(false);
      event.target.value = '';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customise Salon Demo Content"
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1411]/70"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FAF7F2] h-full overflow-y-auto border-l border-[#E6DCD2] shadow-2xl flex flex-col"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FAF7F2] border-b border-[#E6DCD2]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E6C3B]">
              Client Preview Tools
            </p>
            <h2 className="font-serif text-xl font-medium text-[#261E1B]">
              Customise Salon Demo
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customiser"
            className="w-9 h-9 inline-flex items-center justify-center text-[#261E1B] hover:bg-[#F3ECE4] rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8 flex-1">
          {/* Brand & Contact Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#8E6C3B]">
              Studio Identity &amp; Contact
            </h3>
            <div>
              <label className="block text-xs font-medium text-[#261E1B] mb-1">
                Studio Name
              </label>
              <input
                type="text"
                value={config.brandName}
                onChange={(e) => onUpdateConfig({ ...config, brandName: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#261E1B] mb-1">
                Salon Address
              </label>
              <input
                type="text"
                value={config.contact.addressLine1}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    contact: { ...config.contact, addressLine1: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#261E1B] mb-1">
                  Phone Display
                </label>
                <input
                  type="text"
                  value={config.contact.phoneDisplay}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      contact: { ...config.contact, phoneDisplay: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#261E1B] mb-1">
                  WhatsApp Digits
                </label>
                <input
                  type="text"
                  value={config.contact.whatsappNumber}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      contact: { ...config.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm tabular-nums"
                />
              </div>
            </div>
          </div>

          {/* Package Sample Prices */}
          <div className="space-y-3 pt-6 border-t border-[#E6DCD2]">
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#8E6C3B]">
              Editable Package Prices
            </h3>
            {config.packages.map((pkg) => (
              <div key={pkg.id} className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#261E1B] truncate">{pkg.name}</span>
                <input
                  type="text"
                  value={pkg.samplePrice}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      packages: config.packages.map((item) =>
                        item.id === pkg.id ? { ...item, samplePrice: e.target.value } : item
                      ),
                    })
                  }
                  className="w-24 px-2.5 py-1.5 text-sm text-right bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm tabular-nums"
                />
              </div>
            ))}
          </div>

          {/* Automatic Image Optimization & Upload */}
          <div className="space-y-4 pt-6 border-t border-[#E6DCD2]">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#8E6C3B] mb-1">
                Photo Upload &amp; Auto-Compression
              </h3>
              <p className="text-xs text-[#6B5D55]">
                Uploaded salon or staff photos are automatically resized (max 1600px) and compressed in-browser while maintaining sharp quality.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#261E1B] mb-1">
                Target Image Slot
              </label>
              <select
                value={uploadTarget}
                onChange={(e) => setUploadTarget(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FFFDF9] border border-[#D9CDC1] rounded-sm"
              >
                <option value="hero">Hero Background Image</option>
                <option value="about">About Studio Interior Image</option>
                {config.staff.map((member) => (
                  <option key={member.id} value={`staff:${member.id}`}>
                    Staff Photo: {member.name}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center justify-center gap-2 w-full py-3 px-4 border border-dashed border-[#B08952] bg-[#FFFDF9] hover:bg-[#F3ECE4] text-xs font-medium uppercase tracking-[0.06em] text-[#261E1B] rounded-sm cursor-pointer transition-colors">
              <ImagePlus className="w-4 h-4 text-[#8E6C3B]" aria-hidden="true" />
              <span>{isProcessing ? 'Optimizing Image…' : 'Upload & Optimize Photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isProcessing}
                className="sr-only"
              />
            </label>

            {optimizationNote && (
              <p className="flex items-start gap-2 text-xs text-[#261E1B] bg-[#EFE7DB] p-3 rounded-sm">
                <Check className="w-4 h-4 text-[#8E6C3B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{optimizationNote}</span>
              </p>
            )}

            {uploadError && (
              <p className="text-xs text-[#A63A3A] bg-[#F8E7E7] p-3 rounded-sm">
                {uploadError}
              </p>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-[#E6DCD2] bg-[#FFFDF9] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetConfig();
              setOptimizationNote(null);
              setUploadError(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#6B5D55] hover:text-[#261E1B] border border-[#D9CDC1] rounded-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] bg-[#261E1B] text-[#FFFDF9] rounded-sm cursor-pointer"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
