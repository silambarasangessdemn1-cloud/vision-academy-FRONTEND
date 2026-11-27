import {useState} from 'react';
import {GraduationCap} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-50 via-amber-50/50 to-sky-50 text-[#141B29] p-6 text-center"
      >
        <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
          <GraduationCap className="w-6 h-6 text-[#D41922]" aria-hidden="true" />
        </div>
        <span className="text-sm font-semibold text-[#141B29]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
