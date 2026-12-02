import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HallOfFame from "@/components/HallOfFame";
import Board from "@/components/Board";
import TokenSection from "@/components/TokenSection";
import QiskitCard from "@/components/QiskitCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HallOfFame />
        <Board />
        <TokenSection />
        <QiskitCard />
      </main>
      <Footer />
    </>
  );
}
