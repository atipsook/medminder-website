import { Plus, Clock, Bell } from 'lucide-react';
import { useLanguage } from '../i18n';

const APP_STORE_URL = 'https://apps.apple.com/th/app/dosebuddy-medication-tracker/id6763342414?l=th';

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      number: '1',
      icon: Plus,
      title: t.addMedication,
      description: t.addMedicationDesc,
      color: 'from-primary to-primary-dark',
      bgLight: 'bg-primary-50',
      image: '/images/addmed.jpg',
      imageAlt: 'Adding a new medicine in the DocSage medicine reminder app',
      imageWidth: 894,
      imageHeight: 1830,
    },
    {
      number: '2',
      icon: Clock,
      title: t.setSchedule,
      description: t.setScheduleDesc,
      color: 'from-secondary to-secondary-dark',
      bgLight: 'bg-secondary-50',
      image: '/images/schedule.jpg',
      imageAlt: 'Setting up a daily medication schedule with dose times in DocSage',
      imageWidth: 895,
      imageHeight: 1829,
    },
    {
      number: '3',
      icon: Bell,
      title: t.getReminded,
      description: t.getRemindedDesc,
      color: 'from-accent to-accent-dark',
      bgLight: 'bg-amber-50',
      image: '/images/home.jpg',
      imageAlt: 'DocSage pill reminder notification that improves medicine adherence',
      imageWidth: 897,
      imageHeight: 1828,
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-gray-50" aria-labelledby="how-it-works-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary-50 text-secondary font-semibold rounded-full text-sm mb-4">
            {t.simpleProcess}
          </span>
          <h2 id="how-it-works-heading" className="section-title">
            {t.howItWorksTitle} <span className="text-secondary">Works</span>
          </h2>
          <p className="section-subtitle">
            {t.howItWorksSubtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-10 relative">
          {/* Connector line on desktop */}
          <div
            className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-25"
            aria-hidden="true"
          ></div>

          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              {/* Icon container */}
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-soft group-hover:shadow-soft-lg transition-shadow duration-300 group-hover:-translate-y-1 transition-transform`}>
                  <step.icon className="w-9 h-9 text-white" aria-hidden="true" />
                </div>
                <span
                  className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm"
                  aria-label={`Step ${step.number}`}
                >
                  {step.number}
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 max-w-xs mx-auto leading-relaxed text-sm md:text-base">
                {step.description}
              </p>

              {/* Step screenshot */}
              <div className="mt-6 mx-auto w-40 sm:w-44 rounded-2xl overflow-hidden shadow-soft border border-gray-100 bg-white">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  loading="lazy"
                  width={step.imageWidth}
                  height={step.imageHeight}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl px-6 py-5 shadow-soft border border-gray-100">
            <p className="text-gray-600 text-sm md:text-base text-center sm:text-left">
              {t.readyToStart}
            </p>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary whitespace-nowrap text-sm"
            >
              {t.getStartedFree}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
