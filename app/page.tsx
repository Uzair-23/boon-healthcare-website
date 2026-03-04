"use client";

import { Shield, Package, Award } from "lucide-react";

const guarantees = [
  {
    icon: Shield,
    title: "Premium Ingredients",
    description:
      "We use only high-quality imported whey and imported flavors to ensure every batch meets international standards.",
  },
  {
    icon: Package,
    title: "Turnkey Solutions",
    description:
      "You just place the order, we take care of packaging and labeling — a completely hassle-free experience.",
  },
  {
    icon: Award,
    title: "Certified Quality",
    description:
      "Our facility is GMP, FSSAI, and ISO certified, guaranteeing safety and consistency in every product.",
  },
];

export default function Home() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const body = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      requirements: formData.get("requirements"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert("Your inquiry has been sent successfully! We'll get back to you soon.");
        form.reset();
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch {
      alert("Network error. Please check your connection and try again.");
    }
  }

  return (
    <>
    <section className="relative min-h-screen flex items-center justify-center bg-slate-900 text-white overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-600/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-600/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
        {/* Badge */}
        <span className="mb-6 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium tracking-wide text-emerald-400">
          Boon Healthcare
        </span>

        {/* Main heading */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Premium Supplement{" "}
          <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Manufacturing
          </span>{" "}
          Since&nbsp;2016
        </h1>

        {/* Sub-heading */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          We manufacture high-quality{" "}
          <strong className="text-white">Whey Protein</strong> (Concentrate &amp;&nbsp;Isolate),{" "}
          <strong className="text-white">Mass Gainer</strong>,{" "}
          <strong className="text-white">Pre-workout</strong>, and{" "}
          <strong className="text-white">Creatine</strong> — trusted by brands across the country.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            Get a Quote
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>

    {/* Guarantees Section */}
    <section className="bg-slate-900 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {guarantees.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-700/60 bg-slate-800/50 p-8 transition hover:border-emerald-500/40 hover:bg-slate-800"
            >
              <div className="mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Contact Section */}
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-3xl px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium tracking-wide text-emerald-400">
            Contact Us
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Let&rsquo;s Build Your Brand
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Fill in your details and requirements — our team will get back to
            you within 24&nbsp;hours.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Name & Email row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          {/* Requirements */}
          <div>
            <label
              htmlFor="requirements"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Requirements
            </label>
            <textarea
              id="requirements"
              name="requirements"
              rows={5}
              required
              placeholder="Tell us about the products you need, expected quantity, and any other details…"
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:w-auto"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
    </>
  );
}
