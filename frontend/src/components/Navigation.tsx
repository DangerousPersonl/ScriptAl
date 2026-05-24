import { useState, useEffect } from 'react';

interface NavigationProps {
  onTryNow?: () => void;
}

export default function Navigation({ onTryNow }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-gray-100' : 'bg-white/80 backdrop-blur-md border-transparent'
        }`}
        style={{ height: '64px' }}
      >
        <div className="container flex items-center justify-between h-full">
          <a href="#" className="flex items-center gap-2.5 text-xl font-bold">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold text-base"
              style={{ background: 'linear-gradient(135deg, var(--purple-start), var(--purple-end))' }}
            >
              S
            </div>
            ScriptAl
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('#features')}
              className="text-sm text-gray-500 font-medium hover:text-gray-900 transition-colors"
            >
              功能
            </button>
            <button
              onClick={() => scrollToSection('#scenes')}
              className="text-sm text-gray-500 font-medium hover:text-gray-900 transition-colors"
            >
              场景
            </button>
            <button
              onClick={() => scrollToSection('#waitlist')}
              className="text-sm text-gray-500 font-medium hover:text-gray-900 transition-colors"
            >
              加入Waitlist
            </button>
            <button
              onClick={() => onTryNow?.() || scrollToSection('#waitlist')}
              className="px-5 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:opacity-85 hover:-translate-y-0.5 transition-all"
            >
              立即体验
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden bg-none border-none p-2 cursor-pointer"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="菜单"
          >
            <div className="w-5 h-0.5 bg-gray-900 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-900 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-900"></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-[200]"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div className="fixed top-0 right-0 w-70 h-full bg-white p-20 z-[201] shadow-xl">
            <button
              className="absolute top-5 right-5 bg-none border-none text-2xl cursor-pointer p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              ×
            </button>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('#features')}
                className="text-left py-4 text-base font-medium text-gray-500 border-b border-gray-100"
              >
                功能
              </button>
              <button
                onClick={() => scrollToSection('#scenes')}
                className="text-left py-4 text-base font-medium text-gray-500 border-b border-gray-100"
              >
                场景
              </button>
              <button
                onClick={() => scrollToSection('#waitlist')}
                className="text-left py-4 text-base font-medium text-gray-500 border-b border-gray-100"
              >
                加入Waitlist
              </button>
              <button
                onClick={() => onTryNow?.() || scrollToSection('#waitlist')}
                className="mt-6 px-5 py-3 bg-gray-900 text-white rounded-lg text-sm font-medium text-center"
              >
                立即体验
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
