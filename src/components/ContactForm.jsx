import React, { useState } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // "success" | "error" | null

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // <-- Paste your key here
    formData.append("subject", "New Benedicite Education Website Inquiry");
    formData.append("from_name", "Benedicite Education Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        e.target.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {/* Hidden honeypot field to block spam bots */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
      />

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
          Parent / Guardian Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          placeholder="Your full name"
          className="w-full rounded-xl px-4 py-3 bg-white/60 border border-white/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-xl px-4 py-3 bg-white/60 border border-white/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      <div>
        <label htmlFor="program" className="block text-sm font-medium text-slate-700 mb-1">
          Program of Interest
        </label>
        <select
          id="program"
          name="program"
          className="w-full rounded-xl px-4 py-3 bg-white/60 border border-white/80 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        >
          <option value="General Inquiry">General Inquiry</option>
          <option value="PK1–12 Admissions">PK1–12 Admissions</option>
          <option value="Schedule a Tour">Schedule a Tour</option>
          <option value="Tuition & Resources">Tuition & Resources</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="How can we help your family?"
          className="w-full rounded-xl px-4 py-3 bg-white/60 border border-white/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-6 rounded-xl font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-colors disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {submitStatus === "success" && (
        <p className="text-sm font-medium text-emerald-800 bg-emerald-100/80 rounded-xl p-3">
          Thank you! Your message has been sent.
        </p>
      )}
      {submitStatus === "error" && (
        <p className="text-sm font-medium text-rose-800 bg-rose-100/80 rounded-xl p-3">
          Something went wrong. Please email us directly at admin@benedicite.net.
        </p>
      )}
    </form>
  );
}
