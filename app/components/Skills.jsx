const CATEGORIES = [
  {
    title: "Languages",
    items: ["Python", "C++", "C#", "Java", "SQL", "JavaScript"],
  },
  {
    title: "Frontend",
    items: ["React Native", "React", "Next.js", "Tkinter", "Figma", "Visily"],
  },
  {
    title: "Backend & APIs",
    items: ["Flask", "FastAPI", ".NET", "REST APIs", "WebAPI", "Postman"],
  },
  {
    title: "AI / ML",
    items: [
      "TensorFlow",
      "Pandas",
      "Scikit-learn",
      "Deep Learning",
      "CNN",
      "NLP",
      "Transformers",
      "Facial Recognition",
      "DeepFace",
      "Computer Vision",
    ],
  },
  {
    title: "Databases",
    items: ["SQL", "MS SQL", "Firebase", "Supabase"],
  },
  {
    title: "Tools",
    items: ["Git / GitHub", "VS Code", "Visual Studio", "PyCharm", "Eclipse"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#22d3ee] mb-4">
          Skills
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-14">
          Tools of the trade.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] hover:border-[#7c3aed]/30 transition-all duration-300"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#7c3aed] mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm text-white/70 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 group-hover:border-white/20 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}