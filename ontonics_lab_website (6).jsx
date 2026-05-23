import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Factory,
  Network,
  ShieldCheck,
  DatabaseZap,
  Users,
  Layers3,
  Gauge,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const CONTACT_EMAIL = "robinwong@ontonicslab.ai";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function buildMailtoHref({ fullName, workEmail, company, jobTitle, interests, comments }) {
  const selectedInterests = Array.isArray(interests) && interests.length > 0 ? interests.join(", ") : "Not specified";
  const subject = "Ontonics Lab Advanced Access Permission Request";
  const body = [
    "New advanced access permission request from Ontonics Lab website:",
    "",
    `Full Name: ${fullName || ""}`,
    `Work Email: ${workEmail || ""}`,
    `Company: ${company || ""}`,
    `Job Title: ${jobTitle || ""}`,
    `Interested In: ${selectedInterests}`,
    "",
    "Comments:",
    comments || "",
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function runMailtoTests() {
  const href = buildMailtoHref({
    fullName: "Test User",
    workEmail: "test@example.com",
    company: "Test Company",
    jobTitle: "CTO",
    interests: ["Investment inquiry", "Other"],
    comments: "Please contact me.",
  });

  console.assert(href.startsWith(`mailto:${CONTACT_EMAIL}`), "Mailto URL should target the correct email address.");
  console.assert(href.includes("Ontonics%20Lab%20Advanced%20Access%20Permission%20Request"), "Mailto URL should include the expected subject.");
  console.assert(href.includes("Test%20User"), "Mailto URL should include the submitted full name.");
  console.assert(href.includes("Investment%20inquiry%2C%20Other"), "Mailto URL should include selected interests.");
}

if (typeof window !== "undefined") {
  runMailtoTests();
}

const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="py-20 px-6 lg:px-10">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        variants={fadeUp}
        className="max-w-3xl mb-12"
      >
        {eyebrow && (
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-cyan-300 mb-4">{eyebrow}</p>
        )}
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-5">{title}</h2>
        {subtitle && <p className="text-lg md:text-xl text-slate-300 leading-relaxed">{subtitle}</p>}
      </motion.div>
      {children}
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, children }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
    transition={{ duration: 0.5 }}
  >
    <Card className="h-full bg-white/[0.07] border-white/10 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/20 hover:bg-white/10 transition">
      <CardContent className="p-7">
        <div className="w-12 h-12 rounded-2xl bg-cyan-400/15 border border-cyan-300/20 flex items-center justify-center mb-6">
          <Icon className="w-6 h-6 text-cyan-300" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-slate-300 leading-relaxed">{children}</p>
      </CardContent>
    </Card>
  </motion.div>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm text-slate-200">
    {children}
  </span>
);

const TeamCard = ({ name, role, description, highlights, linkedin }) => (
  <Card className="bg-slate-950/70 border-white/10 rounded-2xl overflow-hidden">
    <CardContent className="p-7">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-300/25 to-indigo-400/20 border border-white/10 flex items-center justify-center mb-6">
        <Users className="w-8 h-8 text-cyan-200" />
      </div>
      <h3 className="text-2xl font-semibold text-white">{name}</h3>
      <p className="text-cyan-300 font-medium mt-1 mb-4">{role}</p>
      {description && <p className="text-slate-300 leading-relaxed mb-5">{description}</p>}
      <div className="space-y-3">
        {highlights.map((item) => (
          <div key={item} className="flex gap-3 text-slate-300">
            <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-100 transition"
        >
          LinkedIn Profile
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </CardContent>
  </Card>
);

export default function OntonicsLabWebsite() {
  const handleContactSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const href = buildMailtoHref({
      fullName: formData.get("fullName"),
      workEmail: formData.get("workEmail"),
      company: formData.get("company"),
      jobTitle: formData.get("jobTitle"),
      interests: formData.getAll("interests"),
      comments: formData.get("comments"),
    });

    window.location.href = href;
  };

  return (
    <div className="min-h-screen bg-[#050814] text-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[380px] h-[380px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <header className="relative z-10 px-6 lg:px-10 py-5 border-b border-white/10 backdrop-blur-xl bg-slate-950/30 sticky top-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-300/15 border border-cyan-200/20 flex items-center justify-center">
              <Network className="w-6 h-6 text-cyan-300" />
            </div>
            <div>
              <div className="font-semibold tracking-wide">Ontonics Lab</div>
              <div className="text-xs text-slate-400">AI-Native Industrial Intelligence</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#business" className="hover:text-white">Business</a>
            <a href="#platform" className="hover:text-white">Platform</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <section className="px-6 lg:px-10 pt-24 pb-20">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 mb-7">
                <Sparkles className="w-4 h-4" /> Purpose-built for process industries
              </div>
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02] mb-7">
                AI-Native Intelligence for Process Industries.
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mb-9">
                Transform industrial data into real-time decisions, digital twins, and autonomous operations.
              </p>
              <div className="flex flex-wrap gap-3 mt-9">
                <Pill>Chemicals</Pill>
                <Pill>Petrochemicals</Pill>
                <Pill>Pharma & Biotech</Pill>
                <Pill>Energy & Utilities</Pill>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.08] backdrop-blur-2xl p-5 shadow-2xl shadow-cyan-950/40">
                <div className="rounded-[1.5rem] bg-slate-950/80 border border-white/10 p-6">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <p className="text-sm text-slate-400">Industrial Intelligence Layer</p>
                      <h3 className="text-2xl font-semibold">Unified AI Control Center</h3>
                    </div>
                    <Gauge className="w-8 h-8 text-cyan-300" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      ["Data Sources", "DCS / PLC / MES / ERP"],
                      ["Knowledge", "Ontology + Context"],
                      ["AI Agents", "Copilots + Workflows"],
                      ["Outcomes", "Optimization + Autonomy"],
                    ].map(([title, value]) => (
                      <div key={title} className="rounded-2xl bg-white/[0.07] border border-white/10 p-4">
                        <p className="text-xs text-slate-400 mb-2">{title}</p>
                        <p className="text-sm font-medium text-white">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {[
                      "Predict quality deviations before production loss",
                      "Preserve expert knowledge in reusable industrial models",
                      "Accelerate digital twin and AI application development",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-xl bg-cyan-300/[0.08] border border-cyan-300/10 px-4 py-3 text-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-cyan-300" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Section
          id="trusted-by"
          eyebrow="Trusted By"
          title="Backed by Industrial Leaders"
          subtitle="Building the next generation of industrial intelligence with strategic industry partners."
          >
          <div className="flex flex-wrap items-center justify-center gap-20 py-8">
            <div className="flex flex-col items-center">
              <img
                src="/images/lcy_group_logo.jpg"
                alt="LCY Group"
                className="h-20 md:h-24 object-contain"
                />
            </div>
            <div className="flex flex-col items-center">
              <img
                src="/images/eternal_materials_co_ltd_logo.jpg"
                alt="Eternal Materials"
                className="h-20 md:h-24 object-contain"
                />
            </div>
          </div>
        </Section>

        <Section
          id="business"
          eyebrow="Business Description"
          title="Industrial AI, Built for Operations."
          subtitle="Unify data, knowledge, and workflows across complex manufacturing environments."
        >
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard icon={Factory} title="Connect">
              Integrate OT, IT, lab, and enterprise systems.
            </FeatureCard>
            <FeatureCard icon={BrainCircuit} title="Understand">
              Model processes, assets, materials, and domain knowledge.
            </FeatureCard>
            <FeatureCard icon={Layers3} title="Act">
              Deploy AI assistants, digital twins, and optimization workflows.
            </FeatureCard>
          </div>
        </Section>

        <Section
          id="platform"
          eyebrow="Products & Services"
          title="A unified foundation for industrial AI, digital twins, and autonomous operations."
          subtitle="Combines ontology, data pipelines, AI assistants, digital twins, and enterprise governance into one composable ecosystem."
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard icon={Network} title="Composable Foundry™">
              Industrial knowledge modeling.
            </FeatureCard>
            <FeatureCard icon={DatabaseZap} title="Data Pipeline™">
              Real-time contextualization.
            </FeatureCard>
            <FeatureCard icon={BrainCircuit} title="AI Assistant Framework™">
              Role-based copilots.
            </FeatureCard>
            <FeatureCard icon={ShieldCheck} title="Governance & Security™">
              Security, lineage, and control.
            </FeatureCard>
          </div>
        </Section>

        <section className="py-10 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-300/12 to-indigo-500/10 p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-sm font-semibold tracking-[0.25em] uppercase text-cyan-300 mb-4">Use Cases</p>
                <h2 className="text-3xl md:text-5xl font-semibold mb-5">From Insight to Action</h2>
                
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Predictive Maintenance",
                  "Quality Prediction",
                  "Process Optimization",
                  "Energy Optimization",
                  "Knowledge Preservation",
                  "Autonomous Operations",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-slate-950/60 border border-white/10 p-5 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0" />
                    <span className="text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Section
          id="team"
          eyebrow="Team"
          title="Leadership"
         >
          <div className="grid lg:grid-cols-3 gap-6">
            <TeamCard
              name="Bowie Lee"
              role="Chairman of the Board"
              highlights={[
                "LCY Group Chairman",
                "2022 Industrial Technology Research Institute (ITRI) Laureate",
              ]}
              linkedin="https://www.linkedin.com/in/bowei-lee-657b2b23/"
            />
            <TeamCard
              name="Joe Chen"
              role="Co-Founder & CEO"
              highlights={[
                "Founding Engineer at Lacework, Architect at Paraccel",
                "50+ US patents in graph, security, cloud, AI, process systems",
              ]}
              linkedin="https://www.linkedin.com/in/joechen95014/"
            />
            <TeamCard
              name="Robin Wong"
              role="Co-Founder & Chief Operating Officer"
              highlights={[
                "Former IT Director, LCY Chemical Group",
                "120+ Industrial AI deployments with measurable ROI",
              ]}
              linkedin="https://www.linkedin.com/in/robin-wong-95b39523/"
            />
          </div>
        </Section>

        <section id="contact" className="py-20 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] backdrop-blur-xl p-8 md:p-12 shadow-2xl shadow-black/20">
              <p className="text-sm font-semibold tracking-[0.25em] uppercase text-cyan-300 mb-4">Contact</p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-5">
               Get Advanced Access
              </h2>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
                Partner with us to shape the next generation of industrial AI.
              </p>
            </div>

            <form className="space-y-8 mt-10" onSubmit={handleContactSubmit}>
              <div>
                <label className="block text-white mb-2" htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <div>
                <label className="block text-white mb-2" htmlFor="workEmail">Work Email *</label>
                <input
                  id="workEmail"
                  name="workEmail"
                  type="email"
                  required
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <div>
                <label className="block text-white mb-2" htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <div>
                <label className="block text-white mb-2" htmlFor="jobTitle">Job Title</label>
                <input
                  id="jobTitle"
                  name="jobTitle"
                  type="text"
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <fieldset>
                <legend className="block text-white mb-4">What are you interested in? *</legend>
                <div className="space-y-3 text-slate-300">
                  <label className="flex items-center gap-3">
                    <input name="interests" value="Partnering or collaboration" type="checkbox" />
                    Partnering or collaboration
                  </label>
                  <label className="flex items-center gap-3">
                    <input name="interests" value="Investment inquiry" type="checkbox" />
                    Investment inquiry
                  </label>
                  <label className="flex items-center gap-3">
                    <input name="interests" value="Other" type="checkbox" />
                    Other
                  </label>
                </div>
              </fieldset>

              <div>
                <label className="block text-white mb-2" htmlFor="comments">Comments</label>
                <textarea
                  id="comments"
                  name="comments"
                  rows={5}
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-cyan-300 text-slate-950 hover:bg-cyan-200 font-semibold px-10 py-4 transition"
              >
                Get Advanced Access
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
