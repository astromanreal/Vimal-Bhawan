interface FloorplanIllustrationProps {
  variant: 'elder' | 'wing';
}

export function FloorplanIllustration({ variant }: FloorplanIllustrationProps) {
  if (variant === 'elder') {
    return (
      <div className="w-full h-full bg-[#F3F2EE] flex flex-col items-center justify-center p-6 border-b border-[#E5E4DF]">
        <svg
          viewBox="0 0 360 220"
          className="w-full max-w-[300px] text-[#1E3A2F]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="20" width="320" height="180" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
          <line x1="20" y1="150" x2="340" y2="150" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
          <rect x="44" y="42" width="110" height="84" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.7" />
          <rect x="56" y="54" width="36" height="58" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
          <rect x="104" y="54" width="36" height="58" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
          <rect x="186" y="42" width="60" height="62" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.7" />
          <circle cx="216" cy="73" r="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
          <rect x="266" y="42" width="52" height="62" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.7" />
          <text x="99" y="139" textAnchor="middle" fill="#52524E" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
            Ground-Floor Wing
          </text>
          <text x="180" y="178" textAnchor="middle" fill="#141413" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            Shaded Courtyard Veranda · Minimal Steps
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F3F2EE] flex flex-col items-center justify-center p-6 border-b border-[#E5E4DF]">
      <svg
        viewBox="0 0 360 220"
        className="w-full max-w-[300px] text-[#1E3A2F]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="18" y="22" width="324" height="176" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
        <rect x="34" y="38" width="68" height="64" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
        <rect x="110" y="38" width="68" height="64" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
        <rect x="186" y="38" width="140" height="64" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
        {[202, 224, 246, 268, 290].map((x) => (
          <rect key={x} x={x} y="48" width="16" height="44" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />
        ))}
        <rect x="34" y="118" width="292" height="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.45" />
        <text x="68" y="74" textAnchor="middle" fill="#141413" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">AC Room</text>
        <text x="144" y="74" textAnchor="middle" fill="#141413" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">AC Suite</text>
        <text x="256" y="112" textAnchor="middle" fill="#52524E" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
          Sangh Hall Block
        </text>
        <text x="180" y="152" textAnchor="middle" fill="#141413" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Combined Family / Group Allocation
        </text>
      </svg>
    </div>
  );
}
