import React from 'react';
import { StarIcon } from 'lucide-react';
interface TestimonialProps {
  quote: string;
  name: string;
  position: string;
  company: string;
  avatar: string;
  rating: number;
}
const Testimonial: React.FC<TestimonialProps> = ({
  quote,
  name,
  position,
  company,
  avatar,
  rating
}) => {
  return <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md border border-secondary-200 dark:border-secondary-700">
      <div className="flex space-x-1 mb-4">
        {Array.from({
        length: 5
      }).map((_, i) => <StarIcon key={i} size={18} className={`${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-secondary-300 dark:text-secondary-700'}`} />)}
      </div>
      <p className="text-secondary-800 dark:text-secondary-200 mb-6 italic">
        "{quote}"
      </p>
      <div className="flex items-center">
        <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover border-2 border-primary-700" />
        <div className="ml-3">
          <h4 className="font-bold text-secondary-900 dark:text-white">
            {name}
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            {position}, {company}
          </p>
        </div>
      </div>
    </div>;
};
export const Testimonials: React.FC = () => {
  const testimonials: TestimonialProps[] = [{
    quote: 'FloZap has completely transformed how I handle my digital payments. The platform is incredibly intuitive and transactions are lightning fast.',
    name: 'Sarah Johnson',
    position: 'CEO',
    company: 'TechStart Inc.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    rating: 5
  }, {
    quote: 'As a business owner, FloZap has been a game-changer. The bulk SMS feature helps me reach all my customers instantly, and the rates are unbeatable.',
    name: 'Michael Chen',
    position: 'Founder',
    company: 'Retail Solutions',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    rating: 5
  }, {
    quote: "I've tried many digital service platforms, but FloZap stands out with its reliability and customer support. I never have to worry about failed transactions.",
    name: 'Amara Okafor',
    position: 'Operations Manager',
    company: 'Global Connect',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    rating: 4
  }, {
    quote: 'The virtual number service from FloZap has been essential for my remote business. Setting it up was easy, and the call quality is excellent.',
    name: 'David Adeyemi',
    position: 'Digital Marketer',
    company: 'CreativeHub',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    rating: 5
  }];
  return <section id="testimonials" className="py-20 bg-white dark:bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our customers have to
            say about their experience with FloZap.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => <Testimonial key={index} {...testimonial} />)}
        </div>
      </div>
    </section>;
};