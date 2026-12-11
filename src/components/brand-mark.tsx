type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "brand-mark" }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
    >
      <path
        d="m11.3 11.3-4-4m13.4 4 4-4m-13.4 13.4-4 4m13.4-4 4 4"
        stroke="#83aaff"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect x="3" y="3" width="8" height="8" rx="3" fill="#3478f6" />
      <rect x="21" y="3" width="8" height="8" rx="3" fill="#79a2ff" />
      <rect x="3" y="21" width="8" height="8" rx="3" fill="#79a2ff" />
      <rect x="21" y="21" width="8" height="8" rx="3" fill="#3478f6" />
      <rect x="12" y="12" width="8" height="8" rx="3" fill="#d0deff" />
    </svg>
  );
}
