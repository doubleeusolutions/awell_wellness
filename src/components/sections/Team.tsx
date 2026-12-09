import { AnimatePresence, motion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { useState } from 'react';
import { fadeUpVariant, LUXY_EASE, VIEWPORT_ONCE } from '../../animations/variants';
import { TEAM_DATA } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CredentialLeafIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../ui/Icons';

const portraitSlideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? '100%' : '-100%',
    opacity: 1,
  }),
  center: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.48, ease: LUXY_EASE },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? '-100%' : '100%',
    opacity: 1,
    transition: { duration: 0.48, ease: LUXY_EASE },
  }),
};

/**
 * Four-therapist interactive carousel with centered editorial header,
 * gold uppercase specialty eyebrow, warm brown profile title, social icons,
 * credentials subheading with leaf bullets, dual 80x80 circular arrow controls,
 * vertical sliding framed portrait, and bottom-centered pagination rings.
 */
export function Team() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const members = TEAM_DATA.members;
  const activeMember = members[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? members.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === members.length - 1 ? 0 : prev + 1));
  };

  const handleSelectDot = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  return (
    <section
      id="team"
      className="w-full px-[24px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[48px] min-[1200px]:gap-[64px]">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <motion.span
            variants={fadeUpVariant}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="luxy-eyebrow-dark-gold"
          >
            {TEAM_DATA.eyebrow}
          </motion.span>
          <AnimatedHeading
            as="h2"
            lines={[TEAM_DATA.heading]}
            className="m-0 font-serif text-[38px] font-semibold leading-none tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[58px] min-[1200px]:text-[72px]"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-[48px] min-[810px]:grid-cols-[1fr_auto] min-[1200px]:gap-[80px]">
          <div className="flex flex-col gap-[28px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: LUXY_EASE }}
                className="flex flex-col gap-[22px]"
              >
                <div className="flex flex-col items-start gap-[8px]">
                  <p className="m-0 font-sans text-[13px] font-bold uppercase tracking-[0.16em] text-[#947704]">
                    {activeMember.role}
                  </p>
                  <h3 className="m-0 font-serif text-[40px] font-medium leading-[1.1] text-[#8b5524] min-[1200px]:text-[52px]">
                    {activeMember.name}
                  </h3>
                  <div className="flex items-center gap-[12px] pt-[6px]">
                    {activeMember.linkedinUrl ? (
                      <a
                        href={activeMember.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${activeMember.name} on LinkedIn`}
                        className="transition-opacity hover:opacity-75"
                      >
                        <LinkedInIcon />
                      </a>
                    ) : (
                      <span aria-hidden="true" className="opacity-70">
                        <LinkedInIcon />
                      </span>
                    )}
                    {activeMember.instagramUrl ? (
                      <a
                        href={activeMember.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${activeMember.name} on Instagram`}
                        className="transition-opacity hover:opacity-75"
                      >
                        <InstagramIcon />
                      </a>
                    ) : (
                      <span aria-hidden="true" className="opacity-70">
                        <InstagramIcon />
                      </span>
                    )}
                  </div>
                </div>

                <p className="m-0 max-w-[540px] font-sans text-[16px] leading-[1.6] text-[rgba(13,6,0,0.65)]">
                  {activeMember.bio}
                </p>

                <div className="flex max-w-[540px] flex-col gap-[8px] pt-[4px]">
                  <h4 className="m-0 font-serif text-[22px] font-medium text-[#8b5524]">
                    Credentials
                  </h4>
                  <ul className="m-0 flex list-none flex-col border-t border-[#473d33]/35 p-0">
                    {activeMember.credentials.map((credential) => (
                      <li
                        key={credential}
                        className="flex items-center gap-[12px] border-b border-[#473d33]/50 py-[12px] font-sans text-[15px] text-[#473d33]"
                      >
                        <CredentialLeafIcon />
                        <span>{credential}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-[16px] pt-[8px]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous therapist"
                className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#503011] text-[#fff9f2] transition-colors duration-300 hover:bg-[#d4be6e] hover:text-[#1c1004] min-[1200px]:h-[80px] min-[1200px]:w-[80px]"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next therapist"
                className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#503011] text-[#fff9f2] transition-colors duration-300 hover:bg-[#d4be6e] hover:text-[#1c1004] min-[1200px]:h-[80px] min-[1200px]:w-[80px]"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>

          <div className="relative mx-auto h-[412px] w-[300px] min-[810px]:h-[494px] min-[810px]:w-[360px] min-[1200px]:h-[649px] min-[1200px]:w-[473px]">
            <div
              className="pointer-events-none absolute -top-[16px] -left-[16px] h-full w-full rounded-[30px] border-[3px] border-[#503011]"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-[#503011]">
              <AnimatePresence initial={false} custom={direction}>
                {activeMember.image ? (
                  <motion.img
                    key={activeMember.name}
                    src={activeMember.image}
                    alt={`${activeMember.name} — ${activeMember.role}`}
                    custom={direction}
                    variants={portraitSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                ) : (
                  <motion.div
                    key={activeMember.name}
                    custom={direction}
                    variants={portraitSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-[20px] px-[32px] text-center"
                    style={{
                      background:
                        'linear-gradient(160deg, #503011 0%, #3a2007 60%, #1c1004 100%)',
                    }}
                  >
                    <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full border-2 border-[#d4be6e]/50 bg-[#fff9f2]/10 text-[#d4be6e]">
                      <UserRound size={48} strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <div className="flex flex-col items-center gap-[8px]">
                      <span className="font-serif text-[26px] font-medium leading-[1.2] text-[#fff9f2]">
                        {activeMember.name}
                      </span>
                      <span className="font-sans text-[12px] font-bold uppercase tracking-[0.2em] text-[#d4be6e]">
                        Physician Portrait Placeholder
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-center gap-[10px] pt-[8px]"
          role="tablist"
          aria-label="Choose therapist"
        >
          {members.map((member, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={member.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${member.name}`}
                onClick={() => handleSelectDot(index)}
                className="h-[14px] w-[14px] rounded-full p-0 transition-colors"
                style={{
                  backgroundColor: isActive ? '#503011' : 'transparent',
                  border: '2px solid #503011',
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
