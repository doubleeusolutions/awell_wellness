import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { fadeUpVariant, LUXY_EASE, VIEWPORT_ONCE } from '../../animations/variants';
import { FAQ_DATA } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { FaqChevronIcon } from '../ui/Icons';

/**
 * Two-column FAQ section on desktop (stacked below 1200px) pairing
 * warm brown heading, subtitle, and spa photo with 2px umber-bordered
 * interactive accordion items.
 */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full px-[24px] pb-[20px] min-[1200px]:px-[100px]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-[48px] min-[1200px]:grid-cols-[0.9fr_1.1fr] min-[1200px]:gap-[72px]">
        <div className="flex flex-col gap-[24px]">
          <AnimatedHeading
            as="h2"
            lines={[FAQ_DATA.heading]}
            className="m-0 font-serif text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[58px] min-[1200px]:text-[72px]"
          />

          <motion.p
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="m-0 max-w-[460px] font-sans text-[16px] leading-[1.55] text-[rgba(13,6,0,0.6)]"
          >
            {FAQ_DATA.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUpVariant}
            custom={0.16}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-[8px] overflow-hidden rounded-[16px]"
          >
            <img
              src={FAQ_DATA.image}
              alt="Serene massage treatment environment at Awell"
              className="h-auto w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-col border-t-2 border-[#503011]">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b-2 border-[#503011]">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="flex w-full items-center justify-between gap-[16px] border-0 bg-transparent py-[24px] text-left"
                >
                  <span className="font-serif text-[22px] font-medium leading-[1.25] text-[#473d33] min-[810px]:text-[26px]">
                    {item.question}
                  </span>
                  <span className="shrink-0">
                    <FaqChevronIcon isOpen={isOpen} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: LUXY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 pb-[24px] font-sans text-[16px] leading-[1.6] text-[#473d33]/85">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
