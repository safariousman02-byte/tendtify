// src/components/Logo.tsx

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* SVG Icon representing the floral dress */}
      <svg 
        width="28" 
        height="28" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dress Silhouette */}
        <path 
          d="M9 3L12 6L15 3C15 3 16 6 18 6C20 6 21 8 20 10C19 12 17 13 17 13L19 21H5L7 13C7 13 5 12 4 10C3 8 4 6 6 6C8 6 9 3 9 3Z" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        {/* Floral Dots (accent) */}
        <circle cx="12" cy="14" r="1.5" fill="currentColor" opacity="0.6"/>
        <circle cx="15" cy="17" r="1" fill="currentColor" opacity="0.4"/>
        <circle cx="9" cy="18" r="1" fill="currentColor" opacity="0.4"/>
      </svg>

      {/* Brand Name */}
      <span className="font-serif text-2xl font-semibold tracking-tight">
        Tendtify
      </span>
    </div>
  );
}