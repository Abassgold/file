import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldIcon, CreditCardIcon, UserCheckIcon, WalletIcon, ArrowRightIcon } from 'lucide-react';
import Button from '../components/ui/Button';
const LandingPage: React.FC = () => {
  return <div className="min-h-screen bg-gray-900 text-white">
      {/* Header/Navigation */}
      <header className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <CreditCardIcon className="h-8 w-8 text-indigo-500 mr-2" />
            <h1 className="text-xl font-bold">LoanApp</h1>
          </div>
          <div className="space-x-2">
            <Link to="/signin">
              <Button variant="secondary" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Fast and Secure Loans
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get the financial support you need with our streamlined loan
            application process. Easy to apply, quick to approve.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link to="/signin">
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
            <FeatureCard icon={<ShieldIcon className="h-10 w-10 text-indigo-500" />} title="Secure" description="Your data is protected with enterprise-grade security" />
            <FeatureCard icon={<CreditCardIcon className="h-10 w-10 text-indigo-500" />} title="Fast Approval" description="Get loan approval within 24 hours" />
            <FeatureCard icon={<UserCheckIcon className="h-10 w-10 text-indigo-500" />} title="Easy KYC" description="Simple verification process to get started" />
            <FeatureCard icon={<WalletIcon className="h-10 w-10 text-indigo-500" />} title="Flexible Repayment" description="Multiple options to repay your loan" />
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
            <StepCard number="1" title="Create Account" description="Sign up and complete your profile in minutes" />
            <StepCard number="2" title="Verify Identity" description="Complete the KYC process with your ID documents" />
            <StepCard number="3" title="Apply for Loan" description="Request your loan and get quick approval" />
          </div>
          <div className="text-center mt-12">
            <Link to="/signup">
              <Button size="lg" className="group">
                Get Started Now
                <ArrowRightIcon className="ml-2 h-4 w-4 inline group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-800 py-8 border-t border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <CreditCardIcon className="h-6 w-6 text-indigo-500 mr-2" />
              <span className="text-lg font-bold">LoanApp</span>
            </div>
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} LoanApp. All rights reserved.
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