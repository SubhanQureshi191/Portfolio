const FEATURED = {
  title: "Missing Children Detection System",
  tagline: "AI-Powered Child Finder",
  description:
    "A facial-recognition pipeline that matches missing-children reports against a found-children database in real time, alerting authorities the moment a match surfaces. Centralized, indexed SQL storage keeps search fast at scale.",
  tech: ["React Native", "Python", "Flask API", "Deep Learning", "SQL", "Facial Recognition"],
  github: "https://github.com/SubhanQureshi191/Missing-Children-Detection-System",
};

const PROJECTS = [
  {
    title: "Dog Breed Image Classifier",
    description:
      "CNN achieving 82% accuracy across 10,000+ test images, served through a Flask REST API and validated with Postman.",
    tech: ["Python", "TensorFlow", "CNN", "Flask API"],
  },
  {
    title: "Transformer-Based Language Translator",
    description:
      "Sequence-to-sequence model with attention for context-aware translation, fine-tuned on bilingual datasets.",
    tech: ["Python", "NLP", "Transformers", "Attention"],
  },
  {
    title: "Learning Management System",
    description:
      "Full-featured LMS mobile app covering course management, enrollment, authentication, and progress tracking.",
    tech: ["React Native", "Flask", "WebAPI", "SQL"],
  },
  {
    title: "Smart Parking System",
    description:
      "Real-time parking availability and slot reservation app that cuts down search time with live status updates.",
    tech: ["React Native", "SQL", "WebAPI"],
  },
  {
    title: "Inventory Management System",
    description:
      "Desktop GUI for tracking stock, employees, and vendors, with real-time monitoring of sales and inventory levels.",
    tech: ["Python", "Tkinter", "MS SQL"],
  },
];

function TechTag({ children }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wide text-white/50 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
      {children}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#22d3ee] mb-4">
          Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-14">
          Things I've built.
        </h2>

        {/* Featured */}
        <a
          href={FEATURED.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-3xl border border-[#22d3ee]/20 bg-gradient-to-br from-[#22d3ee]/[0.06] to-[#7c3aed]/[0.06] p-8 md:p-12 mb-8 hover:border-[#22d3ee]/40 transition-colors"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#22d3ee]">
            Flagship Project
          </span>
          <h3 className="text-2xl md:text-3xl font-semibold mt-3 mb-2 group-hover:text-[#22d3ee] transition-colors">
            {FEATURED.title}
          </h3>
          <p className="text-white/50 font-mono text-sm mb-5">{FEATURED.tagline}</p>
          <p className="text-white/60 leading-relaxed max-w-2xl mb-6">
            {FEATURED.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {FEATURED.tech.map((t) => (
              <TechTag key={t}>{t}</TechTag>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-white font-medium">
            View on GitHub
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </a>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-5">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <TechTag key={t}>{t}</TechTag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}