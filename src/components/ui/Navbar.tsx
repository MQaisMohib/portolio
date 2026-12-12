import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type SectionId = 'hero' | 'about' | 'skills' | 'projects' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string; index: string }> = [
  { id: 'hero', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

/**
 * Floating HUD navigation bar with active section indicator and mobile menu.
 */
export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#F4F6FB] transition-colors hover:text-[#38BDF8]"
        >
          MQ<span className="text-[#38BDF8]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? 'bg-[#38BDF8]/15 text-[#38BDF8]'
                      : 'text-[#8B95A8] hover:text-[#F4F6FB]'
                  }`}
                >
                  <span className="text-[10px] opacity-60">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-xl p-2 text-[#F4F6FB] transition-colors hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-mono text-xs ${
                      isActive
                        ? 'bg-[#38BDF8]/15 text-[#38BDF8]'
                        : 'text-[#8B95A8] hover:bg-white/5 hover:text-[#F4F6FB]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] opacity-60">{item.index}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
