import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { AboutSection } from '../components/features/AboutSection';

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-primary-bg overflow-x-hidden selection:bg-accent-purple/30 selection:text-white pt-10">
            <Navbar />
            
            <main>
                <div className="pt-20">
                   <AboutSection />
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;
