import Header from './components/Header';
import Hero from './components/Hero';
import AdTrafficConversion from './components/AdTrafficConversion';
import TrustStats from './components/TrustStats';
import ReservationSection from './components/ReservationSection';
import MenuSection from './components/MenuSection';
import RooftopCocktail from './components/RooftopCocktail';
import TakeawayDelivery from './components/TakeawayDelivery';
import SocialAdsLanding from './components/SocialAdsLanding';
import ReviewsSection from './components/ReviewsSection';
import AccessibilitySection from './components/AccessibilitySection';
import LocationSection from './components/LocationSection';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <AdTrafficConversion />
        <TrustStats />
        <MenuSection />
        <ReservationSection />
        <RooftopCocktail />
        <TakeawayDelivery />
        <SocialAdsLanding />
        <ReviewsSection />
        <AccessibilitySection />
        <LocationSection />
        <FinalCTA />
      </main>
    </div>
  );
}

export default App;
