import { useRef, useState, type ChangeEvent } from 'react';
import { Check, Pencil, RotateCcw, Upload, X } from 'lucide-react';
import type { FriendProfile } from '../data/profiles';
import {
  CornerTape,
  FourPointStar,
  NotebookSketch,
  PaperPlaneSketch,
} from './CollegeDoodles';

interface PolaroidCardProps {
  profile: FriendProfile;
  customPhotoUrl: string | null;
  onUpdateName: (name: string) => void;
  onUploadPhoto: (dataUrl: string) => void;
  onResetPhoto: () => void;
}

export function PolaroidCard({
  profile,
  customPhotoUrl,
  onUpdateName,
  onUploadPhoto,
  onResetPhoto,
}: PolaroidCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(
    profile.isDefaultName ? '' : profile.name,
  );
  const [uploadError, setUploadError] = useState('');

  const effectivePhoto = customPhotoUrl || profile.photoUrl;
  const shouldCropAnimeFrame = !customPhotoUrl && Boolean(profile.cropDefaultFrame);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageFailed(false);
        setUploadError('');
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveName = () => {
    onUpdateName(draftName.trim());
    setIsEditingName(false);
  };

  return (
    <div className="relative flex flex-col items-center lg:items-start">
      {/* Subtle college-themed illustrations orbiting the Polaroid */}
      <NotebookSketch className="pointer-events-none absolute -left-5 -top-6 hidden h-12 w-12 -rotate-12 text-[#E5C890]/40 sm:block" />
      <PaperPlaneSketch className="pointer-events-none absolute -bottom-5 right-0 hidden h-11 w-14 rotate-6 text-[#C9B8EE]/35 sm:block" />
      <FourPointStar className="pointer-events-none absolute -right-3 top-14 hidden h-4 w-4 text-[#E5C890]/65 sm:block" />

      {/* Authentic warm ivory Polaroid frame */}
      <div className="group relative w-full max-w-[360px] -rotate-1 rounded-[4px] bg-[#F8F4EC] p-4 pb-6 text-[#1E1A3A] shadow-[0_24px_60px_rgba(4,7,18,0.55)] transition-transform duration-300 ease-out hover:rotate-0">
        {/* Top vellum masking tape */}
        <CornerTape className="absolute -top-3.5 left-1/2 -translate-x-1/2 rotate-2" />

        {/* Square instant-film photograph container */}
        <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#161B33]">
          {effectivePhoto && !imageFailed ? (
            <img
              src={effectivePhoto}
              alt={
                customPhotoUrl
                  ? `Photograph of ${profile.name}`
                  : profile.photoAlt
              }
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className={
                shouldCropAnimeFrame
                  ? 'h-full w-full object-cover scale-[1.38] translate-y-[2.8%] transition-transform duration-500 ease-out group-hover:scale-[1.41]'
                  : 'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
              }
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1A2142] via-[#28214D] to-[#121830] p-6 text-center text-[#F5F2EB]">
              <FourPointStar className="mb-3 h-8 w-8 text-[#E5C890]" />
              <p className="font-serif text-2xl font-medium">{profile.name}</p>
              <p className="mt-1 text-xs text-[#F5F2EB]/65">
                {profile.relationship}
              </p>
            </div>
          )}

          {/* Soft subtle bottom film sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A0F20]/30 to-transparent"
          />
        </div>

        {/* Polaroid bottom caption margin */}
        <div className="mt-5 px-1">
          {isEditingName ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                autoFocus
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveName();
                  if (e.key === 'Escape') {
                    setDraftName(profile.isDefaultName ? '' : profile.name);
                    setIsEditingName(false);
                  }
                }}
                placeholder="Enter his name"
                aria-label="Edit friend name"
                className="min-w-0 flex-1 rounded border border-[#2A224F]/25 bg-white px-2.5 py-1.5 font-serif text-xl text-[#1E1A3A] placeholder:text-[#1E1A3A]/40 focus:border-[#2A224F] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveName}
                aria-label="Save name"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#1E1A3A] text-[#F8F4EC] transition-colors hover:bg-[#2A224F]"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftName(profile.isDefaultName ? '' : profile.name);
                  setIsEditingName(false);
                }}
                aria-label="Cancel editing name"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#1E1A3A]/20 text-[#1E1A3A]/70 transition-colors hover:bg-[#1E1A3A]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="truncate font-serif text-2xl font-semibold tracking-tight text-[#1E1A3A]">
                {profile.name}
              </h3>
              <span className="shrink-0 text-xs tabular-nums text-[#4A4369]">
                {profile.yearLabel}
              </span>
            </div>
          )}

          <div className="mt-1 flex items-center gap-2 text-xs text-[#544C73]">
            <span>{profile.relationship}</span>
            <span aria-hidden="true">·</span>
            <span>{customPhotoUrl ? 'Uploaded photo' : 'Anime portrait'}</span>
          </div>
        </div>
      </div>

      {/* Subtle utility controls directly below Polaroid (never overlapping image) */}
      <div className="mt-6 flex w-full max-w-[360px] flex-wrap items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload custom photo"
        />

        <button
          type="button"
          onClick={() => {
            setDraftName(profile.isDefaultName ? '' : profile.name);
            setIsEditingName(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5C890]/25 bg-[#161B33] px-3.5 py-2 text-xs font-medium text-[#F5F2EB]/90 transition-colors hover:border-[#E5C890]/55 hover:text-[#E5C890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890] whitespace-nowrap shrink-0"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>{profile.isDefaultName ? 'Set Name' : 'Edit Name'}</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5C890]/25 bg-[#161B33] px-3.5 py-2 text-xs font-medium text-[#F5F2EB]/90 transition-colors hover:border-[#E5C890]/55 hover:text-[#E5C890] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890] whitespace-nowrap shrink-0"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>Upload Photo</span>
        </button>

        {customPhotoUrl && (
          <button
            type="button"
            onClick={() => {
              setImageFailed(false);
              onResetPhoto();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#F5F2EB]/65 transition-colors hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Use Anime Art</span>
          </button>
        )}
      </div>

      {uploadError && (
        <p className="mt-2 w-full max-w-[360px] text-xs text-[#F5A89A]" role="alert">
          {uploadError}
        </p>
      )}
    </div>
  );
}
