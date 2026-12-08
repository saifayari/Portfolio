import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'contact', label: 'CONTACT' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080B10]/85 backdrop-blur-md border-b border-[#242C32] py-3.5'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Personal Logo & Availability */}
        <div className="flex items-center gap-4 lg:gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-sm sm:text-base font-bold tracking-[0.14em] text-[#F4F5F2] hover:text-[#A8E6A0] transition-colors"
          >
            {PERSONAL_INFO.brandName}
          </a>

          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full border border-[#242C32] bg-[#111820]/70">
            <span className="w-2 h-2 rounded-full bg-[#A8E6A0] animate-soft-pulse" />
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              {PERSONAL_INFO.availabilityText}
            </span>
          </div>
        </div>

        {/* Right: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-2.5 py-1.5 font-mono-tech text-[11px] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#A8E6A0]'
                      : 'text-[#929BA6] hover:text-[#F4F5F2]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-2.5 right-2.5 -bottom-0.5 h-px bg-[#A8E6A0]" />
                  )}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="text-[#242C32] text-xs select-none">/</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded border border-[#242C32] bg-[#111820]/80 text-[#F4F5F2] hover:border-[#A8E6A0]/50 transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#080B10]/95 backdrop-blur-lg border-b border-[#242C32] px-6 py-6">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-[#242C32]">
            <span className="w-2 h-2 rounded-full bg-[#A8E6A0] animate-soft-pulse" />
            <span className="font-mono-tech text-[10px] text-[#929BA6]">
              {PERSONAL_INFO.availabilityText}
            </span>
          </div>
          <nav className="flex flex-col gap-3" aria-label="Mobile Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`font-mono-tech text-xs py-2 flex items-center justify-between border-b border-[#242C32]/50 ${
                    isActive ? 'text-[#A8E6A0]' : 'text-[#F4F5F2]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6A0]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
