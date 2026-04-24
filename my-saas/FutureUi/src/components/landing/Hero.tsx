import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Button } from '../ui/Button';
export const Hero: React.FC = () => {
  return <div className="bg-gradient-to-br from-white to-primary-50 dark:from-secondary-900 dark:to-secondary-800 pt-16 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 xl:col-span-5">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-secondary-900 dark:text-white tracking-tight">
              <span className="block">All-in-One</span>
              <span className="block text-primary-700">Digital Services</span>
              <span className="block">Platform</span>
            </h1>
            <p className="mt-6 text-lg text-secondary-700 dark:text-secondary-300 max-w-3xl">
              Experience the future of digital services with FloZap. Recharge
              airtime, buy data bundles, pay bills, send bulk SMS, and more -
              all in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <Link to="/signup">
                <Button size="lg" variant="primary" className="font-bold">
                  Get Started
                  <ArrowRightIcon size={18} className="ml-2" />
                </Button>
              </Link>
              <Link to="#features">
                <Button size="lg" variant="outline" className="font-bold">
                  Explore Features
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <CheckIcon size={20} className="text-primary-700 mr-2" />
                <span className="text-secondary-700 dark:text-secondary-300">
                  Instant Recharges
                </span>
              </div>
              <div className="flex items-center">
                <CheckIcon size={20} className="text-primary-700 mr-2" />
                <span className="text-secondary-700 dark:text-secondary-300">
                  Secure Payments
                </span>
              </div>
              <div className="flex items-center">
                <CheckIcon size={20} className="text-primary-700 mr-2" />
                <span className="text-secondary-700 dark:text-secondary-300">
                  24/7 Support
                </span>
              </div>
              <div className="flex items-center">
                <CheckIcon size={20} className="text-primary-700 mr-2" />
                <span className="text-secondary-700 dark:text-secondary-300">
                  Best Rates
                </span>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:col-span-6 xl:col-span-7">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary-700 bg-opacity-10 dark:bg-opacity-20 rounded-full w-96 h-96 blur-3xl"></div>
              </div>
              <img src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80" alt="FloZap App Dashboard" className="relative rounded-2xl shadow-2xl border-8 border-white dark:border-secondary-800 w-full max-w-lg mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>
    </div>;
};