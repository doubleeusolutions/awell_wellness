import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { fadeUpVariant, VIEWPORT_ONCE } from '../../animations/variants';
import {
  BOOKING_DATA,
  DEPARTMENTS_DATA,
  SERVICES_DATA,
  SITE_META,
} from '../../data/spaData';
import { AnimatedHeading } from '../ui/AnimatedHeading';

interface BookingProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  visitType?: string;
  preferredDate?: string;
}

/**
 * Full-bleed warm umber booking banner featuring masked background photography
 * on the right and a left-aligned tall blurred gradient card containing the
 * heading, subtitle, labeled underlined hospital intake fields (Department,
 * Visit Type, Preferred Date, and Insurance/Clinical Notes), dark Submit button,
 * and strict client-side validation.
 */
export function Booking({ selectedService, onServiceChange }: BookingProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitType, setVisitType] = useState(BOOKING_DATA.visitTypes[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [todayIso] = useState(() => new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter patient full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!selectedService) {
      nextErrors.service = 'Please choose a department or care program.';
    }
    if (!visitType) {
      nextErrors.visitType = 'Please choose a visit format.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setValidationNotice(null);
      return;
    }

    // Do not simulate a successful backend booking when no backend is connected.
    setValidationNotice(
      `Intake validated for "${selectedService}" (${visitType} on ${preferredDate}). Direct online scheduling is not yet connected to a hospital server — please call ${SITE_META.phone} or email ${SITE_META.email} to confirm your appointment.`
    );
  };

  return (
    <section
      id="cta"
      className="relative flex w-full items-center overflow-hidden bg-[#503011] min-[1200px]:min-h-[990px]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgb(0, 0, 0) 79%)',
          maskImage:
            'linear-gradient(90deg, rgba(0, 0, 0, 0.25) 0%, rgb(0, 0, 0) 79%)',
        }}
        aria-hidden="true"
      >
        <img
          src={BOOKING_DATA.backgroundImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-[12px] py-[40px] min-[810px]:px-[24px] min-[810px]:py-[50px] min-[1200px]:pr-[24px] min-[1200px]:pl-[100px]">
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          variants={fadeUpVariant}
          custom={0.05}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex w-full max-w-[600px] flex-col gap-[20px] rounded-[12px] p-[24px] min-[810px]:p-[36px]"
          style={{
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            background:
              'linear-gradient(142deg, rgba(80, 48, 17, 0.85) 0%, rgba(45, 25, 8, 0.72) 100%)',
          }}
        >
          <div className="flex flex-col gap-[14px]">
            <AnimatedHeading
              as="h2"
              lines={[BOOKING_DATA.heading]}
              className="m-0 font-serif text-[36px] font-semibold leading-[1.04] tracking-[-0.02em] text-[#fff9f2] min-[810px]:text-[52px] min-[1200px]:text-[64px] min-[1200px]:leading-[66px]"
            />
            <p className="m-0 font-sans text-[15px] leading-[1.55] text-[#d9cbbc]/90 min-[810px]:text-[16px]">
              {BOOKING_DATA.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-[14px] pt-[4px]">
            <div className="flex flex-col gap-[4px]">
              <label
                htmlFor="booking-name"
                className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
              >
                Patient Name
              </label>
              <input
                id="booking-name"
                name="Name"
                type="text"
                placeholder="Jane Smith"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                className="booking-input px-0"
              />
              {errors.name && (
                <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-[14px] min-[810px]:grid-cols-2 min-[810px]:gap-[18px]">
              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="booking-email"
                  className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
                >
                  Email
                </label>
                <input
                  id="booking-email"
                  name="Email"
                  type="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="booking-input px-0"
                />
                {errors.email && (
                  <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="booking-phone"
                  className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
                >
                  Phone Number
                </label>
                <input
                  id="booking-phone"
                  name="Phone Number"
                  type="tel"
                  placeholder="+91 75107 33000"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  className="booking-input px-0"
                />
                {errors.phone && (
                  <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="relative flex flex-col gap-[4px]">
              <label
                htmlFor="booking-service"
                className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
              >
                Department or Wellness Program
              </label>
              <div className="relative">
                <select
                  id="booking-service"
                  name="Preferred Location"
                  value={selectedService}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    setValidationNotice(null);
                    if (errors.service) {
                      setErrors((p) => ({ ...p, service: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className="booking-select px-0 pr-[28px]"
                  style={{
                    color: selectedService
                      ? 'var(--color-bg-sand)'
                      : 'var(--color-input-placeholder)',
                  }}
                >
                  <option value="">Select Department or Wellness Program</option>
                  <optgroup label="Medical Departments">
                    {DEPARTMENTS_DATA.items.map((item) => (
                      <option key={item.id} value={item.selectValue}>
                        {item.selectValue}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Wellness Programs">
                    {SERVICES_DATA.items.map((item) => (
                      <option key={item.id} value={item.selectValue}>
                        {item.selectValue}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute top-1/2 right-[4px] -translate-y-1/2 text-[#d9cbbc]"
                  aria-hidden="true"
                />
              </div>
              {errors.service && (
                <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                  {errors.service}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-[14px] min-[810px]:grid-cols-2 min-[810px]:gap-[18px]">
              <div className="relative flex flex-col gap-[4px]">
                <label
                  htmlFor="booking-visit-type"
                  className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
                >
                  Visit Format
                </label>
                <div className="relative">
                  <select
                    id="booking-visit-type"
                    name="Visit Type"
                    value={visitType}
                    onChange={(e) => {
                      setVisitType(e.target.value);
                      if (errors.visitType) {
                        setErrors((p) => ({ ...p, visitType: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.visitType)}
                    className="booking-select px-0 pr-[28px]"
                  >
                    {BOOKING_DATA.visitTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute top-1/2 right-[4px] -translate-y-1/2 text-[#d9cbbc]"
                    aria-hidden="true"
                  />
                </div>
                {errors.visitType && (
                  <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                    {errors.visitType}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="booking-date"
                  className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  name="Preferred Date"
                  type="date"
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    if (errors.preferredDate) {
                      setErrors((p) => ({ ...p, preferredDate: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.preferredDate)}
                  className="booking-input px-0 [color-scheme:dark]"
                />
                {errors.preferredDate && (
                  <span className="font-sans text-[12px] text-[#f7b5a7]" role="alert">
                    {errors.preferredDate}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-[4px]">
              <label
                htmlFor="booking-notes"
                className="font-sans text-[13px] font-normal text-[#d9cbbc]/80"
              >
                Insurance Provider or Clinical Notes (Optional)
              </label>
              <input
                id="booking-notes"
                name="Notes"
                type="text"
                placeholder="Insurance carrier, referring physician, or care notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="booking-input px-0"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-[4px] flex h-[40px] w-full items-center justify-center rounded-[10px] border-0 bg-[#473d33] font-semibold text-[14px] text-[#fff9f2] transition-colors duration-250 hover:bg-[#d4be6e] hover:text-[#1c1004]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Submit
          </button>

          {validationNotice && (
            <p
              role="status"
              className="m-0 rounded-[8px] border border-[#d4be6e]/40 bg-[#1c1004]/60 p-[12px] font-sans text-[13px] leading-[1.5] text-[#fff9f2]"
            >
              {validationNotice}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
