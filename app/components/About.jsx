const STATS = [
  { value: "6+", label: "Projects Shipped" },
  { value: "82%", label: "CNN Accuracy" },
  { value: "20+", label: "Students Taught" },
  { value: "3.1", label: "CGPA" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#22d3ee] mb-4">
          About
        </p>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              From lecture halls to
              <br /> production models.
            </h2>
            <p className="text-white/60 leading-relaxed mb-4">
              I'm a recent Computer Science graduate (AI specialization) from
              PMAS-Arid Agriculture University, Rawalpindi — completed May 2026.
              My focus sits at the intersection of applied deep learning and the
              mobile apps that put it in front of real people.
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              My flagship project, a missing-children identification system,
              pairs a facial-recognition pipeline with a React-Native app and a
              Flask API — matching reports against a found-children database and
              notifying authorities the moment a match is found.
            </p>
            <p className="text-white/60 leading-relaxed">
              Alongside building, I've spent two and a half years teaching
              Python and C++ to 20+ students at Edexcel Tutorial Academy —
              debugging code, and explaining algorithmic thinking, one problem
              at a time.
            </p>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#22d3ee]/30 transition-colors"
              >
                <p className="text-3xl font-semibold text-[#22d3ee] font-mono">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-white/50 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}