import Hero from "@/components/Hero";
import About from "@/components/About";
import ImageSlider from "@/components/ImageSlider";
import Courses from "@/components/Courses";





export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About/>
      <ImageSlider/>
      <Courses/>
    </main>
  );
}


