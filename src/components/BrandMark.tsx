import React from 'react';

interface BrandMarkProps {
  className?: string;
  showLogotype?: boolean;
  variant?: 'default' | 'light';
}

/**
 * Reproduction vectorielle fidèle du Brandmark & Logotype L'ESCALE
 * issu de la charte graphique officielle (#05396c, #3f981e, #f2ad0d).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-11 h-11',
  showLogotype = false,
  variant = 'default',
}) => {
  const navy = variant === 'light' ? '#ffffff' : '#05396c';
  const green = variant === 'light' ? '#a3e635' : '#3f981e';
  const gold = '#f2ad0d';

  if (showLogotype) {
    return (
      <svg
        viewBox="0 0 220 220"
        className={className}
        role="img"
        aria-label="Logo L'Escale"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fond circulaire blanc de l'emblème */}
        <circle cx="110" cy="110" r="104" fill="#ffffff" />
        <circle cx="110" cy="110" r="103" stroke="#05396c" strokeOpacity="0.08" strokeWidth="2" />

        {/* Arc de texte supérieur L'ESCALE */}
        <defs>
          <path id="escaleArchPath" d="M 38,94 A 76,76 0 0,1 182,94" />
        </defs>
        <text
          fill="#05396c"
          fontFamily="'Anton', 'Montserrat', sans-serif"
          fontSize="27"
          fontWeight="700"
          letterSpacing="3"
          textAnchor="middle"
        >
          <textPath href="#escaleArchPath" startOffset="50%">
            L’ESCALE
          </textPath>
        </text>

        {/* Arche dorée (#f2ad0d) */}
        <path
          d="M 55 130 A 56 56 0 0 1 165 130 A 52 52 0 0 0 55 130 Z"
          fill={gold}
        />
        <path
          d="M 56 128 C 58 92, 82 72, 110 72 C 138 72, 162 92, 164 128 C 158 98, 136 81, 110 81 C 84 81, 62 98, 56 128 Z"
          fill={gold}
        />

        {/* Silhouette humaine bleue (#05396c) bras ouverts */}
        <circle cx="110" cy="100" r="11.5" fill="#05396c" />
        <path
          d="M 76 105 C 88 112, 99 120, 110 132 C 121 120, 132 112, 144 105 C 134 121, 121 136, 110 170 C 99 136, 86 121, 76 105 Z"
          fill="#05396c"
        />

        {/* Feuille verte gauche (#3f981e) */}
        <path
          d="M 106 172 C 84 168, 66 152, 62 128 C 84 128, 102 146, 106 172 Z"
          fill="#3f981e"
        />
        <path
          d="M 104 169 C 94 156, 82 145, 70 135"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 88 151 L 91 141 M 88 151 L 77 151"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Feuille verte droite (#3f981e) */}
        <path
          d="M 114 172 C 136 168, 154 152, 158 128 C 136 128, 118 146, 114 172 Z"
          fill="#3f981e"
        />
        <path
          d="M 116 169 C 126 156, 138 145, 150 135"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 132 151 L 129 141 M 132 151 L 143 151"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Arche dorée */}
      <path
        d="M 14 66 C 16 28, 38 10, 60 10 C 82 10, 104 28, 106 66 C 99 36, 81 20, 60 20 C 39 20, 21 36, 14 66 Z"
        fill={gold}
      />
      {/* Silhouette */}
      <circle cx="60" cy="39" r="10.5" fill={navy} />
      <path
        d="M 27 44 C 39 51, 50 58, 60 70 C 70 58, 81 51, 93 44 C 83 60, 70 76, 60 107 C 50 76, 37 60, 27 44 Z"
        fill={navy}
      />
      {/* Feuille gauche */}
      <path
        d="M 56 108 C 35 104, 18 89, 14 65 C 36 65, 52 83, 56 108 Z"
        fill={green}
      />
      <path
        d="M 54 105 C 44 92, 33 82, 22 72"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Feuille droite */}
      <path
        d="M 64 108 C 85 104, 102 89, 106 65 C 84 65, 68 83, 64 108 Z"
        fill={green}
      />
      <path
        d="M 66 105 C 76 92, 87 82, 98 72"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
