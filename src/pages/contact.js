import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { personalInfo } from '@/data/personal';
import { Magnetic } from '@/components/core/Magnetic';

export default function ContactPage() {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!pageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: 'power4.out' }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      await emailjs.send(
        'service_sydrf49',
        'template_32den8s',
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          message: `Subject: ${formData.subject}\n\n${formData.message}`,
        },
        'tX11Ew0uGOgi63GJz'
      );

      setStatus('success');
      setFormData({ from_name: '', from_email: '', subject: '', message: '' });
    } catch (err) {
      console.error('Email send failed:', err);
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setStatus('success');
          setFormData({ from_name: '', from_email: '', subject: '', message: '' });
          return;
        }
      } catch {
        // ignore fallback failure
      }

      setStatus('error');
      setErrorMessage(
        `Could not send message automatically. Please email me directly at ${personalInfo.email}`
      );
    }
  };

  return (
    <Layout
      title="Contact — Santhosh K | Frontend Developer"
      description="Reach out to Santhosh K for frontend engineering and cross-platform mobile development opportunities."
    >
      <div
        ref={pageRef}
        className="editorial-grid-light min-h-screen bg-ivory pb-24 pt-32 text-ink sm:pt-40"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="contact-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            <span className="text-vermilion">CONTACT / DIRECT TRANSMISSION</span>
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              OPEN FOR OPPORTUNITIES
            </span>
          </div>

          <h1 className="contact-reveal font-display text-[15vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[11vw] lg:text-[8vw]">
            LET&apos;S <span className="text-vermilion">TALK.</span>
          </h1>

          <div className="mt-14 grid grid-cols-1 gap-14 border-t border-ink/15 pt-12 lg:grid-cols-12">
            {/* Editorial Form */}
            <div className="contact-reveal lg:col-span-7">
              {status === 'success' && (
                <div className="mb-8 flex items-start gap-3 border border-ink bg-ink p-5 text-ivory">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-volt">
                      Message Received
                    </p>
                    <p className="mt-1 text-sm text-ivory/80">
                      Thanks for reaching out — I&apos;ll get back to you soon.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-8 flex items-start gap-3 border border-vermilion bg-vermilion/10 p-5 text-ink">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-vermilion" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-vermilion">
                      Transmission Error
                    </p>
                    <p className="mt-1 text-sm">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                      01 / Your Name *
                    </span>
                    <input
                      id="from_name"
                      name="from_name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.from_name}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 font-grotesk text-lg text-ink placeholder:text-stone/50 focus:border-vermilion focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                      02 / Your Email *
                    </span>
                    <input
                      id="from_email"
                      name="from_email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.from_email}
                      onChange={handleChange}
                      className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 font-grotesk text-lg text-ink placeholder:text-stone/50 focus:border-vermilion focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                    03 / Subject *
                  </span>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Frontend Role / Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 font-grotesk text-lg text-ink placeholder:text-stone/50 focus:border-vermilion focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                    04 / Message *
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about the role, team, or project..."
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-2 w-full resize-none border-0 border-b border-ink/30 bg-transparent px-0 py-3 font-grotesk text-lg text-ink placeholder:text-stone/50 focus:border-vermilion focus:outline-none"
                  />
                </label>

                <div className="pt-2">
                  <Magnetic strength={0.2}>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      data-cursor="SEND"
                      className="inline-flex items-center gap-3 bg-ink px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-vermilion disabled:opacity-60"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </form>
            </div>

            {/* Direct Info Column */}
            <aside className="contact-reveal space-y-10 lg:col-span-5 lg:border-l lg:border-ink/15 lg:pl-12">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  PRIMARY EMAIL
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="editorial-link font-grotesk text-2xl font-bold text-ink hover:text-vermilion"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className="border border-ink/25 p-2 text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-vermilion" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-ink/15 pt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  PHONE
                </p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="mt-2 inline-block font-grotesk text-xl font-bold text-ink hover:text-vermilion"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="border-t border-ink/15 pt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  LOCATION
                </p>
                <p className="mt-2 font-grotesk text-xl font-bold text-ink">
                  {personalInfo.location}
                </p>
                <p className="mt-1 text-sm text-stone">{personalInfo.address}</p>
              </div>

              <div className="border-t border-ink/15 pt-8">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  PROFILES
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    <span >GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}
