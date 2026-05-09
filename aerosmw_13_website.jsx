import React from "react";
import { motion } from "framer-motion";
import { Plane, Wrench, ShieldCheck, Factory, Mail, MapPin, Linkedin, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Aerosmw13Website() {
  const services = [
    {
      icon: <Factory className="h-8 w-8" />,
      title: "Production Support",
      text: "Operational reinforcement for aerospace production environments, assembly lines and industrial support activities."
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "Quality Inspection",
      text: "Structure and mechanical inspection support with a strong focus on compliance, traceability and field reliability."
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Aircraft Structure",
      text: "Sheet metal work, structural assembly, repair support and technical interventions on aircraft and helicopter structures."
    },
    {
      icon: <Plane className="h-8 w-8" />,
      title: "MRO Support",
      text: "Support for maintenance, repair and overhaul activities in demanding aviation environments."
    }
  ];

  const targets = [
    "Airlines",
    "MRO centres",
    "Aerospace manufacturers",
    "Production support companies",
    "Defence and helicopter programs",
    "Industrial subcontractors"
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo-aerosmw13.png"
              alt="AEROSMW13 Logo"
              className="h-14 w-14 rounded-2xl object-cover shadow-lg"
            />
            <div>
              <p className="text-lg font-bold tracking-wide">AEROSMW13</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Aerospace Support</p>
            </div>
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#expertise" className="hover:text-white">Expertise</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(148,163,184,0.18),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-4 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              Based in Belgium — Available across Europe
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Precision, reliability and field experience for the aerospace industry.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              AEROSMW13 provides aircraft structure, quality inspection, MRO and production support services for airlines, aerospace manufacturers and industrial partners.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="rounded-2xl px-7 py-6 text-base" asChild>
                <a href="#contact">Request support</a>
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-7 py-6 text-base text-white hover:bg-white/10" asChild>
                <a href="#services">View services</a>
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="flex items-center">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-slate-900 p-8">
                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Operational focus</p>
                    <h2 className="mt-2 text-2xl font-bold">Ready for demanding missions</h2>
                  </div>
                  <Plane className="h-10 w-10 text-blue-300" />
                </div>
                <div className="space-y-5">
                  {["Aircraft structure", "Quality inspection", "Production support", "MRO environments"].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                      <CheckCircle2 className="h-5 w-5 text-blue-300" />
                      <span className="text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Services</p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Technical support where precision matters.</h2>
          <p className="mt-4 text-slate-300">AEROSMW13 supports aviation companies with experienced, field-ready expertise across production, maintenance and quality environments.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="rounded-3xl border-white/10 bg-white/5 text-white shadow-xl">
              <CardContent className="p-6">
                <div className="mb-5 text-blue-300">{service.icon}</div>
                <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                <p className="leading-7 text-slate-300">{service.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="expertise" className="bg-white py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">Expertise</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Built for aerospace operations.</h2>
            <p className="mt-6 leading-8 text-slate-600">
              Our mission is to bring reliable technical support to demanding aerospace environments, with a strong commitment to safety, quality and operational efficiency.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              From structure work to inspection support, AEROSMW13 understands the importance of discipline, documentation and respect for procedures in aviation.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {targets.map((target) => (
              <div key={target} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-medium shadow-sm">
                {target}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">About AEROSMW13</p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">A Belgian aerospace support company with a field-first mindset.</h2>
          <p className="mt-6 max-w-4xl leading-8 text-slate-300">
            AEROSMW13 is focused on providing dependable aerospace support for companies requiring skilled reinforcement in aircraft structure, quality inspection, maintenance support and production environments. The company is built around precision, adaptability and operational commitment.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-900 p-6">
              <h3 className="font-bold">Precision</h3>
              <p className="mt-2 text-slate-400">A disciplined approach to technical work and inspections.</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-6">
              <h3 className="font-bold">Reliability</h3>
              <p className="mt-2 text-slate-400">Support that integrates quickly into operational teams.</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-6">
              <h3 className="font-bold">Commitment</h3>
              <p className="mt-2 text-slate-400">A strong focus on quality, safety and customer needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-900 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Contact</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Need aerospace support?</h2>
            <p className="mt-6 leading-8 text-slate-300">
              AEROSMW13 is available for collaboration with airlines, MRO centres, aerospace manufacturers, subcontractors and production support companies in Belgium and across Europe.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white p-8 text-slate-950 shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <MapPin className="h-5 w-5 text-blue-700" />
                <span>Belgium — Europe mobility</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-blue-700" />
                <span>aerosmw13@icloud.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Linkedin className="h-5 w-5 text-blue-700" />
                <span>LinkedIn: AEROSMW13</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-5 w-5 items-center justify-center text-blue-700">☎</span>
                <span>+32 470 28 68 37</span>
              </div>
            </div>
            <Button className="mt-8 w-full rounded-2xl py-6 text-base" asChild>
              <a href="mailto:aerosmw13@icloud.com">Send an email</a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 AEROSMW13 SRL. Aerospace structure, quality inspection and production support.
      </footer>
    </div>
  );
}
