import React from 'react';
import { Button } from '@/components/ui/button';

const Header: React.FC = () => {
  const handleSeeHow = () => {
    // Scroll to the product showcase section or open modal
    const element = document.getElementById('product-showcase');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-foreground">
          ArchieOS
        </div>
        <Button
          onClick={handleSeeHow}
          variant="outline"
          className="font-medium"
        >
          Request Invite
        </Button>
      </div>
    </header>
  );
};

export default Header;