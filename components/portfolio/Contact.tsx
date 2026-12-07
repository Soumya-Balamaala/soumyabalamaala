'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, RotateCw } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import PhoneInput, { formatPhoneNumberIntl, isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { contactInfo } from '@/lib/portfolio-data';
import { submitContactForm, type ContactPayload } from '@/lib/api/contact';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  company: z.string().optional(),
  services: z.string().min(3, 'Please tell me a bit about how I can help'),
  email: z.string().email('Please enter a valid email'),
  mobile: z
    .string({ required_error: 'Please enter your mobile number' })
    .refine((v) => isValidPhoneNumber(v), 'Please enter a valid phone number'),
  message: z.string().max(250, 'Please keep it under 250 characters').optional(),
});

type FormValues = z.infer<typeof schema>;

// Pill-shaped inputs, as in the reference design (same colours as .form-input).
const PILL_INPUT = 'form-input min-h-[48px] !rounded-full !px-5';

const contactCards = [
  { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: contactInfo.location, href: undefined },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  // No automatic retry here (see lib/query/client.ts): a blind retry could send
  // the same message twice. "Try again" resends the exact payload that failed.
  const send = useMutation({
    mutationFn: (payload: ContactPayload) => submitContactForm(payload),
    onSuccess: () => {
      setSubmitted(true);
      reset();
    },
    onError: (error) => console.error('Failed to submit contact form:', error),
  });
  const isSubmitting = send.isPending;
  const submitError = send.isError
    ? send.error instanceof Error
      ? send.error.message
      : 'Something went wrong. Please try again.'
    : null;

  const messageValue = watch('message') ?? '';

  const onSubmit = (data: FormValues) =>
    send.mutate({
      name: data.name,
      company: data.company,
      services: data.services,
      email: data.email,
      mobile: formatPhoneNumberIntl(data.mobile) || data.mobile,
      ...(data.message ? { description: data.message } : {}),
    });

  return (
    <SectionReveal id="contact" className="relative overflow-hidden bg-white">
      {/* Two-tone background, as in the reference: soft band behind the title and the top of the cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-sage-light/25" />

      <div className="section-padding relative">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-10 flex items-center justify-center gap-3 lg:mb-12">
              <span className="flex h-10 w-10 items-center justify-center rounded-card bg-navy text-white">
                <Mail size={20} />
              </span>
              <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Get In Touch</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-0">
            {/* form card */}
            <Reveal className="min-w-0" delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card sm:p-10 lg:pr-24">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <motion.span
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage-light/50 text-sage-dark"
                      >
                        <CheckCircle2 size={32} />
                      </motion.span>
                      <h3 className="text-lg font-bold text-navy">Message Sent!</h3>
                      <p className="mt-1 text-sm text-slate-text">
                        Thanks for reaching out. I&apos;ll get back to you soon.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 rounded-pill border-2 border-navy px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                      noValidate
                    >
                      <StaggerContainer className="space-y-5" staggerDelay={0.06}>
                        {/* Row 1: Name + Email */}
                        <div className="grid gap-5 sm:grid-cols-2">
                          <StaggerItem>
                            <Field label="Name" error={errors.name?.message}>
                              <input {...register('name')} className={PILL_INPUT} />
                            </Field>
                          </StaggerItem>
                          <StaggerItem>
                            <Field label="Email" error={errors.email?.message}>
                              <input {...register('email')} type="email" className={PILL_INPUT} />
                            </Field>
                          </StaggerItem>
                        </div>

                        {/* Row 2: Company + How Can I Help You */}
                        <div className="grid gap-5 sm:grid-cols-2">
                          <StaggerItem>
                            <Field label="Company" error={errors.company?.message}>
                              <input {...register('company')} className={PILL_INPUT} />
                            </Field>
                          </StaggerItem>
                          <StaggerItem>
                            <Field label="How Can I Help You?" error={errors.services?.message}>
                              <input {...register('services')} className={PILL_INPUT} />
                            </Field>
                          </StaggerItem>
                        </div>

                        {/* Mobile Number: single field, flag + country picker + formatted number */}
                        <StaggerItem>
                          <Field label="Mobile Number" error={errors.mobile?.message}>
                            <Controller
                              name="mobile"
                              control={control}
                              render={({ field }) => (
                                <PhoneInput
                                  international
                                  defaultCountry="IN"
                                  value={field.value}
                                  onChange={field.onChange}
                                  onBlur={field.onBlur}
                                  className="phone-input min-h-[48px] !rounded-full !px-5"
                                  placeholder="Enter your mobile number"
                                />
                              )}
                            />
                          </Field>
                        </StaggerItem>

                        {/* Message */}
                        <StaggerItem>
                          <Field label="Message (optional)" error={errors.message?.message}>
                            <textarea
                              {...register('message')}
                              rows={4}
                              maxLength={250}
                              className="form-input resize-none !rounded-3xl !px-5 !py-3"
                            />
                            <span className="mt-1 block text-right text-xs text-slate-light">{messageValue.length}/250</span>
                          </Field>
                        </StaggerItem>
                      </StaggerContainer>

                      {submitError && (
                        <div className="flex flex-col items-center gap-2 sm:items-start">
                          <p className="text-center text-sm font-medium text-red-600 sm:text-left">{submitError}</p>
                          <button
                            type="button"
                            onClick={() => send.variables && send.mutate(send.variables)}
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-pill border-2 border-navy px-4 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-60"
                          >
                            <RotateCw size={14} /> Try again
                          </button>
                        </div>
                      )}

                      <div className="flex justify-center sm:justify-end">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-navy px-8 py-3 font-semibold text-white shadow-card transition-colors hover:bg-navy-light disabled:opacity-70 sm:w-auto"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={18} className="animate-spin" /> Sending...
                            </>
                          ) : (
                            <>
                              <Send size={18} /> Send Message
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* contact details: navy card overlapping the form's right edge on large screens */}
            <Reveal className="relative z-10 min-w-0 lg:-ml-16 lg:mt-10" delay={0.2}>
              <div className="rounded-[2rem] bg-navy p-7 text-center text-white shadow-card-hover sm:p-8 lg:text-left">
                <p className="text-base font-semibold leading-relaxed text-white">
                  Have a project in mind or looking for a dedicated developer? I&apos;m available for
                  new opportunities and open to relocation. Let&apos;s build something great together.
                </p>
                <StaggerContainer className="mt-6 space-y-3" staggerDelay={0.08}>
                  {contactCards.map(({ icon: Icon, label, value, href }) => {
                    const inner = (
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 text-left transition-colors hover:bg-white/15"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                          <Icon size={18} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">{label}:</p>
                          <p className="text-sm text-white/85 [overflow-wrap:anywhere]">
                            {/* Prefer breaking an email after "@" rather than mid-word. */}
                            {value.includes('@') ? (
                              <>
                                {value.split('@')[0]}
                                <wbr />@{value.split('@')[1]}
                              </>
                            ) : (
                              value
                            )}
                          </p>
                        </div>
                      </motion.div>
                    );
                    return (
                      <StaggerItem key={label}>
                        {href ? (
                          <a href={href} className="block">
                            {inner}
                          </a>
                        ) : (
                          inner
                        )}
                      </StaggerItem>
                    );
                  })}
                </StaggerContainer>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-sm font-semibold text-navy">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}
