import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LUXY_EASE } from '../../animations/variants';
import { NAV_LINKS, SITE_META } from '../../data/spaData';
import { BrandLogo } from '../ui/BrandLogo';
import { RollingLink } from '../ui/RollingLink';

/**
 * Fixed transparent navigation header matching Framer's center-logo bar
 * (>=810px), left-aligned mobile bar (<=809px), gold-bordered MENU pill
 * with right-hand lines, and fullscreen beige navigation drawer.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (targetId: string) => {
    setIsOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[67px]">
        <div className="relative mx-auto flex h-full w-full items-center justify-between px-[24px] min-[810px]:justify-end min-[810px]:px-[40px] min-[1200px]:px-[100px]">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            aria-label={`${SITE_META.brand} home`}
            className="pointer-events-auto flex items-center min-[810px]:absolute min-[810px]:left-1/2 min-[810px]:-translate-x-1/2"
          >
            <BrandLogo
              variant={isOpen ? 'black' : 'white'}
              className="h-[42px] w-[101px]"
            />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="awell-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="pointer-events-auto relative inline-flex h-[44px] w-[122px] items-center justify-center gap-[10px] rounded-full transition-colors duration-300"
            style={{
              backgroundColor: isOpen ? '#d4be6e' : 'rgba(0, 0, 0, 0.2)',
              border: '2px solid #d4be6e',
              backdropFilter: 'blur(5px)',
              WebkitBackdropFilter: 'blur(5px)',
            }}
          >
            <span
              className="font-sans text-[14px] font-medium uppercase tracking-[0.04em]"
              style={{ color: isOpen ? '#1c1004' : '#fff9f2' }}
            >
              MENU
            </span>
            <span
              className="relative flex h-[9px] w-[18px] flex-col justify-between"
              aria-hidden="true"
            >
              <span
                className="block h-[1.5px] w-full rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: isOpen ? '#1c1004' : '#fff9f2',
                  transform: isOpen
                    ? 'translateY(3.75px) rotate(45deg)'
                    : 'translateY(0) rotate(0deg)',
                }}
              />
              <span
                className="block h-[1.5px] w-full rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: isOpen ? '#1c1004' : '#fff9f2',
                  transform: isOpen
                    ? 'translateY(-3.75px) rotate(-45deg)'
                    : 'translateY(0) rotate(0deg)',
                }}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="awell-nav-drawer"
            aria-label="Primary Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: LUXY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#d9cbbc] px-[24px] pt-[120px] pb-[40px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
          >
            <div className="my-auto flex flex-col items-center gap-[20px]">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.08 + idx * 0.05,
                    ease: LUXY_EASE,
                  }}
                >
                  <RollingLink
                    label={link.label}
                    href={link.href}
                    defaultColor="#473d33"
                    hoverColor="#8b5524"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.targetId);
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-[6px]">
              <div className="flex flex-wrap items-baseline gap-x-[14px] gap-y-[4px]">
                {SITE_META.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/[^\d+]/g, '')}`}
                    className="font-serif text-[22px] font-medium leading-[28px] text-[#473d33] transition-colors hover:text-[#8b5524] min-[810px]:text-[24px] min-[810px]:leading-[30px]"
                  >
                    {num}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${SITE_META.email}`}
                className="font-serif text-[24px] font-medium leading-[30px] text-[#473d33] transition-colors hover:text-[#8b5524]"
              >
                {SITE_META.email}
              </a>
              <p className="m-0 pt-[6px] font-sans text-[14px] text-[#473d33]/80">
                {SITE_META.address} • {SITE_META.hours}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
