import About from "@/components/About";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Protect from "@/components/Protect";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TrustedClients from "@/components/TrustedClients";
import Why from "@/components/Why";

export default function Page() {
  return <main id="main"><Hero /><TrustedClients /><About /><Services /><Protect /><Why /><Projects /><Testimonials /><Process /><CTA /><Contact /></main>;
}
