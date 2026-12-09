import { FOOTER_DATA, NAV_LINKS, SITE_META } from '../../data/spaData';
import { BrandLogo } from '../ui/BrandLogo';
import { RollingLink } from '../ui/RollingLink';

/**
 * Dark espresso Awell footer matching exact desktop/mobile columns:
 * backlit warm spa lounge photography, left column gold mark + tagline +
 * contact + copyright, middle framed rolling serif links, right-aligned
 * social uppercase links, and full-width bottom gold/white serif wordmark.
 */
export function Footer() {
  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative flex w-full flex-col justify-between overflow-hidden bg-[#1c1004] text-[#fff9f2] min-[1200px]:min-h-[900px]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.85) 100%)',
          maskImage:
            'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.85) 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src={FOOTER_DATA.backgroundImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(28, 16, 4, 0.58) 0%, rgba(28, 16, 4, 0.28) 55%, rgba(28, 16, 4, 0.65) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-[24px] pt-[72px] pb-[40px] min-[810px]:px-[40px] min-[1200px]:px-[100px] min-[1200px]:pt-[120px]">
        <div className="grid grid-cols-1 gap-[40px] pb-[56px] min-[1200px]:grid-cols-3 min-[1200px]:gap-0">
          <div className="flex flex-col justify-between gap-[40px] min-[1200px]:border-r min-[1200px]:border-white/45 min-[1200px]:pr-[40px]">
            <div className="flex flex-col items-start gap-[16px]">
              <img
                src="/icons/logo-mark-gold.svg"
                alt={SITE_META.brand}
                width={38}
                height={42}
                className="block h-[42px] w-[38px]"
              />
              <p className="m-0 max-w-[280px] font-sans text-[14px] leading-[1.55] text-[#fff9f2]/90">
                {FOOTER_DATA.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-[8px]">
              <div className="flex flex-wrap items-center gap-x-[10px] gap-y-[4px]">
                {SITE_META.phones.map((num, idx) => (
                  <span key={num} className="inline-flex items-center gap-[10px]">
                    <a
                      href={`tel:${num.replace(/[^\d+]/g, '')}`}
                      className="font-sans text-[14px] text-[#fff9f2] transition-colors hover:text-[#d4be6e]"
                    >
                      {num}
                    </a>
                    {idx < SITE_META.phones.length - 1 && (
                      <span className="text-[#fff9f2]/45" aria-hidden="true">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <a
                href={`mailto:${SITE_META.email}`}
                className="font-sans text-[14px] text-[#fff9f2] transition-colors hover:text-[#d4be6e]"
              >
                {SITE_META.email}
              </a>
              <p className="m-0 font-sans text-[13px] leading-[1.5] text-[#fff9f2]/80">
                {SITE_META.address}
                <br />
                {SITE_META.hours}
              </p>
              <p className="m-0 pt-[10px] font-sans text-[13px] text-[#fff9f2]/85">
                {SITE_META.copyright}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[10px] min-[1200px]:items-center min-[1200px]:border-r min-[1200px]:border-white/45 min-[1200px]:px-[40px]">
            <div className="flex flex-col gap-[10px]">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  <RollingLink
                    label={link.label}
                    href={link.href}
                    defaultColor="#fff9f2"
                    hoverColor="#d4be6e"
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.targetId);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-end min-[1200px]:items-end min-[1200px]:pl-[40px]">
            <ul className="m-0 flex list-none flex-col items-start gap-[12px] p-0 min-[1200px]:items-end min-[1200px]:text-right">
              {FOOTER_DATA.socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-[13px] uppercase tracking-[0.14em] text-[#fff9f2] transition-colors hover:text-[#d4be6e]"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <span className="font-sans text-[13px] uppercase tracking-[0.14em] text-[#fff9f2]/90">
                      {social.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="w-full pt-[16px]">
          <BrandLogo
            variant="white"
            className="mx-auto w-full max-w-[780px] min-[1200px]:max-w-[820px]"
          />
        </div>
      </div>
    </footer>
  );
}
