import Hero from "./sections/Hero";
import Why from "./sections/Why";
import Paths from "./sections/Paths";
import HowItWorks from "./sections/HowItWorks";
import Privacy from "./sections/Privacy";
import Faq from "./sections/Faq";
import Cta from "./sections/Cta";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <main className="font-sans antialiased">
      <Hero />
      <Why />
      <Paths />
      <HowItWorks />
      <Privacy />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
