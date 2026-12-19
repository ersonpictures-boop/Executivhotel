interface BrandCrestProps {
  variant?: 'white' | 'navy' | 'gold';
  className?: string;
}

const COLOR_MAP = {
  white: '#FFFFFF',
  navy: '#111E2E',
  gold: '#C68A1E',
};

/**
 * Crisp scalable vector rendering of the official Hotel Executivo HE laurel crest emblem.
 * Preserves the interlocking serif HE monogram, inner ring crescent, and symmetrical laurel wreath.
 */
export function BrandCrest({ variant = 'white', className = 'h-10 w-10' }: BrandCrestProps) {
  const color = COLOR_MAP[variant];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g fill={color}>
        {/* Outer left laurel leaves */}
        <path d="M94 176c-7-5-14-6-21-3 5 6 13 8 21 3z" />
        <path d="M78 170c-6-6-13-8-21-6 4 7 12 10 21 6z" />
        <path d="M62 160c-5-7-12-10-20-9 3 8 11 12 20 9z" />
        <path d="M48 146c-4-8-10-12-18-13 2 9 9 14 18 13z" />
        <path d="M38 129c-2-9-8-15-16-17 0 9 7 16 16 17z" />
        <path d="M33 111c0-9-5-16-12-20-1 9 4 17 12 20z" />
        <path d="M32 92c2-9-1-17-7-22-3 9 0 18 7 22z" />
        <path d="M36 74c4-8 2-17-3-23-5 8-3 17 3 23z" />
        <path d="M45 57c6-7 6-16 2-23-6 7-7 16-2 23z" />
        <path d="M58 43c7-5 10-14 7-21-8 5-10 14-7 21z" />
        <path d="M74 33c8-3 13-11 12-18-9 2-14 10-12 18z" />
        {/* Inner left laurel leaves */}
        <path d="M92 167c-1-7-5-12-12-15-1 7 4 13 12 15z" />
        <path d="M76 158c0-7-3-13-9-17-3 7 1 14 9 17z" />
        <path d="M62 146c1-7-1-14-6-19-4 6-2 14 6 19z" />
        <path d="M51 131c3-7 2-14-2-20-6 5-5 14 2 20z" />
        <path d="M44 114c4-6 5-13 2-20-7 4-7 13-2 20z" />
        <path d="M42 96c5-5 8-12 6-19-7 3-10 11-6 19z" />
        <path d="M45 78c6-4 10-10 10-18-8 2-12 9-10 18z" />
        <path d="M53 62c7-2 12-7 14-15-8 0-14 6-14 15z" />
        <path d="M65 48c7 0 13-4 17-11-8-2-15 3-17 11z" />
        <path d="M80 38c7 2 14-1 19-6-7-4-15-1-19 6z" />
        {/* Outer right laurel leaves */}
        <path d="M106 176c7-5 14-6 21-3-5 6-13 8-21 3z" />
        <path d="M122 170c6-6 13-8 21-6-4 7-12 10-21 6z" />
        <path d="M138 160c5-7 12-10 20-9-3 8-11 12-20 9z" />
        <path d="M152 146c4-8 10-12 18-13-2 9-9 14-18 13z" />
        <path d="M162 129c2-9 8-15 16-17 0 9-7 16-16 17z" />
        <path d="M167 111c0-9 5-16 12-20 1 9-4 17-12 20z" />
        <path d="M168 92c-2-9 1-17 7-22 3 9 0 18-7 22z" />
        <path d="M164 74c-4-8-2-17 3-23 5 8 3 17-3 23z" />
        <path d="M155 57c-6-7-6-16-2-23 6 7 7 16 2 23z" />
        <path d="M142 43c-7-5-10-14-7-21 8 5 10 14 7 21z" />
        <path d="M126 33c-8-3-13-11-12-18 9 2 14 10 12 18z" />
        {/* Inner right laurel leaves */}
        <path d="M108 167c1-7 5-12 12-15 1 7-4 13-12 15z" />
        <path d="M124 158c0-7 3-13 9-17 3 7-1 14-9 17z" />
        <path d="M138 146c-1-7 1-14 6-19 4 6 2 14-6 19z" />
        <path d="M149 131c-3-7-2-14 2-20 6 5 5 14-2 20z" />
        <path d="M156 114c-4-6-5-13-2-20 7 4 7 13 2 20z" />
        <path d="M158 96c-5-5-8-12-6-19 7 3 10 11 6 19z" />
        <path d="M155 78c-6-4-10-10-10-18 8 2 12 9 10 18z" />
        <path d="M147 62c-7-2-12-7-14-15 8 0 14 6 14 15z" />
        <path d="M135 48c-7 0-13-4-17-11 8-2 15 3 17 11z" />
        <path d="M120 38c-7 2-14-1-19-6 7-4 15-1 19 6z" />
        <rect x="96" y="172" width="8" height="2" rx="1" />
      </g>
      <circle cx="100" cy="99" r="53" stroke={color} strokeWidth="1.6" />
      <path d="M126 53c16 9 27 26 27 46s-11 37-27 46c11-11 18-28 18-46s-7-35-18-46z" fill={color} />
      {/* Interlocking classical serif HE monogram drawn as scalable geometric paths */}
      <g fill={color}>
        {/* H left vertical stem */}
        <path d="M68 72h14v2.6h-3.8v41.8H82v2.6H68v-2.6h3.8V74.6H68V72z" />
        {/* H right / E shared vertical stem */}
        <path d="M98 72h14v2.6h-3.8v41.8h3.8v2.6H98v-2.6h3.8V74.6H98V72z" />
        {/* Shared horizontal crossbar */}
        <rect x="75" y="93.5" width="46" height="3.2" />
        {/* E top bar & serif */}
        <path d="M104 72h23v10.5h-2.5c-.6-4.8-2.6-7.6-8.4-7.6h-7.8V72z" />
        {/* E middle prong */}
        <path d="M119 88.5h2.6v13.2H119v-2.2c0-2.1-1-3.2-3.4-3.2h-2v-2.5h2c2.4 0 3.4-1.1 3.4-3.2v-2.1z" />
        {/* E bottom bar & serif */}
        <path d="M104 119h23.8l1.2-11.2h-2.5c-1.4 6-3.7 8.4-9.6 8.4h-8.6v2.8z" />
      </g>
      <text
        x="98"
        y="130"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.5"
        fill={color}
      >
        Hotel
      </text>
      <text
        x="98"
        y="140"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.5"
        fill={color}
      >
        Executivo
      </text>
    </svg>
  );
}
