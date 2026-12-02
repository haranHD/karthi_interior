import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { enquiryServiceOptions } from '../config/services';
import { siteConfig, hasValidWhatsApp } from '../config/siteConfig';

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  location: string;
  requiredService: string;
  estimatedBudget: string;
  requirements: string;
}

interface EnquirySectionProps {
  preselectedService: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  location?: string;
  requiredService?: string;
  requirements?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  preselectedService,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<EnquiryPayload>({
    fullName: '',
    mobileNumber: '',
    location: '',
    requiredService: preselectedService || 'Main Wood Work',
    estimatedBudget: '',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] =
    useState<EnquiryPayload | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        requiredService: preselectedService,
      }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = formData.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      nextErrors.location = 'Please enter your city or locality.';
    }
    if (!formData.requiredService) {
      nextErrors.requiredService = 'Please select a required service.';
    }
    if (!formData.requirements.trim() || formData.requirements.trim().length < 8) {
      nextErrors.requirements =
        'Please share a brief note on your space or requirements.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Prepared payload for future backend API or WhatsApp handoff
    const cleanPayload: EnquiryPayload = {
      fullName: formData.fullName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      location: formData.location.trim(),
      requiredService: formData.requiredService,
      estimatedBudget: formData.estimatedBudget.trim(),
      requirements: formData.requirements.trim(),
    };

    setSubmittedPayload(cleanPayload);
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
    setFormData({
      fullName: '',
      mobileNumber: '',
      location: '',
      requiredService: 'Main Wood Work',
      estimatedBudget: '',
      requirements: '',
    });
  };

  const buildWhatsAppUrl = (payload: EnquiryPayload) => {
    const text = [
      `Hello ${siteConfig.brandName},`,
      `Name: ${payload.fullName}`,
      `Mobile: ${payload.mobileNumber}`,
      `Location: ${payload.location}`,
      `Service: ${payload.requiredService}`,
      payload.estimatedBudget ? `Estimated Budget: ${payload.estimatedBudget}` : '',
      `Requirements: ${payload.requirements}`,
    ]
      .filter(Boolean)
      .join('\n');
    const num = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="enquiry" className="bg-[#FAF6EE] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Architectural Intro */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D5A437]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#996039]">
                Project Enquiry
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#32190F]">
              Tell Us About Your Space.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#242424]/80">
              Whether you are planning a custom teak main door, a modular
              kitchen, or complete home woodwork, share your requirements to
              begin a thoughtful consultation.
            </p>

            <div className="mt-8 border-t border-[#32190F]/12 pt-6 space-y-3 text-sm text-[#242424]/75">
              <p className="font-medium text-[#32190F]">
                What happens next in a live engagement:
              </p>
              <p>1. Review of your room dimensions, scope and material preferences.</p>
              <p>2. Site measurement and practical layout recommendations.</p>
              <p>3. Transparent quotation aligned with your selected finishes.</p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Enquiry Form / Demo Confirmation */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="border border-[#32190F]/12 bg-[#FFFFFF] p-6 sm:p-10 shadow-[0_12px_40px_rgba(50,25,15,0.04)]">
              {submittedPayload ? (
                <div className="py-6 space-y-6">
                  <div className="inline-flex items-center gap-2 border border-[#D5A437] bg-[#FAF6EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#996039]">
                    Demo Submission Preview
                  </div>

                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-7 w-7 shrink-0 text-[#996039] mt-0.5" />
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#32190F]">
                        Enquiry Validated (Demo Mode)
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#242424]/80">
                        Thank you, <strong className="text-[#32190F]">{submittedPayload.fullName}</strong>.
                        This is a client presentation demonstration — your form
                        has not been transmitted to a live business inbox or
                        database yet.
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#32190F]/10 bg-[#FAF6EE] p-5 text-sm space-y-2">
                    <div className="flex justify-between gap-4 border-b border-[#32190F]/8 pb-2">
                      <span className="text-[#242424]/65">Service</span>
                      <span className="font-medium text-[#32190F]">
                        {submittedPayload.requiredService}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#32190F]/8 pb-2">
                      <span className="text-[#242424]/65">Location</span>
                      <span className="font-medium text-[#32190F]">
                        {submittedPayload.location}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#242424]/65">Mobile</span>
                      <span className="font-medium text-[#32190F]">
                        {submittedPayload.mobileNumber}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {hasValidWhatsApp() && (
                      <a
                        href={buildWhatsAppUrl(submittedPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#32190F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] hover:bg-[#996039] transition-colors"
                      >
                        <span>Continue on WhatsApp</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D5A437]" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 border border-[#32190F]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#32190F] hover:bg-[#E8D9C5]/50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Submit Another Demo Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                      >
                        Full Name <span className="text-[#996039]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g., Arjun Sundaram"
                        className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] placeholder:text-[#242424]/40 focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                      >
                        Mobile Number <span className="text-[#996039]">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        required
                        value={formData.mobileNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mobileNumber: e.target.value,
                          })
                        }
                        placeholder="e.g., 98765 43210"
                        className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] placeholder:text-[#242424]/40 focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Location */}
                    <div>
                      <label
                        htmlFor="location"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                      >
                        Location <span className="text-[#996039]">*</span>
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        placeholder="City / Neighbourhood"
                        className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] placeholder:text-[#242424]/40 focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    {/* Required Service */}
                    <div>
                      <label
                        htmlFor="requiredService"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                      >
                        Required Service <span className="text-[#996039]">*</span>
                      </label>
                      <select
                        id="requiredService"
                        name="requiredService"
                        value={formData.requiredService}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            requiredService: e.target.value,
                          })
                        }
                        className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                      >
                        {enquiryServiceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.requiredService && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.requiredService}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Estimated Budget (Optional) */}
                  <div>
                    <label
                      htmlFor="estimatedBudget"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                    >
                      Estimated Budget{' '}
                      <span className="text-[#242424]/50 font-normal lowercase tracking-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="estimatedBudget"
                      name="estimatedBudget"
                      type="text"
                      value={formData.estimatedBudget}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          estimatedBudget: e.target.value,
                        })
                      }
                      placeholder="e.g., Flexible / Discuss during consultation"
                      className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] placeholder:text-[#242424]/40 focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Project Requirements */}
                  <div>
                    <label
                      htmlFor="requirements"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#32190F] mb-2"
                    >
                      Project Requirements <span className="text-[#996039]">*</span>
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={4}
                      required
                      value={formData.requirements}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requirements: e.target.value,
                        })
                      }
                      placeholder="Describe the rooms, woodwork, doors, windows, or timeline you have in mind..."
                      className="w-full border border-[#32190F]/20 bg-[#FAF6EE]/60 px-4 py-3 text-sm text-[#242424] placeholder:text-[#242424]/40 focus:border-[#996039] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-y"
                    />
                    {errors.requirements && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.requirements}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-[#242424]/60">
                      Interactive client demo form · Ready for backend or
                      WhatsApp integration.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 bg-[#32190F] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] transition-colors duration-300 hover:bg-[#996039] cursor-pointer"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight className="h-4 w-4 text-[#D5A437] transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
