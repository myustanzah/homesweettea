import Navbar            from '@/components/Navbar';
import Hero              from '@/components/Hero';
import FeaturedFoods     from '@/components/FeaturedFoods';
import BestDrinks        from '@/components/BestDrinks';
import WhyChooseUs       from '@/components/WhyChooseUs';
import CustomerReviews   from '@/components/CustomerReviews';
import NewsletterCTA     from '@/components/NewsletterCTA';
import Footer            from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedFoods />
      <BestDrinks />
      <WhyChooseUs />
      <CustomerReviews />
      <NewsletterCTA />
      <Footer />
    </main>
  );
}