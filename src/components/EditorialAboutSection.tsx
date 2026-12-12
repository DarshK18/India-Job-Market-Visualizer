interface EditorialAboutSectionProps {
  dark: boolean;
}

const INDIA_SCORING_PROMPT = `Score this Indian occupation's overall Digital AI Exposure (0-10) for India's 2027-28 economy.
Consider both direct task automation and indirect productivity effects, weighing digital/cognitive workflows against physical presence and India's wage-cost barriers.

India calibration anchors:
  0-1 Minimal:   Construction mason, agricultural field labourer, idol maker, Marathi Natak/folk performer.
  2-3 Low:       Electrician, plumber, highway truck driver, quick-commerce rider, nurse, film set crew.
  4-5 Moderate:  Kirana owner, doctor, police officer, wedding photographer, agri-drone specialist.
  6-7 High:      School teacher, Chartered Accountant, corporate lawyer, playback singer, film director.
  8-9 Very High: Software developer, VFX/roto artist, paralegal, financial analyst, copywriter, junior coder.
  10  Maximum:   Data entry/KYC clerk, L1 voice BPO agent, routine multi-language dubbing artist.

Required output JSON:
{"exposure": <0-10>, "verdict": "I"|"E"|"D"|"P", "rationale": "<2-3 sentences>"}`;

export default function EditorialAboutSection({ dark }: EditorialAboutSectionProps) {
  const headingColor = dark ? '#F1F5F9' : '#0F172A';
  const bodyColor = dark ? '#94A3B8' : '#475569';
  const borderColor = dark ? '#26282E' : '#E2E8F0';
  const preBg = dark ? '#0D0F12' : '#F1F5F9';

  return (
    <section
      id="about-and-prompt"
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
            This is a research tool that visualizes 180+ Indian occupations structured on NCO-2015 job codes and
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
              href="https://github.com/DarshK18/india-jobs"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80"
              style={{ color: headingColor }}
            >
              https://github.com/DarshK18/india-jobs
            </a>
            ) includes parsers and a pipeline for writing custom LLM prompts to score and color Indian occupations
            by any criteria. Digital AI Exposure is one example — you can swap the prompt for humanoid robotics ROI,
            global offshoring risk, vernacular voice-AI upside, or climate impact and re-run the pipeline.
          </p>
        </div>

        {/* 3. Expandable Monospace Prompt Box */}
        <div>
          <details className="group">
            <summary
              className="cursor-pointer select-none text-[13px] font-medium list-none hover:opacity-80 transition-opacity"
              style={{ color: headingColor }}
            >
              ▸ View exact India LLM scoring prompt
            </summary>
            <pre
              className="mt-3 p-4 text-[12px] leading-relaxed font-mono overflow-x-auto whitespace-pre-wrap border"
              style={{
                borderColor,
                background: preBg,
                color: bodyColor,
              }}
            >
              {INDIA_SCORING_PROMPT}
            </pre>
          </details>
        </div>

        {/* 4. Caveat on Digital AI Exposure scores */}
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
