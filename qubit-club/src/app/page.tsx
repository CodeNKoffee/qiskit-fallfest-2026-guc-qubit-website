import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HallOfFame from "@/components/HallOfFame";
import Board from "@/components/Board";
import TokenSection from "@/components/TokenSection";
import QiskitCard from "@/components/QiskitCard";
import Footer from "@/components/Footer";
import { founders, heads, highBoard, presidents } from "@/lib/members";

export default function Home() {
  // Only public facts are passed to the browser: names, presidents, the current board.
  // Token codes and the full member list stay on the server (see /api/token).
  const founderNames = founders.map((f) => f.name);
  const pres = presidents.map((p) => ({ name: p.member.name, founder: p.member.founder, years: p.years }));
  const rows = (r: typeof highBoard) => r.map((x) => ({ name: x.member.name, title: x.title }));
  return (
    <>
      <Nav />
      <main>
        <Hero founderNames={founderNames} presidentCount={pres.length} />
        <HallOfFame founderNames={founderNames} presidents={pres} />
        <Board highBoard={rows(highBoard)} heads={rows(heads)} />
        <TokenSection />
        <QiskitCard />
      </main>
      <Footer />
    </>
  );
}
