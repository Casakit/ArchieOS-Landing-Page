import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import ProductShowcaseSwapped from '@/components/ProductShowcaseSwapped';
import FeaturesSection from '@/components/FeaturesSection';
import FeaturesSectionSwapped from '@/components/FeaturesSectionSwapped';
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
        <ProductShowcaseSwapped />
        <FeaturesSectionSwapped />
        <ExploreSection />
        <MLSListingSection />
      </main>
    </>
  );
};

export default Index;