import Navbar from "../components/Navbar";
import ContactForm from "../components/ContactForm";
import Projects from "../components/Projects";
import Clients from "../components/Clients";

import Newsletter from "../components/Newsletter";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <ContactForm />
      <Projects />
      <Clients />
      
      <Newsletter />
    </>
  );
}
