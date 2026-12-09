import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { fadeUpVariant, VIEWPORT_ONCE } from '../../animations/variants';
import { PROCESS_DATA, type ProcessStepItem } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { ProcessIllustration } from '../ui/Icons';
import { RollingButton } from '../ui/RollingButton';

function ProcessCardRow({
  step,
  isDesktop,
}: {
  step: ProcessStepItem;
  isDesktop: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const targetOffset = step.offsetDirection === 'left' ? -300 : 300;
  const x = useTransform(
    scrollYProgress,
    [0, 0.45, 0.65, 1],
    isDesktop ? [0, targetOffset, targetOffset, targetOffset * 0.85] : [0, 0, 0, 0]
  );

  return (
    <div
      ref={rowRef}
      className="flex items-center justify-center py-[4px] min-[1200px]:h-[540px] min-[1200px]:py-0"
    >
      <motion.div
        style={{ x: isDesktop ? x : 0 }}
        className="relative h-[300px] w-[300px] min-[810px]:h-[400px] min-[810px]:w-[400px]"
      >
        <div
          className="pointer-events-none absolute -top-[10px] -left-[10px] h-full w-full rounded-[16px] border-2 border-[#503011] bg-white/10"
          style={{
            backdropFilter: 'blur(5px)',
            WebkitBackdropFilter: 'blur(5px)',
          }}
          aria-hidden="true"
        />

        <div className="relative flex h-full w-full items-end overflow-hidden rounded-[16px] bg-[#503011] p-[24px] min-[810px]:p-[28px]">
          <img
            src={step.image}
            alt={step.stepTitle}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{
              WebkitMaskImage:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.25) 0%, rgb(0, 0, 0) 79%)',
              maskImage:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.25) 0%, rgb(0, 0, 0) 79%)',
            }}
          />
          <h3 className="relative z-10 m-0 font-serif text-[26px] font-medium leading-[1.2] text-[#fff9f2] min-[810px]:text-[32px]">
            {step.cardTitle}
          </h3>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Our Process section featuring subtle monstera foliage accents, sticky Playfair
 * Display heading over scroll-translated horizontal process cards with offset
 * border frames, an illustrated 3-step summary bar, and a pill CTA.
 */
export function OurProcess() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1200px)');
    const updateMatch = () => setIsDesktop(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

    const scrollToDepartments = () => {
      const el = document.getElementById('departments');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return (
      <section
        id="process"
        className="relative w-full overflow-x-clip px-[24px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
      >
        <img
          src="/images/leaf-left.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-0 w-[260px] select-none opacity-80 min-[810px]:w-[420px] min-[1200px]:w-[540px]"
        />
        <img
          src="/images/leaf-right.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-[160px] z-0 w-[260px] select-none opacity-80 min-[810px]:w-[420px] min-[1200px]:w-[540px]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center">
          <div className="relative flex w-full flex-col items-center min-[1200px]:mb-[40px]">
            <div className="flex flex-col items-center gap-[20px] pb-[48px] text-center min-[1200px]:sticky min-[1200px]:top-[80px] min-[1200px]:z-0 min-[1200px]:pb-[24px]">
              <motion.span
                variants={fadeUpVariant}
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="luxy-eyebrow-dark-gold"
              >
                {PROCESS_DATA.eyebrow}
              </motion.span>

              <AnimatedHeading
                as="h2"
                lines={[PROCESS_DATA.headingLine1, PROCESS_DATA.headingLine2]}
                className="m-0 font-serif text-[38px] font-semibold leading-[40px] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[58px] min-[810px]:leading-[60px] min-[1200px]:text-[72px] min-[1200px]:leading-[72px]"
              />

              <motion.p
                variants={fadeUpVariant}
                custom={0.12}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="m-0 max-w-[540px] font-sans text-[16px] leading-[1.5] text-[rgba(13,6,0,0.6)]"
              >
                {PROCESS_DATA.subtitle}
              </motion.p>
            </div>

            <div className="relative z-10 flex w-full max-w-[1240px] flex-col gap-[40px] pt-[8px] pb-[56px] min-[1200px]:gap-[140px] min-[1200px]:pt-[80px] min-[1200px]:pb-[340px]">
              {PROCESS_DATA.steps.map((step) => (
                <ProcessCardRow key={step.id} step={step} isDesktop={isDesktop} />
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeUpVariant}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex w-full max-w-[800px] flex-col items-center justify-between gap-[32px] min-[810px]:flex-row min-[810px]:gap-[16px]"
          >
            {PROCESS_DATA.steps.map((step, idx) => (
              <div
                key={step.id}
                className="flex flex-col items-center gap-[28px] min-[810px]:flex-row min-[810px]:gap-[20px]"
              >
                <div className="flex flex-col items-center gap-[14px] text-center">
                  <ProcessIllustration
                    src={step.iconSvg}
                    width={step.iconWidth}
                    height={step.iconHeight}
                  />
                  <p className="m-0 font-sans text-[15px] font-medium leading-[1.35] text-[#473d33]">
                    {step.stepTitle}
                  </p>
                </div>

                {idx < PROCESS_DATA.steps.length - 1 && (
                  <div
                    className="hidden h-[1px] w-[82px] shrink-0 min-[810px]:block"
                    style={{ backgroundColor: 'rgba(80, 48, 17, 0.5)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </motion.div>

          <div className="pt-[48px]">
            <RollingButton
              label={PROCESS_DATA.ctaLabel}
              href="#departments"
              variant="primary-light"
              fullWidthMobile={false}
              onClick={(e) => {
                e.preventDefault();
                scrollToDepartments();
              }}
            />
          </div>
        </div>
      </section>
    );
  }
