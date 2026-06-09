import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../i18n';

const APP_STORE_URL = 'https://apps.apple.com/app/YOUR_APP_ID';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=YOUR_PACKAGE_ID';

const Testimonials = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: 'Margaret Thompson',
      age: 72,
      location: 'Boston, MA',
      avatar: 'M',
      avatarBg: 'bg-primary',
      rating: 5,
      text: "MediReminder has been a lifesaver for me. I used to forget my medications all the time, but now I never miss a dose. The interface is so easy to use, even for someone like me who isn't very tech-savvy.",
    },
    {
      name: 'Robert Chen',
      age: 45,
      location: 'San Francisco, CA',
      avatar: 'R',
      avatarBg: 'bg-secondary',
      rating: 5,
      text: "As a caregiver for my elderly parents, this app has given me peace of mind. I can monitor their medication schedules remotely and get notified if they miss a dose. It's been invaluable for our family.",
    },
    {
      name: 'Elena Rodriguez',
      age: 38,
      location: 'Miami, FL',
      avatar: 'E',
      avatarBg: 'bg-accent',
      rating: 5,
      text: "I manage medications for my whole family with different schedules. MediReminder keeps everyone organized and on track. The caregiver feature is perfect for keeping my husband and me aligned.",
    },
  ];

  return (
    <section className="section-padding bg-white" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-50 text-accent font-semibold rounded-full text-sm mb-4">
            {t.testimonials}
          </span>
          <h2 id="testimonials-heading" className="section-title">
            {t.testimonialsTitle} <span className="text-accent">Say</span>
          </h2>
          <p className="section-subtitle">
            {t.testimonialsSubtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 card-hover relative border border-gray-100"
              itemScope
              itemType="https://schema.org/Review"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-6 w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-soft" aria-hidden="true">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5 pt-2" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-current" aria-hidden="true" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base italic" itemProp="reviewBody">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3" itemProp="author" itemScope itemType="https://schema.org/Person">
                <div className={`w-10 h-10 ${testimonial.avatarBg} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`} aria-hidden="true">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm" itemProp="name">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">
                    {testimonial.age} {t.yearsOld} · {testimonial.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* App Store Badges */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-gray-500 mb-5 text-sm">{t.downloadOn}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white px-5 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors w-full sm:w-auto justify-center sm:justify-start"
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
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white px-5 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors w-full sm:w-auto justify-center sm:justify-start"
              aria-label="Get MediReminder on Google Play"
            >
              <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
              </svg>
              <div className="text-left leading-tight">
                <p className="text-xs opacity-70">Get it on</p>
                <p className="font-semibold text-sm">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
