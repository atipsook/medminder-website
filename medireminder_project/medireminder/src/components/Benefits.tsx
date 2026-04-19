import { Heart, Brain, Users } from 'lucide-react';
import { useLanguage } from '../i18n';

const Benefits = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Heart,
      title: t.improvedHealth,
      description: t.improvedHealthDesc,
      stat: '95%',
      statLabel: t.adherenceRate,
      color: 'bg-red-50',
      iconColor: 'text-red-500',
    },
    {
      icon: Brain,
      title: t.peaceOfMind,
      description: t.peaceOfMindDesc,
      stat: '24/7',
      statLabel: t.alwaysWatching,
      color: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      icon: Users,
      title: t.easyForEveryone,
      description: t.easyForEveryoneDesc,
      stat: '4.9/5',
      statLabel: t.easeOfUse,
      color: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-primary-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary font-semibold rounded-full text-sm mb-4">
            {t.whyChooseUs}
          </span>
          <h2 className="section-title">
            {t.benefitsTitle} <span className="text-primary">MediReminder</span>
          </h2>
          <p className="section-subtitle">
            {t.benefitsSubtitle}
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`${benefit.color} rounded-3xl p-8 card-hover relative overflow-hidden`}
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <benefit.icon className="w-full h-full" />
              </div>

              {/* Icon */}
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-card">
                <benefit.icon className={`w-8 h-8 ${benefit.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {benefit.description}
              </p>

              {/* Stat */}
              <div className="flex items-baseline">
                <span className="text-4xl font-bold text-gray-800">{benefit.stat}</span>
                <span className="ml-2 text-gray-500">{benefit.statLabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feature List */}
        <div className="mt-16 bg-white rounded-3xl p-8 lg:p-12 shadow-soft">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                {t.moreReasonsTitle}
              </h3>
              <div className="space-y-4">
                {[
                  t.freeToUse,
                  t.worksOffline,
                  t.securePrivate,
                  t.iosAndroid,
                  t.lowBattery,
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center">
                  <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-inner">
                    <div className="text-center">
                      <p className="text-5xl font-bold text-primary">50K+</p>
                      <p className="text-gray-500 mt-2">{t.happyUsers}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;