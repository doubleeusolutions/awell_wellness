import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { fadeUpVariant, VIEWPORT_ONCE } from '../../animations/variants';
import { DEPARTMENTS_DATA, type ServiceItem } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { DepartmentModal } from '../ui/DepartmentModal';
import { RollingButton } from '../ui/RollingButton';

interface DepartmentsProps {
  onSelectService: (serviceValue: string) => void;
}

/**
 * Editorial two-column Medical Departments section separated cleanly from
 * Wellness Programs, displaying all seven hospital clinical specialties
 * with 2px umber horizontal dividers, clinical overview modal, and direct booking.
 */
export function Departments({ onSelectService }: DepartmentsProps) {
  const [activeDepartment, setActiveDepartment] = useState<ServiceItem | null>(null);

  const handleBookFromModal = (selectValue: string) => {
    setActiveDepartment(null);
    onSelectService(selectValue);
    const ctaEl = document.getElementById('cta');
    if (ctaEl) {
      ctaEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToBooking = () => {
    const ctaEl = document.getElementById('cta');
    if (ctaEl) {
      ctaEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="departments"
      className="w-full px-[24px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-[48px] min-[1200px]:grid-cols-[0.85fr_1.15fr] min-[1200px]:gap-[72px]">
        <div className="flex flex-col items-start gap-[24px] min-[1200px]:sticky min-[1200px]:top-[96px]">
          <motion.span
            variants={fadeUpVariant}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="luxy-eyebrow-dark-gold"
          >
            {DEPARTMENTS_DATA.eyebrow}
          </motion.span>

          <AnimatedHeading
            as="h2"
            lines={[DEPARTMENTS_DATA.heading]}
            className="m-0 font-serif text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[58px] min-[1200px]:text-[72px]"
          />

          <motion.p
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="m-0 max-w-[460px] font-sans text-[16px] leading-[1.55] text-[rgba(13,6,0,0.65)]"
          >
            {DEPARTMENTS_DATA.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUpVariant}
            custom={0.15}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex w-full max-w-[460px] flex-col gap-[8px] rounded-[16px] bg-[#fff9f2] p-[24px]"
          >
            <h3 className="m-0 font-serif text-[20px] font-medium text-[#8b5524]">
              {DEPARTMENTS_DATA.highlightTitle}
            </h3>
            <p className="m-0 font-sans text-[14px] leading-[1.55] text-[#473d33]">
              {DEPARTMENTS_DATA.highlightBody}
            </p>
          </motion.div>

          <div className="pt-[4px]">
            <RollingButton
              label="Book Department"
              href="#cta"
              variant="primary-white"
              fullWidthMobile={false}
              onClick={(e) => {
                e.preventDefault();
                scrollToBooking();
              }}
            />
          </div>
        </div>

        <div className="flex flex-col border-t-2 border-[#503011]">
          {DEPARTMENTS_DATA.items.map((dept, index) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => setActiveDepartment(dept)}
              className="group flex w-full items-center justify-between gap-[16px] border-0 border-b-2 border-[#503011] bg-transparent py-[22px] text-left transition-colors hover:bg-[#fff9f2]/45 min-[810px]:px-[12px]"
            >
              <div className="flex items-start gap-[18px] min-[810px]:items-center min-[810px]:gap-[24px]">
                <span className="pt-[6px] font-sans text-[13px] font-bold tracking-[0.14em] text-[#947704] min-[810px]:pt-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-[4px]">
                  <span className="font-serif text-[26px] font-medium leading-[1.15] text-[#8b5524] transition-colors group-hover:text-[#503011] min-[810px]:text-[32px]">
                    {dept.title}
                  </span>
                  <span className="font-sans text-[14px] leading-[1.4] text-[rgba(13,6,0,0.65)]">
                    {dept.specialist} • {dept.duration}
                  </span>
                </div>
              </div>

              <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-[#503011]/40 text-[#503011] transition-colors duration-300 group-hover:border-[#503011] group-hover:bg-[#503011] group-hover:text-[#fff9f2]">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <DepartmentModal
        department={activeDepartment}
        onClose={() => setActiveDepartment(null)}
        onBookDepartment={handleBookFromModal}
      />
    </section>
  );
}
