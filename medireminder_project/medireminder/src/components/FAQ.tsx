import { useState } from 'react';
import { ChevronDown, Shield, Smartphone, Clock, Users } from 'lucide-react';
import { useLanguage } from '../i18n';

interface FAQItemProps {
  question: string;
  answer: string;
  icon: React.ElementType;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}

const FAQItem = ({ question, answer, icon: Icon, isOpen, onClick, index }: FAQItemProps) => (
  <div
    className="border-b border-gray-100 last:border-b-0"
    itemScope
    itemProp="mainEntity"
    itemType="https://schema.org/Question"
  >
    <button
      onClick={onClick}
      className="w-full py-5 flex items-center justify-between text-left hover:text-primary transition-colors group"
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index}`}
      id={`faq-question-${index}`}
    >
      <div className="flex items-center gap-3 pr-4">
        <div className="w-9 h-9 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
          <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
        </div>
        <span className="text-base font-semibold text-gray-800 group-hover:text-primary transition-colors" itemProp="name">
          {question}
        </span>
      </div>
      <ChevronDown
        className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}
        aria-hidden="true"
      />
    </button>
    <div
      id={`faq-answer-${index}`}
      role="region"
      aria-labelledby={`faq-question-${index}`}
      className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
      itemScope
      itemProp="acceptedAnswer"
      itemType="https://schema.org/Answer"
    >
      <p className="text-gray-600 leading-relaxed pl-12 text-sm md:text-base" itemProp="text">
        {answer}
      </p>
    </div>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const faqs = [
    { question: t.isFree, answer: t.isFreeAns, icon: Smartphone },
    { question: t.howReminderWorks, answer: t.howReminderWorksAns, icon: Clock },
    { question: t.isSecure, answer: t.isSecureAns, icon: Shield },
    { question: t.canFamilySee, answer: t.canFamilySeeAns, icon: Users },
    { question: t.noInternet, answer: t.noInternetAns, icon: Clock },
    { question: t.multiplePeople, answer: t.multiplePeopleAns, icon: Users },
  ];

  return (
    <section id="faq" className="section-padding bg-gray-50" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-gray-600 font-semibold rounded-full text-sm mb-4 border border-gray-200">
            FAQ
          </span>
          <h2 id="faq-heading" className="section-title">
            {t.faqTitle} <span className="text-primary">Questions</span>
          </h2>
          <p className="section-subtitle">
            {t.faqSubtitle}
          </p>
        </div>

        <div
          className="max-w-2xl mx-auto"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <div className="bg-white rounded-2xl md:rounded-3xl shadow-soft overflow-hidden border border-gray-100 divide-y divide-gray-100 px-5 md:px-8">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                index={index}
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
        <div className="mt-10 text-center">
          <p className="text-gray-500 mb-4 text-sm md:text-base">
            {t.faqContact}
          </p>
          <a
            href="mailto:support@medireminder.com"
            className="btn-secondary inline-flex items-center gap-2 text-sm"
          >
            {t.contactSupport}
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
