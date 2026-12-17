import { Heart, Brain, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../i18n';

const Benefits = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Heart,
      title: t.improvedHealth,
      description: t.improvedHealthDesc,
      stat: '7',
      statLabel: t.adherenceRate,
      bgColor: 'bg-secondary-50',
      iconColor: 'text-secondary',
      statColor: 'text-secondary',
    },
    {
      icon: Brain,
      title: t.peaceOfMind,
      description: t.peaceOfMindDesc,
      stat: '2',
      statLabel: t.alwaysWatching,
      bgColor: 'bg-primary-50',
      iconColor: 'text-primary',
      statColor: 'text-primary',
    },
    {
      icon: Users,
      title: t.easyForEveryone,
      description: t.easyForEveryoneDesc,
      stat: '',
      statLabel: '',
      bgColor: 'bg-accent/10',
      iconColor: 'text-accent-dark',
      statColor: 'text-accent-dark',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-primary-50" aria-labelledby="benefits-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary font-semibold rounded-full text-sm mb-4">
            {t.whyChooseUs}
          </span>
          <h2 id="benefits-heading" className="section-title">
            {t.benefitsTitle} <span className="text-primary">DocSage</span>
          </h2>
          <p className="section-subtitle">
            {t.benefitsSubtitle}
          </p>
        </div>

        {/* Benefit Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <article
              key={index}
              className={`${benefit.bgColor} rounded-2xl md:rounded-3xl p-6 md:p-8 card-hover relative overflow-hidden border border-white`}
            >
              {/* BG icon decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-5 translate-x-4 -translate-y-4" aria-hidden="true">
                <benefit.icon className="w-full h-full" />
              </div>

              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-card">
                <benefit.icon className={`w-7 h-7 ${benefit.iconColor}`} aria-hidden="true" />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm md:text-base">
                {benefit.description}
              </p>

              {benefit.stat && (
                <div className="flex items-baseline gap-2">
                  <span className={`text-3xl md:text-4xl font-bold ${benefit.statColor}`}>{benefit.stat}</span>
                  <span className="text-gray-500 text-sm">{benefit.statLabel}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Feature List Panel */}
        <div className="mt-10 md:mt-16 bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-12 shadow-soft border border-gray-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5">
                {t.moreReasonsTitle}
              </h3>
              <ul className="space-y-3" role="list">
                {[t.freeToUse, t.worksOffline, t.securePrivate, t.iosAndroid, t.lowBattery].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-600 text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stat circle */}
            <div className="flex justify-center">
              <div className="relative w-52 h-52 md:w-60 md:h-60">
                <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center">
                  <div className="w-3/4 h-3/4 bg-white rounded-full flex items-center justify-center shadow-inner">
                    <div className="text-center px-4">
                      <p className="text-4xl md:text-5xl font-bold text-primary leading-none">20+</p>
                      <p className="text-gray-500 text-sm mt-1.5">{t.happyUsers}</p>
                    </div>
                  </div>
                </div>
                {/* Ring decoration */}
                <div className="absolute inset-0 rounded-full border-4 border-primary-100 opacity-50 animate-pulse" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
