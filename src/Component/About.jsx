import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 5, suffix: "+", label: "Enterprise Apps" },
  { value: 5, suffix: "+", label: "Personal Projects" },
];

const whatIDo = [
  ["🚀", "Build scalable enterprise web applications"],
  ["🤖", "Develop AI-powered workflow automation platforms"],
  ["🧩", "Design Micro Frontend architectures"],
  ["🔐", "Implement secure authentication using OAuth & JWT"],
  ["📊", "Create interactive workflow canvases with D3.js"],
  ["⚡", "Optimize application performance and code quality"],
  ["📦", "Build production-ready full-stack applications"],
];

const skills = {
  Frontend: ["React.js", "Next.js", "Angular", "TypeScript", "JavaScript (ES6+)", "Chakra UI", "Tailwind CSS", "Material UI", "SCSS"],
  "Backend & Data": ["Node.js", "Express.js", "MongoDB", "MySQL", "Micro Frontends", "API Gateways", "Docker", "CI/CD", "SonarQube"],
};

const tabs = ["Overview", "What I Do", "Skills"];

function Counter({ value, suffix }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = () => {
      let i = 0;
      const id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= value) clearInterval(id);
      }, 250);
    };
    if (!("IntersectionObserver" in window)) {
      setN(value);
      return;
    }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        start();
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const About = () => {
  const [tab, setTab] = useState("Overview");
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section
      id="about"
      name="about"
      className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            About Me
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-gray-700 bg-gray-800/80 p-4 text-center transition hover:-translate-y-1 hover:border-blue-500/60"
            >
              <div className="text-2xl sm:text-4xl font-bold text-blue-400">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs sm:text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-gray-700 bg-gray-800/80 shadow-lg overflow-hidden">
          <div role="tablist" className="flex border-b border-gray-700">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`flex-1 px-3 py-3 text-sm sm:text-base font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  tab === t
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-8" role="tabpanel">
            {tab === "Overview" && (
              <div className="space-y-5 text-gray-300 leading-relaxed">
                <p>
                  I started my career as a Frontend Developer and gradually evolved into a Full Stack Developer by expanding my expertise across backend development, databases, and cloud-native architectures. I have designed and delivered enterprise-grade applications from scratch, built reusable micro-frontends, and developed AI-driven workflow platforms deployed across Development, QA, Demo, and Production environments.
                </p>
                <p>
                  Enthusiastic to learn and explore new technologies, I have progressed from a frontend specialist into a well-rounded MERN Stack developer, building high-performance user interfaces and integrating them with backend APIs and microservices.
                </p>
                <p>
                  Over the past 3+ years, I have contributed to 5+ enterprise-grade applications in a fast-paced product startup, spanning AI workflow automation, Micro Frontends, API Gateway platforms, Auditing Platform solutions, and full-stack web apps, with a focus on performance, scalability, security, and user experience.
                </p>
              </div>
            )}

            {tab === "What I Do" && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {whatIDo.map(([icon, text]) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 rounded-xl border border-gray-700 bg-gray-900/40 p-4 text-gray-300 transition hover:border-blue-500/60 hover:bg-gray-900/70"
                  >
                    <span className="text-xl">{icon}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === "Skills" && (
              <div className="space-y-6">
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group}>
                    <h3 className="mb-3 text-lg font-semibold text-blue-400">{group}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <button
                          key={skill}
                          onClick={() => setActiveSkill(skill === activeSkill ? null : skill)}
                          className={`rounded-full px-4 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                            activeSkill === skill
                              ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-105"
                              : "bg-gray-700/70 text-blue-300 hover:bg-blue-500 hover:text-white"
                          }`}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
