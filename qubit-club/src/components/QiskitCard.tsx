import { site } from "@/data/site";

export default function QiskitCard() {
  return (
    <section id="qiskit" className="pb-24 md:pb-32">
      <div className="shell">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <p className="eyebrow !text-white/50">Our biggest event</p>
            <h2 className="display mt-3 text-[clamp(1.7rem,4.2vw,2.8rem)]">IBM Qiskit Fall Fest 2026: Egypt</h2>
            <p className="mt-4 text-pretty leading-relaxed text-white/70">
              Qubit hosts the Egyptian edition at the {site.university}: a beginner-friendly, hands-on introduction to quantum
              computing, with a hackathon and official IBM Quantum certificates.
            </p>
          </div>
          {site.qiskitFallFestUrl ? (
            <a href={site.qiskitFallFestUrl} target="_blank" rel="noreferrer noopener" className="pill w-full bg-white text-ink md:w-auto">
              Visit the event site
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
