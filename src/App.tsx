import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/Landing';
import { ShopPage } from './pages/Shop';
import { PrepperPage } from './pages/Prepper';
import { TrackingPage } from './pages/Tracking';
import { SourcingPage } from './pages/Sourcing';
import { MarketingPage } from './pages/Marketing';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/prepper" element={<PrepperPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="/sourcing" element={<SourcingPage />} />
        <Route path="/marketing" element={<MarketingPage />} />
      </Routes>
    </Layout>
  );
}
