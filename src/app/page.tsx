import Navbar from '@/components/home/Navbar';
import HeroSection from '@/components/home/HeroSection';
import SearchBookingSection from '@/components/home/SearchBookingSection';
import FeaturedVehicles from '@/components/home/FeaturedVehicles';
import VehicleCategories from '@/components/home/VehicleCategories';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import HowItWorks from '@/components/home/HowItWorks';
import SpecialOffers from '@/components/home/SpecialOffers';
import Testimonials from '@/components/home/Testimonials';
import Statistics from '@/components/home/Statistics';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/home/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <SearchBookingSection />
        <FeaturedVehicles />
        <VehicleCategories />
        <WhyChooseUs />
        <HowItWorks />
        <SpecialOffers />
        <Testimonials />
        <Statistics />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
