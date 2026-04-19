import { Smartphone, Bell, Calendar, Pill } from 'lucide-react';
import { useLanguage } from '../i18n';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-primary-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-card mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-600">{t.healthPriority}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              {t.heroTitle} <span className="text-primary">{t.heroTitleAccent}</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              {t.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <Smartphone className="w-5 h-5" />
                <span>{t.downloadNow}</span>
              </button>
              <button className="btn-secondary flex items-center justify-center space-x-2">
                <span>{t.learnMore}</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-10 pt-10 border-t border-gray-200">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary">50K+</p>
                <p className="text-sm text-gray-500">{t.downloads}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-secondary">4.9</p>
                <p className="text-sm text-gray-500">{t.appRating}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-accent">24/7</p>
                <p className="text-sm text-gray-500">{t.support}</p>
              </div>
            </div>
          </div>

          {/* Hero Image / App Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-64 md:w-80 lg:w-96 bg-gray-900 rounded-[3rem] p-3 shadow-soft-lg">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-gray-100 px-6 py-2 flex justify-between items-center text-xs">
                    <span className="font-medium">9:41</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-4 h-2 border-2 border-gray-800 rounded-sm">
                        <div className="w-3 h-1 bg-gray-800 rounded-sm ml-px mt-px"></div>
                      </div>
                    </div>
                  </div>

                  {/* App Screen Content */}
                  <div className="p-6 bg-gradient-to-b from-primary-50 to-white">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm text-gray-500">{t.goodMorning}</p>
                        <p className="text-lg font-semibold text-gray-800">{t.johnsMedicine}</p>
                      </div>
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">J</span>
                      </div>
                    </div>

                    {/* Reminder Card */}
                    <div className="bg-white rounded-2xl p-4 shadow-card mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                            <Pill className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">Aspirin</p>
                            <p className="text-sm text-gray-500">{t.afterBreakfast}</p>
                          </div>
                        </div>
                        <div className="bg-secondary-50 rounded-full p-2">
                          <Bell className="w-5 h-5 text-secondary" />
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>8:00 AM - {t.daily}</span>
                      </div>
                    </div>

                    {/* Upcoming Card */}
                    <div className="bg-white rounded-2xl p-4 shadow-card">
                      <p className="text-sm font-medium text-gray-800 mb-3">{t.upcomingToday}</p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-accent-50 rounded-lg flex items-center justify-center">
                              <span className="text-sm">12</span>
                            </div>
                            <span className="text-sm text-gray-600">{t.vitaminD}</span>
                          </div>
                          <span className="text-sm text-gray-500">12:00 PM</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-secondary-50 rounded-lg flex items-center justify-center">
                              <span className="text-sm">6</span>
                            </div>
                            <span className="text-sm text-gray-600">{t.metformin}</span>
                          </div>
                          <span className="text-sm text-gray-500">6:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-100 rounded-full blur-2xl opacity-60"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary-100 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;