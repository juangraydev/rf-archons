import HeroSection from '../home/HeroSection';
import ServerInfoSection from '../home/ServerInfoSection';
import NewsEventsSection from '../home/NewsEventsSection';
import ThreeRacesSection from '../home/ThreeRacesSection';
import BuiltForWarSection from '../home/BuiltForWarSection';
import ActiveGuildsSection from '../home/ActiveGuildsSection';
import PartneredStreamersSection from '../home/PartneredStreamersSection';
import RankingsSection from '../home/RankingsSection';
import JoinCtaBannerSection from '../home/JoinCtaBannerSection';

const HomePage = ({ onNavigate, onOpenRules, onNotify }) => (
  <div>
    <HeroSection onNavigate={onNavigate} />
    <ServerInfoSection onNavigate={onNavigate} onOpenRules={onOpenRules} />
    <NewsEventsSection />
    <ThreeRacesSection />
    <BuiltForWarSection />
    <ActiveGuildsSection />
    <PartneredStreamersSection onNotify={onNotify} />
    <RankingsSection />
    <JoinCtaBannerSection onNavigate={onNavigate} />
  </div>
);

export default HomePage;
