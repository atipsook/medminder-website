import { Smartphone, Bell, Calendar, Pill, Star, Shield, Zap } from 'lucide-react';
import { useLanguage } from '../i18n';

const APP_STORE_URL = 'https://apps.apple.com/th/app/dosebuddy-medication-tracker/id6763342414?l=th';
const PLAY_STORE_URL = '#';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="pt-20 md:pt-24 pb-12 md:pb-20 bg-gradient-to-b from-primary-50 via-white to-white overflow-hidden"
      aria-label="Hero section"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Hero Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Trust badge */}
            <div className="inline-flex items-center px-3 py-1.5 bg-white rounded-full shadow-card mb-5 border border-primary-100">
              <span className="w-2 h-2 bg-secondary rounded-full mr-2 animate-pulse flex-shrink-0"></span>
              <span className="text-xs sm:text-sm font-medium text-gray-600">{t.healthPriority}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight mb-5">
              {t.heroTitle}{' '}
              <span className="text-primary relative">
                {t.heroTitleAccent}
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 8" fill="none" aria-hidden="true">
                  <path d="M1 5.5C50 2 100 2 150 5.5C200 9 250 9 299 5.5" stroke="#0891B2" strokeWidth="2.5" strokeLinecap="round" opacity="0.4"/>
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-7 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.heroDescription}
            </p>

            {/* App Store CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-gray-900 text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-all duration-200 hover:shadow-lg active:scale-95 justify-center sm:justify-start"
                aria-label="Download MediReminder on the App Store"
              >
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-xs opacity-70">Download on the</p>
                  <p className="font-semibold text-sm">App Store</p>
                </div>
              </a>
              <div
                className="flex items-center gap-3 bg-gray-100 text-gray-400 border-2 border-gray-200 px-5 py-3 rounded-xl cursor-not-allowed justify-center sm:justify-start relative"
                aria-label="Google Play – Coming Soon"
                title="Coming Soon"
              >
                <svg className="w-7 h-7 flex-shrink-0 opacity-40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-xs opacity-60">Get it on</p>
                  <p className="font-semibold text-sm">Google Play</p>
                </div>
                <span className="absolute -top-2 -right-2 bg-amber-400 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  SOON
                </span>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-5 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {['bg-primary', 'bg-secondary', 'bg-accent', 'bg-purple-400'].map((c, i) => (
                    <div key={i} className={`w-6 h-6 ${c} rounded-full border-2 border-white`} aria-hidden="true" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">50K+</p>
                  <p className="text-xs text-gray-500">{t.downloads}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5" aria-label="4.9 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">4.9/5</p>
                  <p className="text-xs text-gray-500">{t.appRating}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-secondary flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-gray-800">HIPAA</p>
                  <p className="text-xs text-gray-500">Compliant</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero App Mockup */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2" aria-hidden="true">
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-56 sm:w-64 md:w-72 lg:w-80 bg-gray-900 rounded-[2.5rem] p-2.5 shadow-2xl">
                <div className="bg-white rounded-[2rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-gray-50 px-5 pt-3 pb-1.5 flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-700">9:41</span>
                    <div className="flex items-center gap-1">
                      <Zap className="w-3 h-3 text-gray-500" />
                      <div className="w-5 h-2.5 border-2 border-gray-600 rounded-sm relative">
                        <div className="absolute inset-0.5 right-0.5 bg-secondary rounded-sm"></div>
                      </div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="px-4 py-4 bg-gradient-to-b from-primary-50 to-white">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-gray-500">{t.goodMorning}</p>
                        <p className="text-sm font-semibold text-gray-800">{t.johnsMedicine}</p>
                      </div>
                      <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white font-bold text-sm">J</span>
                      </div>
                    </div>

                    {/* Next Dose Banner */}
                    <div className="bg-primary rounded-xl p-3 mb-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Bell className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-semibold truncate">Aspirin – Next dose</p>
                        <p className="text-primary-light text-xs">in 25 minutes</p>
                      </div>
                      <span className="text-white text-xs font-bold bg-white/20 px-2 py-1 rounded-lg flex-shrink-0">8:00</span>
                    </div>

                    {/* Today's schedule */}
                    <div className="bg-white rounded-xl p-3 shadow-card mb-3">
                      <p className="text-xs font-semibold text-gray-700 mb-2.5">{t.upcomingToday}</p>
                      <div className="space-y-2">
                        {[
                          { name: 'Aspirin', time: '8:00 AM', color: 'bg-primary-50', textColor: 'text-primary', done: true },
                          { name: t.vitaminD, time: '12:00 PM', color: 'bg-amber-50', textColor: 'text-amber-500', done: false },
                          { name: t.metformin, time: '6:00 PM', color: 'bg-secondary-50', textColor: 'text-secondary', done: false },
                        ].map((med, i) => (
                          <div key={i} className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 ${med.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                              <Pill className={`w-3.5 h-3.5 ${med.textColor}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-medium truncate ${med.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{med.name}</p>
                            </div>
                            <span className="text-xs text-gray-400 flex-shrink-0">{med.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Streak */}
                    <div className="bg-secondary-50 rounded-xl p-3 flex items-center gap-3">
                      <span className="text-lg" aria-hidden="true">🔥</span>
                      <div>
                        <p className="text-xs font-bold text-secondary">14-day streak!</p>
                        <p className="text-xs text-gray-500">Keep it up</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating notification badge */}
              <div className="absolute -top-3 -right-3 sm:-right-5 bg-white rounded-2xl shadow-soft p-2.5 border border-gray-100 max-w-36">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Bell className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">Dose taken ✓</p>
                    <p className="text-xs text-gray-400">Just now</p>
                  </div>
                </div>
              </div>

              {/* Floating caregiver badge */}
              <div className="absolute -bottom-3 -left-3 sm:-left-5 bg-white rounded-2xl shadow-soft p-2.5 border border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-base" aria-hidden="true">👨‍👩‍👧</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">Family shared</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative blurs */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-100 rounded-full blur-2xl opacity-50 -z-10" aria-hidden="true"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary-100 rounded-full blur-3xl opacity-40 -z-10" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
