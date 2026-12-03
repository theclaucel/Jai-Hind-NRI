import React, { useState } from "react";
import { MessageSquare, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { ContactFormData } from "../types";
import { CONTACT_ADDRESS_LINES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_2, SERVICE_GROUPS, getWhatsAppUrl } from "../data";
import { m, AnimatePresence } from "motion/react";

// The confirmation is shorter than the form it replaces: bring it back into view when it appears
const scrollConfirmationIntoView = (node: HTMLDivElement | null) => {
  if (node) {
    node.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-500/15";
const labelClass = "mb-2 block text-sm font-medium text-slate-700";
const infoCardClass = "flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    country: "",
    propertyLocation: "",
    serviceRequired: SERVICE_GROUPS[0].title,
    message: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Formatting elegant WhatsApp template message text
  const formattedText = `*New Property Care Inquiry for Jai Hind NRI Properties*
---------------------------------------
*Name:* ${formData.name}
*Residing Country:* ${formData.country}
*Property Location (Tamil Nadu):* ${formData.propertyLocation}
*Service Requested:* ${formData.serviceRequired}
*Message Details:* ${formData.message || "Requesting full inquiry callback and property assessment plan."}
---------------------------------------
Please respond via email or WhatsApp consultation!`;

  const whatsappUrl = getWhatsAppUrl(formattedText);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Open WhatsApp inside the submit click itself: browsers block new tabs opened after a delay
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Show beautiful local success overlay, which keeps a manual link in case the tab was blocked
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">

          {/* Left Column: Contact details */}
          <div className="flex min-w-0 flex-col justify-center text-left lg:col-span-5" id="contact-left-info">
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title mt-4">
              Connect securely{" "}
              <span className="font-accent text-gold-700">from anywhere</span>
            </h2>
            <p className="section-lead mt-6">
              Wherever you live in the world, whether in the US, UK, Canada, Europe or the Middle East, our representative is online to coordinate details. Submit your query or start an instant conversation over WhatsApp.
            </p>

            {/* Structured Contact Details cards */}
            <div className="mt-10 space-y-4">

              {/* WhatsApp direct block */}
              <a
                href={getWhatsAppUrl("Hello Jai Hind NRI Properties")}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex cursor-pointer items-center gap-4 p-5"
                id="contact-info-whatsapp"
              >
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 transition-transform group-hover:scale-105">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-sm text-slate-500">Fast support on WhatsApp</span>
                  <p className="mt-0.5 text-lg font-semibold text-navy-950">{CONTACT_PHONE}</p>
                </div>
              </a>

              {/* Phone Line direct block */}
              <div className={infoCardClass}>
                <div className="rounded-xl bg-gold-50 p-3 text-gold-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-sm text-slate-500">Standard care calls</span>
                  <p className="mt-0.5 text-lg font-semibold text-navy-950">
                    <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a> / <a href={`tel:${CONTACT_PHONE_2.replace(/\s/g, "")}`}>{CONTACT_PHONE_2}</a>
                  </p>
                </div>
              </div>

              {/* Email direct block */}
              <div className={infoCardClass}>
                <div className="rounded-xl bg-gold-50 p-3 text-gold-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 text-left">
                  <span className="text-sm text-slate-500">Email us</span>
                  <p className="mt-0.5 select-all text-lg font-semibold text-navy-950 [overflow-wrap:anywhere]"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
                </div>
              </div>

              {/* Map location and range block */}
              <div className={`${infoCardClass} items-start`}>
                <div className="mt-0.5 rounded-xl bg-gold-50 p-3 text-gold-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="text-sm text-slate-500">Our office</span>
                  <p className="mt-0.5 text-base font-semibold text-navy-950">
                    {CONTACT_ADDRESS_LINES.join(", ")}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Caring for NRI properties across Tamil Nadu.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: High-fidelity custom submission form */}
          <div className="min-w-0 lg:col-span-7" id="contact-right-form-wrapper">
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy-950/5 ring-1 ring-slate-900/5 md:p-10">

              <h3 className="font-heading text-left text-2xl font-bold tracking-tight text-navy-950 md:text-3xl">
                Request free property inspection
              </h3>
              <p className="mb-8 mt-2 text-left text-base text-slate-600">
                Fill in this form and your details will be formatted into a WhatsApp message to our team. Press send in WhatsApp to submit it.
              </p>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <m.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                    id="contact-form-node"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {/* Name input */}
                      <div>
                        <label htmlFor="name" className={labelClass}>
                          Your name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g., Vishnu"
                          className={inputClass}
                        />
                      </div>

                      {/* Country input */}
                      <div>
                        <label htmlFor="country" className={labelClass}>
                          Residing country
                        </label>
                        <input
                          type="text"
                          id="country"
                          name="country"
                          required
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="e.g., United States"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {/* Property location input */}
                      <div>
                        <label htmlFor="propertyLocation" className={labelClass}>
                          Property location in Tamil Nadu
                        </label>
                        <input
                          type="text"
                          id="propertyLocation"
                          name="propertyLocation"
                          required
                          value={formData.propertyLocation}
                          onChange={handleChange}
                          placeholder="e.g., Ambattur, Chennai"
                          className={inputClass}
                        />
                      </div>

                      {/* Service Required input selection dropdown */}
                      <div>
                        <label htmlFor="serviceRequired" className={labelClass}>
                          Service required
                        </label>
                        <select
                          id="serviceRequired"
                          name="serviceRequired"
                          required
                          value={formData.serviceRequired}
                          onChange={handleChange}
                          className={`${inputClass} cursor-pointer`}
                        >
                          {SERVICE_GROUPS.map((group) => (
                            <option key={group.id} value={group.title}>
                              {group.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message detail context input */}
                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Message / specific instructions
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please provide any key details about your apartment, villa, or vacant plot size and specific worries..."
                        className={`${inputClass} resize-none`}
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-full"
                      id="contact-form-submit-btn"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Send quick inquiry via WhatsApp</span>
                    </button>

                    <p className="text-center text-sm text-slate-500">
                      Sent as a WhatsApp message • Your details are not shared • No spam
                    </p>
                  </m.form>
                ) : (
                  <m.div
                    ref={scrollConfirmationIntoView}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center space-y-6 py-12 text-center"
                    id="contact-form-success-alert"
                  >
                    <div className="rounded-full bg-gold-50 p-5 text-gold-700 ring-1 ring-gold-200">
                      <ShieldCheck className="h-12 w-12" />
                    </div>
                    <div>
                      <h4 className="font-heading mb-2 text-2xl font-bold tracking-tight text-navy-950">Press send in WhatsApp to finish</h4>
                      <p className="mx-auto max-w-sm text-base text-slate-600">
                        Thank you, {formData.name}! We have prepared your property inquiry in WhatsApp. It reaches our team once you press send there.
                      </p>
                    </div>

                    {/* Manual link for when the browser blocked the WhatsApp tab */}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      id="contact-form-whatsapp-link"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" />
                      <span>WhatsApp didn't open? Tap here</span>
                    </a>

                    {/* Return to the filled-in form to correct or resend it */}
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="cursor-pointer text-sm font-medium text-slate-500 transition-colors hover:text-navy-900"
                      id="contact-form-back-btn"
                    >
                      Back to form
                    </button>
                  </m.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
