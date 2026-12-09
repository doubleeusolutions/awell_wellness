import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { LUXY_EASE } from '../../animations/variants';
import { HERO_DATA } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { OdometerCounter } from '../ui/OdometerCounter';
import { RollingButton } from '../ui/RollingButton';

/**
 * Full-bleed dark espresso hero with scroll parallax photography, directional
 * CSS gradient mask, top-right side-by-side avatars + 2000+ odometer block
 * (moving above eyebrow on mobile <=809px), white Playfair Display H1,
 * and rolling pill CTAs.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#1c1004]"
    >
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute -top-[140px] right-0 -bottom-[80px] left-0 z-0"
        aria-hidden="true"
      >
        <img
          src={HERO_DATA.backgroundImage}
          alt="Awell Wellness Hospital evening architectural exterior"
          className="h-full w-full object-cover object-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, rgba(0, 0, 0, 0.35) 0%, rgb(0, 0, 0) 75%)',
            maskImage:
              'linear-gradient(90deg, rgba(0, 0, 0, 0.35) 0%, rgb(0, 0, 0) 75%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(25deg, rgba(20, 11, 3, 0.72) 0%, rgba(20, 11, 3, 0.28) 52%, rgba(20, 11, 3, 0.14) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 flex w-full flex-1 flex-col justify-between px-[24px] pt-[92px] pb-[32px] min-[810px]:px-[40px] min-[810px]:pt-[104px] min-[810px]:pb-[40px] min-[1200px]:px-[56px] min-[1200px]:pt-[112px] min-[1200px]:pb-[44px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: LUXY_EASE }}
          className="flex shrink-0 items-center gap-[12px] self-start min-[810px]:self-end"
        >
          <div className="flex items-center">
            {HERO_DATA.avatars.map((avatar, index) => (
              <img
                key={avatar}
                src={avatar}
                alt="Restored Awell patient portrait"
                width={64}
                height={64}
                className={`h-[52px] w-[52px] rounded-full object-cover min-[810px]:h-[60px] min-[810px]:w-[60px] ${index > 0 ? '-ml-[14px]' : ''
                  }`}
              />
            ))}
          </div>

          <div className="flex flex-col items-start text-left">
            <OdometerCounter
              digits={HERO_DATA.clientCountDigits}
              suffix="+"
              fontSize={36}
              lineHeight={36}
              fontWeight={400}
              letterSpacing="-1.44px"
              color="#fff9f2"
              triggerOnMount
            />
            <span className="mt-[2px] max-w-[125px] font-sans text-[12px] leading-[1.35] text-[#fff9f2]/85">
              {HERO_DATA.clientCountLabel}
            </span>
          </div>
        </motion.div>

        <div className="mt-auto flex max-w-[680px] flex-col items-start gap-[14px] pt-[24px] min-[1200px]:gap-[18px]">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: LUXY_EASE }}
            className="luxy-eyebrow-gold"
          >
            {HERO_DATA.eyebrow}
          </motion.span>

          <AnimatedHeading
            as="h1"
            immediate
            delayStart={0.08}
            lines={[HERO_DATA.headlineLine1, HERO_DATA.headlineLine2]}
            className="m-0 font-serif text-[48px] font-semibold leading-[48px] tracking-[-0.02em] text-white min-[810px]:text-[84px] min-[810px]:leading-[82px] min-[1200px]:text-[104px] min-[1200px]:leading-[100px]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: LUXY_EASE }}
            className="m-0 max-w-[640px] font-sans text-[15px] font-normal leading-[1.5] text-[#fff9f2]/95 min-[1200px]:text-[16px]"
          >
            {HERO_DATA.subtitleLine1}{' '}
            <br className="hidden min-[1200px]:inline" />
            {HERO_DATA.subtitleLine2}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: LUXY_EASE }}
            className="flex w-full flex-col gap-[14px] pt-[6px] min-[810px]:w-auto min-[810px]:flex-row min-[810px]:items-center"
          >
            <RollingButton
              label={HERO_DATA.primaryCta}
              href="#departments"
              variant="primary-white"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('departments');
              }}
            />
            <RollingButton
              label={HERO_DATA.secondaryCta}
              href="#about"
              variant="outline-gold"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
