import React from 'react';
import { PhoneIcon, WifiIcon, TvIcon, ZapIcon, MessageSquareIcon, GlobeIcon, RefreshCcwIcon, DollarSignIcon } from 'lucide-react';
const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}> = ({
  icon,
  title,
  description,
  color
}) => <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-md p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-lg transition-shadow duration-300">
    <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-2">
      {title}
    </h3>
    <p className="text-secondary-600 dark:text-secondary-400">{description}</p>
  </div>;
export const Features: React.FC = () => {
  const features = [{
    icon: <PhoneIcon size={24} className="text-white" />,
    title: 'Airtime Recharge',
    description: 'Instantly recharge airtime for all major networks with the best rates and instant delivery.',
    color: 'bg-blue-600'
  }, {
    icon: <WifiIcon size={24} className="text-white" />,
    title: 'Data Bundles',
    description: 'Purchase data bundles for all networks at competitive prices with instant activation.',
    color: 'bg-green-600'
  }, {
    icon: <TvIcon size={24} className="text-white" />,
    title: 'Cable TV',
    description: 'Pay for your DSTV, GOTV, and Startimes subscriptions quickly and hassle-free.',
    color: 'bg-purple-600'
  }, {
    icon: <ZapIcon size={24} className="text-white" />,
    title: 'Electricity Bills',
    description: 'Pay electricity bills for all distribution companies and get your token instantly.',
    color: 'bg-yellow-600'
  }, {
    icon: <RefreshCcwIcon size={24} className="text-white" />,
    title: 'Airtime to Cash',
    description: 'Convert your excess airtime to cash at the best rates in the market.',
    color: 'bg-red-600'
  }, {
    icon: <MessageSquareIcon size={24} className="text-white" />,
    title: 'Bulk SMS',
    description: 'Send bulk SMS to your customers, employees, or audience with our reliable SMS gateway.',
    color: 'bg-indigo-600'
  }, {
    icon: <GlobeIcon size={24} className="text-white" />,
    title: 'Virtual Number',
    description: 'Get a virtual phone number for your business or personal use with our easy-to-use platform.',
    color: 'bg-pink-600'
  }, {
    icon: <DollarSignIcon size={24} className="text-white" />,
    title: 'USDT Payments',
    description: 'Make and receive payments in USDT cryptocurrency with low transaction fees.',
    color: 'bg-primary-700'
  }];
  return <section id="features" className="py-20 bg-secondary-50 dark:bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
            Powerful Features for All Your Digital Needs
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
            FloZap provides a comprehensive suite of digital services to make
            your life easier.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} color={feature.color} />)}
        </div>
      </div>
    </section>;
};