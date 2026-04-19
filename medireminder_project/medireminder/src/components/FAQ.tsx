import { useState } from 'react';
import { ChevronDown, Shield, Smartphone, Clock, Users } from 'lucide-react';
import { useLanguage } from '../i18n';

interface FAQItemProps {
  question: string;
  answer: string;
  icon: React.ElementType;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, icon: Icon, isOpen, onClick }: FAQItemProps) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition-colors"
      >
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <span className="text-lg font-semibold text-gray-800 pr-4">
            {question}
          </span>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}
      >
        <p className="text-gray-600 leading-relaxed pl-14">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const faqs = [
    {
      question: t.isFree,
      answer: t.isFreeAns,
      icon: Smartphone,
    },
    {
      question: t.howReminderWorks,
      answer: t.howReminderWorksAns,
      icon: Clock,
    },
    {
      question: t.isSecure,
      answer: t.isSecureAns,
      icon: Shield,
    },
    {
      question: t.canFamilySee,
      answer: t.canFamilySeeAns,
      icon: Users,
    },
    {
      question: t.noInternet,
      answer: t.noInternetAns,
      icon: Clock,
    },
    {
      question: t.multiplePeople,
      answer: t.multiplePeopleAns,
      icon: Users,
    },
  ];

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-full text-sm mb-4">
            FAQ
          </span>
          <h2 className="section-title">
            {t.faqTitle} <span className="text-primary">Questions</span>
          </h2>
          <p className="section-subtitle">
            {t.faqSubtitle}
          </p>
        </div>

        {/* FAQ Content */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                icon={faq.icon}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            {t.faqContact}
          </p>
          <button className="btn-secondary">
            {t.contactSupport}
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;