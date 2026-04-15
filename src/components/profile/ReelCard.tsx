"use client";

interface Props {
  thumb: string;
  video: string;
  title: string;
}

export default function ReelCard({ thumb, video, title }: Props) {
  return (
    <div className="shrink-0 w-40 sm:w-48 rounded-2xl overflow-hidden border border-stone-100 shadow-sm group">
      <div className="relative aspect-[9/16] bg-rose-50">
        <video
          src={video}
          poster={thumb}
          muted
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover"
          onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
          onMouseLeave={(e) => {
            const v = e.target as HTMLVideoElement;
            v.pause();
            v.currentTime = 0;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white text-xs font-semibold leading-tight drop-shadow-sm">
            {title}
          </p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-70 group-hover:opacity-0 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-stone-700 ml-0.5">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
