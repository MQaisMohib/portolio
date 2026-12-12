import { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';

interface TiltCardProps {
  project: ProjectItem;
  reducedMotion: boolean;
  isMobile: boolean;
  onSelect: (project: ProjectItem, triggerEl: HTMLElement) => void;
  onHoverChange: (hovered: boolean) => void;
}

function PreviewPattern({ pattern }: { pattern: ProjectItem['previewTheme']['pattern'] }) {
  switch (pattern) {
    case 'routes':
      return (
        <svg className="h-full w-full opacity-35" viewBox="0 0 320 140" fill="none">
          <path d="M20 110 C90 95, 120 55, 165 55 C210 55, 250 35, 300 25" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M35 20 C95 35, 130 55, 165 55" stroke="#F4F6FB" strokeWidth="1.5" strokeOpacity="0.6" />
          <circle cx="165" cy="55" r="6" fill="#38BDF8" />
          <circle cx="165" cy="55" r="14" stroke="#38BDF8" strokeOpacity="0.35" />
        </svg>
      );
    case 'qr':
      return (
        <svg className="h-full w-full opacity-35" viewBox="0 0 320 140" fill="none">
          <rect x="115" y="25" width="90" height="90" rx="8" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" />
          <rect x="128" y="38" width="22" height="22" rx="3" stroke="#F4F6FB" strokeWidth="2" />
          <rect x="170" y="38" width="22" height="22" rx="3" stroke="#F4F6FB" strokeWidth="2" />
          <rect x="128" y="80" width="22" height="22" rx="3" stroke="#F4F6FB" strokeWidth="2" />
          <rect x="170" y="80" width="12" height="12" fill="#38BDF8" />
          <line x1="100" y1="70" x2="220" y2="70" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    case 'pulse':
      return (
        <svg className="h-full w-full opacity-40" viewBox="0 0 320 140" fill="none">
          <polyline
            points="10,95 60,90 95,60 130,82 175,35 215,62 255,40 310,25"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="175" cy="35" r="4.5" fill="#F4F6FB" />
        </svg>
      );
    case 'film':
      return (
        <svg className="h-full w-full opacity-35" viewBox="0 0 320 140" fill="none">
          <rect x="45" y="38" width="230" height="64" rx="10" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="105" y1="38" x2="105" y2="102" stroke="#F4F6FB" strokeOpacity="0.4" />
          <line x1="215" y1="38" x2="215" y2="102" stroke="#F4F6FB" strokeOpacity="0.4" />
          <polygon points="150,56 176,70 150,84" fill="#38BDF8" />
        </svg>
      );
    case 'waves':
      return (
        <svg className="h-full w-full opacity-35" viewBox="0 0 320 140" fill="none">
          <path d="M0 85 Q80 45 160 85 T320 85" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M0 100 Q80 60 160 100 T320 100" stroke="#F4F6FB" strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
      );
    case 'grid':
    default:
      return (
        <svg className="h-full w-full opacity-35" viewBox="0 0 320 140" fill="none">
          <defs>
            <pattern id="card-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="320" height="140" fill="url(#card-grid)" />
          <circle cx="160" cy="70" r="28" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" />
        </svg>
      );
  }
}

/**
 * 3D-tilting project card with CSS/SVG gradient preview, live badge, and keyboard support.
 */
export function TiltCard({
  project,
  reducedMotion,
  isMobile,
  onSelect,
  onHoverChange,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const enableTilt = !reducedMotion && !isMobile;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 10,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    onHoverChange(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="glass-panel group relative flex h-full w-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-[#38BDF8]/65 hover:shadow-[0_0_28px_rgba(56,189,248,0.22)]"
    >
      {/* Dynamic specular sheen */}
      {enableTilt && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.14), transparent 55%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* CSS + SVG Gradient Preview */}
      <div
        className="relative h-36 w-full overflow-hidden border-b border-white/10"
        style={{
          background: `linear-gradient(135deg, ${project.previewTheme.from}, ${project.previewTheme.via}, ${project.previewTheme.to})`,
        }}
      >
        <PreviewPattern pattern={project.previewTheme.pattern} />
        <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#07090E]/75 px-2.5 py-0.5 font-mono text-[11px] text-[#8B95A8]">
            {project.previewTheme.badge}
          </span>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              Live
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F6FB]">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[#38BDF8]">{project.subtitle}</p>
          </div>
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-[#CBD5E1]">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[#F4F6FB]/85"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#F4F6FB] transition-colors hover:text-[#38BDF8]"
          >
            Inspect Architecture
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-[#8B95A8] transition-colors hover:text-[#F4F6FB]"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live deployment`}
                className="text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
