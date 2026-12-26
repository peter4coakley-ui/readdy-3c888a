import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { useSeo } from '@/hooks/useSeo';
import { useJsonLd } from '@/hooks/useJsonLd';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const services = [
  { id: 'interior-detail', type: 'car', name: 'Interior Detail', tagline: 'Interior Deep Clean', duration: '2–3 hrs', price: 'From $150', icon: 'ri-car-line' },
  { id: 'full-detail', type: 'car', name: 'Full Detail', tagline: 'Interior + Exterior Detail', duration: '3–5 hrs', price: 'From $199', icon: 'ri-vip-crown-line' },
  { id: 'platinum-wash', type: 'car', name: 'Platinum Wash', tagline: 'Premium Detail & Protection', duration: '4–6 hrs', price: 'From $329', icon: 'ri-vip-diamond-line' },
  { id: 'addons', type: 'car', name: 'Add-Ons Only', tagline: 'Upgrades & Extras', duration: 'Varies', price: 'From $40', icon: 'ri-add-circle-line' },
  { id: 'notsure', type: 'car', name: 'Not Sure Yet — Assess on Arrival', tagline: 'We will recommend on site', duration: 'Varies', price: 'Quote at site', icon: 'ri-question-line' },
];

type ServiceItem = (typeof services)[number];

function ServiceOption({
  s,
  selected,
  onSelect,
}: {
  s: ServiceItem;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex items-center gap-5 p-6 border text-left cursor-pointer transition-all duration-300 ${
        selected
          ? 'border-primary-500 bg-primary-50'
          : 'border-background-200 bg-background-50 hover:border-primary-500/40'
      }`}
    >
      <span
        className={`shrink-0 w-12 h-12 flex items-center justify-center ${
          selected ? 'bg-primary-500 text-background-950' : 'bg-background-200 text-foreground-500'
        }`}
      >
        <i className={`${s.icon} text-xl w-6 h-6 flex items-center justify-center`}></i>
      </span>
      <div className="flex-1">
        <h4 className="font-oswald font-bold text-[15px] tracking-[0.06em] uppercase">{s.name}</h4>
        <p className="text-[12px] text-foreground-500 mt-1">{s.tagline}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-[12px] text-foreground-500">{s.duration}</span>
          <span className="w-px h-3 bg-background-200" />
          <span className="font-oswald font-bold text-[14px] text-primary-500">{s.price}</span>
        </div>
      </div>
      <div
        className={`w-5 h-5 border-2 flex items-center justify-center transition-colors duration-300 ${
          selected ? 'border-primary-500 bg-primary-500' : 'border-background-200'
        }`}
      >
        {selected && <i className="ri-check-line text-background-950 text-xs w-3 h-3 flex items-center justify-center"></i>}
      </div>
    </button>
  );
}

const timeSlots = [
  '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

export default function BookingPage() {
  useSeo({
    title: "Book Mobile Car Detailing in Honolulu, O'ahu | Pacific Mobile Detailing",
    description: "Book mobile car detailing online across O'ahu. Choose a service, date, and time — we bring the shine to your driveway. Schedule today.",
    path: '/booking',
    keywords: "book mobile detailing Honolulu, online detailing booking Oahu, schedule car detail Hawaii",
  });

  useJsonLd(
    'booking',
    graph([
      webPageNode({
        path: '/booking',
        type: 'WebPage',
        name: 'Book Your Detail',
        description:
          'Pick a service, choose a date and time, and book mobile car detailing anywhere on O’ahu. Confirmation typically within the hour during business hours.',
      }),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Booking', path: '/booking' },
      ]),
    ]),
  );

  const { ref: headerRef, visible: headerVisible } = useReveal<HTMLDivElement>();
  const { ref: formRef, visible: formVisible } = useReveal<HTMLDivElement>();
  const [searchParams] = useSearchParams();
  const [selectedService, setSelectedService] = useState<string>(() => {
    const svc = searchParams.get('service');
    return services.some((s) => s.id === svc) ? (svc as string) : '';
  });
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const selectedServiceData = services.find((s) => s.id === selectedService);
  const carServices = services.filter((s) => s.type === 'car');

  const canProceedStep1 = selectedService !== '';
  const canProceedStep2 = selectedDate !== '' && selectedTime !== '';
  const canSubmit =
    name.trim() !== '' &&
    email.trim() !== '' &&
    phone.trim() !== '' &&
    address.trim() !== '' &&
    vehicle.trim() !== '';

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-900">
      <Navbar />
      <main>
        {/* Header */}
        <section
          ref={headerRef}
          className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-background-950 text-foreground-100"
        >
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://readdy.ai/api/search-image?query=Glossy%20white%20luxury%20sedan%20being%20washed%20with%20soap%20foam%20in%20outdoor%20Hawaii%20driveway%20with%20palm%20trees%20and%20blue%20sky%20bright%20natural%20daylight%20commercial%20automotive%20detailing%20photography%20refined%20crisp%20cinematic%20dark%20moody%20teal%20orange%20tones&width=1800&height=800&seq=pmd-booking-header-rebrand&orientation=landscape')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-950/60 via-background-950/80 to-background-950" />
          <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
            <div
              className={`max-w-2xl transition-all duration-1000 ${
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
                Schedule Online
              </span>
              <h1 className="mt-4 font-oswald font-bold text-4xl md:text-6xl tracking-[0.03em] uppercase leading-[1.05]">
                Book Your Detail
              </h1>
              <p className="mt-5 text-[15px] leading-[1.8] text-foreground-300 max-w-xl">
                Pick your service, choose a time, and we will roll up to your driveway anywhere on O&apos;ahu.
                No shop visit required — we bring the detail studio to you.
              </p>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section ref={formRef} className="relative py-16 md:py-24 bg-background-50">
          <div className="max-w-[1000px] mx-auto px-6 md:px-10">
            {submitted ? (
              <div
                className={`text-center py-16 md:py-24 transition-all duration-1000 ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <div className="w-20 h-20 bg-primary-100 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <i className="ri-calendar-check-line text-3xl w-8 h-8 flex items-center justify-center"></i>
                </div>
                <h2 className="font-oswald font-bold text-3xl md:text-4xl text-foreground-900 tracking-[0.04em] uppercase mb-4">
                  Booking Request Received
                </h2>
                <p className="text-[15px] text-foreground-600 leading-relaxed max-w-lg mx-auto mb-8">
                  Mahalo, {name}! We have received your request for a{' '}
                  <span className="text-primary-500 font-medium">{selectedServiceData?.name}</span> on{' '}
                  {selectedDate} at {selectedTime}. We will confirm within the hour via text or email.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/"
                    className="inline-flex items-center gap-2 bg-primary-500 text-background-950 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap font-semibold"
                  >
                    Back to Home
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center gap-2 border border-background-200 text-foreground-900 px-7 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-foreground-900 hover:text-foreground-100 hover:border-foreground-900 transition-colors duration-300 cursor-pointer whitespace-nowrap"
                  >
                    View Services
                  </a>
                </div>
              </div>
            ) : (
              <div
                className={`transition-all duration-1000 ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Step indicator */}
                <div className="flex items-center gap-4 mb-12">
                  {[
                    { n: 1, label: 'Service' },
                    { n: 2, label: 'Date & Time' },
                    { n: 3, label: 'Your Info' },
                  ].map((s) => (
                    <div key={s.n} className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 flex items-center justify-center font-oswald font-bold text-sm transition-colors duration-300 ${
                          step >= s.n ? 'bg-primary-500 text-background-950' : 'bg-background-200 text-foreground-500'
                        }`}
                      >
                        {s.n}
                      </div>
                      <span
                        className={`font-oswald text-[12px] tracking-[0.2em] uppercase hidden sm:block ${
                          step >= s.n ? 'text-foreground-900' : 'text-foreground-500'
                        }`}
                      >
                        {s.label}
                      </span>
                      {s.n < 3 && <span className="w-8 h-px bg-background-200 ml-2" />}
                    </div>
                  ))}
                </div>

                {/* Step 1: Service */}
                {step === 1 && (
                  <div className="animate-fade-up">
                    <h2 className="font-oswald font-bold text-2xl md:text-3xl text-foreground-900 tracking-[0.04em] uppercase mb-3">
                      Select a Service
                    </h2>
                    <p className="text-[14px] text-foreground-600 mb-8">
                      Choose the detail that fits your car. Not sure? Pick &quot;Not Sure Yet&quot; and we will assess on arrival.
                    </p>

                    {/* Free Trim Restoration promo note */}
                    <div className="flex items-start gap-3 border border-accent-500/30 bg-accent-500/5 px-4 md:px-5 py-3.5 mb-8">
                      <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-accent-500 text-background-950">
                        <i className="ri-gift-line text-sm w-4 h-4 flex items-center justify-center"></i>
                      </span>
                      <p className="text-[13px] leading-[1.6] text-foreground-600">
                        <span className="block font-oswald font-bold text-[12px] tracking-[0.2em] uppercase text-foreground-900 mb-0.5">
                          Free Trim Restoration
                        </span>
                        Included with your Full Detail or Platinum Wash booking — faded exterior trim restored to a deep, even black at no additional charge.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                      {carServices.map((s) => (
                        <ServiceOption
                          key={s.id}
                          s={s}
                          selected={selectedService === s.id}
                          onSelect={() => setSelectedService(s.id)}
                        />
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={!canProceedStep1}
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-3 bg-primary-500 text-background-950 px-8 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                      >
                        Continue
                        <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Time */}
                {step === 2 && (
                  <div className="animate-fade-up">
                    <h2 className="font-oswald font-bold text-2xl md:text-3xl text-foreground-900 tracking-[0.04em] uppercase mb-3">
                      Choose Date & Time
                    </h2>
                    <p className="text-[14px] text-foreground-600 mb-8">
                      We are available Monday through Saturday, 7am to 7pm across O&apos;ahu.
                    </p>

                    <div className="mb-6">
                      <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-3">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full md:w-auto bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 focus:outline-none focus:border-primary-500 transition-colors cursor-pointer"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div className="mb-10">
                      <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-3">
                        Available Time Slots
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {timeSlots.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`px-5 py-2.5 text-[13px] font-oswald tracking-[0.1em] uppercase border cursor-pointer transition-colors duration-300 whitespace-nowrap ${
                              selectedTime === t
                                ? 'bg-primary-500 text-background-950 border-primary-500'
                                : 'bg-background-50 text-foreground-900 border-background-200 hover:border-primary-500'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 text-[11px] font-oswald tracking-[0.3em] uppercase text-foreground-500 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
                        Back
                      </button>
                      <button
                        type="button"
                        disabled={!canProceedStep2}
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-3 bg-primary-500 text-background-950 px-8 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-primary-700 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                      >
                        Continue
                        <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Your Info */}
                {step === 3 && (
                  <div className="animate-fade-up">
                    <h2 className="font-oswald font-bold text-2xl md:text-3xl text-foreground-900 tracking-[0.04em] uppercase mb-3">
                      Your Details
                    </h2>
                    <p className="text-[14px] text-foreground-600 mb-8">
                      Tell us about yourself and your car so we come fully prepared.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(657) 626-7552"
                          className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                          Vehicle *
                        </label>
                        <input
                          type="text"
                          value={vehicle}
                          onChange={(e) => setVehicle(e.target.value)}
                          placeholder="2022 Toyota 4Runner"
                          className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="mb-5">
                      <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                        Service Address on O&apos;ahu *
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="1234 Kapiolani Blvd, Honolulu, HI 96814"
                        className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors"
                      />
                    </div>

                    <div className="mb-10">
                      <label className="block font-oswald text-[11px] tracking-[0.25em] uppercase text-foreground-500 mb-2">
                        Notes (optional)
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={4}
                        maxLength={500}
                        placeholder="Paint condition, access instructions, preferred parking spot..."
                        className="w-full bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                      />
                      <div className="mt-1 text-xs text-foreground-400 text-right">{notes.length} / 500</div>
                    </div>

                    {/* Summary */}
                    {selectedServiceData && (
                      <div className="bg-background-100 p-6 mb-8">
                        <h4 className="font-oswald font-bold text-[13px] tracking-[0.2em] uppercase text-foreground-900 mb-4">
                          Booking Summary
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                          <div>
                            <span className="text-foreground-500 block text-[11px] tracking-[0.2em] uppercase mb-1">Service</span>
                            <span className="text-foreground-900 font-medium">{selectedServiceData.name}</span>
                          </div>
                          <div>
                            <span className="text-foreground-500 block text-[11px] tracking-[0.2em] uppercase mb-1">Date & Time</span>
                            <span className="text-foreground-900 font-medium">{selectedDate || '—'} at {selectedTime || '—'}</span>
                          </div>
                          <div>
                            <span className="text-foreground-500 block text-[11px] tracking-[0.2em] uppercase mb-1">Duration</span>
                            <span className="text-foreground-900 font-medium">{selectedServiceData.duration}</span>
                          </div>
                          <div>
                            <span className="text-foreground-500 block text-[11px] tracking-[0.2em] uppercase mb-1">Starting Price</span>
                            <span className="text-primary-500 font-oswald font-bold">{selectedServiceData.price}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 text-[11px] font-oswald tracking-[0.3em] uppercase text-foreground-500 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
                        Back
                      </button>
                      <button
                        type="button"
                        disabled={!canSubmit}
                        onClick={handleSubmit}
                        className="inline-flex items-center gap-3 bg-accent-500 text-background-950 px-8 py-3.5 text-[11px] font-oswald tracking-[0.3em] uppercase hover:bg-accent-400 transition-colors duration-300 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                      >
                        Confirm Booking
                        <i className="ri-calendar-check-line w-4 h-4 flex items-center justify-center"></i>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Info Section */}
        <section className="relative py-16 md:py-20 bg-background-100">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center md:text-left">
                <span className="inline-flex w-12 h-12 bg-primary-100 text-primary-500 items-center justify-center mb-4">
                  <i className="ri-map-pin-line text-xl w-6 h-6 flex items-center justify-center"></i>
                </span>
                <h4 className="font-oswald font-bold text-lg tracking-[0.05em] uppercase mb-2">Anywhere on O&apos;ahu</h4>
                <p className="text-[13.5px] text-foreground-600 leading-relaxed">
                  From Waianae to Waimanalo, North Shore to Hawaii Kai — we travel island-wide with our fully equipped mobile rig.
                </p>
              </div>
              <div className="text-center md:text-left">
                <span className="inline-flex w-12 h-12 bg-primary-100 text-primary-500 items-center justify-center mb-4">
                  <i className="ri-time-line text-xl w-6 h-6 flex items-center justify-center"></i>
                </span>
                <h4 className="font-oswald font-bold text-lg tracking-[0.05em] uppercase mb-2">Flexible Hours</h4>
                <p className="text-[13.5px] text-foreground-600 leading-relaxed">
                  Monday through Saturday, 7am to 7pm. Early morning and evening slots available by request for busy schedules.
                </p>
              </div>
              <div className="text-center md:text-left">
                <span className="inline-flex w-12 h-12 bg-primary-100 text-primary-500 items-center justify-center mb-4">
                  <i className="ri-shield-check-line text-xl w-6 h-6 flex items-center justify-center"></i>
                </span>
                <h4 className="font-oswald font-bold text-lg tracking-[0.05em] uppercase mb-2">Satisfaction Guaranteed</h4>
                <p className="text-[13.5px] text-foreground-600 leading-relaxed">
                  Not happy with the result? We will make it right on the spot or return at no charge. Your satisfaction is our reputation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}