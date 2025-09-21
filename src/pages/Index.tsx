import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import ProductShowcase2 from '@/components/ProductShowcase2';
import FeaturesSection from '@/components/FeaturesSection';
import FeaturesSection2 from '@/components/FeaturesSection2';
import ExploreSection from '@/components/ExploreSection';
import MLSListingSection from '@/components/MLSListingSection';

const Index = () => {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Hero />
        <ProductShowcase />
        <FeaturesSection />
        <ProductShowcase2 />
        <FeaturesSection2 />
        <ExploreSection />
        <MLSListingSection />
      </main>
    </>
  );
};

export default Index;