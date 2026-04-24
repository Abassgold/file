import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { ProductSection } from './components/ProductSection';
import { PromoBanner } from './components/PromoBanner';
import { ChatWidget } from './components/ChatWidget';
import { Footer } from './components/Footer';
import { mockProductsAccounts, mockProductsSoftware } from './data/mockData';
export function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="min-h-screen bg-surface-primary text-txt-primary font-body flex flex-col">
      <Header scrolled={scrolled} />
      <CategoryNav />

      {/* Main Content Area */}
      {/* pt-14 for mobile (header only), pt-[104px] for desktop (header 56px + nav 48px) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 pt-20 md:pt-32 pb-16">
        {/* Page Title (Optional, gives context) */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-2xl md:text-3xl text-txt-primary tracking-tight mb-2">
            Marketplace Overview
          </h1>
          <p className="text-sm text-txt-secondary font-body">
            Browse our curated selection of premium digital assets and licenses.
          </p>
        </div>

        <ProductSection
          title="Premium Accounts"
          products={mockProductsAccounts}
          accentLabel="HOT" />


        <PromoBanner />

        <ProductSection
          title="Software Licenses"
          products={mockProductsSoftware} />

      </main>

      <Footer />
      <ChatWidget />
    </div>);

}