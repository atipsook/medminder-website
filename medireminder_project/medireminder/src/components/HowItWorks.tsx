import { Plus, Clock, Bell } from 'lucide-react';
import { useLanguage } from '../i18n';

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      number: '01',
      icon: Plus,
      title: t.addMedication,
      description: t.addMedicationDesc,
      color: 'from-primary to-primary-dark',
    },
    {
      number: '02',
      icon: Clock,
      title: t.setSchedule,
      description: t.setScheduleDesc,
      color: 'from-secondary to-secondary-dark',
    },
    {
      number: '03',
      icon: Bell,
      title: t.getReminded,
      description: t.getRemindedDesc,
      color: 'from-accent to-accent-dark',
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary-50 text-secondary font-semibold rounded-full text-sm mb-4">
            {t.simpleProcess}
          </span>
          <h2 className="section-title">
            {t.howItWorksTitle} <span className="text-secondary">Works</span>
          </h2>
          <p className="section-subtitle">
            {t.howItWorksSubtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-30"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Step Number & Icon */}
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center shadow-soft transform rotate-3 hover:rotate-0 transition-transform duration-300`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 max-w-sm mx-auto leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl p-6 shadow-soft">
            <p className="text-gray-600">
              {t.readyToStart}
            </p>
            <button className="btn-primary whitespace-nowrap">
              {t.getStartedFree}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;