import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Hero } from '../components/features/Hero';
import { Expertise } from '../components/features/Expertise';
import { Portfolio } from '../components/features/Portfolio';
import { MetricsSection } from '../components/features/MetricsSection';


const Home = () => {
    return (
        <div className="min-h-screen bg-primary-bg overflow-x-hidden selection:bg-accent-purple/30 selection:text-white">
            <Navbar />
            
            <main>
                <Hero />
                <Expertise />
                <Portfolio />
                <MetricsSection />
            </main>



            <Footer />
        </div>
    );
};

export default Home;