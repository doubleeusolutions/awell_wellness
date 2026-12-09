import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { LUXY_EASE } from '../../animations/variants';
import type { ServiceItem } from '../../data/spaData';
import { CredentialLeafIcon } from './Icons';
import { RollingButton } from './RollingButton';

interface DepartmentModalProps {
  department: ServiceItem | null;
  onClose: () => void;
  onBookDepartment: (selectValue: string) => void;
}

/**
 * Fullscreen warm beige department detail modal reusing the Navbar drawer
 * visual language so patients can inspect procedures, lead specialist, and
 * insurance coverage before jumping directly into Booking.
 */
export function DepartmentModal({
  department,
  onClose,
  onBookDepartment,
}: DepartmentModalProps) {
  useEffect(() => {
    if (!department) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [department, onClose]);

  return (
    <AnimatePresence>
      {department && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: LUXY_EASE }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#d9cbbc] px-[24px] py-[48px] min-[810px]:px-[40px] min-[1200px]:px-[100px]"
        >
          <div className="relative mx-auto flex w-full max-w-[1160px] flex-col gap-[32px]">
            <div className="flex items-center justify-between gap-[16px]">
              <span className="font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-[#947704]">
                {department.category} • {department.duration}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close department details"
                className="inline-flex h-[44px] w-[122px] items-center justify-center gap-[10px] rounded-full bg-[#d4be6e] transition-opacity hover:opacity-90"
                style={{ border: '2px solid #d4be6e' }}
              >
                <span className="font-sans text-[14px] font-medium uppercase tracking-[0.04em] text-[#1c1004]">
                  CLOSE
                </span>
                <span className="relative flex h-[12px] w-[14px] items-center justify-center" aria-hidden="true">
                  <span className="absolute h-[1.5px] w-full rotate-45 rounded-full bg-[#1c1004]" />
                  <span className="absolute h-[1.5px] w-full -rotate-45 rounded-full bg-[#1c1004]" />
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 items-center gap-[36px] min-[900px]:grid-cols-[1.1fr_0.9fr] min-[1200px]:gap-[64px]">
              <div className="flex flex-col gap-[24px]">
                <h3
                  id="dept-modal-title"
                  className="m-0 font-serif text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#8b5524] min-[810px]:text-[56px]"
                >
                  {department.title}
                </h3>

                <p className="m-0 font-sans text-[16px] leading-[1.6] text-[#473d33]">
                  {department.summary}
                </p>

                <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#503011]/25 bg-[#fff9f2]/65 p-[18px]">
                  <span className="font-serif text-[19px] font-medium text-[#8b5524]">
                    {department.specialist}
                  </span>
                  <span className="font-sans text-[14px] text-[#473d33]/85">
                    {department.coverageNote}
                  </span>
                </div>

                <ul className="m-0 flex list-none flex-col border-t border-[#473d33]/35 p-0">
                  {department.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-[12px] border-b border-[#473d33]/50 py-[12px] font-sans text-[15px] text-[#473d33]"
                    >
                      <CredentialLeafIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-[20px] pt-[8px]">
                  <div className="flex items-baseline gap-[10px]">
                    <span className="font-sans text-[15px] text-[#473d33]">
                      {department.priceLabel}
                    </span>
                    <span className="font-serif text-[40px] font-medium leading-none text-[#8b5524]">
                      ${department.priceWhole}
                      <span className="text-[20px]">{department.priceDecimal}</span>
                    </span>
                  </div>

                  <RollingButton
                    label="Book Appointment"
                    variant="primary-white"
                    fullWidthMobile={true}
                    onClick={() => onBookDepartment(department.selectValue)}
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border-2 border-[#503011] bg-[#1c1004]">
                <img
                  src={department.image}
                  alt={department.title}
                  className="h-[300px] w-full object-cover min-[900px]:h-[460px]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
