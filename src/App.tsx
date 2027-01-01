import { useState } from 'react';
import { CartDrawer } from './components/layout/CartDrawer';
import { CreativeMenu } from './components/layout/CreativeMenu';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SearchModal } from './components/layout/SearchModal';
import { ScentNotesModal } from './components/modals/ScentNotesModal';
import { ScrollProgress } from './components/reactbits';
import { CampaignShowcaseSection } from './components/sections/CampaignShowcaseSection';
import { CraftTimelineSection } from './components/sections/CraftTimelineSection';
import { FaqNewsletterSection } from './components/sections/FaqNewsletterSection';
import { GiftSetsSection } from './components/sections/GiftSetsSection';
import { HeroSection } from './components/sections/HeroSection';
import { LegacyMetricsSection } from './components/sections/LegacyMetricsSection';
import { MensCollectionSection } from './components/sections/MensCollectionSection';
import { NotesMarqueeSection } from './components/sections/NotesMarqueeSection';
import { LayeringLabSection } from './components/sections/LayeringLabSection';
import { ShopSection } from './components/sections/ShopSection';
import { ScentQuizSection } from './components/sections/ScentQuizSection';
import { SignatureCollectionSection } from './components/sections/SignatureCollectionSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { WomensCollectionSection } from './components/sections/WomensCollectionSection';
import { siteConfig } from './config/site.config';

export default function App() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const on = siteConfig.sections;
  return (
    <>
      <ScrollProgress />
      <Navbar onMenu={() => setMenu(true)} onSearch={() => setSearch(true)} />
      <main>
        {on.hero && <HeroSection />}
        {on.marquee && <NotesMarqueeSection />}
        {on.signature && <SignatureCollectionSection />}
        {on.shop && <ShopSection />}
        {on.men && <MensCollectionSection />}
        {on.women && <WomensCollectionSection />}
        {on.quiz && <ScentQuizSection />}
        {on.lab && <LayeringLabSection />}
        {on.craft && <CraftTimelineSection />}
        {on.metrics && <LegacyMetricsSection />}
        {on.gifts && <GiftSetsSection />}
        {on.campaigns && <CampaignShowcaseSection />}
        {on.testimonials && <TestimonialsSection />}
        {on.faq && <FaqNewsletterSection />}
      </main>
      <Footer />
      <CreativeMenu open={menu} onClose={() => setMenu(false)} />
      <SearchModal open={search} onClose={() => setSearch(false)} />
      <CartDrawer />
      <ScentNotesModal />
    </>
  );
}
