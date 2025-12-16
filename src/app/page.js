import Image from "next/image";
import HeroSection from "../../components/Hero";
import TrustIntro from "../../components/Trust";
import HowItWorks from "../../components/HowItWorks";
import WhyChoosePetra from "../../components/WhyUs";
import Precast from "../../components/Precast";
import Diaspora from "../../components/Diaspora";
import HomeTypes from "../../components/HomeTypes";
import Design from "../../components/Design";
import Testimonials from "../../components/Testimonials";
import Faq from "../../components/Faq";
import FinalCTA from "../../components/Cta";
import ContactForm from "../../components/ConatactForm";
import Footer from "../../components/Footer";


export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustIntro />
      <HowItWorks />
      <WhyChoosePetra />
      <Precast />
      <Diaspora />
      <HomeTypes />
      <Design />
      <Testimonials />
      <Faq />
      <FinalCTA />
      <ContactForm />
      <Footer />
    </main>
  );
}
