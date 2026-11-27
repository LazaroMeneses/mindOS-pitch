import React, { useState } from 'react';
import { AccessModal } from './components/modals/AccessModal';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { Navbar } from './components/sections/Navbar';
import { ProblemSection } from './components/sections/ProblemSection';
import { SolutionSection } from './components/sections/SolutionSection';

export const App: React.FC = () => {
  const [accessOpen, setAccessOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar onOpenAccess={() => setAccessOpen(true)} />

      <main id="contenido-principal">
        <Hero onOpenAccess={() => setAccessOpen(true)} />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <FinalCtaSection />
      </main>

      <Footer onOpenAccess={() => setAccessOpen(true)} />

      <AccessModal open={accessOpen} onClose={() => setAccessOpen(false)} />
    </div>
  );
};

export default App;
