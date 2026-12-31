import SectionHeading from "@/components/primitives/SectionHeading";

const FACTS: Array<[string, string]> = [
  ["Based", "Bangalore, India"],
  ["Education", "B.Tech CSE, GITAM Bangalore"],
  ["Class of", "2026"],
  ["Focus", "AI · security · product"],
  ["Stack", "Python, TS, Next.js, MCP"],
  ["Reading", "DDIA, Anthropic docs"],
  ["Open to", "Graduate engineering roles"],
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 pt-32">
      <SectionHeading index="02" title="About" />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="font-sans text-[16.5px] leading-[1.7] text-white/85 [&::first-letter]:float-left [&::first-letter]:mr-2 [&::first-letter]:mt-1 [&::first-letter]:font-display [&::first-letter]:text-[68px] [&::first-letter]:font-medium [&::first-letter]:leading-[0.85] [&::first-letter]:text-accent">
            I&apos;m Dhanush, a 2026 Computer Science and Engineering graduate from
            GITAM Bangalore. I build AI agents, security tooling and full-stack
            applications, with a focus on practical automation and reliable
            software. My projects explore retrieval-augmented generation,
            tool-using agents, browser automation and vulnerability analysis.
            I&apos;m available for entry-level engineering roles and internships
            in AI, software engineering and cybersecurity.
          </p>
        </div>
        <dl className="border-l border-white/[0.06] pl-6 md:col-span-1">
          {FACTS.map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between border-b border-white/[0.05] py-2.5 font-mono text-[11.5px] tabular-nums"
            >
              <dt className="uppercase tracking-widest text-white/40">{k}</dt>
              <dd className="text-white/80">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
