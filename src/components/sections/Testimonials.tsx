import { motion } from 'framer-motion';
import { fadeUpVariant, VIEWPORT_ONCE } from '../../animations/variants';
import { TESTIMONIALS_DATA } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { StarIcon } from '../ui/Icons';

function FiveStars() {
  return (
    <div className="flex items-center gap-[4px]" aria-label="Rated 5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <StarIcon key={idx} />
      ))}
    </div>
  );
}

function ReviewerAvatar({ initials, name }: { initials: string; name: string }) {
  return (
    <div
      aria-label={name}
      className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#503011] font-serif text-[16px] font-semibold tracking-[0.04em] text-[#fff9f2]"
    >
      {initials}
    </div>
  );
}
export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full px-[24px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-[48px]">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <AnimatedHeading
            as="h2"
            lines={[
              TESTIMONIALS_DATA.headingLine1,
              TESTIMONIALS_DATA.headingLine2,
            ]}
            className="m-0 font-serif text-[38px] font-semibold leading-[40px] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[58px] min-[810px]:leading-[60px] min-[1200px]:text-[72px] min-[1200px]:leading-[72px]"
          />
          <motion.p
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="m-0 max-w-[540px] font-sans text-[16px] leading-[1.5] text-[rgba(13,6,0,0.6)]"
          >
            {TESTIMONIALS_DATA.subtitle}
          </motion.p>
        </div>

        <div className="grid w-full grid-cols-1 gap-[12px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
          {TESTIMONIALS_DATA.items.map((item, idx) => {
            const isQuoteTop = item.layout === 'quote-top';
            return (
              <motion.article
                key={item.name}
                variants={fadeUpVariant}
                custom={idx * 0.05}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="flex flex-col justify-between rounded-[16px] bg-[#fff9f2] p-[24px] min-[810px]:min-h-[360px] min-[1200px]:h-[400px]"
              >
                {isQuoteTop ? (
                  <>
                    <p className="m-0 font-sans text-[16px] font-normal leading-[1.5] text-[#473d33]">
                      {item.quote}
                    </p>
                    <div className="flex items-center justify-end gap-[12px] pt-[24px]">
                      <div className="flex flex-col items-end gap-[6px]">
                        <FiveStars />
                        <span
                          className="text-[14px] font-medium leading-[1.2] text-[#473d33]"
                          style={{ fontFamily: 'var(--font-geist)' }}
                        >
                          {item.name}
                        </span>
                      </div>
                      <ReviewerAvatar initials={item.avatar} name={item.name} />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-[12px]">
                      <ReviewerAvatar initials={item.avatar} name={item.name} />
                      <div className="flex flex-col items-start gap-[6px]">
                        <FiveStars />
                        <span
                          className="text-[14px] font-medium leading-[1.2] text-[#473d33]"
                          style={{ fontFamily: 'var(--font-geist)' }}
                        >
                          {item.name}
                        </span>
                      </div>
                    </div>
                    <p className="m-0 pt-[24px] font-sans text-[16px] font-normal leading-[1.5] text-[#473d33]">
                      {item.quote}
                    </p>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
