import React from 'react';
import { ShieldIcon, CreditCardIcon, UserCheckIcon, WalletIcon, ArrowRightIcon, ZapIcon, SmartphoneIcon, MessageCircleIcon } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
const LandingPage = () => {
  return <div className="min-h-screen bg-gray-900 text-white">
    {/* Header/Navigation */}
    <header className="border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <MessageCircleIcon className="h-8 w-8 text-indigo-500 mr-2" />
          <h1 className="text-xl font-bold">SMSMarket</h1>
        </div>

        <div className="space-x-2">
          <Link href="/signin">
            <Button variant="secondary" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Sign Up</Button>
          </Link>
        </div>
      </div>
    </header>
    {/* Hero Section */}
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          SMS Verification Numbers for All Countries
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Get SMS verification numbers for WhatsApp, Telegram, Google and more.
          Fast delivery, simple process.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/signup">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/signin">
            <Button variant="secondary" size="lg">
              Log In
            </Button>
          </Link>
        </div>
      </div>
    </section>
    {/* Features Section */}
    <section className="py-12 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
          Why Choose Our Platform
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<ShieldIcon className="h-10 w-10 text-indigo-500" />}
            title="Secure & Private"
            description="Your data and SMS activity are protected with strong security."
          />

          <FeatureCard
            icon={<ZapIcon className="h-10 w-10 text-indigo-500" />}
            title="Instant Delivery"
            description="Get SMS verification numbers within seconds."
          />

          <FeatureCard
            icon={<SmartphoneIcon className="h-10 w-10 text-indigo-500" />}
            title="Easy to Use"
            description="Choose a country, buy a number, and receive your SMS."
          />

          <FeatureCard
            icon={<WalletIcon className="h-10 w-10 text-indigo-500" />}
            title="Affordable Pricing"
            description="Pay only for what you use with transparent pricing."
          />
        </div>
      </div>
    </section>

    {/* How It Works */}
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StepCard
            number="1"
            title="Create Account"
            description="Sign up and get access to your dashboard in minutes."
          />

          <StepCard
            number="2"
            title="Fund Your Wallet"
            description="Add balance to your account using available payment options."
          />

          <StepCard
            number="3"
            title="Get SMS Number"
            description="Choose a country, buy a number, and receive your SMS code."
          />
        </div>

        <div className="text-center mt-12">
          <Link href="/signup">
            <Button size="lg">
              Get Started Now
              <ArrowRightIcon className="ml-2 h-4 w-4 inline group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-gray-800 py-8 border-t border-gray-700">
      <div className="container mx-auhref px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <MessageCircleIcon className="h-6 w-6 text-indigo-500 mr-2" />
            <span className="text-lg font-bold">SMSMarket</span>
          </div>
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SMSMarket. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  </div>;
};
const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({
  icon,
  title,
  description
}) => {
    return <div className="bg-gray-750 p-6 rounded-lg text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>;
  };
const StepCard: React.FC<{
  number: string;
  title: string;
  description: string;
}> = ({
  number,
  title,
  description
}) => {
    return <div className="relative">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <div className="bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold mb-4">
          {number}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </div>;
  };
export default LandingPage;