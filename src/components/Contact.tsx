import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import {
  EMAIL,
  GITHUB_REPO,
  LINKEDIN_PROFILE,
  WHATSAPP_LINK,
  WEB3FORMS_ACCESS_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_NOTIF,
  EMAILJS_TEMPLATE_AUTO,
  EMAILJS_PUBLIC_KEY,
} from '../constants';
import { EDITORIAL_EASE, SNAPPY_SPRING } from '../motion/presets';
import { Reveal } from '../motion/Reveal';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'warning';
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('from_name', 'Portafolio | Ramiro Lacci');

    const clientName = formData.get('name') || 'Cliente';
    const clientSubject = formData.get('subject') || 'Consulta Web';
    const clientEmail = formData.get('email') as string;

    formData.append('subject', `📩 Nuevo contacto de ${clientName}: ${clientSubject}`);
    if (clientEmail) {
      formData.append('replyto', clientEmail);
    }

    try {
      if (EMAILJS_SERVICE_ID && EMAILJS_PUBLIC_KEY && EMAILJS_TEMPLATE_NOTIF) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_NOTIF,
          {
            from_name: clientName,
            from_email: clientEmail,
            phone: formData.get('phone') || 'No especificado',
            subject: clientSubject,
            message: formData.get('message'),
          },
          EMAILJS_PUBLIC_KEY
        );

        if (EMAILJS_TEMPLATE_AUTO && clientEmail) {
          try {
            await emailjs.send(
              EMAILJS_SERVICE_ID,
              EMAILJS_TEMPLATE_AUTO,
              {
                to_name: clientName,
                name: clientName,
                to_email: clientEmail,
                email: clientEmail,
                reply_to: 'ramiroalejandolacci19@gmail.com',
                from_name: 'Ramiro Lacci',
                subject: clientSubject,
              },
              EMAILJS_PUBLIC_KEY
            );
          } catch (autoErr: unknown) {
            console.error('Autoresponder error details:', autoErr);
          }
        }
      } else {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
        const res = await response.json();
        if (!res.success && !response.ok) {
          throw new Error(res.message || 'No se pudo procesar el envío.');
        }
      }

      setStatus({
        type: 'success',
        message: '¡Mensaje enviado con éxito! Te responderé a la brevedad 🚀',
      });
      form.reset();
      window.setTimeout(() => setStatus(null), 6000);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo enviar el mensaje. Por favor intenta más tarde.';
      setStatus({
        type: 'warning',
        message,
      });
      window.setTimeout(() => setStatus(null), 6000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="editorial-section contact-section" id="contact">
      <div className="section-container">
        <div className="contact-layout">
          <Reveal className="contact-info">
            <span className="section-index">05 / GET IN TOUCH</span>
            <h2 className="section-title">
              <span>{t('contact_me_heading')}</span>
              <span className="section-title-accent">{t('minuscula')}</span>
            </h2>
            <p className="contact-lead">{t('about_me')}</p>

            <div className="contact-direct-links">
              <a href={`mailto:${EMAIL}`} className="contact-email-link">
                {EMAIL}
              </a>
              <div className="hero-socials">
                <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-pill">
                  <i className="bx bxl-linkedin" />
                </a>
                <a href={GITHUB_REPO} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-pill">
                  <i className="bx bxl-github" />
                </a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-pill">
                  <i className="bx bxl-whatsapp" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-card" delay={0.12}>
            <form ref={formRef} onSubmit={handleSubmit} className="editorial-form">
              <div className="form-row-2">
                <div className="form-field">
                  <input
                    type="text"
                    name="name"
                    id="full_name"
                    autoComplete="name"
                    placeholder={t('full_name_input')}
                    required
                  />
                </div>
                <div className="form-field">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    placeholder={t('email_input')}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <input
                    type="tel"
                    name="phone"
                    id="phone_number"
                    autoComplete="tel"
                    placeholder={t('phone_number_input')}
                  />
                </div>
                <div className="form-field">
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    autoComplete="off"
                    placeholder={t('subject_input')}
                  />
                </div>
              </div>

              <div className="form-field">
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  placeholder={t('your_message_input')}
                  required
                />
              </div>

              <div className="form-submit-row">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-editorial btn-editorial--primary contact-submit-btn"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SNAPPY_SPRING}
                >
                  <span>{isSubmitting ? t('sending_message_btn') : t('send_message_btn')}</span>
                  <Send size={15} />
                </motion.button>
              </div>

              <AnimatePresence>
                {status && (
                  <motion.div
                    className={`contact-status-msg contact-${status.type}-msg`}
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  >
                    {status.type === 'success' && <i className="bx bx-check-circle contact-status-icon" />}
                    {status.type === 'error' && <i className="bx bx-x-circle contact-status-icon" />}
                    {status.type === 'warning' && <i className="bx bx-error contact-status-icon" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
