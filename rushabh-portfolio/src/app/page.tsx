'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Rocket, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

import { Badge } from '@/components/badge';
import { Card } from '@/components/card';
import { Section } from '@/components/section';
import {
  caseStudies,
  credentials,
  expertise,
  services,
  testimonials,
  timeline
} from '@/data';

const heroStats = [
  { label: 'Average YoY organic uplift', value: '118%' },
  { label: 'Experiments shipped', value: '200+' },
  { label: 'Markets scaled', value: '11' }
];

export default function Home() {
  return (
    <main className="relative overflow-hidden pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="absolute inset-0 grid-overlay" />
        <div className="absolute -left-32 top-12 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-3xl" />
      </div>

      <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 lg:flex-row lg:items-center lg:gap-24">
          <div className="flex flex-1 flex-col gap-6">
            <Badge variant="solid" icon={<TrendingUp className="h-3 w-3" />}>
              ROI-first SEO Leadership
            </Badge>
            <h1 className="text-balance font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Rushabh Sanghavi
            </h1>
            <p className="max-w-2xl text-pretty text-lg text-slate-300 sm:text-xl">
              SEO Manager based in Rajkot, Gujarat, driving compounding organic growth for SaaS,
              fintech, and consumer brands. I connect technical rigour, editorial clarity, and
              experimentation velocity to unlock revenue from search.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-light" />
                Rajkot, Gujarat · Available for remote & hybrid roles
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-light" />
                <Link href="mailto:rushabh@organiccompass.in" className="hover:text-brand-light">
                  rushabh@organiccompass.in
                </Link>
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Start a growth sprint <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="#case-studies"
                className="inline-flex items-center gap-2 rounded-full border border-brand/40 px-6 py-3 text-sm font-semibold text-brand-light transition hover:border-brand hover:text-brand"
              >
                See proof of impact
              </Link>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 lg:max-w-sm">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass relative overflow-hidden rounded-3xl p-6"
            >
              <div className="absolute inset-0 bg-hero-grid opacity-40" />
              <div className="relative flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-brand/80 ring-4 ring-brand/30" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-brand-light">Profile</p>
                    <p className="text-base font-semibold text-slate-100">SEO Manager</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300">
                  A decade translating search intent into revenue, leading pods across technical SEO,
                  content, analytics, and CRO. Loved for clarity, challenged for ambition.
                </p>
                <dl className="grid grid-cols-2 gap-4">
                  {heroStats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-white/5 bg-white/5 p-4">
                      <dt className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        {stat.label}
                      </dt>
                      <dd className="text-xl font-semibold text-brand-light">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section
        id="expertise"
        eyebrow="Core Strengths"
        title="Holistic SEO leadership engineered for compounding growth"
        description="From crawling infrastructure to storytelling dashboards, every lever is aligned to move the metrics your board actually cares about."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {expertise.map((item) => (
            <Card key={item.title} title={item.title} description={item.description}>
              <ul className="mt-auto flex flex-wrap gap-2 text-xs text-brand-light/90 sm:text-sm">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-full bg-white/5 px-3 py-1">
                    {highlight}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="credentials"
        eyebrow="Snapshot"
        title="The tools, industries, and wins that shape my playbook"
      >
        <div className="glass grid gap-6 rounded-3xl p-8 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => (
            <div key={item.label} className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</span>
              <span className="text-base font-semibold text-slate-100 sm:text-lg">{item.value}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="case-studies"
        eyebrow="Case Studies"
        title="Impact stories anchored in business metrics"
        description="Selected programs where technical SEO, editorial excellence, and stakeholder enablement intersected to unlock meaningful growth."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          {caseStudies.map((study) => (
            <Card
              key={study.company}
              title={study.company}
              meta={<span className="text-xs uppercase tracking-[0.25em]">{study.location}</span>}
              description={study.impact}
            >
              <ul className="flex flex-wrap gap-3">
                {study.metrics.map((metric) => (
                  <li key={metric.label} className="flex-1 min-w-[140px] rounded-xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      {metric.label}
                    </p>
                    <p className="text-lg font-semibold text-brand-light">{metric.value}</p>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-300">{study.narrative}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="testimonials"
        eyebrow="Voices"
        title="Leaders who rely on Rushabh"
        description="Partners across growth, content, and product credit the candor, speed, and rigour brought to their programs."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((entry) => (
            <blockquote
              key={entry.name}
              className="glass relative flex h-full flex-col gap-4 rounded-3xl p-6"
            >
              <Rocket className="h-6 w-6 text-brand-light" />
              <p className="text-sm text-slate-200 sm:text-base">“{entry.quote}”</p>
              <footer className="mt-auto">
                <p className="text-sm font-semibold text-slate-100">{entry.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{entry.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section
        id="experience"
        eyebrow="Trajectory"
        title="Experience that compounds"
        description="Leading pods from Rajkot to Bangalore, I have navigated scale-ups, marketplaces, and enterprise transformations—with curiosity and conviction."
      >
        <div className="relative flex flex-col gap-6">
          <div className="absolute left-3 top-0 bottom-0 hidden w-px bg-gradient-to-b from-brand/0 via-brand/40 to-brand/0 md:block" />
          {timeline.map((item) => (
            <div key={item.role} className="relative flex flex-col gap-2 rounded-2xl border border-white/5 bg-white/5 p-6 md:pl-14">
              <div className="hidden md:block">
                <div className="absolute left-2 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-brand/50 bg-slate-950">
                  <div className="h-2 w-2 rounded-full bg-brand" />
                </div>
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.date}</p>
              <h3 className="text-lg font-semibold text-slate-100 sm:text-xl">{item.role}</h3>
              <p className="text-sm text-slate-300 sm:text-base">{item.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="services"
        eyebrow="Programmes"
        title="Engage Rushabh through high-impact programmes"
        description="Pick a format that matches your velocity. Every engagement starts with a hypothesis, roadmap, and clarity on success metrics."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} title={service.title} description={service.description}>
              <ul className="flex flex-col gap-2 text-sm text-slate-300">
                {service.includes.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-light" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-light hover:text-brand"
              >
                {service.cta} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        eyebrow="Let’s Collaborate"
        title="Ready to build an organic engine that quarter-on-quarter compounds?"
        description="Drop a quick note with your primary growth challenge. I will respond within 24 hours with next steps and an initial hypothesis."
      >
        <div className="glass grid gap-8 rounded-3xl p-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-100">What to expect</h3>
              <p className="mt-2 text-sm text-slate-300">
                A quick Loom walkthrough of opportunities, potential uplift, and a suggested
                engagement structure. If it resonates, we dive deeper on a discovery call.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-light" />
                rushabh@organiccompass.in
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-light" />
                Rajkot · Gujarat · India (IST)
              </span>
            </div>
            <div className="grid gap-3">
              <div className="rounded-2xl border border-brand/40 bg-brand/10 p-4">
                <p className="text-sm text-brand-light">
                  “Rushabh’s SEO reviews became the north-star for our roadmap.” — Product Lead,
                  Fintech Super-app
                </p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="text-sm text-slate-300">
                  Preferred collaboration windows: 7.30am — 11am IST, 6pm — 9pm IST (EMEA/US overlap)
                </p>
              </div>
            </div>
          </div>

          <form
            className="glass relative flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-950/60 p-8 shadow-xl"
            action="https://formsubmit.co/rushabh@organiccompass.in"
            method="POST"
          >
            <input type="hidden" name="_subject" value="New SEO opportunity via rushabhsanghavi.com" />
            <input type="hidden" name="_captcha" value="false" />
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-slate-200">
                Your name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-brand focus:bg-slate-900"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-slate-200">
                Work email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none focus:border-brand focus:bg-slate-900"
              />
            </div>
            <div>
              <label htmlFor="website" className="text-sm font-semibold text-slate-200">
                Website / product URL
              </label>
              <input
                id="website"
                type="url"
                name="website"
                placeholder="https://"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none focus:border-brand focus:bg-slate-900"
              />
            </div>
            <div>
              <label htmlFor="challenge" className="text-sm font-semibold text-slate-200">
                Growth challenge
              </label>
              <textarea
                id="challenge"
                name="challenge"
                rows={4}
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none focus:border-brand focus:bg-slate-900"
                placeholder="e.g. Need to scale bottom-funnel traffic without paid, low crawl budget, migration risk…"
              />
            </div>
            <div>
              <label htmlFor="timeline" className="text-sm font-semibold text-slate-200">
                Timeline & urgency
              </label>
              <input
                id="timeline"
                name="timeline"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none focus:border-brand focus:bg-slate-900"
                placeholder="Q3 roadmap, launch in 6 weeks, etc."
              />
            </div>
            <button
              type="submit"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Send opportunity brief
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </Section>
    </main>
  );
}
