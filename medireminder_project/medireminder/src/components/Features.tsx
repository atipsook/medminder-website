import { Bell, CalendarClock, Activity, HeartHandshake, CheckCircle } from 'lucide-react';
import { useLanguage } from '../i18n';

const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Bell,
      title: t.medicationReminders,
      description: t.medicationRemindersDesc,
      lightColor: 'bg-primary-50',
      iconColor: 'text-primary',
      borderColor: 'border-primary-100 hover:border-primary-200',
    },
    {
      icon: CalendarClock,
      title: t.easyScheduling,
      description: t.easySchedulingDesc,
      lightColor: 'bg-secondary-50',
      iconColor: 'text-secondary',
      borderColor: 'border-secondary-100 hover:border-secondary-200',
    },
    {
      icon: Activity,
      title: t.notificationsTracking,
      description: t.notificationsTrackingDesc,
      lightColor: 'bg-amber-50',
      iconColor: 'text-accent',
      borderColor: 'border-amber-100 hover:border-amber-200',
    },
    {
      icon: HeartHandshake,
      title: t.caregiverSupport,
      description: t.caregiverSupportDesc,
      lightColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
      borderColor: 'border-purple-100 hover:border-purple-200',
    },
  ];

  const trustItems = [t.hipaaCompliant, t.drugWarnings, t.refillReminders, t.multiLanguage];

  return (
    <section id="features" className="section-padding bg-white" aria-labelledby="features-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary font-semibold rounded-full text-sm mb-4">
            {t.keyFeatures}
          </span>
          <h2 id="features-heading" className="section-title">
            {t.featuresTitle} <span className="text-primary">Better Health</span>
          </h2>
          <p className="section-subtitle">
            {t.featuresSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <article
              key={index}
              className={`bg-white rounded-2xl p-6 shadow-card card-hover border ${feature.borderColor} group`}
            >
              <div className={`w-12 h-12 ${feature.lightColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2.5">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        {/* Trust Banner */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-primary-50 via-white to-secondary-50 rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-12 border border-primary-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                {t.trustedByProfessionals}
              </h3>
              <p className="text-gray-600 mb-6 text-sm md:text-base">
                {t.trustedByProfessionalsDesc}
              </p>
              <ul className="space-y-3" role="list">
                {trustItems.map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700 text-sm">
                    <CheckCircle className="w-4 h-4 text-secondary mr-3 flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="bg-white rounded-2xl p-5 shadow-soft max-w-xs w-full border border-gray-100">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-11 h-11 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl" aria-hidden="true">🏥</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{t.healthcareAward}</p>
                    <p className="text-xs text-gray-500">{t.bestMedApp}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic text-sm leading-relaxed">
                  {t.healthcareQuote}
                </p>
                <p className="text-xs text-gray-400 mt-2">— Dr. Sarah Johnson, MD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
