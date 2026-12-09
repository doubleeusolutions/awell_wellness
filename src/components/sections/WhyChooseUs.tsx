import { motion } from 'framer-motion';
import {
  fadeUpVariant,
  scaleRevealVariant,
  VIEWPORT_ONCE,
} from '../../animations/variants';
import { WHY_CHOOSE_US_DATA } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { StatDotIcon } from '../ui/Icons';
import { OdometerCounter } from '../ui/OdometerCounter';

/**
 * Why Choose Us / About editorial section featuring centered dark-gold eyebrow,
 * warm brown (#8b5524) Playfair Display statement, three 95x150 pill photos,
 * and three rolling numerical counters separated by thin umber hairlines.
 */
export function WhyChooseUs() {
  return (
    <section
      id="about"
      className="w-full px-[24px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-[44px] text-center min-[1200px]:gap-[56px]">
        <div className="flex flex-col items-center gap-[24px]">
          <motion.span
            variants={fadeUpVariant}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="luxy-eyebrow-dark-gold"
          >
            {WHY_CHOOSE_US_DATA.eyebrow}
          </motion.span>

          <AnimatedHeading
            as="h2"
            lines={[WHY_CHOOSE_US_DATA.heading]}
            className="m-0 max-w-[1160px] font-serif text-[32px] font-medium leading-[34px] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[52px] min-[810px]:leading-[56px] min-[1200px]:text-[64px] min-[1200px]:leading-[64px]"
          />
        </div>

        <div className="flex items-center justify-center gap-[8px]">
          {WHY_CHOOSE_US_DATA.pills.map((pill, idx) => (
            <motion.div
              key={pill.src}
              variants={scaleRevealVariant}
              custom={idx * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="h-[150px] w-[95px] overflow-hidden rounded-[100px]"
            >
              <img
                src={pill.src}
                alt={pill.alt}
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-[40px] min-[810px]:flex-row min-[810px]:gap-0">
          {WHY_CHOOSE_US_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col items-center min-[810px]:flex-row min-[810px]:items-center"
            >
              <motion.div
                variants={fadeUpVariant}
                custom={idx * 0.1}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="flex min-w-[220px] flex-col items-center gap-[10px] px-[24px] min-[1200px]:min-w-[260px] min-[1200px]:px-[56px]"
              >
                <OdometerCounter
                  digits={stat.digits}
                  suffix={stat.suffix}
                  fontSize={45}
                  lineHeight={45}
                  fontWeight={500}
                  color="#000000"
                />
                <span className="font-sans text-[15px] font-normal leading-[1.4] text-[#473d33]">
                  {stat.label}
                </span>
                <div className="mt-[4px] flex items-center gap-[8px]">
                  {[0, 1, 2].map((dotIdx) => (
                    <StatDotIcon key={dotIdx} active={dotIdx < stat.activeDots} />
                  ))}
                </div>
              </motion.div>

              {idx < WHY_CHOOSE_US_DATA.stats.length - 1 && (
                <div
                  className="hidden h-[96px] w-[1px] shrink-0 min-[810px]:block"
                  style={{ backgroundColor: 'rgba(80, 48, 17, 0.5)' }}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
