import { FormEvent, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildPortfolioGmailHref,
  buildPortfolioMailtoHref,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';
import {
  LUXURY_EASE,
  MagneticWrapper,
  MaskLineReveal,
  ScrollReveal,
} from './motion/MotionPrimitives';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botCheck, setBotCheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSender, setSubmittedSender] = useState({
    name: '',
    email: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const composerRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const prefersReduced = useReducedMotion();

  const focusQuickForm = () => {
    if (submitted) {
      setSubmitted(false);
    }
    setErrorMsg('');
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = buildPortfolioMailtoHref();
    }
  };

  const fallbackSubject =
    subject.trim() || `Inquiry from ${name.trim() || 'Portfolio Visitor'}`;
  const fallbackBody = `Sent from: ${PORTFOLIO_PROFILE.name} Portfolio\nName: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoHref = buildPortfolioMailtoHref(fallbackSubject, fallbackBody);
  const gmailHref = buildPortfolioGmailHref(fallbackSubject, fallbackBody);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setIsSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          botCheck,
          pageUrl:
            typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess = response.ok && Boolean(data?.ok);

      if (!isSuccess) {
        const apiError =
          typeof data?.error === 'string' ? data.error : '';
        setErrorMsg(
          apiError ||
            'Could not send your message right now. Please try again or send via your email app.'
        );
        return;
      }

      setSubmittedSender({ name: cleanName, email: cleanEmail });
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Network error while sending your message. Please check your connection or send via your email app.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#171717] py-14 sm:py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#C5A568]/35 pb-8">
          <MaskLineReveal delay={0.06}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#F8F4EC] sm:text-3xl lg:text-4xl">
              Have Something Worth Building?
            </h2>
          </MaskLineReveal>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#E9D7B8] sm:text-base">
            Let&apos;s connect and explore how we can turn a good idea into a meaningful digital experience.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Light Card (#F8F4EC): Direct Contact Channels */}
          <ScrollReveal
            delay={0.05}
            y={20}
            scale={0.99}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#C5A568]/60 bg-[#F8F4EC] p-5 text-[#10243F] shadow-xl sm:p-8">
              <div>
                <MaskLineReveal delay={0.08}>
                  <p className="text-xs font-semibold text-[#6D6A63]">
                    Direct Channels
                  </p>
                </MaskLineReveal>
                <MaskLineReveal delay={0.14}>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#10243F]">
                    Contact Information
                  </h3>
                </MaskLineReveal>
                <p className="mt-2 text-sm leading-relaxed text-[#6D6A63]">
                  Reach out directly for software engineering roles, full-stack collaborations, or project conversations.
                </p>

                <ul className="mt-7 space-y-5 border-t border-[#E9D7B8] pt-6 text-sm">
                  <li>
                    <p className="text-xs font-semibold text-[#6D6A63]">Email</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={buildPortfolioMailtoHref()}
                        className="flex items-center gap-2.5 truncate font-semibold text-[#10243F] transition-colors hover:text-[#0D203B]"
                      >
                        <Mail
                          className="h-4 w-4 shrink-0 text-[#C5A568]"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {PORTFOLIO_PROFILE.email}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title={copiedEmail ? 'Email copied' : 'Copy email address'}
                        aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                        className={`inline-flex min-h-[40px] sm:min-h-[34px] shrink-0 items-center justify-center gap-1.5 rounded border px-2.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F] ${
                          copiedEmail
                            ? 'border-[#10243F] bg-[#10243F] text-[#F5D547]'
                            : 'border-[#E9D7B8] bg-[#FFFDF7] text-[#10243F] hover:border-[#C5A568] hover:bg-[#F5D547] hover:text-[#171717]'
                        }`}
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <span role="status" aria-live="polite" className="sr-only">
                      {copiedEmail ? 'Email address copied to clipboard.' : ''}
                    </span>
                  </li>

                  <li>
                    <p className="text-xs font-semibold text-[#6D6A63]">
                      LinkedIn
                    </p>
                    <a
                      href={PORTFOLIO_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${PORTFOLIO_PROFILE.name}'s LinkedIn profile in a new tab`}
                      className="group mt-1 flex cursor-pointer items-center justify-between gap-2 rounded-md py-0.5 font-semibold text-[#10243F] transition-colors hover:text-[#0D203B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Linkedin
                          className="h-4 w-4 shrink-0 text-[#C5A568] transition-colors group-hover:text-[#10243F]"
                          aria-hidden="true"
                        />
                        <span className="break-all underline decoration-[#C5A568] underline-offset-4 transition-colors group-hover:decoration-[#10243F]">
                          {PORTFOLIO_PROFILE.linkedinDisplay}
                        </span>
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-[#6D6A63] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10243F]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>

                  <li>
                    <p className="text-xs font-semibold text-[#6D6A63]">Phone</p>
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`}
                      className="mt-1 flex items-center gap-2.5 font-mono font-semibold text-[#10243F] transition-colors hover:text-[#0D203B] tabular-nums"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#C5A568]"
                        aria-hidden="true"
                      />
                      <span>{PORTFOLIO_PROFILE.phone}</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-[#E9D7B8] pt-5">
                <MagneticWrapper strength={0.14} className="w-full">
                  <a
                    href={buildPortfolioGmailHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#10243F] px-4 py-2.5 text-sm font-bold text-[#FFFDF7] transition-all duration-200 hover:bg-[#F5D547] hover:text-[#171717] hover:shadow-md"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>
                </MagneticWrapper>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#6D6A63]">
                  <a
                    href={buildPortfolioMailtoHref()}
                    className="font-medium text-[#10243F] underline decoration-[#C5A568] underline-offset-2 hover:text-[#0D203B]"
                  >
                    Use default mail app
                  </a>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={focusQuickForm}
                    className="font-medium text-[#10243F] underline decoration-[#C5A568] underline-offset-2 hover:text-[#0D203B]"
                  >
                    Send via quick form
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Light Card (#FFFDF7): Inquiry Composer */}
          <ScrollReveal
            delay={0.12}
            y={20}
            scale={0.99}
            className="lg:col-span-7"
          >
            <div
              ref={composerRef}
              className="h-full rounded-xl border border-[#C5A568]/60 bg-[#FFFDF7] p-5 text-[#10243F] shadow-xl sm:p-8"
            >
              <MaskLineReveal delay={0.14}>
                <h3 className="font-serif text-2xl font-semibold text-[#10243F]">
                  Send a Message
                </h3>
              </MaskLineReveal>
              <p className="mt-1.5 text-sm text-[#6D6A63]">
                Write a quick note below to send an email directly to my inbox.
              </p>

              {submitted ? (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  className="mt-8 rounded-lg border border-[#C5A568]/55 bg-[#F8F4EC] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-2.5 text-[#10243F]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#10243F] text-[#F5D547]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h4 className="font-sans text-base font-bold">
                      Message Sent to {PORTFOLIO_PROFILE.name}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm text-[#6D6A63]">
                    Thank you, {submittedSender.name}. Your message has been sent directly to{' '}
                    <span className="font-semibold text-[#10243F]">
                      {PORTFOLIO_PROFILE.email}
                    </span>
                    . I&apos;ll reply to{' '}
                    <span className="font-semibold text-[#10243F]">
                      {submittedSender.email}
                    </span>{' '}
                    as soon as possible.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setErrorMsg('');
                      }}
                      className="inline-flex min-h-[42px] items-center rounded-md bg-[#10243F] px-4 py-2 text-xs font-bold text-[#FFFDF7] transition-colors hover:bg-[#F5D547] hover:text-[#171717]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                  noValidate
                >
                  {/* Hidden honeypot checkbox to filter automated spam */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botCheck}
                    onChange={(e) => setBotCheck(e.target.checked)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                  />

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-md border border-[#C5A568] bg-[#10243F] px-3.5 py-2.5 text-xs font-medium text-[#F5D547]"
                    >
                      <p>{errorMsg}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3">
                        <a
                          href={gmailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-semibold text-[#FFFDF7] underline decoration-[#C5A568] underline-offset-2 hover:text-[#F5D547]"
                        >
                          Open in Gmail instead
                        </a>
                        <a
                          href={mailtoHref}
                          className="inline-block font-semibold text-[#FFFDF7] underline decoration-[#C5A568] underline-offset-2 hover:text-[#F5D547]"
                        >
                          Open in email app
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0D203B]"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-md border border-[#E9D7B8] bg-[#F8F4EC] px-3.5 py-2.5 text-base sm:text-sm text-[#10243F] placeholder:text-[#6D6A63] transition-colors focus:border-[#10243F] focus:bg-[#FFFDF7] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0D203B]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#E9D7B8] bg-[#F8F4EC] px-3.5 py-2.5 text-base sm:text-sm text-[#10243F] placeholder:text-[#6D6A63] transition-colors focus:border-[#10243F] focus:bg-[#FFFDF7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#0D203B]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project collaboration, role inquiry, or question"
                      className="mt-1.5 w-full rounded-md border border-[#E9D7B8] bg-[#F8F4EC] px-3.5 py-2.5 text-base sm:text-sm text-[#10243F] placeholder:text-[#6D6A63] transition-colors focus:border-[#10243F] focus:bg-[#FFFDF7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0D203B]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full resize-y rounded-md border border-[#E9D7B8] bg-[#F8F4EC] px-3.5 py-2.5 text-base sm:text-sm text-[#10243F] placeholder:text-[#6D6A63] transition-colors focus:border-[#10243F] focus:bg-[#FFFDF7] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <MagneticWrapper strength={0.16} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={isSending}
                        aria-busy={isSending}
                        className="group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-[#10243F] px-6 py-2.5 text-sm font-bold text-[#FFFDF7] shadow-sm transition-all duration-200 hover:bg-[#F5D547] hover:text-[#171717] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10243F] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSending ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <Send
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </MagneticWrapper>

                    <span className="text-xs text-[#6D6A63]">
                      Or email{' '}
                      <a
                        href={buildPortfolioMailtoHref()}
                        className="font-semibold text-[#10243F] underline decoration-[#C5A568] underline-offset-2 hover:text-[#0D203B]"
                      >
                        {PORTFOLIO_PROFILE.email}
                      </a>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
