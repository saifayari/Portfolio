import React from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO, PERSONAL_INFO } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export const ContactSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  const isConfigured = (val: string) => Boolean(val) && !val.startsWith('[');
  const emailHref = isConfigured(CONTACT_INFO.email)
    ? `mailto:${CONTACT_INFO.email}`
    : undefined;
  const linkedinHref = isConfigured(CONTACT_INFO.linkedinUrl)
    ? CONTACT_INFO.linkedinUrl
    : undefined;
  const githubHref = isConfigured(CONTACT_INFO.githubUrl)
    ? CONTACT_INFO.githubUrl
    : undefined;

  return (
    <>
      <section
        id="contact"
        className="relative py-24 sm:py-36 bg-[#111820]/32 border-t border-[#242C32] overflow-hidden"
      >
        <div
          className="absolute -bottom-32 right-0 w-96 h-96 rounded-full bg-[#A8E6A0]/6 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div
          ref={ref}
          className={`relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <p className="font-mono-tech text-xs text-[#A8E6A0] mb-4">
            07 / CONTACT
          </p>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F4F5F2] leading-[1.01] max-w-4xl">
            {CONTACT_INFO.headlineLine1}
            <br />
            <span className="text-[#A8E6A0]">{CONTACT_INFO.headlineLine2}</span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-[#929BA6] max-w-2xl font-light">
            &quot;{CONTACT_INFO.supportingText}&quot;
          </p>

          {/* Editable Contact Details Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
              <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-2">
                EMAIL
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#F4F5F2] break-all">
                {CONTACT_INFO.email}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
              <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-2">
                LINKEDIN
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#F4F5F2] break-all">
                {CONTACT_INFO.linkedinUrl}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#242C32] bg-[#141B22]">
              <p className="font-mono-tech text-[10px] text-[#A8E6A0] mb-2">
                GITHUB
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#F4F5F2] break-all">
                {CONTACT_INFO.githubUrl}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={emailHref ?? '#contact'}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#A8E6A0] text-[#080B10] font-mono-tech text-xs font-semibold hover:bg-[#F4F5F2] transition-colors"
            >
              <Mail size={15} />
              <span>CONTACT ME</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={linkedinHref ?? '#contact'}
              target={linkedinHref ? '_blank' : undefined}
              rel={linkedinHref ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#242C32] bg-[#141B22] text-[#F4F5F2] font-mono-tech text-xs hover:border-[#A8E6A0] hover:text-[#A8E6A0] transition-colors"
            >
              <Linkedin size={15} />
              <span>LINKEDIN</span>
            </a>

            <a
              href={githubHref ?? '#contact'}
              target={githubHref ? '_blank' : undefined}
              rel={githubHref ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#242C32] bg-[#141B22] text-[#F4F5F2] font-mono-tech text-xs hover:border-[#A8E6A0] hover:text-[#A8E6A0] transition-colors"
            >
              <Github size={15} />
              <span>GITHUB</span>
            </a>

            <a
              href={PERSONAL_INFO.cvUrl}
              download={PERSONAL_INFO.cvFilename}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#242C32] bg-[#080B10] text-[#F4F5F2] font-mono-tech text-xs hover:border-[#A8E6A0] hover:text-[#A8E6A0] transition-colors"
            >
              <Download size={15} />
              <span>DOWNLOAD CV</span>
            </a>
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="bg-[#080B10]/80 backdrop-blur-sm border-t border-[#242C32] py-10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F5F2]">
              {PERSONAL_INFO.brandName}
            </p>
            <p className="font-mono-tech text-[11px] text-[#A8E6A0] mt-1">
              {PERSONAL_INFO.signatureStatement}
            </p>
          </div>

          <p className="font-mono-tech text-[11px] text-[#929BA6]">
            © 2026 — ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </>
  );
};
