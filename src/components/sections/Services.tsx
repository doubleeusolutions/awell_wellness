import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { fadeUpVariant, VIEWPORT_ONCE } from '../../animations/variants';
import { SERVICES_DATA, type ServiceItem } from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { DepartmentModal } from '../ui/DepartmentModal';
import { ArrowLeftIcon, ArrowRightIcon, ServicesFaceMark } from '../ui/Icons';

interface ServicesProps {
  onSelectService: (serviceValue: string) => void;
}

function WellnessCard({
  service,
  onSelect,
  className = '',
}: {
  service: ServiceItem;
  onSelect: (item: ServiceItem) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      className={`service-card group relative block h-[400px] w-full cursor-pointer overflow-hidden border-0 bg-[#1c1004] p-0 text-left min-[810px]:h-[500px] ${className}`}
    >
      <img
        src={service.image}
        alt={service.title}
        className="service-card-img pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div
        className="service-card-overlay-default pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="service-card-overlay-hover pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-end p-[24px] min-[810px]:p-[32px]">
        <h3 className="service-card-title m-0 font-serif text-[32px] font-medium leading-[1.1] text-[#fff9f2] min-[810px]:text-[40px]">
          {service.title}
        </h3>
      </div>

      <div className="service-card-content z-10">
        <div className="flex flex-col gap-[20px]">
          <ul className="m-0 flex list-none flex-col p-0">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="border-b border-white/20 py-[8px] font-sans text-[15px] leading-[1.35] text-[#fff9f2]/95"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between pt-[8px]">
            <span className="font-sans text-[16px] font-normal text-[#d4be6e]">
              {service.priceLabel}
            </span>
            <div className="flex items-baseline text-[#d4be6e]">
              <span className="mr-[2px] font-serif text-[24px] font-medium">
                $
              </span>
              <span className="font-serif text-[52px] font-medium leading-none min-[810px]:text-[64px]">
                {service.priceWhole}
              </span>
              <span className="font-serif text-[24px] font-medium">
                {service.priceDecimal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * Wellness Programs showcase restoring the heading & subtitle inside the top-left
 * 3x2 grid cell, with a horizontal scroll track + arrow controls in Row 2 so all
 * six therapies (Massage, Dhara, Kizhi, Steam Bath, Cupping, Face Pack) are
 * accessible on desktop/tablet while stacking cleanly 1-column on mobile.
 */
export function Services({ onSelectService }: ServicesProps) {
  const [activeProgram, setActiveProgram] = useState<ServiceItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const rowTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1200px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleBookFromModal = (selectValue: string) => {
    setActiveProgram(null);
    onSelectService(selectValue);
    const ctaEl = document.getElementById('cta');
    if (ctaEl) {
      ctaEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollRow = (dir: -1 | 1) => {
    const track = rowTrackRef.current;
    if (!track) return;
    const cols = isDesktop ? 3 : 2;
    const step = track.clientWidth / cols;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const topRowCards = isDesktop
    ? SERVICES_DATA.items.slice(0, 2)
    : SERVICES_DATA.items.slice(0, 1);
  const scrollRowCards = isDesktop
    ? SERVICES_DATA.items.slice(2)
    : SERVICES_DATA.items.slice(1);

  return (
    <section id="services" className="w-full overflow-x-clip">
      {/* Mobile <=809px: Clean 1-column stack */}
      <div className="flex flex-col min-[810px]:hidden">
        <div className="relative overflow-hidden bg-[#d9cbbc] px-[24px] py-[40px]">
          <ServicesFaceMark className="pointer-events-none absolute right-[8px] -bottom-[6px] h-[150px] w-auto opacity-85" />
          <div className="relative z-10 flex w-full flex-col gap-[14px]">
            <AnimatedHeading
              as="h2"
              lines={[SERVICES_DATA.heading]}
              className="m-0 font-serif text-[44px] font-semibold leading-none tracking-[-0.02em] text-[#8b5524]"
            />
            <motion.p
              variants={fadeUpVariant}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="m-0 max-w-[400px] font-sans text-[16px] leading-[1.55] text-[rgba(13,6,0,0.65)]"
            >
              {SERVICES_DATA.subtitle}
            </motion.p>
          </div>
        </div>

        {SERVICES_DATA.items.map((service) => (
          <WellnessCard
            key={service.id}
            service={service}
            onSelect={setActiveProgram}
          />
        ))}
      </div>

      {/* Tablet & Desktop >=810px: Row 1 (Cell 1 Heading + first cards) + Scrollable Row 2 */}
      <div className="hidden min-[810px]:block">
        <div className="grid w-full grid-cols-2 [grid-auto-rows:500px] min-[1200px]:grid-cols-3">
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#d9cbbc] p-[32px]">
            <ServicesFaceMark className="pointer-events-none absolute right-[8px] -bottom-[6px] h-[200px] w-auto opacity-85 min-[1200px]:h-[230px]" />

            <div className="relative z-10 flex w-full flex-col gap-[14px]">
              <AnimatedHeading
                as="h2"
                lines={[SERVICES_DATA.heading]}
                className="m-0 font-serif text-[52px] font-semibold leading-none tracking-[-0.02em] text-[#8b5524] min-[1200px]:text-[64px]"
              />
              <motion.p
                variants={fadeUpVariant}
                custom={0.1}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="m-0 max-w-[400px] font-sans text-[15px] leading-[1.55] text-[rgba(13,6,0,0.65)] min-[1200px]:text-[16px]"
              >
                {SERVICES_DATA.subtitle}
              </motion.p>
            </div>

            <div className="relative z-10 flex items-center gap-[12px]">
              <button
                type="button"
                onClick={() => scrollRow(-1)}
                aria-label="Scroll wellness programs left"
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full border-0 bg-[#503011] text-[#fff9f2] transition-colors duration-300 hover:bg-[#d4be6e] hover:text-[#1c1004]"
              >
                <span className="scale-[0.62]">
                  <ArrowLeftIcon />
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollRow(1)}
                aria-label="Scroll wellness programs right"
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full border-0 bg-[#503011] text-[#fff9f2] transition-colors duration-300 hover:bg-[#d4be6e] hover:text-[#1c1004]"
              >
                <span className="scale-[0.62]">
                  <ArrowRightIcon />
                </span>
              </button>
              <span className="ml-[4px] font-sans text-[13px] font-medium text-[#473d33]/80">
                Scroll for more therapies
              </span>
            </div>
          </div>

          {topRowCards.map((service) => (
            <WellnessCard
              key={service.id}
              service={service}
              onSelect={setActiveProgram}
            />
          ))}
        </div>

        <div
          ref={rowTrackRef}
          className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {scrollRowCards.map((service) => (
            <div
              key={service.id}
              className="w-1/2 shrink-0 snap-start min-[1200px]:w-1/3"
            >
              <WellnessCard service={service} onSelect={setActiveProgram} />
            </div>
          ))}
        </div>
      </div>

      <DepartmentModal
        department={activeProgram}
        onClose={() => setActiveProgram(null)}
        onBookDepartment={handleBookFromModal}
      />
    </section>
  );
}
