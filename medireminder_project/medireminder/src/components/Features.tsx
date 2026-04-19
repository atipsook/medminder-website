import { Bell, CalendarClock, Activity, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../i18n';

const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Bell,
      title: t.medicationReminders,
      description: t.medicationRemindersDesc,
      color: 'bg-primary',
      lightColor: 'bg-primary-50',
      iconColor: 'text-primary',
    },
    {
      icon: CalendarClock,
      title: t.easyScheduling,
      description: t.easySchedulingDesc,
      color: 'bg-secondary',
      lightColor: 'bg-secondary-50',
      iconColor: 'text-secondary',
    },
    {
      icon: Activity,
      title: t.notificationsTracking,
      description: t.notificationsTrackingDesc,
      color: 'bg-accent',
      lightColor: 'bg-amber-50',
      iconColor: 'text-accent',
    },
    {
      icon: HeartHandshake,
      title: t.caregiverSupport,
      description: t.caregiverSupportDesc,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
  ];

  return (
    <section id="features" className="section-padding bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary font-semibold rounded-full text-sm mb-4">
            {t.keyFeatures}
          </span>
          <h2 className="section-title">
            {t.featuresTitle} <span className="text-primary">Better Health</span>
          </h2>
          <p className="section-subtitle">
            {t.featuresSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-card card-hover border border-gray-100 group"
            >
              <div className={`w-14 h-14 ${feature.lightColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Feature Highlight */}
        <div className="mt-16 bg-gradient-to-r from-primary-50 via-white to-secondary-50 rounded-3xl p-8 lg:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                {t.trustedByProfessionals}
              </h3>
              <p className="text-gray-600 mb-6">
                {t.trustedByProfessionalsDesc}
              </p>
              <ul className="space-y-3">
                {[
                  t.hipaaCompliant,
                  t.drugWarnings,
                  t.refillReminders,
                  t.multiLanguage,
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-secondary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="bg-white rounded-2xl p-6 shadow-soft inline-block">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{t.healthcareAward}</p>
                    <p className="text-sm text-gray-500">{t.bestMedApp}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  {t.healthcareQuote}
                </p>
                <p className="text-sm text-gray-500 mt-2">— Dr. Sarah Johnson, MD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;