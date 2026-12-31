import {
  CONSTELLATION_EDGES,
  CONSTELLATION_OPEN_SLOTS,
  type ConstellationPosition,
  type FriendProfile,
} from '../data/profiles';

interface FriendshipConstellationProps {
  profiles: FriendProfile[];
  activeProfileId: string;
  onSelectProfile: (profileId: string) => void;
  onOpenSlot: (slotId: string, position: ConstellationPosition) => void;
}

const AMBIENT_STARS = [
  { x: 74, y: 66, r: 1.4, delay: '0s' },
  { x: 148, y: 120, r: 1.1, delay: '1.2s' },
  { x: 268, y: 74, r: 1.5, delay: '0.6s' },
  { x: 294, y: 318, r: 1.2, delay: '1.9s' },
  { x: 422, y: 62, r: 1.1, delay: '2.4s' },
  { x: 452, y: 294, r: 1.6, delay: '0.9s' },
  { x: 562, y: 78, r: 1.2, delay: '1.6s' },
  { x: 604, y: 326, r: 1.4, delay: '0.3s' },
  { x: 734, y: 68, r: 1.3, delay: '2.1s' },
  { x: 758, y: 316, r: 1.1, delay: '1.1s' },
  { x: 882, y: 102, r: 1.5, delay: '0.7s' },
  { x: 924, y: 274, r: 1.2, delay: '2.6s' },
  { x: 112, y: 306, r: 1.3, delay: '1.5s' },
  { x: 586, y: 238, r: 1, delay: '2.8s' },
  { x: 382, y: 222, r: 1, delay: '0.4s' },
  { x: 846, y: 162, r: 1.1, delay: '1.8s' },
];

export function FriendshipConstellation({
  profiles,
  activeProfileId,
  onSelectProfile,
  onOpenSlot,
}: FriendshipConstellationProps) {
  const profileById = new Map<string, FriendProfile>(
    profiles.map((p) => [p.id, p]),
  );

  const nodePositions = new Map<string, ConstellationPosition>();
  profiles.forEach((p) => nodePositions.set(p.id, p.constellation));
  CONSTELLATION_OPEN_SLOTS.forEach((s) => {
    if (!nodePositions.has(s.id)) {
      nodePositions.set(s.id, s.position);
    }
  });

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5C890]/15 bg-[#0B1024]/65 backdrop-blur-[2px]">
        <svg
          viewBox="0 0 1000 380"
          role="img"
          aria-label="Interactive friendship constellation map"
          className="block h-auto w-full"
        >
          <defs>
            <radialGradient id="activeStarGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E5C890" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#A58AE2" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0A0F20" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="slotStarGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C9B8EE" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0A0F20" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient stars */}
          {AMBIENT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#F5F2EB"
              className="animate-twinkle"
              style={{
                animationDelay: star.delay,
                transformOrigin: `${star.x}px ${star.y}px`,
              }}
            />
          ))}

          {/* Constellation hairline connections */}
          {CONSTELLATION_EDGES.map((edge) => {
            const from = nodePositions.get(edge.from);
            const to = nodePositions.get(edge.to);
            if (!from || !to) return null;
            const connectsActive =
              edge.from === activeProfileId || edge.to === activeProfileId;
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={connectsActive ? '#E5C890' : '#9B89C9'}
                strokeOpacity={connectsActive ? 0.52 : 0.25}
                strokeWidth={connectsActive ? 1.4 : 1}
                strokeDasharray={connectsActive ? undefined : '4 6'}
              />
            );
          })}

          {/* Open / unassigned constellation stars */}
          {CONSTELLATION_OPEN_SLOTS.map((slot) => {
            const filledProfile = profileById.get(slot.id);
            if (filledProfile) return null;

            return (
              <g
                key={slot.id}
                role="button"
                tabIndex={0}
                aria-label={`Add a separate friend profile to star slot ${slot.id}`}
                onClick={() => onOpenSlot(slot.id, slot.position)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenSlot(slot.id, slot.position);
                  }
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <circle
                  cx={slot.position.x}
                  cy={slot.position.y}
                  r="34"
                  fill="url(#slotStarGlow)"
                  className="opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                />
                <circle
                  cx={slot.position.x}
                  cy={slot.position.y}
                  r="14"
                  fill="transparent"
                  stroke="#C9B8EE"
                  strokeOpacity="0.28"
                  strokeDasharray="3 4"
                  className="transition-all duration-200 group-hover:stroke-[#C9B8EE]/75"
                />
                <circle
                  cx={slot.position.x}
                  cy={slot.position.y}
                  r="4"
                  fill="#D6CBEF"
                  fillOpacity="0.7"
                  className="transition-transform duration-200 group-hover:scale-125"
                  style={{
                    transformOrigin: `${slot.position.x}px ${slot.position.y}px`,
                  }}
                />
                <text
                  x={slot.position.x}
                  y={slot.position.y + 38}
                  textAnchor="middle"
                  fill="#F5F2EB"
                  fillOpacity="0.52"
                  fontSize="12"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  className="transition-opacity duration-200 group-hover:opacity-95"
                >
                  + Add star
                </text>
              </g>
            );
          })}

          {/* Active & saved friend star nodes */}
          {profiles.map((profile) => {
            const isActive = profile.id === activeProfileId;
            const { x, y } = profile.constellation;
            const displayLabel = profile.isDefaultName
              ? 'Your Classmate'
              : profile.name;

            return (
              <g
                key={profile.id}
                role="button"
                tabIndex={0}
                aria-label={`Open ${displayLabel}'s time capsule profile`}
                onClick={() => onSelectProfile(profile.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProfile(profile.id);
                  }
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 68 : 42}
                  fill="url(#activeStarGlow)"
                  className="transition-opacity duration-300"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 26 : 16}
                  fill="transparent"
                  stroke="#E5C890"
                  strokeOpacity={isActive ? 0.55 : 0.25}
                  strokeWidth="1"
                />
                {/* Crisp four-point star */}
                <path
                  d={`M ${x} ${y - (isActive ? 17 : 11)} C ${x + 1.4} ${y - 4.5}, ${x + 4.5} ${y - 1.4}, ${x + (isActive ? 17 : 11)} ${y} C ${x + 4.5} ${y + 1.4}, ${x + 1.4} ${y + 4.5}, ${x} ${y + (isActive ? 17 : 11)} C ${x - 1.4} ${y + 4.5}, ${x - 4.5} ${y + 1.4}, ${x - (isActive ? 17 : 11)} ${y} C ${x - 4.5} ${y - 1.4}, ${x - 1.4} ${y - 4.5}, ${x} ${y - (isActive ? 17 : 11)} Z`}
                  fill={isActive ? '#E5C890' : '#F5F2EB'}
                  className="transition-transform duration-200 group-hover:scale-110"
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
                <text
                  x={x}
                  y={y + (isActive ? 50 : 38)}
                  textAnchor="middle"
                  fill={isActive ? '#F5F2EB' : '#F5F2EB'}
                  fillOpacity={isActive ? 1 : 0.8}
                  fontSize={isActive ? '18' : '14'}
                  fontWeight={isActive ? '500' : '400'}
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  {displayLabel}
                </text>
                {isActive && (
                  <text
                    x={x}
                    y={y + 70}
                    textAnchor="middle"
                    fill="#E5C890"
                    fontSize="11.5"
                    letterSpacing="0.04em"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {profile.relationship}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Unboxed quiet caption row underneath constellation */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#F5F2EB]/60">
        <div className="flex flex-wrap items-center gap-2">
          <span>Select a glowing star to open its separate capsule</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {profiles.length} {profiles.length === 1 ? 'profile' : 'profiles'}{' '}
            saved
          </span>
        </div>
        <span className="text-[#E5C890]/85">New Year 2027 Edition</span>
      </div>
    </div>
  );
}
