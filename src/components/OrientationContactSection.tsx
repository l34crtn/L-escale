import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react';
import { Language, useLanguage } from '../i18n';

const CONTACT_EMAIL = 'lescale.crea@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '59527dbe-e4a1-4b38-9775-5e7426415d87';

const CONTACT_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    directInbox: string;
    copy: string;
    copied: string;
    servicesTitle: string;
    servicesDesc: string;
    employerTitle: string;
    employerDesc: string;
    careTitle: string;
    careDesc: string;
    profileLabel: string;
    profiles: string[];
    nameLabel: string;
    namePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    missingFieldsErr: string;
    invalidEmailErr: string;
    networkErr: string;
    fallbackMailto: string;
    directDestPrefix: string;
    sending: string;
    submitBtn: string;
    successTitle: string;
    successBody: (name: string, profile: string) => string;
    sendAnother: string;
    orgNotSpecified: string;
  }
> = {
  fr: {
    kicker: 'Coordination · Partenariats · Recrutement',
    title: 'Entrer en lien avec l’équipe L’Escale',
    lead: 'Vous êtes une entreprise confrontée à des besoins de recrutement, une structure de soins partenaire, un acteur de la réinsertion, France Travail ou une agence d’intérim ? Échangeons pour construire un parcours d’insertion durable.',
    directInbox: 'Messagerie directe',
    copy: 'Copier',
    copied: 'Copié',
    servicesTitle: 'Services proposés',
    servicesDesc:
      'Préparation professionnelle, mise en relation, tutorat et suivi en prise de poste',
    employerTitle: 'Solution entreprises',
    employerDesc:
      'Recrutement accompagné avec interlocuteur dédié et suivi d’intégration',
    careTitle: 'Coordination soins',
    careDesc: 'Lien avec des structures de soins partenaires, sans substitution médicale',
    profileLabel: 'Votre profil ou structure',
    profiles: [
      'Entreprise / Recruteur',
      'Structure de soins / Addictologie',
      'Acteur de la réinsertion / SPIP',
      'France Travail / Agence d’intérim',
      'Bénéficiaire / Orientation',
      'Autre',
    ],
    nameLabel: 'Nom et prénom *',
    namePlaceholder: 'Ex. Camille Martin',
    orgLabel: 'Organisme / Entreprise',
    orgPlaceholder: 'Ex. Entreprise, CSAPA, SPIP...',
    emailLabel: 'Adresse e-mail professionnelle *',
    emailPlaceholder: 'nom@structure.fr',
    messageLabel: 'Objet de votre prise de contact *',
    messagePlaceholder: 'Précisez votre besoin de recrutement, d’orientation ou de partenariat...',
    missingFieldsErr:
      'Merci de renseigner votre nom, votre adresse e-mail et l’objet de votre demande.',
    invalidEmailErr: 'Veuillez saisir une adresse e-mail valide.',
    networkErr:
      'L’envoi automatique n’a pas pu aboutir pour le moment. Vous pouvez transmettre directement votre message via votre messagerie ci-dessous.',
    fallbackMailto: 'Envoyer via ma messagerie',
    directDestPrefix: 'Envoi direct vers',
    sending: 'Envoi en cours...',
    submitBtn: 'Transmettre la demande',
    successTitle: 'Message envoyé à L’Escale',
    successBody: (name, profile) =>
      `Merci ${name}. Votre demande au titre de « ${profile} » a bien été transmise directement à ${CONTACT_EMAIL}.`,
    sendAnother: 'Envoyer un autre message',
    orgNotSpecified: 'Non précisé',
  },
  en: {
    kicker: 'Coordination · Partnerships · Recruitment',
    title: 'Connect with the L’Escale team',
    lead: 'Are you a company with hiring needs, a partner healthcare facility, a reintegration organization, France Travail, or a staffing agency? Let’s talk to build a lasting employment pathway.',
    directInbox: 'Direct inbox',
    copy: 'Copy',
    copied: 'Copied',
    servicesTitle: 'Our services',
    servicesDesc: 'Job readiness, employer matching, mentoring, and onboarding follow-up',
    employerTitle: 'Employer solution',
    employerDesc: 'Supported recruitment with a dedicated contact and onboarding follow-up',
    careTitle: 'Healthcare coordination',
    careDesc: 'Liaison with partner care centers, without medical substitution',
    profileLabel: 'Your profile or organization',
    profiles: [
      'Company / Recruiter',
      'Care / Addiction Facility',
      'Reintegration / Probation (SPIP)',
      'France Travail / Staffing Agency',
      'Beneficiary / Referral',
      'Other',
    ],
    nameLabel: 'Full name *',
    namePlaceholder: 'e.g. Camille Martin',
    orgLabel: 'Organization / Company',
    orgPlaceholder: 'e.g. Company, CSAPA, SPIP...',
    emailLabel: 'Work email address *',
    emailPlaceholder: 'name@organization.org',
    messageLabel: 'Purpose of your inquiry *',
    messagePlaceholder: 'Describe your hiring, referral, or partnership inquiry...',
    missingFieldsErr: 'Please enter your name, email address, and message.',
    invalidEmailErr: 'Please enter a valid email address.',
    networkErr:
      'Automatic submission could not be completed right now. You can send your message directly through your email app below.',
    fallbackMailto: 'Send via email app',
    directDestPrefix: 'Sent directly to',
    sending: 'Sending...',
    submitBtn: 'Send request',
    successTitle: 'Message sent to L’Escale',
    successBody: (name, profile) =>
      `Thank you, ${name}. Your inquiry under "${profile}" has been sent directly to ${CONTACT_EMAIL}.`,
    sendAnother: 'Send another message',
    orgNotSpecified: 'Not specified',
  },
};

export const OrientationContactSection: React.FC = () => {
  const { lang } = useLanguage();
  const copy = CONTACT_COPY[lang];

  const [profileIndex, setProfileIndex] = useState<number>(0);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [needsFallbackMailto, setNeedsFallbackMailto] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedProfile = copy.profiles[profileIndex] ?? copy.profiles[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = `[L’Escale] ${lang === 'fr' ? 'Demande' : 'Inquiry'} – ${selectedProfile}${organization ? ` (${organization})` : ''}`;
    const bodyLines = [
      `${lang === 'fr' ? 'Nom' : 'Name'} : ${name}`,
      `${lang === 'fr' ? 'Profil' : 'Profile'} : ${selectedProfile}`,
      organization ? `${lang === 'fr' ? 'Organisme' : 'Organization'} : ${organization}` : '',
      `${lang === 'fr' ? 'E-mail de réponse' : 'Reply email'} : ${email}`,
      '',
      'Message :',
      message,
    ].filter(Boolean);

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNeedsFallbackMailto(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(copy.missingFieldsErr);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(copy.invalidEmailErr);
      return;
    }

    setIsSending(true);
    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('from_name', 'Site vitrine L’Escale');
      formData.append(
        'subject',
        `[L’Escale] Nouveau message (${lang.toUpperCase()}) – ${selectedProfile}${organization.trim() ? ` (${organization.trim()})` : ''}`
      );
      formData.append('replyto', email.trim());
      formData.append('name', name.trim());
      formData.append('profile', selectedProfile);
      formData.append('organization', organization.trim() || copy.orgNotSpecified);
      formData.append('email', email.trim());
      formData.append('message', message.trim());

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Error');
      }

      setSubmitted(true);
    } catch {
      setNeedsFallbackMailto(true);
      setError(copy.networkErr);
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setMessage('');
    setError('');
    setNeedsFallbackMailto(false);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-12 lg:py-20 bg-[#f1f7ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonne gauche : Informations d'orientation & partenariat */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#05396c] tracking-tight text-balance">
              {copy.title}
            </h2>
            <p className="mt-4 text-base text-[#05396c]/80 leading-relaxed">{copy.lead}</p>

            {/* Coordonnée e-mail officielle */}
            <div className="mt-6 bg-white rounded-xl p-4 border border-[#05396c]/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#05396c] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#05396c]/60">{copy.directInbox}</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="block text-sm font-bold text-[#05396c] hover:text-[#3f981e] underline underline-offset-4 decoration-[#f2ad0d] truncate"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#05396c] bg-[#f1f7ec] hover:bg-[#f2ad0d]/25 border border-[#05396c]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#3f981e]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? copy.copied : copy.copy}</span>
              </button>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#05396c]/10 pt-6">
              <div>
                <p className="text-xs font-semibold text-[#05396c]/60">{copy.servicesTitle}</p>
                <p className="text-sm font-medium text-[#05396c] mt-0.5">{copy.servicesDesc}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#05396c]/60">{copy.employerTitle}</p>
                <p className="text-sm font-medium text-[#05396c] mt-0.5">{copy.employerDesc}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#05396c]/60">{copy.careTitle}</p>
                <p className="text-sm font-medium text-[#05396c] mt-0.5">{copy.careDesc}</p>
              </div>
            </div>
          </div>

          {/* Colonne droite : Formulaire de contact / orientation */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#05396c]/10">
            {submitted ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-xl bg-[#3f981e]/15 text-[#3f981e] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#05396c]">
                  {copy.successTitle}
                </h3>
                <p className="mt-3 text-sm text-[#05396c]/80 leading-relaxed">
                  {copy.successBody(name, selectedProfile)}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form
                action={WEB3FORMS_ENDPOINT}
                method="POST"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="hidden" name="profile" value={selectedProfile} />
                <div>
                  <span className="block text-xs font-semibold text-[#05396c] mb-2">
                    {copy.profileLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {copy.profiles.map((item, idx) => {
                      const selected = idx === profileIndex;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setProfileIndex(idx)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#05396c] text-white border-[#05396c]'
                              : 'bg-[#f1f7ec] text-[#05396c] border-[#05396c]/15 hover:border-[#05396c]/35'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#05396c] mb-1.5">
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-[#05396c] bg-[#f1f7ec]/60 border border-[#05396c]/20 rounded-lg focus:outline-none focus:border-[#05396c]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-semibold text-[#05396c] mb-1.5">
                      {copy.orgLabel}
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={copy.orgPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#05396c] bg-[#f1f7ec]/60 border border-[#05396c]/20 rounded-lg focus:outline-none focus:border-[#05396c]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#05396c] mb-1.5">
                    {copy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm text-[#05396c] bg-[#f1f7ec]/60 border border-[#05396c]/20 rounded-lg focus:outline-none focus:border-[#05396c]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#05396c] mb-1.5">
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm text-[#05396c] bg-[#f1f7ec]/60 border border-[#05396c]/20 rounded-lg focus:outline-none focus:border-[#05396c]"
                  />
                </div>

                {error && (
                  <div role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 space-y-2">
                    <p>{error}</p>
                    {needsFallbackMailto && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f2ad0d] text-[#05396c] rounded-md font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {copy.fallbackMailto}
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#05396c]/65">
                    {copy.directDestPrefix}{' '}
                    <span className="font-semibold text-[#05396c]">{CONTACT_EMAIL}</span>
                  </span>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05396c]"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {copy.sending}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {copy.submitBtn}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
