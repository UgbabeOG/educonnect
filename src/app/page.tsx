import Header from '@/components/landing-page/header';
import Hero from '@/components/landing-page/hero';
import Benefits from '@/components/landing-page/benefits';
import Testimonials from '@/components/landing-page/testimonials';
import Faq from '@/components/landing-page/faq';
import Footer from '@/components/landing-page/footer';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
