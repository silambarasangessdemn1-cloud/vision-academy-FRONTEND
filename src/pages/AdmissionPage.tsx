import {FormEvent, useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Lock,
  LogIn,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import {
  ACADEMY_INFO,
  COURSES,
  formatINR,
  getCourseFee,
  getCourseProduct,
  getWhatsAppUrl,
} from '../data/academyData';
import {
  AdmissionReceipt,
  CourseOption,
  PaymentMethod,
  PaymentType,
  ProgramOption,
} from '../types';
import {GatewayCheckoutModal} from '../components/GatewayCheckoutModal';
import {AnimatedCard, AnimatedHeading} from '../components/MotionPrimitives';
import {
  generateReceiptPngBlob,
  printReceiptViaHiddenFrame,
  triggerPngDownload,
} from '../utils/receiptGenerator';

interface AdmissionPageProps {
  initialCourse?: CourseOption;
  initialProgram?: ProgramOption;
}

interface AdmissionErrors {
  studentName?: string;
  parentName?: string;
  parentPhone?: string;
  email?: string;
}

interface PendingSandboxOrder {
  orderId: string;
  amountINR: number;
}

declare global {
  interface Window {
    Cashfree?: (config: {mode: 'sandbox' | 'production'}) => {
      checkout: (options: {
        paymentSessionId: string;
        redirectTarget?: '_modal' | '_self' | '_blank';
      }) => Promise<{error?: {message?: string}; paymentDetails?: unknown}>;
    };
  }
}

const RECEIPT_STORAGE_KEY = 'vision_academy_latest_admission';

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export function AdmissionPage({initialCourse, initialProgram}: AdmissionPageProps) {
  const {user, token, isLoading: isAuthLoading, openAuthModal} = useAuth();
  const [stage, setStage] = useState<'application' | 'payment'>('application');

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [email, setEmail] = useState('');
  const [currentClass, setCurrentClass] = useState('Class 12 / 2nd PUC');

  const [course, setCourse] = useState<CourseOption>(initialCourse || 'NEET');
  const [program, setProgram] = useState<ProgramOption>(initialProgram || 'Long-Term');
  const [paymentType, setPaymentType] = useState<PaymentType>('Seat Registration');

  const [errors, setErrors] = useState<AdmissionErrors>({});
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [isSubmittingApplication, setIsSubmittingApplication] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isInitiating, setIsInitiating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [sandboxOrder, setSandboxOrder] = useState<PendingSandboxOrder | null>(null);
  const [cashfreeConfigured, setCashfreeConfigured] = useState<boolean | null>(null);

  const [receipt, setReceipt] = useState<AdmissionReceipt | null>(() => {
    try {
      const saved = window.localStorage.getItem(RECEIPT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AdmissionReceipt) : null;
    } catch {
      return null;
    }
  });
  const [receiptPngUrl, setReceiptPngUrl] = useState<string | null>(null);
  const [receiptBlob, setReceiptBlob] = useState<Blob | null>(null);
  const [shareStatusMessage, setShareStatusMessage] = useState<string | null>(null);
  const [copiedConfirmation, setCopiedConfirmation] = useState(false);

  useEffect(() => {
    if (initialCourse) setCourse(initialCourse);
  }, [initialCourse]);

  useEffect(() => {
    if (initialProgram) setProgram(initialProgram);
  }, [initialProgram]);

  useEffect(() => {
    if (user) {
      setStudentName((prev) => prev || user.name || '');
      setParentPhone((prev) => prev || user.phone || '');
    } else {
      setStage('application');
      setSandboxOrder(null);
    }
  }, [user]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/payments/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {cashfreeConfigured?: boolean} | null) => {
        if (!cancelled && data && typeof data.cashfreeConfigured === 'boolean') {
          setCashfreeConfigured(data.cashfreeConfigured);
        }
      })
      .catch(() => {
        // Ignore config check errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!receipt) {
      setReceiptPngUrl(null);
      setReceiptBlob(null);
      return;
    }

    let cancelled = false;
    generateReceiptPngBlob(receipt)
      .then(({blob, dataUrl}) => {
        if (!cancelled) {
          setReceiptBlob(blob);
          setReceiptPngUrl(dataUrl);
        }
      })
      .catch(() => {
        // Fallback silently if canvas export unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [receipt]);

  const selectedCourseDetail =
    COURSES.find((c) => c.id === course) || COURSES[0];
  const totalCourseFee = getCourseFee(course, program);
  const amountPayable =
    paymentType === 'Seat Registration'
      ? selectedCourseDetail.registrationFee
      : totalCourseFee;
  const remainingBalance = Math.max(0, totalCourseFee - amountPayable);
  const courseProduct = getCourseProduct(course, program, paymentType);

  const studentPayload = {
    studentName: studentName.trim(),
    parentName: parentName.trim(),
    parentPhone: parentPhone.trim(),
    email: email.trim(),
    currentClass,
    course,
    program,
    paymentType,
    product: courseProduct,
  };

  const validateForm = (): AdmissionErrors => {
    const next: AdmissionErrors = {};
    if (!studentName.trim() || studentName.trim().length < 2) {
      next.studentName = 'Please enter the student’s full name.';
    }
    if (!parentName.trim() || parentName.trim().length < 2) {
      next.parentName = 'Please enter the parent or guardian name.';
    }
    const phoneDigits = parentPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      next.parentPhone = 'Enter a valid 10-digit contact number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address for receipt delivery.';
    }
    return next;
  };

  const handleProceedToPaymentStage = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !token) {
      openAuthModal('login');
      return;
    }
    setPaymentError(null);
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmittingApplication(true);
    try {
      const endpoint = registrationId
        ? `/api/registrations/${encodeURIComponent(registrationId)}`
        : '/api/registrations';
      const method = registrationId ? 'PUT' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...studentPayload,
          totalCourseFee,
        }),
      });
      if (res.status === 401) {
        openAuthModal('login');
        return;
      }
      if (res.ok) {
        const result = (await res.json()) as {data?: {_id?: string}};
        if (result.data?._id) {
          setRegistrationId(result.data._id);
        }
      }
    } catch (err) {
      console.warn('[Admission] Could not sync registration to backend:', err);
    } finally {
      setIsSubmittingApplication(false);
    }
    setStage('payment');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const saveAndShowReceipt = (verifiedReceipt: AdmissionReceipt) => {
    try {
      window.localStorage.setItem(
        RECEIPT_STORAGE_KEY,
        JSON.stringify(verifiedReceipt),
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
    setSandboxOrder(null);
    setShareStatusMessage(null);
    setReceipt(verifiedReceipt);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCashfreeFlow = async () => {
    if (!user || !token) {
      openAuthModal('login');
      throw new Error('Please sign in to your student account before applying.');
    }
    const createRes = await fetch('/api/payments/cashfree/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(studentPayload),
    });
    if (createRes.status === 401) {
      openAuthModal('login');
      throw new Error('Session expired. Please sign in again to continue.');
    }
    const orderData = (await createRes.json()) as {
      mode: 'live' | 'sandbox';
      orderId: string;
      paymentSessionId: string;
      environment: 'sandbox' | 'production';
      amountINR: number;
      error?: string;
    };

    if (!createRes.ok || !orderData.orderId) {
      throw new Error(orderData.error || 'Could not initiate Cashfree order.');
    }

    if (orderData.mode === 'live' && orderData.paymentSessionId) {
      await loadExternalScript('https://sdk.cashfree.com/js/v3/cashfree.js');
      if (!window.Cashfree) {
        throw new Error('Cashfree Checkout SDK could not be initialized.');
      }

      const cashfree = window.Cashfree({mode: orderData.environment});
      const result = await cashfree.checkout({
        paymentSessionId: orderData.paymentSessionId,
        redirectTarget: '_modal',
      });

      if (result.error) {
        throw new Error(result.error.message || 'Cashfree checkout was cancelled.');
      }

      setIsVerifying(true);
      try {
        const verifyRes = await fetch('/api/payments/cashfree/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            mode: 'live',
            orderId: orderData.orderId,
            registrationId,
            studentDetails: studentPayload,
            paymentMethod: 'UPI',
          }),
        });
        const verifyData = (await verifyRes.json()) as {
          verified?: boolean;
          receipt?: AdmissionReceipt;
          error?: string;
        };
        if (!verifyRes.ok || !verifyData.receipt) {
          throw new Error(verifyData.error || 'Cashfree payment verification failed.');
        }
        saveAndShowReceipt(verifyData.receipt);
      } finally {
        setIsVerifying(false);
      }
      return;
    }

    setSandboxOrder({
      orderId: orderData.orderId,
      amountINR: orderData.amountINR,
    });
  };

  const handleInitiatePayment = async () => {
    setPaymentError(null);
    setIsInitiating(true);
    try {
      await handleCashfreeFlow();
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to Cashfree Payments. Please try again.',
      );
    } finally {
      setIsInitiating(false);
    }
  };

  const handleSandboxConfirm = async (method: PaymentMethod) => {
    if (!sandboxOrder) return;
    if (!user || !token) {
      openAuthModal('login');
      return;
    }
    setIsVerifying(true);
    setPaymentError(null);

    try {
      const verifyRes = await fetch('/api/payments/cashfree/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mode: 'sandbox',
          orderId: sandboxOrder.orderId,
          registrationId,
          studentDetails: studentPayload,
          paymentMethod: method,
        }),
      });
      const verifyData = (await verifyRes.json()) as {
        verified?: boolean;
        receipt?: AdmissionReceipt;
        error?: string;
      };
      if (!verifyRes.ok || !verifyData.receipt) {
        throw new Error(verifyData.error || 'Unable to verify Cashfree payment.');
      }
      saveAndShowReceipt(verifyData.receipt);
    } catch (err) {
      setPaymentError(
        err instanceof Error ? err.message : 'Unable to complete verification.',
      );
      setSandboxOrder(null);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleStartNew = () => {
    try {
      window.localStorage.removeItem(RECEIPT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setReceipt(null);
    setRegistrationId(null);
    setReceiptPngUrl(null);
    setReceiptBlob(null);
    setShareStatusMessage(null);
    setStage('application');
  };

  const handlePrintReceipt = async () => {
    if (!receipt) return;
    setShareStatusMessage(null);
    try {
      let dataUrl = receiptPngUrl;
      if (!dataUrl) {
        const generated = await generateReceiptPngBlob(receipt);
        dataUrl = generated.dataUrl;
        setReceiptBlob(generated.blob);
        setReceiptPngUrl(generated.dataUrl);
      }
      printReceiptViaHiddenFrame(dataUrl, `Vision Academy Receipt - ${receipt.admissionId}`);
      setShareStatusMessage(
        'Print dialog opened. If your browser blocks iframe printing, use Download Receipt (PNG) to save or print.',
      );
    } catch {
      window.print();
    }
  };

  const handleDownloadReceiptImage = async () => {
    if (!receipt) return;
    setShareStatusMessage(null);
    const filename = `VisionAcademy-Receipt-${receipt.admissionId}.png`;
    if (receiptPngUrl) {
      triggerPngDownload(receiptPngUrl, filename);
      setShareStatusMessage(`Receipt image downloaded (${filename}).`);
      return;
    }
    const generated = await generateReceiptPngBlob(receipt);
    setReceiptBlob(generated.blob);
    setReceiptPngUrl(generated.dataUrl);
    triggerPngDownload(generated.dataUrl, filename);
    setShareStatusMessage(`Receipt image downloaded (${filename}).`);
  };

  const handleShareReceiptToWhatsApp = async (whatsappMessage: string) => {
    if (!receipt) return;
    setShareStatusMessage(null);

    let blob = receiptBlob;
    let dataUrl = receiptPngUrl;
    if (!blob || !dataUrl) {
      const generated = await generateReceiptPngBlob(receipt);
      blob = generated.blob;
      dataUrl = generated.dataUrl;
      setReceiptBlob(blob);
      setReceiptPngUrl(dataUrl);
    }

    const filename = `VisionAcademy-Receipt-${receipt.admissionId}.png`;
    const file = new File([blob], filename, {type: 'image/png'});

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({files: [file]})
    ) {
      try {
        await navigator.share({
          title: `Vision Academy Receipt – ${receipt.admissionId}`,
          text: whatsappMessage,
          files: [file],
        });
        setShareStatusMessage('Receipt image shared.');
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    let copiedToClipboard = false;
    try {
      if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]);
        copiedToClipboard = true;
      }
    } catch {
      copiedToClipboard = false;
    }

    triggerPngDownload(dataUrl, filename);
    setShareStatusMessage(
      copiedToClipboard
        ? `Receipt image copied to clipboard & downloaded (${filename}). Click "Open WhatsApp Chat" below and paste (Ctrl+V) or attach the image directly.`
        : `Receipt image downloaded (${filename}). Click "Open WhatsApp Chat" below and attach the downloaded receipt image.`,
    );
  };

  if (isAuthLoading) {
    return (
      <div className="bg-white dark:bg-[#090D16] py-20 transition-colors duration-200">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-10 h-10 mx-auto rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-[#D41922] animate-spin" />
          <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            Checking your student session...
          </p>
        </div>
      </div>
    );
  }

  if (!user || !token) {
    return (
      <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
        <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/45 via-sky-50/30 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
              Admissions Open · {ACADEMY_INFO.locationDisplay}
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                ·
              </span>
              NEET · JEE · KCET
            </p>
            <AnimatedHeading
              as="h1"
              immediate
              withAccentBar
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
            >
              Online Admission Application
            </AnimatedHeading>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-xl mx-auto px-4 sm:px-6">
            <AnimatedCard hoverLift={false}>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 flex items-center justify-center text-[#D41922] dark:text-red-400">
                  <Lock className="w-7 h-7" aria-hidden="true" />
                </div>

                <h2 className="mt-5 font-display text-2xl font-extrabold text-[#141B29] dark:text-white">
                  Sign In Required to Apply
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Please sign in to your student account before applying for a course. If you are
                  new to Vision Academy, create a student account in seconds to proceed with your
                  application.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>Selected:</span>
                  <span className="text-[#D41922] dark:text-amber-400">
                    {course} · {program}
                  </span>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 shadow-sm transition-all"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    <span>Sign In to Apply</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signup')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 transition-colors"
                  >
                    <UserPlus className="w-4 h-4" aria-hidden="true" />
                    <span>Create Student Account</span>
                  </button>
                </div>
              </div>
            </AnimatedCard>
          </div>
        </section>
      </div>
    );
  }

  if (receipt) {
    const automatedConfirmationText = `Admission & Payment Confirmed — Thank you, ${receipt.studentName}! Your application for ${receipt.course} (${receipt.program}) at ${ACADEMY_INFO.name} (${ACADEMY_INFO.locationDisplay}) has been successfully registered.\n\nApplication / Reference Number: ${receipt.admissionId}\nPayment Transaction ID: ${receipt.transactionId} (Order: ${receipt.orderId})\nAmount Paid: ${formatINR(receipt.amountPaid)} (${receipt.paymentMethod})\nInstitution Contact: ${ACADEMY_INFO.name}, ${ACADEMY_INFO.locationDisplay} · Phone/WhatsApp: ${ACADEMY_INFO.phoneDisplay} · Email: ${ACADEMY_INFO.email}`;

    const handleCopyConfirmation = async () => {
      try {
        await navigator.clipboard.writeText(automatedConfirmationText);
        setCopiedConfirmation(true);
        window.setTimeout(() => setCopiedConfirmation(false), 2500);
      } catch {
        setShareStatusMessage('Please copy the confirmation details manually.');
      }
    };

    return (
      <div className="bg-white dark:bg-[#090D16] py-12 lg:py-16 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Automated Confirmation Message Banner (Requirement #7) */}
          <AnimatedCard hoverLift={false}>
            <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/75 dark:bg-emerald-950/35 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      Automated Admission &amp; Payment Confirmation
                    </p>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141B29] dark:text-white">
                      Congratulations, {receipt.studentName}!
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      Your admission registration for <strong>{receipt.course}</strong> ({receipt.program})
                      is confirmed with <strong>{ACADEMY_INFO.name}</strong> ({ACADEMY_INFO.locationDisplay}).
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyConfirmation}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#141B29] dark:text-white bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-700 hover:border-emerald-500 transition-colors self-start shrink-0 print:hidden"
                >
                  {copiedConfirmation ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Confirmation</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 p-3.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Student Name</p>
                  <p className="mt-0.5 font-bold text-[#141B29] dark:text-white">
                    {receipt.studentName}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 p-3.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Application / Reference No.
                  </p>
                  <p className="mt-0.5 font-mono font-bold text-[#D41922] dark:text-amber-400 tabular-nums">
                    {receipt.admissionId}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 p-3.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Payment Transaction ID
                  </p>
                  <p className="mt-0.5 font-mono font-bold text-[#141B29] dark:text-white break-all">
                    {receipt.transactionId}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 p-3.5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Institution &amp; Contact
                  </p>
                  <p className="mt-0.5 font-bold text-[#141B29] dark:text-white">
                    Vision Academy, {ACADEMY_INFO.locationCity}
                  </p>
                  <p className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    {ACADEMY_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>

          {/* Detailed Fee Receipt & Actions */}
          <AnimatedCard hoverLift={false}>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-10 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Cashfree Payments · Verified Receipt
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#141B29] dark:text-white">
                    Official Fee Payment Receipt
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Order Reference</p>
                  <p className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 break-all">
                    {receipt.orderId}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Student &amp; Parent
                  </p>
                  <p className="font-bold text-[#141B29] dark:text-white">{receipt.studentName}</p>
                  <p className="text-slate-700 dark:text-slate-300">Parent: {receipt.parentName}</p>
                  <p className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                    {receipt.parentPhone}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 break-all">{receipt.email}</p>
                  <p className="text-slate-600 dark:text-slate-400">{receipt.currentClass}</p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Course &amp; Transaction
                  </p>
                  <p className="font-bold text-[#141B29] dark:text-white">
                    {receipt.course} — {receipt.program}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">Plan: {receipt.paymentType}</p>
                  <p className="text-slate-700 dark:text-slate-300">
                    Gateway: Cashfree Payments ({receipt.paymentMethod})
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 break-all">
                    Txn: {receipt.transactionId}
                  </p>
                  <p className="font-mono text-lg font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums pt-1">
                    Paid: {formatINR(receipt.amountPaid)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Date: {receipt.paidAt}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => handleShareReceiptToWhatsApp(automatedConfirmationText)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Receipt Image to WhatsApp</span>
                </button>

                <a
                  href={getWhatsAppUrl(automatedConfirmationText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-[#16A34A] dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadReceiptImage}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Receipt (PNG)</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-[#141B29] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-[#D41922] dark:hover:border-amber-400 transition-colors whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={handleStartNew}
                  className="px-4 py-3.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#141B29] dark:hover:text-white transition-colors"
                >
                  New Admission
                </button>
              </div>

              {shareStatusMessage && (
                <p className="mt-4 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 px-4 py-3 text-xs sm:text-sm font-medium text-[#141B29] dark:text-slate-100 print:hidden">
                  {shareStatusMessage}
                </p>
              )}

              {/* Visual PNG Receipt Preview */}
              {receiptPngUrl && (
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 print:hidden">
                    Official Receipt Image Preview (Ready for WhatsApp &amp; Print)
                  </p>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 max-w-xl mx-auto shadow-2xs">
                    <img
                      src={receiptPngUrl}
                      alt={`Vision Academy Official Receipt ${receipt.admissionId}`}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              )}
            </div>
          </AnimatedCard>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#090D16] transition-colors duration-200">
      {/* Header */}
      <section className="border-b border-slate-100 dark:border-slate-800 bg-gradient-to-b from-amber-50/45 via-sky-50/30 to-white dark:from-[#12192B] dark:via-[#0D1322] dark:to-[#090D16] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-[#D41922] dark:text-amber-400">
            Admissions Open · {ACADEMY_INFO.locationDisplay}
            <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
              ·
            </span>
            NEET · JEE · KCET
          </p>
          <AnimatedHeading
            as="h1"
            immediate
            withAccentBar
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141B29] dark:text-white tracking-tight"
          >
            Online Admission Application
          </AnimatedHeading>
          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="mt-5 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Complete your student registration details first to view applicable batch fees and
            complete secure payment via Cashfree Payments.
          </motion.p>

          {/* 2-Stage Progress Indicator */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold">
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${
                stage === 'application'
                  ? 'border-[#D41922] bg-red-50 dark:bg-red-950/40 text-[#D41922] dark:text-amber-400'
                  : 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              <span>Stage 1: Course &amp; Student Application</span>
            </span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${
                stage === 'payment'
                  ? 'border-[#6D28D9] bg-violet-50 dark:bg-violet-950/40 text-[#6D28D9] dark:text-violet-300'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400'
              }`}
            >
              <span>Stage 2: Fee Summary &amp; Cashfree Payment</span>
            </span>
          </div>
        </div>
      </section>

      {/* Stage 1 vs Stage 2 */}
      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {stage === 'application' ? (
            <form onSubmit={handleProceedToPaymentStage} noValidate className="space-y-8">
              {/* Step 1: Course & Program Selection (No Public Fees Displayed Yet) */}
              <AnimatedCard index={0} hoverLift={false}>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-2xs">
                  <h2 className="font-display text-xl font-extrabold text-[#141B29] dark:text-white">
                    1. Select Course &amp; Program Track
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Applicable course fees and payment plans will be shown in the next stage after
                    you enter student registration details.
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {COURSES.map((item) => {
                      const isSelected = course === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCourse(item.id)}
                          aria-pressed={isSelected}
                          className={`text-left rounded-xl border p-4 transition-all ${
                            isSelected
                              ? 'border-[#D41922] bg-red-50/40 dark:bg-red-950/30 shadow-2xs'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600'
                          }`}
                        >
                          <p className={`font-display text-lg font-extrabold ${item.accentText}`}>
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                            {item.subjects.join(' · ')}
                          </p>
                          <p className="mt-3 text-xs font-semibold text-[#141B29] dark:text-slate-200">
                            {item.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6">
                    <span className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-2">
                      Program Track
                    </span>
                    <div className="grid grid-cols-2 sm:max-w-md gap-2.5">
                      {(['Long-Term', 'Crash Course'] as const).map((option) => {
                        const isSelected = program === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setProgram(option)}
                            aria-pressed={isSelected}
                            className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all whitespace-nowrap ${
                              isSelected
                                ? 'border-[#0284C7] bg-sky-50 dark:bg-sky-950/40 text-[#0284C7] dark:text-sky-400'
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
              </AnimatedCard>

              {/* Step 2: Student & Parent Details */}
              <AnimatedCard index={1} hoverLift={false}>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-2xs space-y-5">
                  <h2 className="font-display text-xl font-extrabold text-[#141B29] dark:text-white">
                    2. Student &amp; Parent Details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="admStudentName"
                        className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                      >
                        Student Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="admStudentName"
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (errors.studentName) {
                            setErrors((prev) => ({...prev, studentName: undefined}));
                          }
                        }}
                        placeholder="Enter student name"
                        className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                          errors.studentName
                            ? 'border-red-500'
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
                        htmlFor="admParentName"
                        className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                      >
                        Parent / Guardian Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="admParentName"
                        type="text"
                        value={parentName}
                        onChange={(e) => {
                          setParentName(e.target.value);
                          if (errors.parentName) {
                            setErrors((prev) => ({...prev, parentName: undefined}));
                          }
                        }}
                        placeholder="Enter parent name"
                        className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                          errors.parentName
                            ? 'border-red-500'
                            : 'border-slate-300 dark:border-slate-700 focus:border-[#D41922]'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.parentName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="admPhone"
                        className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                      >
                        Parent Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="admPhone"
                        type="tel"
                        value={parentPhone}
                        onChange={(e) => {
                          setParentPhone(e.target.value);
                          if (errors.parentPhone) {
                            setErrors((prev) => ({...prev, parentPhone: undefined}));
                          }
                        }}
                        placeholder="+91 98765 43210"
                        className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm font-mono text-[#141B29] dark:text-slate-100 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                          errors.parentPhone
                            ? 'border-red-500'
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

                    <div>
                      <label
                        htmlFor="admEmail"
                        className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="admEmail"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({...prev, email: undefined}));
                          }
                        }}
                        placeholder="parent@example.com"
                        className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D41922]/25 ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-slate-300 dark:border-slate-700 focus:border-[#D41922]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="admClass"
                      className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-1.5"
                    >
                      Current Academic Stage
                    </label>
                    <select
                      id="admClass"
                      value={currentClass}
                      onChange={(e) => setCurrentClass(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-[#141B29] dark:text-slate-100 focus:outline-none focus:border-[#D41922] focus:ring-2 focus:ring-[#D41922]/25"
                    >
                      <option value="Class 11 / 1st PUC">Class 11 / 1st PUC</option>
                      <option value="Class 12 / 2nd PUC">Class 12 / 2nd PUC</option>
                      <option value="Repeater / Dropper Batch">Repeater / Dropper Batch</option>
                    </select>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Next step: Review fee breakdown and pay securely via Cashfree Payments.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmittingApplication}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#B91C1C] via-[#D41922] to-[#EA580C] hover:brightness-110 disabled:opacity-70 transition-all shadow-sm whitespace-nowrap"
                    >
                      <span>
                        {isSubmittingApplication
                          ? 'Saving Application...'
                          : 'Continue to Fee Details & Payment'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </AnimatedCard>
            </form>
          ) : (
            /* Stage 2: Fee Breakdown & Cashfree Checkout (Fees Revealed Only Here) */
            <AnimatedCard hoverLift={false}>
              <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-[#141B29] dark:text-white">
                      3. Fee Details &amp; Cashfree Payment
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Applicant: <strong className="text-[#141B29] dark:text-white">{studentPayload.studentName}</strong> ·{' '}
                      {selectedCourseDetail.title} ({program})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStage('application')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#141B29] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>
                </div>

                {/* Payment Option Selector (Seat Registration vs Full Fee) */}
                <div>
                  <span className="block text-sm font-semibold text-[#141B29] dark:text-slate-200 mb-2">
                    Select Payment Plan
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(
                      [
                        {
                          id: 'Seat Registration',
                          title: 'Seat Registration Deposit',
                          amount: selectedCourseDetail.registrationFee,
                        },
                        {
                          id: 'Full Fee',
                          title: 'Full Course Fee',
                          amount: totalCourseFee,
                        },
                      ] as const
                    ).map((opt) => {
                      const isSelected = paymentType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentType(opt.id)}
                          aria-pressed={isSelected}
                          className={`text-left rounded-xl border p-4 transition-all ${
                            isSelected
                              ? 'border-[#D41922] bg-red-50/50 dark:bg-red-950/35'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400'
                          }`}
                        >
                          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                            {opt.title}
                          </p>
                          <p className="mt-1 font-mono text-lg font-extrabold text-[#141B29] dark:text-white tabular-nums">
                            {formatINR(opt.amount)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fee Breakdown */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 p-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-400">Cashfree Product ID</span>
                    <span className="font-mono font-semibold text-[#6D28D9] dark:text-violet-300">
                      {courseProduct.sku}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Total Course Fee</span>
                    <span className="font-mono font-semibold text-[#141B29] dark:text-white tabular-nums">
                      {formatINR(totalCourseFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Selected Plan</span>
                    <span className="font-semibold text-[#141B29] dark:text-white">
                      {paymentType}
                    </span>
                  </div>
                  {remainingBalance > 0 && (
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Balance Payable at Institute</span>
                      <span className="font-mono tabular-nums">
                        {formatINR(remainingBalance)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-[#141B29] dark:text-white">
                      Amount Payable Now
                    </span>
                    <span className="font-mono text-xl font-extrabold text-[#D41922] dark:text-amber-400 tabular-nums">
                      {formatINR(amountPayable)}
                    </span>
                  </div>
                </div>

                {/* Cashfree Payment Gateway Box */}
                <div className="rounded-xl border border-[#6D28D9]/35 dark:border-violet-700/50 bg-violet-50/35 dark:bg-violet-950/25 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-base font-bold text-[#4C1D95] dark:text-violet-300">
                      Cashfree Payments
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        cashfreeConfigured === false
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : 'text-[#6D28D9] dark:text-violet-400'
                      }`}
                    >
                      {cashfreeConfigured === false ? 'Activation Pending · Sandbox' : 'Verified Gateway'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {cashfreeConfigured === false
                      ? 'Online payment gateway activation is pending. You can complete a Sandbox verification checkout below or pay directly at the institute.'
                      : 'Instant UPI QR (GPay, PhonePe, Paytm) · Debit/Credit Cards · Major Indian NetBanking'}
                  </p>
                  {cashfreeConfigured === false && (
                    <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
                      <a
                        href={getWhatsAppUrl(
                          `Hello Vision Academy, I have submitted my admission application for ${selectedCourseDetail.title} (${program}) for ${studentPayload.studentName} and would like to complete fee verification.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Verify via WhatsApp</span>
                      </a>
                      <a
                        href={ACADEMY_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#D41922] dark:text-amber-400 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Call {ACADEMY_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  )}
                </div>

                {paymentError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300 flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{paymentError}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleInitiatePayment}
                  disabled={isInitiating || isVerifying}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] hover:brightness-110 disabled:opacity-70 transition-all shadow-sm"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isInitiating
                      ? 'Creating Order...'
                      : isVerifying
                        ? 'Verifying Payment...'
                        : cashfreeConfigured === false
                          ? `Continue with Sandbox Checkout (${formatINR(amountPayable)})`
                          : `Pay ${formatINR(amountPayable)} with Cashfree`}
                  </span>
                </button>

                <div className="flex items-center justify-between gap-3 pt-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    Secured by Cashfree &amp; Automated Confirmation
                  </span>
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="inline-flex items-center gap-1 font-semibold text-[#D41922] dark:text-amber-400 hover:underline whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Helpdesk
                  </a>
                </div>
              </div>
            </AnimatedCard>
          )}
        </div>
      </section>

      {sandboxOrder && (
        <GatewayCheckoutModal
          orderId={sandboxOrder.orderId}
          amountINR={sandboxOrder.amountINR}
          studentName={studentPayload.studentName}
          courseLabel={courseProduct.name}
          productSku={courseProduct.sku}
          initialMethod="UPI"
          isVerifying={isVerifying}
          onConfirm={handleSandboxConfirm}
          onClose={() => setSandboxOrder(null)}
        />
      )}
    </div>
  );
}
