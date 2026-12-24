interface EditorialAboutSectionProps {
  dark: boolean;
}

export default function EditorialAboutSection({ dark }: EditorialAboutSectionProps) {
  const headingColor = dark ? '#F1F5F9' : '#0F172A';
  const bodyColor = dark ? '#94A3B8' : '#475569';
  const borderColor = dark ? '#26282E' : '#E2E8F0';

  return (
    <section
      id="about-and-data"
      data-guide="about"
      className="border-t px-8 py-12"
      style={{ borderColor }}
    >
      <div className="max-w-3xl space-y-7 text-[14px] leading-relaxed" style={{ color: bodyColor }}>
        {/* 1. Intro */}
        <div>
          <h2 className="text-[15px] font-semibold mb-2" style={{ color: headingColor }}>
            About this tool
          </h2>
          <p>
            This is a research tool that visualizes 180 Indian occupations structured on NCO-2015 job codes and
            calibrated to MoSPI PLFS (2025–Oct 2026), QBUSE (Nov 2026), NITI Aayog, the Dec 2026 Parliamentary AI
            Report, and FICCI-EY 2026 — covering 64.33 Crore workers across India&apos;s 147.7 Crore population.
            Each rectangle&apos;s area is proportional to total employment. Color shows the selected metric — toggle
            between AI Exposure (2027–28), Improved vs. Disrupted verdict, Hiring Outlook, Median Pay (₹ LPA), and
            Education. Click any tile to inspect its causal breakdown. This is not an official government forecast or
            economic publication — it is an exploratory tool for visualizing Indian labour data.
          </p>
        </div>

        {/* 2. LLM-powered coloring */}
        <div>
          <h2 className="text-[15px] font-semibold mb-2" style={{ color: headingColor }}>
            LLM-powered coloring
          </h2>
          <p>
            The source code (
            <a
              href="https://github.com/DarshK18/India-Job-Market-Visualizer"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80"
              style={{ color: headingColor }}
            >
              https://github.com/DarshK18/India-Job-Market-Visualizer
            </a>
            ) contains the occupation data and color scales used by this visualizer.
            The map uses project estimates to color roles by the selected metric.
            Explore the source to see how the scores and colors are represented.
          </p>
        </div>

        {/* 3. Caveat on Digital AI Exposure scores */}
        <div>
          <h2 className="text-[15px] font-semibold mb-2" style={{ color: headingColor }}>
            Caveat on Digital AI Exposure scores
          </h2>
          <p>
            These are rough analytical/LLM estimates, not guarantees. A high score does not mean a job will
            disappear. Senior software architects in Bengaluru or Hyderabad score ~9/10 because AI reshapes their
            workflow — yet higher productivity and GCC expansion can grow demand. Scores cannot fully capture demand
            elasticity, India&apos;s wage-vs-robotics economics, regulatory mandates, or social preference for human
            trust. Many high-exposure roles will be reshaped, not replaced.
          </p>
        </div>
      </div>
    </section>
  );
}
