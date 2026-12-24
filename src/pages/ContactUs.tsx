import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { validateContactSubmission, CONTACT_LIMITS } from "@/lib/formValidation";

const ContactUs: React.FC = () => {
  useScrollToTop();
  useCanonical("/contact");
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactSubmission(formData);
    if (!validation.ok || !validation.data) {
      toast({
        title: validation.errorTitle || "Invalid input",
        description: validation.errorDescription || "Please check your details.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: validation.data.name,
        email: validation.data.email,
        phone: validation.data.phone,
        message: validation.data.message,
        status: "new",
      });
      if (error) throw error;
      toast({ title: "Message sent!", description: "We'll get back to you shortly." });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      toast({
        title: "Failed to send",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full bg-white border-[1.5px] border-[#CBD5E1] rounded-xl px-4 py-3 text-sm sm:text-base text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#0847F5] focus:outline-none focus:ring-2 focus:ring-[#0847F5]/15 transition";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1220]">
      <Navbar />

      <main className="flex-grow">
        <section className="pt-32 pb-16 bg-[#0B1220] text-[#F8FAFC] studio-grid-dark">
          <div className="car-container">
            <span className="eyebrow-dark">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
              Get In Touch
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mt-3">
              Contact <span className="text-[#FF9700]">CarPricePro</span>
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] mt-4 max-w-xl leading-relaxed">
              Questions, valuation queries, or partnership inquiries — reach out directly and our
              team will respond promptly.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-[#F8FAFC]">
          <div className="car-container grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left — Contact details card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
                <span className="eyebrow-light">Contact Details</span>
                <h2 className="font-heading text-xl font-bold text-[#0B1220] mt-1.5 mb-5">
                  Reach CarPricePro Directly
                </h2>

                <div className="border-t border-[#E2E8F0] pt-5 space-y-3.5 text-sm text-[#475569]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0847F5] shrink-0 mt-0.5" />
                    <span>South City, Ludhiana, Punjab, India</span>
                  </div>
                  <div className="flex items-start gap-3 tabular-nums">
                    <Phone className="w-4 h-4 text-[#0847F5] shrink-0 mt-0.5" />
                    <span>+91 98882 46148 · +91 98881 24226</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#0847F5] shrink-0 mt-0.5" />
                    <span>info.carpricepro555@gmail.com</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0847F5] shrink-0 mt-0.5" />
                    <span>Mon–Sat, 9:00 AM – 7:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(11,18,32,0.1)] space-y-6"
              >
                <div>
                  <span className="eyebrow-light">Send a Message</span>
                  <h2 className="font-heading text-2xl font-bold text-[#0B1220] mt-1.5">
                    We&apos;d Love to Hear From You
                  </h2>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-heading text-xs font-semibold uppercase tracking-wider text-[#0B1220] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      maxLength={CONTACT_LIMITS.NAME_MAX}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-heading text-xs font-semibold uppercase tracking-wider text-[#0B1220] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        maxLength={CONTACT_LIMITS.EMAIL_MAX}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        disabled={isSubmitting}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-heading text-xs font-semibold uppercase tracking-wider text-[#0B1220] mb-2"
                      >
                        Your Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        maxLength={CONTACT_LIMITS.PHONE_MAX}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        required
                        disabled={isSubmitting}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-heading text-xs font-semibold uppercase tracking-wider text-[#0B1220] mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      maxLength={CONTACT_LIMITS.MESSAGE_MAX}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      rows={4}
                      required
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <p className="text-xs text-[#64748B]">
                  Your information stays private. We&apos;ll only use it to respond to your inquiry.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-racing w-full py-3.5 text-base disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;
