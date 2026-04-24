import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  toggleOpen: () => void;
}
const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpen,
  toggleOpen
}) => {
  return <div className="border-b border-secondary-200 dark:border-secondary-700 py-5">
      <button className="flex justify-between items-center w-full text-left focus:outline-none" onClick={toggleOpen}>
        <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
          {question}
        </h3>
        <span className="ml-6 flex-shrink-0">
          {isOpen ? <ChevronUpIcon className="h-5 w-5 text-primary-700" /> : <ChevronDownIcon className="h-5 w-5 text-primary-700" />}
        </span>
      </button>
      {isOpen && <div className="mt-3 pr-12">
          <p className="text-base text-secondary-600 dark:text-secondary-400">
            {answer}
          </p>
        </div>}
    </div>;
};
export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const faqs = [{
    question: 'How do I create an account with FloZap?',
    answer: 'Creating an account is simple! Click the "Sign Up" button at the top of the page, fill in your details, verify your email address, and you\'re ready to go. The entire process takes less than 2 minutes.'
  }, {
    question: 'How quickly will my airtime or data purchase be delivered?',
    answer: "All airtime and data purchases are processed instantly. In most cases, you'll receive your airtime or data within seconds of completing your payment. If there's any delay, our customer support team is available 24/7 to assist you."
  }, {
    question: 'What payment methods does FloZap accept?',
    answer: "FloZap accepts a wide range of payment methods including credit/debit cards, bank transfers, USSD, cryptocurrency (USDT), and mobile money. We're constantly adding new payment options to make transactions as convenient as possible for our users."
  }, {
    question: 'Is my personal and payment information secure with FloZap?',
    answer: 'Absolutely! We take security very seriously. All personal and payment information is encrypted using industry-standard encryption protocols. We also employ multiple layers of security measures to ensure your data remains protected at all times.'
  }, {
    question: 'Can I use FloZap for my business?',
    answer: 'Yes, FloZap offers business accounts with additional features tailored for business needs. These include bulk purchasing options, API access for integration with your systems, detailed transaction reports, and dedicated account managers for larger businesses.'
  }, {
    question: 'What happens if my transaction fails?',
    answer: 'In the rare event that a transaction fails, any deducted amount will be automatically refunded to your FloZap wallet or original payment method within 24 hours. You can also contact our customer support team for immediate assistance.'
  }, {
    question: 'How does the Airtime to Cash service work?',
    answer: 'Our Airtime to Cash service allows you to convert your excess airtime to cash. Simply select the Airtime to Cash option, enter the amount you want to convert, and follow the prompts. The cash value will be credited to your FloZap wallet or bank account within 24 hours.'
  }, {
    question: 'Is there a minimum or maximum transaction amount?',
    answer: 'The minimum transaction amount is typically around $1 or its equivalent in local currency. Maximum transaction limits vary depending on your account level and verification status. Verified accounts enjoy higher transaction limits.'
  }];
  return <section id="faq" className="py-20 bg-secondary-50 dark:bg-secondary-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-400">
            Got questions? We've got answers. If you can't find what you're
            looking for, feel free to contact our support team.
          </p>
        </div>
        <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-md p-6 border border-secondary-200 dark:border-secondary-700">
          {faqs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} isOpen={index === openIndex} toggleOpen={() => setOpenIndex(index === openIndex ? -1 : index)} />)}
        </div>
      </div>
    </section>;
};