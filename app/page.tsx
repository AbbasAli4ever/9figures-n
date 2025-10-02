import Rocket from "@/src/components/rocket/Rocket";
import CurvedLines from "@/src/components/SliderComponents/CurvedLines";
import About from "@/src/sections/about/About";
import Hero from "@/src/sections/home/Hero";
import Process from "@/src/sections/process/Process";
import CaseStudy from "@/src/sections/casestudy/CaseStudy";
import Services from "@/src/sections/services/Services";
import CTA from "@/src/sections/cta/CTA";





export default function Home() {
  return (
    <>

        <Hero/>
        <Rocket/>
        <About/>
        <Services/>  
        <Process/> 
        <CurvedLines/>
        <CaseStudy />
        <CTA/>
    </>
  );
}
