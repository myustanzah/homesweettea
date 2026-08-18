import Navbar            from '@/app/shared/components/layout/Navbar';
import Hero              from '@/app/shared/components/home/Hero';
import FeaturedFoods     from '@/app/shared/components/home/FeaturedFoods';
import BestDrinks        from '@/app/shared/components/home/BestDrinks';
import WhyChooseUs       from '@/app/shared/components/home/WhyChooseUs';
import CustomerReviews   from '@/app/shared/components/home/CustomerReviews';
import NewsletterCTA     from '@/app/shared/components/home/NewsletterCTA';
import Footer            from '@/app/shared/components/layout/Footer';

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

