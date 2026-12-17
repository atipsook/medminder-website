// Privacy Policy page (served at /privacy through the vercel.json rewrite).
// Every line below matches how the DocSage app and this website work today.
const Privacy = () => (
  <main id="main" className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 max-w-3xl">
    <a href="/" className="text-sm text-primary hover:underline">&larr; Back to DocSage</a>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-6 mb-2">Privacy Policy</h1>
    <p className="text-sm text-gray-500 mb-10">Last updated: 17 December 2026</p>

    <div className="space-y-8 text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">The DocSage app</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>DocSage does not ask you to create an account or sign in.</li>
          <li>The medicines, schedules, pill counts and dose history you enter are saved only on your phone.</li>
          <li>Dose reminders are scheduled by your phone itself, so they work without an internet connection.</li>
          <li>We do not run servers for the app, so we do not receive, sell or share your medication data.</li>
          <li>Deleting the app from your phone deletes the data it saved.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">This website</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>The website has no sign-up form and does not ask for personal details.</li>
          <li>It remembers the language you pick (English or Thai) in your browser's local storage. That choice stays in your browser and is not sent to us.</li>
          <li>The download buttons take you to Apple's App Store, which has its own privacy policy.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Medical disclaimer</h2>
        <p>
          DocSage helps you remember your medicines. It is not a substitute for advice from your doctor or pharmacist.
        </p>
      </section>
    </div>
  </main>
);

export default Privacy;
