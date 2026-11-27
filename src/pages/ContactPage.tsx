import {FormEvent, useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {ACADEMY_INFO, getWhatsAppUrl} from '../data/academyData';
import {CourseOption, ProgramOption} from '../types';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';

interface ContactPageProps {
  initialCourse?: CourseOption;
  initialProgram?: ProgramOption;
}

interface FormErrors {
  studentName?: string;
  parentPhone?: string;
}

export function ContactPage({initialCourse, initialProgram}: ContactPageProps) {
  const [studentName, setStudentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [course, setCourse] = useState<CourseOption>(initialCourse || 'NEET');
  const [program, setProgram] = useState<ProgramOption>(initialProgram || 'Long-Term');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCourse) setCourse(initialCourse);
  }, [initialCourse]);

  useEffect(() => {
    if (initialProgram) setProgram(initialProgram);
  }, [initialProgram]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!studentName.trim() || studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    const digits = parentPhone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.parentPhone = 'Please enter a valid 10-digit parent contact number.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const customWhatsAppMessage = `Hello Vision Academy (${ACADEMY_INFO.locationDisplay}), I would like to submit an enquiry.\n\nStudent Name: ${studentName.trim()}\nParent Contact: ${parentPhone.trim()}\nCourse: ${course}\nProgram: ${program}${
    message.trim() ? `\nMessage: ${message.trim()}` : ''
  }`;

  const customMailtoHref = `${ACADEMY_INFO.emailHref}?subject=${encodeURIComponent(
    `Admission Enquiry – ${course} (${program}) – ${studentName.trim()}`,
  )}&body=${encodeURIComponent(customWhatsAppMessage)}`;

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/40 via-sky-50/25 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
            Admissions &amp; Academic Enquiries · {ACADEMY_INFO.locationDisplay}
            <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
              ·
            </span>
            15 Years of Experience
          </p>
          <AnimatedHeading
            as="h1"
            immediate
            withAccentBar
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
          >
            Contact Vision Academy
          </AnimatedHeading>
          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="mt-5 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Reach out for NEET, JEE, or KCET batch details, Long-Term and Crash Course options, or
            academic guidance in {ACADEMY_INFO.locationDisplay}.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards & Enquiry Form */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Contact Column */}
            <AnimatedCard index={0} hoverLift={false} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-2xs">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 p-1.5 border border-slate-200 dark:border-slate-700 shrink-0 shadow-xs flex items-center justify-center">
                    <img
                      src={ACADEMY_INFO.logoPath}
                      alt="Vision Academy Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#141B29] dark:text-white">
                      VISION ACADEMY
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-[#D41922] dark:text-amber-400">
                      NEET · JEE · KCET Coaching · {ACADEMY_INFO.locationDisplay}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Institution Location
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 text-base font-bold text-[#141B29] dark:text-white">
                      <MapPin className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0" aria-hidden="true" />
                      <span>{ACADEMY_INFO.locationDisplay}</span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#141B29] dark:text-white tabular-nums">
                      {ACADEMY_INFO.phoneDisplay}
                    </p>
                    <a
                      href={ACADEMY_INFO.phoneHref}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#D41922] hover:brightness-110 transition-all"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Click to Call</span>
                    </a>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      WhatsApp Enquiry
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      Instant course details and admission assistance on WhatsApp.
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-[#141B29] dark:text-white break-all">
                      {ACADEMY_INFO.email}
                    </p>
                    <a
                      href={ACADEMY_INFO.emailHref}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#0284C7] dark:hover:border-sky-400 hover:text-[#0284C7] dark:hover:text-sky-400 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                      <span>Email Enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedCard>

            {/* Right Student Enquiry Form */}
            <AnimatedCard index={1} hoverLift={false} className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 lg:p-10 shadow-2xs">
                <AnimatedHeading
                  as="h2"
                  className="font-display text-2xl font-extrabold text-[#141B29] dark:text-white"
                >
                  Student Enquiry Form
                </AnimatedHeading>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Fill in your course preferences below to generate a ready-to-send WhatsApp or
                  email enquiry with your details.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-6 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#141B29] dark:text-white">
                          Enquiry Details Prepared
                        </h3>
                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                          Click below to send your enquiry directly to Vision Academy on WhatsApp or
                          via email.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1.5 text-slate-700 dark:text-slate-200">
                      <p>
                        <span className="font-semibold text-[#141B29] dark:text-white">
                          Student Name:
                        </span>{' '}
                        {studentName}
                      </p>
                      <p>
                        <span className="font-semibold text-[#141B29] dark:text-white">
                          Parent Contact:
                        </span>{' '}
                        <span className="font-mono tabular-nums">{parentPhone}</span>
                      </p>
                      <p>
                        <span className="font-semibold text-[#141B29] dark:text-white">
                          Course:
                        </span>{' '}
                        {course}
                      </p>
                      <p>
                        <span className="font-semibold text-[#141B29] dark:text-white">
                          Program:
                        </span>{' '}
                        {program}
                      </p>
                      {message.trim() && (
                        <p>
                          <span className="font-semibold text-[#141B29] dark:text-white">
                            Message:
                          </span>{' '}
                          {message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={getWhatsAppUrl(customWhatsAppMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send Enquiry on WhatsApp</span>
                      </a>

                      <a
                        href={customMailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#0284C7] transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#141B29] dark:hover:text-white transition-colors"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                        >
                          Student Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="studentName"
                          name="studentName"
                          type="text"
                          value={studentName}
                          onChange={(e) => {
                            setStudentName(e.target.value);
                            if (errors.studentName) {
                              setErrors((prev) => ({...prev, studentName: undefined}));
                            }
                          }}
                          placeholder="Enter student's full name"
                          aria-invalid={Boolean(errors.studentName)}
                          className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                            errors.studentName
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-slate-300 dark:border-slate-700 focus:border-[#D41922]'
                          }`}
                        />
                        {errors.studentName && (
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.studentName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="parentPhone"
                          className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                        >
                          Parent Contact Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="parentPhone"
                          name="parentPhone"
                          type="tel"
                          value={parentPhone}
                          onChange={(e) => {
                            setParentPhone(e.target.value);
                            if (errors.parentPhone) {
                              setErrors((prev) => ({...prev, parentPhone: undefined}));
                            }
                          }}
                          placeholder="e.g. +91 98765 43210"
                          aria-invalid={Boolean(errors.parentPhone)}
                          className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm font-mono text-[#141B29] dark:text-slate-100 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                            errors.parentPhone
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-slate-300 dark:border-slate-700 focus:border-[#D41922]'
                          }`}
                        />
                        {errors.parentPhone && (
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.parentPhone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="courseSelect"
                          className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                        >
                          Course Selection
                        </label>
                        <select
                          id="courseSelect"
                          name="courseSelect"
                          value={course}
                          onChange={(e) => setCourse(e.target.value as CourseOption)}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 focus:outline-none focus:border-[#D41922] focus:ring-2 focus:ring-[#D41922]/25"
                        >
                          <option value="NEET">NEET – Medical Entrance</option>
                          <option value="JEE">JEE – Engineering Entrance</option>
                          <option value="KCET">KCET – Karnataka CET</option>
                        </select>
                      </div>

                      <div>
                        <span className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5">
                          Program Selection
                        </span>
                        <div className="grid grid-cols-2 gap-2.5">
                          {(['Long-Term', 'Crash Course'] as const).map((option) => {
                            const isSelected = program === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setProgram(option)}
                                aria-pressed={isSelected}
                                className={`py-3 px-3 rounded-xl border text-sm font-semibold transition-all whitespace-nowrap ${
                                  isSelected
                                    ? 'border-[#D41922] bg-red-50 dark:bg-red-950/40 text-[#D41922] dark:text-red-400'
                                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#141B29] dark:text-slate-200 hover:border-slate-400'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiryMessage"
                        className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="enquiryMessage"
                        name="enquiryMessage"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share the student's current class, preferred batch, or any specific questions..."
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#D41922] focus:ring-2 focus:ring-[#D41922]/25"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 transition-all whitespace-nowrap"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Enquiry</span>
                      </button>

                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Quick WhatsApp Chat</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>
    </div>
  );
}
