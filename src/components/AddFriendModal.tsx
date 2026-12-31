import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { ConstellationPosition, FriendProfile } from '../data/profiles';

interface AddFriendModalProps {
  isOpen: boolean;
  slotId: string | null;
  position: ConstellationPosition | null;
  onClose: () => void;
  onAdd: (profile: FriendProfile) => void;
}

export function AddFriendModal({
  isOpen,
  slotId,
  position,
  onClose,
  onAdd,
}: AddFriendModalProps) {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [envelopeTitle, setEnvelopeTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');
  const [finalQuote, setFinalQuote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !slotId || !position) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedLetter = letterBody.trim();

    if (!trimmedName) {
      setError('Please enter a name for this star.');
      return;
    }
    if (!trimmedLetter) {
      setError('Please write a short note for this time capsule.');
      return;
    }

    const paragraphs = trimmedLetter
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newProfile: FriendProfile = {
      id: slotId,
      name: trimmedName,
      from: 'Harshal N Raj',
      relationship: relationship.trim() || 'A valued friend.',
      envelopeTitle:
        envelopeTitle.trim() ||
        'A quiet note saved for the turn of the year.',
      photoUrl: '',
      photoAlt: `Portrait for ${trimmedName}`,
      photoCaption: `${trimmedName} · 2027`,
      yearLabel: '2026 — 2027',
      memoryNotes: [],
      letterParagraphs: paragraphs,
      signOffGreeting: 'Warm wishes,',
      signOffName: 'Harshal N Raj',
      finalQuote:
        finalQuote.trim() ||
        'Good company makes every chapter brighter.',
      constellation: position,
    };

    onAdd(newProfile);
    setName('');
    setRelationship('');
    setEnvelopeTitle('');
    setLetterBody('');
    setFinalQuote('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060914]/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-friend-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#E5C890]/20 bg-[#121830] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.06em] text-[#E5C890]">
              Friendship Constellation
            </p>
            <h2
              id="add-friend-title"
              className="mt-1 font-serif text-3xl font-medium text-[#F5F2EB]"
            >
              Add a separate capsule
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#F5F2EB]/70 transition-colors hover:bg-[#2A224F] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#F5F2EB]/65">
          This profile is stored independently in your browser and stays completely separate from other letters.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="friend-name"
                className="block text-xs font-medium text-[#F5F2EB]/80"
              >
                Friend&apos;s name
              </label>
              <input
                id="friend-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Enter name"
                className="mt-1.5 w-full rounded-lg border border-[#E5C890]/20 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#E5C890] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="friend-relationship"
                className="block text-xs font-medium text-[#F5F2EB]/80"
              >
                Relationship
              </label>
              <input
                id="friend-relationship"
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="e.g. Childhood friend"
                className="mt-1.5 w-full rounded-lg border border-[#E5C890]/20 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#E5C890] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="friend-envelope"
              className="block text-xs font-medium text-[#F5F2EB]/80"
            >
              Envelope title
            </label>
            <input
              id="friend-envelope"
              type="text"
              value={envelopeTitle}
              onChange={(e) => setEnvelopeTitle(e.target.value)}
              placeholder="A line printed on the front of the envelope"
              className="mt-1.5 w-full rounded-lg border border-[#E5C890]/20 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#E5C890] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="friend-letter"
              className="block text-xs font-medium text-[#F5F2EB]/80"
            >
              Personalized letter
            </label>
            <textarea
              id="friend-letter"
              rows={4}
              value={letterBody}
              onChange={(e) => {
                setLetterBody(e.target.value);
                setError('');
              }}
              placeholder="Write your New Year 2027 note..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#E5C890]/20 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#E5C890] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="friend-quote"
              className="block text-xs font-medium text-[#F5F2EB]/80"
            >
              Closing quote (optional)
            </label>
            <input
              id="friend-quote"
              type="text"
              value={finalQuote}
              onChange={(e) => setFinalQuote(e.target.value)}
              placeholder="A final line beneath the letter"
              className="mt-1.5 w-full rounded-lg border border-[#E5C890]/20 bg-[#0A0F20] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/35 focus:border-[#E5C890] focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-[#F5A89A]" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#F5F2EB]/75 transition-colors hover:text-[#F5F2EB]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#E5C890] px-5 py-2.5 text-sm font-semibold text-[#0A0F20] transition-colors hover:bg-[#EDD6A8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121830]"
            >
              Save Star Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
