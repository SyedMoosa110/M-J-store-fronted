"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Clock, Check, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppOrderUrl } from "@/data/siteConfig";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="bg-white">
      <div className="bg-[#0F0F10] text-[#EDEDED] border-b border-[#EDEDED]/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-8">
          <p className="font-mono text-[12px] text-[#85858B]">
            Karachi showroom &amp; support desk
          </p>
          <h1 className="mt-2 text-[28px] sm:text-[36px] font-medium tracking-[-0.02em]">
            Contact M&amp;J Store
          </h1>
          <p className="mt-2 max-w-xl text-[14px] text-[#A1A1A6]">
            Questions about Karachi showroom stock, serial verification, warranty
            claims, or corporate hardware orders
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {[
              {
                icon: MapPin,
                title: "Karachi showroom & inspection counter",
                line1: SITE_CONFIG.address,
                line2: "Walk-in sealed-box serial check available",
              },
              {
                icon: Phone,
                title: "Phone & WhatsApp desk",
                line1: SITE_CONFIG.phoneDisplay,
                line2: "Order status and pre-dispatch box photos",
              },
              {
                icon: Mail,
                title: "Email",
                line1: SITE_CONFIG.supportEmail,
                line2: SITE_CONFIG.warrantyEmail,
              },
              {
                icon: Clock,
                title: "Hours & dispatch",
                line1: SITE_CONFIG.operatingHours,
                line2: "2–5 day nationwide COD · Same-day Karachi before 17:00 PKT",
              },
            ].map(({ icon: Icon, title, line1, line2 }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#171717]/[0.08] bg-white text-[#525252]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[14px] font-medium text-[#171717]">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[#171717]">{line1}</p>
                  <p className="text-[12px] text-[#737373]">{line2}</p>
                </div>
              </div>
            ))}

            <a
              href={getWhatsAppOrderUrl("Assalam-o-Alaikum M&J Store Karachi, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors duration-150 ease-unslop hover:bg-[#262626]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-[#171717]/[0.08] bg-white p-6 sm:p-8">
              <h2 className="text-[20px] font-medium text-[#171717]">
                Send an inquiry
              </h2>
              <p className="mt-1 text-[14px] text-[#525252]">
                Our Clifton, Karachi desk replies within two business hours
              </p>

              {submitted ? (
                <div className="mt-6 rounded-[10px] border border-[#16a34a]/25 bg-[#16a34a]/10 p-5 text-[#171717]">
                  <div className="flex items-center gap-2 text-[14px] font-medium text-[#16a34a]">
                    <Check className="h-4 w-4" strokeWidth={1.5} />
                    <span>Message logged</span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#525252]">
                    Reference #MJ-SUP has been assigned to the support desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 h-9 rounded-[8px] bg-[#171717] px-4 text-[13px] font-medium text-white"
                  >
                    New inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[13px] font-medium text-[#171717]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 h-10 w-full rounded-[8px] border border-[#171717]/[0.12] px-3 text-[14px] focus:border-[#171717] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#171717]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="mt-1.5 h-10 w-full rounded-[8px] border border-[#171717]/[0.12] px-3 text-[14px] focus:border-[#171717] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-[#171717]">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="SKU stock check, order ID, or warranty question"
                      className="mt-1.5 h-10 w-full rounded-[8px] border border-[#171717]/[0.12] px-3 text-[14px] focus:border-[#171717] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-[#171717]">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Include model name or MJ order ID if applicable"
                      className="mt-1.5 w-full rounded-[8px] border border-[#171717]/[0.12] p-3 text-[14px] focus:border-[#171717] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 items-center rounded-[8px] bg-[#171717] px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-unslop hover:bg-[#262626] active:scale-[0.98]"
                  >
                    Send inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Store Policy Sections linked directly from Footer anchors */}
        <div
          id="showroom"
          className="mt-16 grid grid-cols-1 gap-6 border-t border-[#171717]/[0.08] pt-12 md:grid-cols-2 lg:grid-cols-4"
        >
          <section id="shipping" className="rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-6">
            <h3 className="text-[15px] font-medium text-[#171717]">
              2–5 day delivery policy
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-[#525252]">
              Orders placed before 17:00 PKT qualify for same-day Clifton rider
              handover in Karachi. Nationwide insured COD dispatches arrive in
              2–5 business days, free over Rs 70,000.
            </p>
          </section>

          <section id="warranty" className="rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-6">
            <h3 className="text-[15px] font-medium text-[#171717]">
              Warranty verification
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-[#525252]">
              Every sealed box ships with its matching manufacturer serial
              number printed on your GST warranty invoice so official coverage
              can be verified before unsealing.
            </p>
          </section>

          <section id="returns" className="rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-6">
            <h3 className="text-[15px] font-medium text-[#171717]">
              7-day DOA replacement
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-[#525252]">
              Dead-on-arrival units with original retail packaging and matching
              serial invoice are eligible for immediate 7-day replacement from
              our Clifton Block 4 showroom.
            </p>
          </section>

          <section id="privacy" className="rounded-[12px] border border-[#171717]/[0.08] bg-[#FAFAFA] p-6">
            <h3 id="terms" className="text-[15px] font-medium text-[#171717]">
              Privacy &amp; terms
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-[#525252]">
              Order contact details are used solely for courier dispatch,
              serial-number warranty registration, and WhatsApp tracking updates.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
