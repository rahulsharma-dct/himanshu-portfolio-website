import { useEffect } from 'react';
import { ContactSection } from '../components/features/ContactSection';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';



export const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-[#020202] selection:bg-accent-cyan selection:text-black">
      <Navbar />
      <ContactSection />
      <Footer />
    </main>

  );
};

export default ContactPage;
