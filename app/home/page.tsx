import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Stats from "@/components/stats";
import Footer from "@/components/footer";
import Agriculture from "@/components/agriculture";
import IctSolutions from "@/components/ict-solutions";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <IctSolutions />
<Agriculture />
      <Stats />

      <Footer />
    </>
  );
}