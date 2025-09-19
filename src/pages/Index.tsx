import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import FeaturesSection from '@/components/FeaturesSection';
import ExploreSection from '@/components/ExploreSection';

const Index = () => {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Hero />
        <ProductShowcase />
        <FeaturesSection />
        <ExploreSection />
      </main>
    </>
  );
};

export default Index;